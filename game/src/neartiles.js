import * as THREE from 'three';
import { lonLatToPx } from './geo.js';

/* Sharp ground near the train.

   The whole place is draped in zoom-17 satellite photos (about a metre per
   pixel at our latitudes): lovely from the air, soft up close. Around the
   train we stream zoom-19 tiles too (about 25 cm per pixel, 16x the
   detail) into a small ring of 8 x 8 tile slots. A tile lives in slot
   (x mod 8, y mod 8), so moving on only replaces the tiles that fall out
   behind; nothing is ever redrawn. The ground shader uses the sharp photo
   wherever its tile is loaded and fades back to the base photo elsewhere.

   Some places have no zoom-19 photo; those tiles are filled from zoom 18,
   or left to the base photo. */

const SLOTS = 8;
const TILE = 256;
const DZ = 19;
const SAT = (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;

export class NearTiles {
  constructor(renderer, area) {
    this.R = renderer;
    this.area = area;
    /* world metres -> zoom-19 tile coordinates (the area's frame is linear in
       mercator pixels, so this is exact for the whole place) */
    const k = 2 ** (DZ - area.z);
    this.k = k;
    this.mpp = area.mpp; /* metres per area pixel */
    this.cx = area.cx;
    this.cy = area.cy;
    const c = document.createElement('canvas');
    c.width = c.height = SLOTS * TILE;
    const g = c.getContext('2d');
    g.fillStyle = '#6a7a5a';
    g.fillRect(0, 0, c.width, c.height);
    this.tex = new THREE.CanvasTexture(c);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.flipY = false;
    this.tex.wrapS = this.tex.wrapT = THREE.RepeatWrapping;
    this.tex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
    this.tex.minFilter = THREE.LinearMipmapLinearFilter;
    renderer.initTexture(this.tex);
    /* which tile each slot holds (-1: none); read by the ground shader */
    this.slots = Array.from({ length: SLOTS * SLOTS }, () => new THREE.Vector2(-1e6, -1e6));
    this.want = new Map(); /* "x,y" -> {x, y} */
    this.loading = new Set();
    this.queue = [];
    /* Tile numbers are ~10^5: too big for the GPU's 32-bit floats to find a
       pixel inside a tile. The shader works relative to a base tile (a
       multiple of 8, so slot numbers come out the same). */
    const ox = (this.cx * k) / TILE, oy = (this.cy * k) / TILE;
    this.bx = Math.floor(ox / 8) * 8;
    this.by = Math.floor(oy / 8) * 8;
    this.ox = ox;
    this.oy = oy;
    this.uniforms = {
      nearMap: { value: this.tex },
      nearSlots: { value: this.slots },
      nearOrigin: { value: new THREE.Vector2(ox - this.bx, oy - this.by) },
      nearScale: { value: 1 / ((this.mpp * TILE) / k) },
      nearCenter: { value: new THREE.Vector2(0, 0) },
      nearHalf: { value: 3.2 },
      nearOn: { value: 0 },
    };
    this.t = 0;
    this.alive = true;
    this.uploads = 0;
  }

  /* World x,z -> fractional zoom-19 tile coordinates. */
  tileAt(x, z) {
    const s = this.uniforms.nearScale.value;
    return { x: this.ox + x * s, y: this.oy + z * s };
  }

  /* Call every frame with the point the camera cares about. */
  update(dt, x, z) {
    this.t -= dt;
    if (this.t > 0) return;
    this.t = 0.2;
    const p = this.tileAt(x, z);
    const ctx = Math.floor(p.x), cty = Math.floor(p.y);
    /* the window: 8 x 8 tiles around the focus, keeping slots unique */
    const x0 = ctx - SLOTS / 2 + (p.x - ctx < 0.5 ? 0 : 1), y0 = cty - SLOTS / 2 + (p.y - cty < 0.5 ? 0 : 1);
    this.uniforms.nearCenter.value.set(x0 + SLOTS / 2 - this.bx, y0 + SLOTS / 2 - this.by);
    const want = [];
    for (let j = 0; j < SLOTS; j++)
      for (let i = 0; i < SLOTS; i++) want.push({ x: x0 + i, y: y0 + j, d: Math.hypot(x0 + i + 0.5 - p.x, y0 + j + 0.5 - p.y) });
    want.sort((a, b) => a.d - b.d);
    this.queue = want.filter((w) => {
      return !this.has(w.x, w.y) && !this.loading.has(w.x + ',' + w.y);
    });
    this.x0 = x0;
    this.y0 = y0;
    while (this.loading.size < 6 && this.queue.length) this.fetch(this.queue.shift());
  }

  has(x, y) {
    const sl = this.slots[this.slotIndex(x, y)];
    return sl.x === x - this.bx && sl.y === y - this.by;
  }

  slotIndex(x, y) {
    return (((y % SLOTS) + SLOTS) % SLOTS) * SLOTS + (((x % SLOTS) + SLOTS) % SLOTS);
  }

  inWindow(x, y) {
    return x >= this.x0 && x < this.x0 + SLOTS && y >= this.y0 && y < this.y0 + SLOTS;
  }

  async fetch(w) {
    const key = w.x + ',' + w.y;
    if (this.loading.has(key) || this.has(w.x, w.y)) {
      if (this.queue.length) this.fetch(this.queue.shift());
      return;
    }
    this.loading.add(key);
    let img = await load(SAT(DZ, w.x, w.y));
    let sub = null;
    if (img && blank(img)) img = null;
    if (!img) {
      /* no zoom-19 photo here: use a quarter of the zoom-18 tile */
      const p = await load(SAT(DZ - 1, w.x >> 1, w.y >> 1));
      if (p && !blank(p)) {
        img = p;
        sub = { sx: (w.x & 1) * 128, sy: (w.y & 1) * 128 };
      }
    }
    this.loading.delete(key);
    if (!this.alive || !img || !this.inWindow(w.x, w.y)) {
      if (this.alive && this.queue.length) this.fetch(this.queue.shift());
      return;
    }
    this.put(w, img, sub);
    if (this.queue.length) this.fetch(this.queue.shift());
  }

  put(w, img, sub) {
    let src = img;
    if (sub || img.width !== TILE) {
      const c = document.createElement('canvas');
      c.width = c.height = TILE;
      const g = c.getContext('2d');
      if (sub) g.drawImage(img, sub.sx, sub.sy, 128, 128, 0, 0, TILE, TILE);
      else g.drawImage(img, 0, 0, TILE, TILE);
      src = c;
    }
    const si = this.slotIndex(w.x, w.y);
    const st = new THREE.Texture(src);
    st.flipY = false;
    const pos = new THREE.Vector2(((w.x % SLOTS) + SLOTS) % SLOTS * TILE, ((w.y % SLOTS) + SLOTS) % SLOTS * TILE);
    try {
      this.R.copyTextureToTexture(st, this.tex, null, pos);
      this.slots[si].set(w.x - this.bx, w.y - this.by);
      this.uniforms.nearOn.value = 1;
      this.uploads++;
    } catch (e) {
      /* a device that can't do it just keeps the base photo */
    }
  }

  dispose() {
    this.alive = false;
    this.tex.dispose();
  }
}

/* GLSL for the ground shader: returns the sharp colour (rgb, linear) and
   how much to use it (a). */
export const NEAR_GLSL = `
uniform sampler2D nearMap;
uniform vec2 nearSlots[64];
uniform vec2 nearOrigin;
uniform float nearScale;
uniform vec2 nearCenter;
uniform float nearHalf;
uniform float nearOn;
vec4 nearSample(vec3 wp) {
  if (nearOn < 0.5) return vec4(0.0);
  vec2 t = nearOrigin + wp.xz * nearScale;
  vec2 tile = floor(t);
  vec2 rel = abs(t - nearCenter);
  float edge = 1.0 - smoothstep(nearHalf - 0.9, nearHalf + 0.6, max(rel.x, rel.y));
  if (edge <= 0.0) return vec4(0.0);
  vec2 sl = mod(tile, 8.0);
  int si = int(sl.y) * 8 + int(sl.x);
  vec2 have = nearSlots[si];
  if (abs(have.x - tile.x) > 0.5 || abs(have.y - tile.y) > 0.5) return vec4(0.0);
  vec2 uv = mod(t, 8.0) / 8.0;
  vec2 g = t / 8.0;
  vec3 c = textureGrad(nearMap, uv, dFdx(g), dFdy(g)).rgb;
  return vec4(c, edge);
}
`;

const imgs = new Map();
function load(url) {
  if (imgs.has(url)) return imgs.get(url);
  const p = new Promise((res) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    const to = setTimeout(() => res(null), 12000);
    im.onload = () => { clearTimeout(to); res(im); };
    im.onerror = () => { clearTimeout(to); res(null); };
    im.src = url;
  });
  imgs.set(url, p);
  if (imgs.size > 400) imgs.delete(imgs.keys().next().value);
  p.then((v) => { if (!v) imgs.delete(url); });
  return p;
}

/* Esri's "map data not yet available" tile: flat grey. */
let probe = null;
function blank(img) {
  try {
    if (!probe) {
      probe = document.createElement('canvas');
      probe.width = probe.height = 8;
    }
    const g = probe.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, 8, 8);
    const d = g.getImageData(0, 0, 8, 8).data;
    let mn = 255, mx = 0;
    for (let i = 0; i < d.length; i += 4) {
      const v = (d[i] + d[i + 1] + d[i + 2]) / 3;
      mn = Math.min(mn, v);
      mx = Math.max(mx, v);
    }
    return mx - mn < 10;
  } catch (e) {
    return false;
  }
}
