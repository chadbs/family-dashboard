import { NEAR_GLSL } from './neartiles.js';
import * as THREE from 'three';
import { canvas, canvasTexture, noise2, fbm, smooth } from './util.js';

/* The ground: a smoothly sculpted height grid over the satellite mosaic.
   The inner grid is carved so the track sits on wide, gentle embankments
   and cuttings with soft transitions (no jagged triangle edges). */

export class Terrain {
  constructor(area, height, seg) {
    this.area = area;
    this.seg = seg;
    this.n = seg + 1;
    this.h = new Float32Array(this.n * this.n);
    this.step = area.size / seg;
    for (let j = 0; j < this.n; j++)
      for (let i = 0; i < this.n; i++) {
        this.h[j * this.n + i] = height(area.minX + i * this.step, area.minZ + j * this.step);
      }
    this.raw = height;
  }

  inside(x, z) {
    const a = this.area;
    return x >= a.minX && z >= a.minZ && x <= a.minX + a.size && z <= a.minZ + a.size;
  }

  heightAt(x, z) {
    const a = this.area;
    const gx = (x - a.minX) / this.step, gz = (z - a.minZ) / this.step;
    if (gx < 0 || gz < 0 || gx >= this.seg || gz >= this.seg) return this.raw(x, z);
    const i = Math.floor(gx), j = Math.floor(gz);
    const fx = gx - i, fz = gz - j;
    const n = this.n, k = j * n + i;
    return (this.h[k] * (1 - fx) + this.h[k + 1] * fx) * (1 - fz) + (this.h[k + n] * (1 - fx) + this.h[k + n + 1] * fx) * fz;
  }

  /* Pull the ground smoothly to the track: flat bed under it, broad gently
     sloped banks beside it, plus a single smoothing pass around the carved
     belt so embankments look sculpted instead of stepped triangles. */
  carve(paths, pads) {
    const cell = 24;
    const grid = new Map();
    const key = (cx, cz) => cx * 73856093 ^ cz * 19349663;
    for (const p of paths)
      for (let i = 0; i < p.n; i++) {
        const k = key(Math.floor(p.x[i] / cell), Math.floor(p.z[i] / cell));
        let a = grid.get(k);
        if (!a) grid.set(k, (a = []));
        a.push(p.x[i], p.z[i], p.y[i]);
      }
    const a = this.area, n = this.n;
    const INNER = 7.5, OUTER = 42;
    const nearTrackMask = new Uint8Array(n * n);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = a.minX + i * this.step, z = a.minZ + j * this.step;
        const cx = Math.floor(x / cell), cz = Math.floor(z / cell);
        let best = 1e9, by = 0;
        for (let dz = -2; dz <= 2; dz++)
          for (let dx = -2; dx <= 2; dx++) {
            const arr = grid.get(key(cx + dx, cz + dz));
            if (!arr) continue;
            for (let q = 0; q < arr.length; q += 3) {
              const d = (arr[q] - x) ** 2 + (arr[q + 1] - z) ** 2;
              if (d < best) { best = d; by = arr[q + 2]; }
            }
          }
        const k = j * n + i;
        let h = this.h[k];
        if (best < OUTER * OUTER) {
          const d = Math.sqrt(best);
          const bed = by - 1.45;
          const w = smooth(OUTER, INNER, d);
          if (d > INNER + 2) nearTrackMask[k] = 1;
          if (h > bed) h = h + (bed - h) * w;
          else if (bed - h < 8) h = h + (bed - h) * w;
          else h = h + (bed - h) * w * 0.15;
        }
        for (const p of pads) {
          const d = Math.hypot(x - p.x, z - p.z);
          if (d < p.r + 36) {
            const w = smooth(p.r + 36, p.r, d);
            h = h + (p.y - h) * w;
          }
        }
        this.h[k] = h;
      }
    /* Gentle 1-pass Laplacian relaxation on the sloped banks (never the flat
       rail bed) so steep terrain cuts look velvety instead of blocky. */
    const copy = this.h.slice();
    for (let j = 1; j < n - 1; j++) {
      for (let i = 1; i < n - 1; i++) {
        const k = j * n + i;
        if (!nearTrackMask[k]) continue;
        this.h[k] = copy[k] * 0.5 + (copy[k - 1] + copy[k + 1] + copy[k - n] + copy[k + n]) * 0.125;
      }
    }
  }

  mesh(material, { skirt = 0, yOffset = 0 } = {}) {
    const a = this.area, n = this.n;
    const geo = new THREE.PlaneGeometry(a.size, a.size, this.seg, this.seg);
    geo.rotateX(-Math.PI / 2);
    geo.translate(a.minX + a.size / 2, 0, a.minZ + a.size / 2);
    const pos = geo.attributes.position;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        let h = this.h[j * n + i] + yOffset;
        if (skirt && (i === 0 || j === 0 || i === n - 1 || j === n - 1)) h -= skirt;
        pos.setY(j * n + i, h);
      }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, material);
    m.receiveShadow = true;
    return m;
  }
}

/* Smooth tileable noise texture: R = broad painterly wash, G = fine organic
   meadow/sand variation. Packed into 2 channels so one fetch gives both! */
let detailTex = null;
function detail() {
  if (detailTex) return detailTex;
  const S = 256;
  const c = canvas(S);
  const g = c.getContext('2d');
  const img = g.createImageData(S, S);
  const n1 = noise2(17);
  const n2 = noise2(53);
  /* Seamlessly tileable 2D sampling via periodic blending */
  const tileNoise = (fn, u, v, freq, oct) => {
    const x = u * freq, y = v * freq;
    const a = fbm(fn, x, y, oct);
    const b = fbm(fn, x - freq, y, oct);
    const c2 = fbm(fn, x, y - freq, oct);
    const d = fbm(fn, x - freq, y - freq, oct);
    const fx = u * u * (3 - 2 * u), fy = v * v * (3 - 2 * v);
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c2 * (1 - fx) + d * fx) * fy;
  };
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const broad = Math.max(0, Math.min(255, (0.5 + 0.55 * tileNoise(n1, u, v, 6, 3)) * 255));
      const fine = Math.max(0, Math.min(255, (0.5 + 0.65 * tileNoise(n2, u, v, 14, 2)) * 255));
      const k = (y * S + x) * 4;
      img.data[k] = broad;
      img.data[k + 1] = fine;
      img.data[k + 2] = broad;
      img.data[k + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  detailTex = canvasTexture(c, { repeat: true, srgb: false, aniso: 4 });
  detailTex.minFilter = THREE.LinearMipmapLinearFilter;
  return detailTex;
}

/* Modern stylized painted ground shader — tuned for silky 60 FPS on Shield TV.
   Uses only 4-5 texture fetches total (down from 18!) and eliminates noisy
   screen-space derivative shimmer while delivering lush Nintendo/Pixar
   meadows, warm layered cliffs, golden beaches and a soft dirt shoulder. */
export function groundMaterial(tex, { snow = false, sat = 1.1, night = false, near = null, paint = false, mask = null, dry = 0, sand = 0xd9b77e, waterY = null } = {}) {
  const m = new THREE.MeshLambertMaterial({ map: tex });
  const dt = detail();
  m.userData.uTime = { value: 0 };
  m.customProgramCacheKey = () => (near ? 'g3-near' : 'g3') + (paint ? '-p' : '') + (mask ? '-m' : '') + (paint ? '-d' + dry : '') + (waterY !== null && paint ? '-s' : '') + (snow ? '-sn' : '');
  m.onBeforeCompile = (sh) => {
    if (near) Object.assign(sh.uniforms, near.uniforms);
    sh.uniforms.detailMap = { value: dt };
    sh.uniforms.uPaint = { value: paint ? 1 : 0 };
    sh.uniforms.uSat = { value: sat };
    sh.uniforms.uSnow = { value: snow ? 1 : 0 };
    sh.uniforms.uDry = { value: dry };
    sh.uniforms.uTime = m.userData.uTime;
    sh.uniforms.uWaterY = { value: waterY !== null && paint ? waterY : -1e5 };
    sh.uniforms.uSand = { value: new THREE.Color(sand) };
    if (mask) {
      sh.uniforms.trackMask = { value: mask.tex };
      sh.uniforms.uMaskRect = { value: mask.rect };
    }
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp;\nvarying vec3 vWn;')
      .replace(
        '#include <worldpos_vertex>',
        '#include <worldpos_vertex>\nvWp = (modelMatrix * vec4(transformed,1.0)).xyz;\nvWn = normalize(mat3(modelMatrix) * objectNormal);'
      );
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vWp;\nvarying vec3 vWn;\nuniform sampler2D detailMap;\nuniform float uPaint;\nuniform float uSat;\nuniform float uSnow;\nuniform float uDry;\nuniform vec3 uSand;\nuniform float uTime;\nuniform float uWaterY;' + (mask ? '\nuniform sampler2D trackMask;\nuniform vec3 uMaskRect;' : '') + (near ? NEAR_GLSL : '')
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        ${near ? `{ vec4 nr = nearSample(vWp); diffuseColor.rgb = mix(diffuseColor.rgb, nr.rgb, nr.a); }` : ''}
        vec2 dMacro = texture2D(detailMap, vWp.xz * 0.0065).rg;
        vec2 dFine  = texture2D(detailMap, vWp.xz * 0.055 + 0.17).rg;
        if (uPaint > 0.5) {
          float hUp = cameraPosition.y - vWp.y;
          float paintK = 1.0 - smoothstep(130.0, 210.0, hUp);
          if (paintK > 0.001) {
            vec3 sharp = sqrt(max(diffuseColor.rgb, 0.0));
            vec3 ph = mix(sqrt(max(texture2D(map, vMapUv, 3.0).rgb, 0.0)), sharp, 0.22);
            float L = dot(ph, vec3(0.299, 0.587, 0.114));
            float Ls = dot(sharp, vec3(0.299, 0.587, 0.114));
            float mx = max(ph.r, max(ph.g, ph.b)), mn = min(ph.r, min(ph.g, ph.b));
            float S = (mx - mn) / (mx + 0.02);
            float veg = smoothstep(-0.06, 0.03, ph.g - ph.r) * smoothstep(-0.08, 0.0, ph.g - ph.b);
            float wet = smoothstep(0.03, 0.09, ph.b - max(ph.r, ph.g)) * (1.0 - smoothstep(0.35, 0.55, L));
            float grey = (1.0 - smoothstep(0.04, 0.10, S)) * (1.0 - veg) * smoothstep(0.30, 0.50, L);
            float soil = max(0.0, 1.0 - veg - wet - grey);
            veg = mix(max(veg, soil * 0.60), veg, uDry);
            soil *= mix(0.40, 1.0, uDry);
            float shade = clamp((Ls - 0.08) / 0.44, 0.0, 1.0);
            /* Lush sunlit painterly meadows: warm golden-green hills + cool emerald shadows */
            vec3 gWarm = mix(vec3(0.54, 0.76, 0.22), vec3(0.62, 0.66, 0.30), uDry);
            vec3 gMid  = mix(vec3(0.32, 0.65, 0.18), vec3(0.46, 0.56, 0.25), uDry);
            vec3 gCool = vec3(0.16, 0.50, 0.24);
            vec3 grass = mix(gCool, gMid, smoothstep(0.22, 0.62, dMacro.r));
            grass = mix(grass, gWarm, smoothstep(0.50, 0.84, dMacro.g) * 0.72);
            grass *= 0.90 + 0.18 * dFine.r + 0.08 * (dFine.g - 0.5);
            grass = mix(grass * vec3(0.62, 0.76, 0.80), grass, 0.48 + 0.52 * shade);
            /* Soft warm earth & silky desert dunes */
            vec3 dirt = mix(vec3(0.69, 0.54, 0.36), vec3(0.81, 0.66, 0.44), dFine.r);
            vec3 sandC = sqrt(uSand) * (0.88 + 0.18 * smoothstep(0.25, 0.75, dMacro.r) + 0.07 * (dFine.g - 0.5));
            dirt = mix(dirt, sandC, uDry) * (0.74 + 0.30 * shade);
            vec3 pave = mix(vec3(0.48, 0.49, 0.54), vec3(0.75, 0.74, 0.71), smoothstep(0.3, 0.65, L)) * (0.95 + 0.08 * dFine.g);
            vec3 water = mix(vec3(0.06, 0.44, 0.68), vec3(0.18, 0.68, 0.82), dFine.r);
            vec3 painted = (grass * veg + dirt * soil + pave * grey + water * wet) / max(veg + soil + grey + wet, 0.001);
            /* Smooth layered sandstone cliffs on steep slopes */
            float slope = 1.0 - clamp(vWn.y, 0.0, 1.0);
            float rockK = smoothstep(0.20, 0.36, slope + (dFine.r - 0.5) * 0.10);
            if (rockK > 0.001) {
              float band = vWp.y * 0.28 + dMacro.r * 1.4;
              float id = floor(band);
              float f = fract(band);
              float hsh = fract(sin(id * 12.9898) * 43758.5453);
              vec3 rock = mix(vec3(0.66, 0.52, 0.40), vec3(0.84, 0.72, 0.56), hsh);
              rock *= 0.86 + 0.18 * smoothstep(0.0, 0.28, f) - 0.10 * smoothstep(0.82, 1.0, f);
              rock *= 0.92 + 0.14 * dFine.g;
              painted = mix(painted, rock, rockK);
            }
            diffuseColor.rgb = mix(diffuseColor.rgb, painted * painted, paintK);
          }
        }
        if (uWaterY > -9e4) {
          float hy = vWp.y - uWaterY;
          float flat2 = smoothstep(0.62, 0.82, vWn.y);
          float beach = (1.0 - smoothstep(1.8, 4.8, hy + (dMacro.g - 0.5) * 2.2)) * flat2;
          vec3 bs = vec3(0.96, 0.88, 0.67) * (0.93 + 0.10 * dFine.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, bs * bs, beach);
          diffuseColor.rgb *= 1.0 - 0.25 * (1.0 - smoothstep(-0.2, 0.7, hy)) * beach;
          float wave = sin(hy * 2.6 - uTime * 1.3 + dFine.r * 4.0);
          float foam = smoothstep(0.58, 0.95, wave) * (1.0 - smoothstep(0.2, 0.85, abs(hy + 0.15))) * flat2;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.98, 0.99, 1.0), clamp(foam * 0.85, 0.0, 0.85));
        }
        ${mask ? `{
          vec3 tm = texture2D(trackMask, (vWp.xz - uMaskRect.xy) / uMaskRect.z).rgb;
          float sh = smoothstep(0.24, 0.66, tm.g + (dFine.r - 0.5) * 0.26);
          vec3 dcol = mix(vec3(0.56, 0.44, 0.30), vec3(0.70, 0.57, 0.40), dFine.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, dcol * dcol, sh * 0.88);
          diffuseColor.rgb *= 1.0 - 0.14 * smoothstep(0.14, 0.42, tm.g) * (1.0 - sh);
          float bed = smoothstep(0.28, 0.68, tm.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.32, 0.31) * (0.86 + 0.28 * dFine.g), bed * 0.82);
        }` : ''}
        {
          diffuseColor.rgb *= 0.92 + 0.16 * dMacro.r;
          float l = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat);
          if (uSnow > 0.5) {
            float flt = smoothstep(0.55, 0.90, vWn.y);
            float sn = flt * smoothstep(0.04, 0.48, 1.0 - l * 1.25) * (0.80 + 0.20 * dMacro.g);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.96, 1.0), clamp(sn, 0.0, 0.92));
          }
        }`
      );
  };
  return m;
}

/* Sparkling stylized ocean water with sunlit specular glints and soft foam. */
export function makeWater(y, size, cx, cz, sunDir) {
  const geo = new THREE.PlaneGeometry(size, size, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uTime: { value: 0 },
        uSun: { value: sunDir.clone() },
        uDeep: { value: new THREE.Color(0x0b66aa) },
        uShallow: { value: new THREE.Color(0x36dfd8) },
      },
    ]),
    vertexShader: `
      varying vec3 vWp;
      #include <fog_pars_vertex>
      void main(){
        vec4 wp = modelMatrix * vec4(position,1.0);
        vWp = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uSun; uniform vec3 uDeep; uniform vec3 uShallow;
      varying vec3 vWp;
      #include <fog_pars_fragment>
      float w(vec2 p, vec2 d, float f, float s){ return sin(dot(p,d)*f + uTime*s); }
      void main(){
        vec2 p = vWp.xz;
        float h = w(p, vec2(0.8,0.6), 0.05, 1.2) + w(p, vec2(-0.4,0.9), 0.08, 1.7)*0.6 + w(p, vec2(0.2,-1.0), 0.16, 2.3)*0.3;
        vec3 n = normalize(vec3(
          cos(dot(p,vec2(0.8,0.6))*0.05+uTime*1.2)*0.04 + cos(dot(p,vec2(0.2,-1.0))*0.16+uTime*2.3)*0.045,
          1.0,
          cos(dot(p,vec2(-0.4,0.9))*0.08+uTime*1.7)*0.045 + cos(dot(p,vec2(0.2,-1.0))*0.16+uTime*2.3)*0.035));
        vec3 v = normalize(cameraPosition - vWp);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        vec3 r = reflect(-uSun, n);
        float spec = pow(max(dot(r, v), 0.0), 110.0) * 2.2;
        vec3 col = mix(uShallow, uDeep, 0.35 + 0.65 * fres) + vec3(1.0, 0.96, 0.85) * spec;
        float crest = smoothstep(1.15, 1.6, h);
        col = mix(col, vec3(0.88, 0.98, 1.0), crest * 0.5);
        float a = 0.48 + 0.38 * fres + spec + crest * 0.25;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.90));
        #include <fog_fragment>
      }`,
  });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(cx, y, cz);
  m.renderOrder = 2;
  return m;
}
