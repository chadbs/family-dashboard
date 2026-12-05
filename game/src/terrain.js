import { NEAR_GLSL } from './neartiles.js';
import * as THREE from 'three';
import { canvas, canvasTexture, noise2, fbm, smooth } from './util.js';

/* The ground: a height grid over the satellite mosaic. The inner grid is
   carved so the track sits on neat embankments and cuttings. */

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

  /* Pull the ground to the track: flat bed under it, sloped banks beside it.
     A line far above the ground stays a bridge instead. pads: flat areas
     ({x, z, y, r}) for stations. */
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
    const INNER = 6.5, OUTER = 34;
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
          const bed = by - 1.4;
          const w = smooth(OUTER, INNER, d);
          if (h > bed) h = h + (bed - h) * w; /* cutting */
          else if (bed - h < 7) h = h + (bed - h) * w; /* embankment */
          else h = h + (bed - h) * w * 0.15; /* bridge: leave the valley */
        }
        for (const p of pads) {
          const d = Math.hypot(x - p.x, z - p.z);
          if (d < p.r + 30) {
            const w = smooth(p.r + 30, p.r, d);
            h = h + (p.y - h) * w;
          }
        }
        this.h[k] = h;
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

let detailTex = null;
function detail() {
  if (detailTex) return detailTex;
  const c = canvas(256);
  const g = c.getContext('2d');
  const img = g.createImageData(256, 256);
  const n = noise2(17);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 256; x++) {
      /* Tileable by sampling on a torus-ish wrap. */
      const v = 0.5 + 0.5 * (fbm(n, x / 18, y / 18, 3) * 0.6 + fbm(n, x / 5 + 40, y / 5, 2) * 0.4);
      const k = (y * 256 + x) * 4;
      img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.max(0, Math.min(255, v * 255));
      img.data[k + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  detailTex = canvasTexture(c, { repeat: true, srgb: false });
  return detailTex;
}

/* Fine, crisp grain for the painted ground: blades-of-grass speckle at a
   few centimetres a pixel, tiled every couple of metres. */
let grainT = null;
function grain() {
  if (grainT) return grainT;
  const c = canvas(256);
  const g = c.getContext('2d');
  const img = g.createImageData(256, 256);
  const n = noise2(29);
  let s = 12345;
  const rnd = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 256; x++) {
      const v = 0.5 + 0.35 * fbm(n, x / 9, y / 9, 3) + (rnd() - 0.5) * 0.35;
      const k = (y * 256 + x) * 4;
      img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.max(0, Math.min(255, v * 255));
      img.data[k + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  grainT = canvasTexture(c, { repeat: true, srgb: false, aniso: 8 });
  grainT.minFilter = THREE.LinearMipmapLinearFilter;
  return grainT;
}

/* Satellite ground material: the photo, a fine detail grain so it is crisp
   close up, a little extra colour, and optional snow. */
export function groundMaterial(tex, { snow = false, sat = 1.12, night = false, near = null, paint = false, mask = null, dry = 0, sand = 0xd9b77e, waterY = null } = {}) {
  const m = new THREE.MeshLambertMaterial({ map: tex });
  const dt = detail();
  m.userData.uTime = { value: 0 };
  m.customProgramCacheKey = () => (near ? 'ground-near' : 'ground') + (paint ? '-paint' : '') + (mask ? '-mask' : '') + (paint ? '-d' + dry : '') + (waterY !== null && paint ? '-sea' : '');
  m.onBeforeCompile = (sh) => {
    if (near) Object.assign(sh.uniforms, near.uniforms);
    sh.uniforms.detailMap = { value: dt };
    sh.uniforms.grainMap = { value: grain() };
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
        '#include <common>\nvarying vec3 vWp;\nvarying vec3 vWn;\nuniform sampler2D detailMap;\nuniform sampler2D grainMap;\nuniform float uPaint;\nuniform float uSat;\nuniform float uSnow;\nuniform float uDry;\nuniform vec3 uSand;\nuniform float uTime;\nuniform float uWaterY;' + (mask ? '\nuniform sampler2D trackMask;\nuniform vec3 uMaskRect;' : '') + (near ? NEAR_GLSL : '')
      )
      .replace(
        '#include <map_fragment>',
        `float gLum = 0.0;
        #include <map_fragment>
        ${near ? `{ vec4 nr = nearSample(vWp); diffuseColor.rgb = mix(diffuseColor.rgb, nr.rgb, nr.a); }` : ''}
        if (uPaint > 0.5) {
          /* The painted ground. The photo only says WHAT is where (grass,
             trees, road, dirt, water), read from a blurred copy so the
             zones are big and smooth rather than blotchy; the colour and
             the detail are painted here at world scale, like a hand-made
             game level. From high up (satellite view) the photo comes back. */
          float hUp = cameraPosition.y - vWp.y;
          float paintK = 1.0 - smoothstep(110.0, 175.0, hUp);
          if (paintK > 0.001) {
            vec3 sharp = sqrt(max(diffuseColor.rgb, 0.0));
            vec3 ph = sqrt(max(texture2D(map, vMapUv, 3.5).rgb, 0.0)); /* zones: blurred */
            ph = mix(ph, sharp, 0.25);
            float L = dot(ph, vec3(0.299, 0.587, 0.114));
            float Ls = dot(sharp, vec3(0.299, 0.587, 0.114));
            float mx = max(ph.r, max(ph.g, ph.b)), mn = min(ph.r, min(ph.g, ph.b));
            float S = (mx - mn) / (mx + 0.02);
            float veg = smoothstep(-0.06, 0.03, ph.g - ph.r) * smoothstep(-0.08, 0.0, ph.g - ph.b);
            float wet = smoothstep(0.03, 0.09, ph.b - max(ph.r, ph.g)) * (1.0 - smoothstep(0.35, 0.55, L));
            float grey = (1.0 - smoothstep(0.04, 0.1, S)) * (1.0 - veg) * smoothstep(0.3, 0.5, L);
            float soil = max(0.0, 1.0 - veg - wet - grey);
            /* lush levels lean green: stray bare patches become meadow */
            veg = mix(max(veg, soil * 0.55), veg, uDry);
            soil *= mix(0.45, 1.0, uDry);
            float n1 = texture2D(detailMap, vWp.xz / 13.0).r;
            float n2 = texture2D(detailMap, vWp.xz / 3.7 + 0.31).r;
            float m1 = texture2D(detailMap, vWp.xz / 160.0 + 0.17).r;
            float m2 = texture2D(detailMap, vWp.xz / 520.0 + 0.61).r;
            float gr = texture2D(grainMap, vWp.xz / 2.2).r;
            float gr2 = texture2D(grainMap, vWp.xz / 0.7 + 0.5).r;
            float shade = clamp((Ls - 0.1) / 0.42, 0.0, 1.0); /* tree shadows stay darker */
            /* meadow: big sweeps of warm and cool greens, then mottling, then blades */
            vec3 gWarm = vec3(0.50, 0.70, 0.17), gMid = vec3(0.30, 0.60, 0.13), gCool = vec3(0.14, 0.46, 0.20);
            gWarm = mix(gWarm, vec3(0.58, 0.62, 0.28), uDry); gMid = mix(gMid, vec3(0.42, 0.52, 0.22), uDry);
            vec3 grass = mix(gCool, gMid, smoothstep(0.25, 0.6, m2));
            grass = mix(grass, gWarm, smoothstep(0.55, 0.85, m1) * 0.7);
            grass *= 0.88 + 0.22 * (n1 * 0.7 + n2 * 0.3);
            grass = mix(grass * vec3(0.55, 0.7, 0.75), grass, 0.45 + 0.55 * shade);
            grass *= 0.86 + 0.26 * gr * (0.6 + 0.4 * gr2);
            /* warm, clean dirt */
            vec3 dirt = mix(vec3(0.66, 0.50, 0.32), vec3(0.78, 0.62, 0.40), n1);
            /* deserts: sand dunes in soft sweeps */
            vec3 sandC = sqrt(uSand) * (0.86 + 0.2 * smoothstep(0.3, 0.7, m1) + 0.08 * (n1 - 0.5));
            dirt = mix(dirt, sandC, uDry) * (0.7 + 0.35 * shade);
            dirt *= 0.9 + 0.2 * gr;
            vec3 pave = mix(vec3(0.42, 0.43, 0.47), vec3(0.70, 0.69, 0.66), smoothstep(0.3, 0.65, L)) * (0.94 + 0.1 * gr2);
            vec3 water = mix(vec3(0.05, 0.40, 0.62), vec3(0.16, 0.62, 0.78), n1);
            vec3 painted = grass * veg + dirt * soil + pave * grey + water * wet;
            painted /= max(veg + soil + grey + wet, 0.001);
            /* steep ground is rock: warm layered cliffs, grass on the ledges */
            float slope = 1.0 - clamp(vWn.y, 0.0, 1.0);
            float rockK = smoothstep(0.2, 0.34, slope + (n1 - 0.5) * 0.12);
            if (rockK > 0.001) {
              /* layered sandstone: chunky bands that wander a little, darker
                 cracks running down, lighter ledges */
              float u = abs(vWn.x) > abs(vWn.z) ? vWp.z : vWp.x;
              float wob = texture2D(detailMap, vec2(u / 40.0, vWp.y / 40.0)).r;
              float band = vWp.y / 3.2 + wob * 1.6;
              float id = floor(band);
              float f = fract(band);
              float hsh = fract(sin(id * 12.9898) * 43758.5453);
              vec3 rock = mix(vec3(0.62, 0.48, 0.36), vec3(0.80, 0.68, 0.52), hsh);
              rock = mix(rock, vec3(0.66, 0.62, 0.58), step(0.72, hsh) * 0.6);
              rock *= 0.82 + 0.22 * smoothstep(0.0, 0.25, f) - 0.12 * smoothstep(0.8, 1.0, f);
              float crack = texture2D(detailMap, vec2(u / 5.0, vWp.y / 26.0)).r;
              rock *= 1.0 - 0.28 * smoothstep(0.62, 0.8, crack);
              rock *= 0.9 + 0.18 * gr;
              painted = mix(painted, rock, rockK);
            }
            diffuseColor.rgb = mix(diffuseColor.rgb, painted * painted, paintK);
          }
        }
        if (uWaterY > -9e4) {
          /* the seaside: a pale sand beach, darker wet sand at the edge and
             rolling surf foam (it shows through the clear shallow water) */
          float hy = vWp.y - uWaterY;
          float bn = texture2D(detailMap, vWp.xz / 23.0 + 0.7).r;
          float flat2 = smoothstep(0.62, 0.8, vWn.y);
          float beach = (1.0 - smoothstep(1.8, 4.5, hy + (bn - 0.5) * 2.4)) * flat2;
          vec3 bs = vec3(0.95, 0.86, 0.64) * (0.92 + 0.12 * bn);
          diffuseColor.rgb = mix(diffuseColor.rgb, bs * bs, beach);
          diffuseColor.rgb *= 1.0 - 0.28 * (1.0 - smoothstep(-0.2, 0.7, hy)) * beach;
          float wave = sin(hy * 2.6 - uTime * 1.4 + bn * 5.0);
          float foam = smoothstep(0.55, 0.95, wave) * (1.0 - smoothstep(0.2, 0.9, abs(hy + 0.15))) * flat2;
          foam *= 0.6 + 0.4 * texture2D(detailMap, vWp.xz / 2.5 + uTime * 0.02).r;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.99, 1.0), clamp(foam, 0.0, 0.9));
        }
        ${mask ? `{
          /* seat the track: a gravel bed and a worn dirt shoulder that
             feathers out into the grass, with a soft shadowed edge */
          vec3 tm = texture2D(trackMask, (vWp.xz - uMaskRect.xy) / uMaskRect.z).rgb;
          float nn = texture2D(detailMap, vWp.xz / 4.0).r;
          float sh = smoothstep(0.25, 0.65, tm.g + (nn - 0.5) * 0.35);
          vec3 dcol = mix(vec3(0.52, 0.40, 0.27), vec3(0.66, 0.53, 0.36), nn);
          diffuseColor.rgb = mix(diffuseColor.rgb, dcol * dcol, sh * 0.9);
          diffuseColor.rgb *= 1.0 - 0.18 * smoothstep(0.15, 0.4, tm.g) * (1.0 - sh);
          float bed = smoothstep(0.3, 0.7, tm.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.28, 0.27) * (0.8 + 0.4 * nn), bed * 0.8);
        }` : ''}
                {
          float camD = length(vWp - cameraPosition);
          float dA = texture2D(detailMap, vWp.xz / 7.0).r;
          float dB = texture2D(detailMap, vWp.xz / 31.0).r;
          float fade = 1.0 - smoothstep(60.0, 420.0, camD);
          diffuseColor.rgb *= mix(1.0, 0.78 + 0.44 * dA, 0.55 * fade) * mix(1.0, 0.9 + 0.2 * dB, 0.5);
          /* de-haze the photo: deeper mid-tones, pale fields kept off pure white */
          diffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.12));
          diffuseColor.rgb = diffuseColor.rgb * 1.18 / (1.0 + diffuseColor.rgb * 0.32);
          float l = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          gLum = l + (dA - 0.5) * 0.08 * fade;
          diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat);
          if (uSnow > 0.5) {
            float flt = smoothstep(0.55, 0.9, vWn.y);
            float sn = flt * smoothstep(0.05, 0.5, 1.0 - l * 1.3) * (0.75 + 0.25 * dB);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.95, 1.0), clamp(sn, 0.0, 0.92));
          }
        }`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        {
          /* Relief from the photo: dark things (tree crowns' shadows, ditches,
             roof edges) read as low, bright as high. Lit by the real sun, the
             flat photo gets depth up close; it fades out with distance where
             it would only shimmer. */
          float camD2 = length(vWp - cameraPosition);
          float bumpK = (1.0 - smoothstep(20.0, 200.0, camD2)) * 0.55;
          if (bumpK > 0.001) {
            vec3 sp = -vViewPosition;
            vec3 sX = dFdx(sp), sY = dFdy(sp);
            vec2 dH = clamp(vec2(dFdx(gLum), dFdy(gLum)), -0.12, 0.12) * bumpK;
            vec3 R1 = cross(sY, normal), R2 = cross(normal, sX);
            float det = dot(sX, R1) * faceDirection;
            vec3 grad = sign(det) * (dH.x * R1 + dH.y * R2);
            normal = normalize(abs(det) * normal - grad);
          }
        }`
      );
  };
  return m;
}

/* The sea: a soft, sparkling layer over the photo's own water. */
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
        uDeep: { value: new THREE.Color(0x0a5f9e) },
        uShallow: { value: new THREE.Color(0x2fd6d0) },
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
        float h = w(p, vec2(0.8,0.6), 0.05, 1.3) + w(p, vec2(-0.4,0.9), 0.08, 1.9)*0.6 + w(p, vec2(0.2,-1.0), 0.17, 2.7)*0.3 + w(p, vec2(-0.9,-0.3), 0.33, 3.3)*0.15;
        vec3 n = normalize(vec3(
          cos(dot(p,vec2(0.8,0.6))*0.05+uTime*1.3)*0.04 + cos(dot(p,vec2(0.2,-1.0))*0.17+uTime*2.7)*0.05 + cos(dot(p,vec2(-0.9,-0.3))*0.33+uTime*3.3)*0.05,
          1.0,
          cos(dot(p,vec2(-0.4,0.9))*0.08+uTime*1.9)*0.05 + cos(dot(p,vec2(0.2,-1.0))*0.17+uTime*2.7)*0.04));
        vec3 v = normalize(cameraPosition - vWp);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        vec3 r = reflect(-uSun, n);
        float spec = pow(max(dot(r, v), 0.0), 120.0) * 2.5;
        vec3 col = mix(uShallow, uDeep, 0.35 + 0.65 * fres) + vec3(1.0, 0.95, 0.8) * spec;
        /* bright, painterly wave crests */
        float crest = smoothstep(1.15, 1.6, h + 0.25 * sin(p.x * 0.9 + uTime) * sin(p.y * 0.7 - uTime * 0.8));
        col = mix(col, vec3(0.85, 0.97, 1.0), crest * 0.55);
        float a = 0.45 + 0.4 * fres + spec + crest * 0.3;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.92));
        #include <fog_fragment>
      }`,
  });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(cx, y, cz);
  m.renderOrder = 2;
  return m;
}
