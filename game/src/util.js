import * as THREE from 'three';

/* Small shared helpers: seeded randomness, easing, canvas textures and a
   rounded box, which most of the toy-like models are built from. */

export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const easeOutBack = (t) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/* Cheap value noise for procedural textures and fallback terrain. */
export function noise2(seed = 1) {
  const r = rng(seed);
  const p = new Uint8Array(512);
  const perm = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const g = new Float32Array(256);
  for (let i = 0; i < 256; i++) g[i] = r() * 2 - 1;
  const f = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const a = g[p[(xi & 255) + p[yi & 255]]];
    const b = g[p[((xi + 1) & 255) + p[yi & 255]]];
    const c = g[p[(xi & 255) + p[(yi + 1) & 255]]];
    const d = g[p[((xi + 1) & 255) + p[(yi + 1) & 255]]];
    const u = f(xf), v = f(yf);
    return lerp(lerp(a, b, u), lerp(c, d, u), v);
  };
}

export function fbm(n, x, y, oct = 4) {
  let a = 0.5, s = 0, f = 1;
  for (let i = 0; i < oct; i++) {
    s += a * n(x * f, y * f);
    f *= 2.03;
    a *= 0.5;
  }
  return s;
}

export function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function canvasTexture(c, { repeat = false, srgb = true, aniso = 4 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  return t;
}

/* A soft round dot: used by steam, sparkles and glows. */
let _soft;
export function softDot() {
  if (_soft) return _soft;
  const c = canvas(128);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.35, 'rgba(255,255,255,0.75)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  _soft = canvasTexture(c, { srgb: false });
  return _soft;
}

/* A rounded box, centred on the origin. */
export function roundedBox(w, h, d, r = 0.2, seg = 3) {
  r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
  const shape = new THREE.Shape();
  const x = -w / 2 + r, y = -h / 2 + r, iw = w - 2 * r, ih = h - 2 * r;
  shape.moveTo(x, y - r);
  shape.lineTo(x + iw, y - r);
  shape.quadraticCurveTo(x + iw + r, y - r, x + iw + r, y);
  shape.lineTo(x + iw + r, y + ih);
  shape.quadraticCurveTo(x + iw + r, y + ih + r, x + iw, y + ih + r);
  shape.lineTo(x, y + ih + r);
  shape.quadraticCurveTo(x - r, y + ih + r, x - r, y + ih);
  shape.lineTo(x - r, y);
  shape.quadraticCurveTo(x - r, y - r, x, y - r);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: d - 2 * r,
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r * 0.98,
    bevelSegments: seg,
    curveSegments: seg + 1,
  });
  geo.translate(0, 0, -(d - 2 * r) / 2);
  geo.computeVertexNormals();
  return geo;
}

/* Graphics tier. On the TV box (and weak phones) the shiny extras
   (clearcoat, velvet sheen) cost more than they show, so "lite" swaps
   them for the plain standard material: same colours, far cheaper. */
export const GFX = { lite: false };
export function shiny(params) {
  if (!GFX.lite) return new THREE.MeshPhysicalMaterial(params);
  const p = { ...params };
  for (const k of ['sheen', 'sheenRoughness', 'sheenColor', 'clearcoat', 'clearcoatRoughness']) delete p[k];
  return new THREE.MeshStandardMaterial(p);
}

const matCache = new Map();
/* Toy-plastic material, shared by colour. */
export function toy(color, { rough = 0.42, metal = 0, emissive = 0, flat = false } = {}) {
  const key = `${color}|${rough}|${metal}|${emissive}|${flat}`;
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness: rough,
      metalness: metal,
      flatShading: flat,
      emissive: emissive ? color : 0x000000,
      emissiveIntensity: emissive,
    });
    matCache.set(key, m);
  }
  return m;
}

/* A cartoon rim light: a soft, bright edge on the side away from the
   viewer, the way hand-made game characters pop off the background. */
export function addRim(m, strength = 0.5, tint = 0xffffff) {
  const prev = m.onBeforeCompile;
  const col = new THREE.Color(tint);
  m.onBeforeCompile = (sh, r) => {
    if (prev) prev.call(m, sh, r);
    sh.uniforms.rimColor = { value: col };
    sh.uniforms.rimK = { value: strength };
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 rimColor;\nuniform float rimK;')
      .replace(
        '#include <opaque_fragment>',
        `{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
           float rimA = smoothstep(0.45, 1.0, fr) * rimK;
           outgoingLight += (diffuseColor.rgb * 0.7 + rimColor * 0.3) * rimA; }
        #include <opaque_fragment>`
      );
  };
  const key = m.customProgramCacheKey.bind(m);
  m.customProgramCacheKey = () => key() + '|rim' + strength;
  return m;
}

export function mesh(geo, mat, { cast = true, receive = false } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

export const PALETTE = {
  red: 0xff4d5e,
  blue: 0x3f8cff,
  yellow: 0xffc928,
  green: 0x3fcf6e,
  purple: 0xa66bff,
  orange: 0xff8a2b,
  pink: 0xff7ac3,
  teal: 0x22c7c7,
};
export const STATION_COLORS = ['red', 'blue', 'yellow', 'green', 'purple'];
export const STATION_ICONS = ['🍓', '🫐', '🌻', '🍀', '🍇'];

export function hex(c) {
  return '#' + c.toString(16).padStart(6, '0');
}

export function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
