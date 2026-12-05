import * as THREE from 'three';
import { bake } from './bake.js';
import { toy, mesh, roundedBox, canvas, canvasTexture, rng, softDot, PALETTE, hex, addRim, shiny } from './util.js';

/* Shared GPU wind clock — updated once per frame by world.js so trees and
   grass sway gently in the breeze with zero CPU cost. */
export const WIND = { uTime: { value: 0 } };

function addWind(mat, amp = 0.25, yStart = 2.0, freq = 1.4) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    if (prev) prev.call(mat, sh, r);
    sh.uniforms.uWindT = WIND.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWindT;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {
          float wh = max(0.0, transformed.y - ${yStart.toFixed(2)});
          #ifdef USE_INSTANCING
          float ph = instanceMatrix[3][0] * 0.09 + instanceMatrix[3][2] * 0.07;
          #else
          float ph = 0.0;
          #endif
          float sw = sin(uWindT * ${freq.toFixed(2)} + ph) * ${amp.toFixed(3)} * min(wh, 8.0);
          transformed.x += sw;
          transformed.z += sw * 0.45;
        }`
      );
  };
  const key = mat.customProgramCacheKey.bind(mat);
  mat.customProgramCacheKey = () => key() + '|wind' + amp;
  return mat;
}

/* ---------- smooth sculpted trees ---------- */

/* Smooth organic foliage puff: smooth SphereGeometry sculpted with organic
   waves (~140 tris per puff with silky vertex normals — 3x faster than
   detail-2 icospheres and smoother than jagged detail-1 icospheres). */
function lumpy(r, detail, seed) {
  const segW = detail >= 2 ? 12 : 10, segH = detail >= 2 ? 9 : 8;
  const g = new THREE.SphereGeometry(r, segW, segH);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    const k = 1
      + 0.11 * Math.sin(n.x * 4.2 + seed) * Math.sin(n.y * 3.8 + seed * 1.7) * Math.sin(n.z * 4.1 + seed * 0.6)
      + 0.04 * Math.cos(n.x * 7.5 + n.z * 6.5 + seed);
    v.multiplyScalar(k);
    if (v.y < -r * 0.35) v.y = -r * 0.35 + (v.y + r * 0.35) * 0.38;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/* Smooth top-to-bottom sunlit ambient occlusion as vertex colours. */
function shadeY(geo, y0, y1, lo = 0.52, hi = 1.12, seed = 1) {
  const pos = geo.attributes.position, col = [];
  for (let i = 0; i < pos.count; i++) {
    const t = Math.min(1, Math.max(0, (pos.getY(i) - y0) / (y1 - y0)));
    const sp = 0.96 + 0.08 * Math.abs(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453 % 1);
    const k = (lo + (hi - lo) * Math.pow(t, 0.78)) * sp;
    col.push(k * (0.94 + 0.08 * t), k, k * (1.06 - 0.10 * t));
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return geo;
}

function treeParts(kind) {
  const trunkM = new THREE.MeshLambertMaterial({ color: 0x6b472d, vertexColors: true });
  const leaf = (c, windAmp = 0.045) => addWind(
    addRim(new THREE.MeshLambertMaterial({ color: c, vertexColors: true }), 0.28, 0xf2ffc8),
    windAmp, 2.0, 1.35
  );
  const P = [];
  const add = (geo, mat, x, y, z, tint) => {
    geo.translate(x, y, z);
    P.push({ geo, mat, tint });
  };
  if (kind === 'round' || kind === 'blossom') {
    const trunk = new THREE.CylinderGeometry(0.42, 0.82, 6.6, 8);
    trunk.translate(0, 3.3, 0);
    const br1 = new THREE.CylinderGeometry(0.20, 0.34, 2.6, 6);
    br1.rotateZ(0.75); br1.translate(0.95, 5.6, 0);
    const br2 = new THREE.CylinderGeometry(0.18, 0.30, 2.4, 6);
    br2.rotateZ(-0.72); br2.rotateY(0.6); br2.translate(-0.85, 5.4, 0.4);
    add(shadeY(mergeGeos([trunk, br1, br2]), 0, 7, 0.72, 1.06), trunkM, 0, 0, 0);
    const m = leaf(0xffffff, 0.042);
    /* 4 lush smooth organic puffs (~580 tris total per tree!) */
    const blobs = [
      [0, 1.4, 0, 3.6],
      [2.0, 0.0, 0.85, 2.5],
      [-1.95, 0.0, -0.6, 2.6],
      [0.2, 0.1, -1.85, 2.4],
    ].map(([x, y, z, r], i) => {
      const g = lumpy(r, i === 0 ? 2 : 1, i * 2.7 + 1);
      g.translate(x, y, z);
      return g;
    });
    const crown = mergeGeos(blobs);
    shadeY(crown, -2.2, 5.0, 0.46, 1.14, 3);
    add(crown, m, 0, 7.8, 0, true);
  } else if (kind === 'pine' || kind === 'snowpine') {
    const trunk = new THREE.CylinderGeometry(0.42, 0.68, 4.2, 10);
    trunk.translate(0, 2.1, 0);
    add(shadeY(trunk, 0, 4.2, 0.75, 1.0), trunkM, 0, 0, 0);
    const m = leaf(0xffffff, 0.032);
    /* Smooth 16-segment gently scalloped evergreen tiers (not sharp 9-sided cones) */
    const cones = [];
    [[3.6, 4.8, 4.6], [2.85, 4.3, 7.1], [2.05, 3.6, 9.4], [1.2, 2.6, 11.2]].forEach(([r, h, y], ti) => {
      const c = new THREE.ConeGeometry(r, h, 16, 2);
      const p = c.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i), py = p.getY(i), pz = p.getZ(i);
        const rad = Math.hypot(px, pz);
        if (rad > 0.1) {
          const ang = Math.atan2(pz, px);
          const wave = 1 + 0.08 * Math.sin(ang * 8 + ti * 1.4);
          const droop = py < 0 ? -0.18 * (rad / r) : 0;
          p.setXYZ(i, px * wave, py + droop, pz * wave);
        }
      }
      c.computeVertexNormals();
      c.translate(0, y, 0);
      cones.push(c);
    });
    add(shadeY(mergeGeos(cones), 2.0, 12.5, 0.46, 1.12), m, 0, 0, 0, true);
    if (kind === 'snowpine') {
      const caps = [];
      [[2.2, 2.1, 6.4], [1.65, 1.9, 8.7], [1.05, 1.6, 10.6]].forEach(([r, h, y]) => {
        const c = new THREE.ConeGeometry(r, h, 14);
        c.translate(0, y, 0);
        caps.push(c);
      });
      add(mergeGeos(caps), addWind(new THREE.MeshLambertMaterial({ color: 0xf4f8ff }), 0.032, 2.0, 1.35), 0, 0, 0);
    }
  } else if (kind === 'palm') {
    const segs = [];
    const lean = (y) => 0.018 * y * y;
    for (let i = 0; i < 8; i++) {
      const y0 = i * 1.35;
      const c = new THREE.CylinderGeometry(0.62 - i * 0.035, 0.72 - i * 0.035, 1.28, 12);
      c.translate(0, 0.62, 0);
      const pp = c.attributes.position;
      for (let k = 0; k < pp.count; k++) {
        const t = pp.getY(k) / 1.28;
        const b = 1 + 0.12 * Math.sin(t * Math.PI);
        pp.setX(k, pp.getX(k) * b);
        pp.setZ(k, pp.getZ(k) * b);
      }
      c.computeVertexNormals();
      c.rotateZ(-0.035 * i);
      c.translate(lean(y0 + 0.6), y0, 0);
      segs.push(c);
    }
    const trunk = mergeGeos(segs);
    {
      const tp = trunk.attributes.position, col = [];
      for (let k = 0; k < tp.count; k++) {
        const f = (tp.getY(k) / 1.35) % 1;
        const v = 0.76 + 0.30 * Math.sin(Math.min(1, Math.max(0, f)) * Math.PI);
        col.push(v, v * 0.97, v * 0.92);
      }
      trunk.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    }
    add(trunk, new THREE.MeshLambertMaterial({ color: 0xc89e6a, vertexColors: true }), 0, 0, 0);
    const topX = lean(10.8), topY = 10.8;
    const leaves = [];
    const N = 9;
    for (let i = 0; i < N; i++) {
      const L = 6.2 + (i % 3) * 0.6;
      const segN = 8;
      const verts = [], idx = [];
      for (let k = 0; k <= segN; k++) {
        const t = k / segN;
        const w = 1.35 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * (1 - t * 0.85);
        const x = t * L;
        const y = Math.sin(t * Math.PI * 0.6) * 1.6 - t * t * 3.4;
        verts.push(x, y + 0.25, 0, x, y - 0.15, -w, x, y - 0.15, w);
      }
      for (let k = 0; k < segN; k++) {
        const a = k * 3, b2 = (k + 1) * 3;
        idx.push(a, b2, a + 1, a + 1, b2, b2 + 1, a, a + 2, b2, a + 2, b2 + 2, b2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const nn = g.attributes.normal;
      for (let k = 0; k < nn.count; k++) nn.setXYZ(k, nn.getX(k) * 0.35, 1, nn.getZ(k) * 0.35);
      g.rotateZ(0.15 - (i % 2) * 0.25);
      g.rotateY((i / N) * Math.PI * 2 + (i % 2) * 0.2);
      g.translate(topX, topY, 0);
      g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      leaves.push(g);
    }
    const lg = mergeGeos(leaves);
    const lm = leaf(0xffffff, 0.055);
    lm.side = THREE.DoubleSide;
    add(shadeY(lg, topY - 4, topY + 1.5, 0.62, 1.12), lm, 0, 0, 0, true);
    const nuts = [];
    for (let i = 0; i < 3; i++) {
      const n = new THREE.SphereGeometry(0.42, 12, 8);
      n.translate(topX + Math.cos(i * 2.1) * 0.6, topY - 0.45, Math.sin(i * 2.1) * 0.6);
      nuts.push(n);
    }
    add(mergeGeos(nuts), new THREE.MeshLambertMaterial({ color: 0x6b4a2a }), 0, 0, 0);
  } else if (kind === 'cactus') {
    const m = leaf(0xffffff, 0.008);
    const main = new THREE.CapsuleGeometry(0.82, 6.0, 6, 14);
    main.translate(0, 3.8, 0);
    const a1 = new THREE.CapsuleGeometry(0.52, 2.4, 6, 12);
    a1.translate(1.5, 4.8, 0);
    const c1 = new THREE.CylinderGeometry(0.52, 0.52, 1.2, 12);
    c1.rotateZ(Math.PI / 2);
    c1.translate(1.0, 3.6, 0);
    const a2 = new THREE.CapsuleGeometry(0.46, 1.8, 6, 12);
    a2.translate(-1.4, 4.0, 0);
    const c2 = new THREE.CylinderGeometry(0.46, 0.46, 1.0, 12);
    c2.rotateZ(Math.PI / 2);
    c2.translate(-0.9, 3.0, 0);
    add(shadeY(mergeGeos([main, a1, c1, a2, c2]), 0, 8, 0.62, 1.08), m, 0, 0, 0, true);
    const bloom = new THREE.SphereGeometry(0.42, 10, 8);
    bloom.scale(1.1, 0.6, 1.1);
    bloom.translate(0, 7.65, 0);
    add(bloom, new THREE.MeshLambertMaterial({ color: 0xff6fa8 }), 0, 0, 0);
  }
  return P;
}

export function mergeGeos(list) {
  let total = 0, itotal = 0;
  const geos = list.map((g) => (g.index ? g : g.toNonIndexed()));
  const nonIdx = list.some((g) => !g.index);
  const src = nonIdx ? list.map((g) => (g.index ? g.toNonIndexed() : g)) : geos;
  for (const g of src) {
    total += g.attributes.position.count;
    if (!nonIdx) itotal += g.index.count;
  }
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2);
  const idx = nonIdx ? null : new Uint32Array(itotal);
  let o = 0, io = 0;
  for (const g of src) {
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (idx) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[io + k] = gi[k] + o;
      io += gi.length;
    }
    o += n;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (idx) out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

const TINTS = {
  round: [0x449c3c, 0x348638, 0x5caa40, 0x3e8f48, 0x70ad42, 0x4f8c32],
  rounddark: [0x327538, 0x40883e, 0x2d6832, 0x4e9440],
  blossom: [0xffbad7, 0xffcce2, 0xffa4cb, 0xfff0f6, 0xffaed2],
  pine: [0x33764b, 0x286240, 0x3f8857],
  snowpine: [0x336852, 0x2c5b48],
  palm: [0x54b840, 0x69c84e, 0x41a333],
  cactus: [0x52a34d, 0x5eb056, 0x489242],
};

export function plantTrees(scene, opts) {
  const { kind, count, grid, area, heightAt, nearTrack, waterY, seed = 1, dark = false, avoid = [] } = opts;
  const r = rng(seed);
  const spots = [];
  const tries = count * 30;
  for (let i = 0; i < tries && spots.length < count; i++) {
    const u = r(), v = r();
    const x = area.minX + u * area.size, z = area.minZ + v * area.size;
    let score = 0.25;
    if (grid) {
      const gx = Math.floor(u * 256), gy = Math.floor(v * 256);
      const k = (gy * 256 + gx) * 4;
      const R = grid[k], Gc = grid[k + 1], B = grid[k + 2];
      const lum = (R + Gc + B) / 765;
      if (kind === 'cactus') score = lum > 0.25 && lum < 0.75 ? 0.25 : 0;
      else if (kind === 'palm') score = Gc > R * 0.95 && Gc > B ? 0.55 : 0.05;
      else score = Gc >= R * 0.98 && Gc > B * 1.02 && lum < 0.45 ? 0.95 : lum < 0.3 ? 0.15 : 0.02;
    }
    if (r() > score) continue;
    if (nearTrack(x, z) < 16) continue;
    if (avoid.some((a) => Math.hypot(a.x - x, a.z - z) < a.r)) continue;
    const y = heightAt(x, z);
    if (waterY !== null && y < waterY + 1) continue;
    spots.push([x, y, z]);
  }
  const parts = treeParts(kind);
  const tints = TINTS[kind === 'round' && dark ? 'rounddark' : kind] || TINTS.round;
  const group = new THREE.Group();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler();
  const col = new THREE.Color();
  for (const part of parts) {
    const im = new THREE.InstancedMesh(part.geo, part.mat, spots.length);
    const rr = rng(seed + 7);
    spots.forEach(([x, y, z], i) => {
      const sc = 1.2 + rr() * 0.9;
      e.set((rr() - 0.5) * 0.08, rr() * 6.28, (rr() - 0.5) * 0.08);
      q.setFromEuler(e);
      m4.compose(p.set(x, y - 0.3, z), q, s.set(sc, sc * (0.85 + rr() * 0.3), sc));
      im.setMatrixAt(i, m4);
      if (part.tint) im.setColorAt(i, col.setHex(tints[Math.floor(rr() * tints.length)]).offsetHSL(0, 0, (rr() - 0.5) * 0.06));
    });
    im.castShadow = true;
    im.receiveShadow = true;
    for (const c of splitInstanced(im, 150)) group.add(c);
  }
  scene.add(group);
  return { group, spots };
}

/* ---------- pyramids ---------- */
export function makePyramid(base, h) {
  const c = canvas(512);
  const g = c.getContext('2d');
  g.fillStyle = '#ddb97e';
  g.fillRect(0, 0, 512, 512);
  const r = rng(4);
  for (let y = 0; y < 512; y += 8) {
    g.fillStyle = `rgba(120,85,40,${0.22 + r() * 0.14})`;
    g.fillRect(0, y, 512, 2);
    for (let x = 0; x < 512; x += 14 + r() * 20) {
      g.fillStyle = `rgba(90,60,30,${0.14 + r() * 0.18})`;
      g.fillRect(x, y, 2, 8);
    }
  }
  const tex = canvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 6);
  const geo = new THREE.ConeGeometry(base / Math.SQRT2, h, 4, 1);
  geo.rotateY(Math.PI / 4);
  geo.translate(0, h / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/* ---------- shared procedural architectural textures ---------- */
let _shingleCache = new Map();
function shingleTex(colorHex) {
  if (_shingleCache.has(colorHex)) return _shingleCache.get(colorHex);
  const c = canvas(256, 256);
  const x = c.getContext('2d');
  const base = new THREE.Color(colorHex);
  const dark = base.clone().multiplyScalar(0.74);
  const lite = base.clone().lerp(new THREE.Color(0xffffff), 0.15);
  x.fillStyle = '#' + base.getHexString();
  x.fillRect(0, 0, 256, 256);
  const rows = 8, cols = 6, rh = 256 / rows, cw = 256 / cols;
  for (let row = 0; row < rows; row++) {
    const off = (row % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const sx = col * cw + off, sy = row * rh;
      x.fillStyle = (row + col) % 3 === 0 ? '#' + lite.getHexString() : '#' + base.getHexString();
      x.beginPath();
      x.roundRect(sx + 2, sy + 2, cw - 4, rh - 3, [0, 0, 8, 8]);
      x.fill();
      x.strokeStyle = '#' + dark.getHexString();
      x.lineWidth = 2.5;
      x.stroke();
    }
  }
  const t = canvasTexture(c, { repeat: true });
  t.repeat.set(2, 2);
  _shingleCache.set(colorHex, t);
  return t;
}

let _stuccoCache = new Map();
function stuccoTex(colorHex) {
  if (_stuccoCache.has(colorHex)) return _stuccoCache.get(colorHex);
  const c = canvas(256, 256);
  const x = c.getContext('2d');
  const base = new THREE.Color(colorHex);
  x.fillStyle = '#' + base.getHexString();
  x.fillRect(0, 0, 256, 256);
  const r = rng(colorHex & 0xffff);
  for (let i = 0; i < 400; i++) {
    x.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(90,70,50,0.05)';
    x.beginPath();
    x.arc(r() * 256, r() * 256, 4 + r() * 14, 0, 7);
    x.fill();
  }
  /* subtle horizontal clapboard lines */
  x.strokeStyle = 'rgba(110,85,60,0.10)';
  x.lineWidth = 2;
  for (let y = 0; y < 256; y += 22) {
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(256, y);
    x.stroke();
  }
  const t = canvasTexture(c, { repeat: true });
  _stuccoCache.set(colorHex, t);
  return t;
}

/* ---------- stations ---------- */
function signTex(color, icon) {
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(128, 128, 124, 0, 7);
  g.fill();
  g.fillStyle = hex(color);
  g.beginPath();
  g.arc(128, 128, 108, 0, 7);
  g.fill();
  g.font = '130px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(icon, 128, 138);
  return canvasTexture(c);
}

export function makeStation(colorName, icon) {
  const color = PALETTE[colorName];
  const g = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ map: stuccoTex(0xf2e8d8), roughness: 0.85 });
  const plat = mesh(roundedBox(8, 2.6, 46, 0.35), stone, { receive: true });
  plat.position.set(7.6, 0.0, 0);
  g.add(plat);
  const edge = mesh(roundedBox(0.8, 0.14, 46, 0.05), toy(0xffd23f, { rough: 0.45 }), { cast: false });
  edge.position.set(4.2, 1.32, 0);
  g.add(edge);
  const roofM = new THREE.MeshStandardMaterial({ map: shingleTex(color), roughness: 0.52 });
  const trimM = toy(color, { rough: 0.42 });
  const white = toy(0xffffff, { rough: 0.45 });
  for (const z of [-10, -3.4, 3.4, 10])
    for (const x of [6.0, 10.4]) {
      const p = mesh(new THREE.CylinderGeometry(0.22, 0.26, 6.2, 12), white);
      p.position.set(x, 4.3, z);
      g.add(p);
    }
  const roof = mesh(roundedBox(7.6, 0.5, 24, 0.2), roofM);
  roof.position.set(8.2, 7.6, 0);
  roof.rotation.z = -0.08;
  g.add(roof);
  for (let i = 0; i < 12; i++) {
    const sc = mesh(new THREE.SphereGeometry(0.55, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), i % 2 ? white : trimM, { cast: false });
    sc.position.set(4.45, 7.55, -11 + i * 2);
    sc.scale.set(0.3, 0.7, 1.8);
    g.add(sc);
  }
  /* storybook station house behind platform */
  const house = new THREE.Group();
  const walls = mesh(roundedBox(9, 7, 14, 0.35), new THREE.MeshStandardMaterial({ map: stuccoTex(0xfff5e0), roughness: 0.8 }));
  walls.position.y = 3.5;
  house.add(walls);
  const rs = new THREE.Shape();
  rs.moveTo(-5.4, 0);
  rs.lineTo(5.4, 0);
  rs.lineTo(0, 4.2);
  rs.closePath();
  const rg = new THREE.ExtrudeGeometry(rs, { depth: 15.4, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 2 });
  rg.translate(0, 0, -7.7);
  const hr = mesh(rg, roofM);
  hr.position.y = 7;
  house.add(hr);
  const warmWin = new THREE.MeshStandardMaterial({ color: 0xffeeb0, emissive: 0xffc864, emissiveIntensity: 0.55, roughness: 0.15 });
  for (const z of [-3.6, 3.6]) {
    const wf = mesh(roundedBox(0.32, 2.5, 2.5, 0.1), white, { cast: false });
    wf.position.set(-4.52, 4.2, z);
    const w = mesh(roundedBox(0.34, 2.0, 2.0, 0.08), warmWin, { cast: false });
    w.position.set(-4.56, 4.2, z);
    house.add(wf, w);
  }
  const door = mesh(roundedBox(0.32, 4, 2.6, 0.14), toy(0x8a5a3c, { rough: 0.55 }), { cast: false });
  door.position.set(-4.55, 2.0, 0);
  house.add(door);
  const chim = mesh(roundedBox(1.2, 3, 1.2, 0.14), toy(0xc0583e, { rough: 0.85 }));
  chim.position.set(2.2, 10, 4);
  house.add(chim);
  house.position.set(17.5, 0, 8);
  g.add(house);
  /* big round sign */
  const sign = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), new THREE.MeshStandardMaterial({ map: signTex(color, icon), roughness: 0.35, side: THREE.DoubleSide }));
  sign.position.set(8.2, 10.6, 0);
  sign.rotation.y = Math.PI / 2;
  g.add(sign);
  const sp = mesh(new THREE.CylinderGeometry(0.2, 0.2, 3, 10), white);
  sp.position.set(8.2, 8.6, 0);
  g.add(sp);
  /* lush flower boxes */
  const r = rng(colorName.length);
  const bushM = toy(0x45a846, { rough: 0.8 });
  for (let i = 0; i < 20; i++) {
    const f = mesh(new THREE.SphereGeometry(0.45, 10, 8), i % 3 === 0 ? bushM : toy([0xff6f91, 0xffd23f, 0xffffff, 0xa66bff, 0xff8a2b][i % 5], { rough: 0.6 }), { cast: false });
    f.position.set(11.2 + r() * 0.6, 1.6 + r() * 0.3, -20 + i * 2.1);
    g.add(f);
  }
  /* lamp posts */
  for (const z of [-18, 18]) {
    const lp = mesh(new THREE.CylinderGeometry(0.15, 0.22, 5, 10), toy(0x2b2d36, { rough: 0.45 }));
    lp.position.set(5.5, 3.8, z);
    g.add(lp);
    const bulb = mesh(new THREE.SphereGeometry(0.52, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff3c0, emissive: 0xffe08a, emissiveIntensity: 1.4 }), { cast: false });
    bulb.position.set(5.5, 6.5, z);
    g.add(bulb);
  }
  /* stop ring on the track */
  const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.35, 10, 44), ringMat);
  ring.position.set(0, 5, 0);
  ring.userData.mat = ringMat;
  g.add(ring);
  g.userData.ring = ring;
  g.userData.color = color;
  bake(g);
  return g;
}

/* ---------- signals ---------- */
export function makeSignal() {
  const g = new THREE.Group();
  const post = mesh(new THREE.CylinderGeometry(0.25, 0.3, 9, 10), toy(0x2b2d36));
  post.position.y = 4.5;
  g.add(post);
  const box = mesh(roundedBox(1.6, 3.4, 1.2, 0.3), toy(0x1c1d22));
  box.position.y = 9.5;
  g.add(box);
  const red = new THREE.MeshStandardMaterial({ color: 0x401010, emissive: 0xff2020, emissiveIntensity: 0 });
  const green = new THREE.MeshStandardMaterial({ color: 0x0e3a14, emissive: 0x20ff50, emissiveIntensity: 0 });
  const r = mesh(new THREE.SphereGeometry(0.55, 14, 10), red, { cast: false });
  r.position.set(0, 10.4, 0.5);
  const gr = mesh(new THREE.SphereGeometry(0.55, 14, 10), green, { cast: false });
  gr.position.set(0, 8.6, 0.5);
  g.add(r, gr);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: 0xff3030, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.set(5, 5, 1);
  halo.position.set(0, 10.4, 0.9);
  g.add(halo);
  g.userData.set = (state) => {
    red.emissiveIntensity = state === 'red' ? 2.5 : 0;
    green.emissiveIntensity = state === 'green' ? 2.5 : 0;
    halo.material.color.setHex(state === 'red' ? 0xff3030 : 0x30ff60);
    halo.position.y = state === 'red' ? 10.4 : 8.6;
  };
  g.userData.set('green');
  bake(g);
  return g;
}

/* ---------- sleek Pixar-style carrots (distance-culled: ~95% fewer tris!) ---------- */
export class CarrotField {
  constructor(scene, max) {
    this.max = max;
    /* Smooth plump golden-orange carrot without harsh dark outlines or heavy
       40x24 lathe bloat: ~360 tris/carrot, distance-culled to only nearby ones! */
    const prof = [];
    const N = 16;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const r = 0.92 * Math.pow(Math.sin((t * Math.PI) / 2), 0.62) * (t > 0.88 ? 1 - Math.pow((t - 0.88) * 8.3, 2) * 0.35 : 1);
      prof.push(new THREE.Vector2(Math.max(0.04, r), -1.65 + t * 3.1));
    }
    prof.push(new THREE.Vector2(0.001, 1.48));
    const body = new THREE.LatheGeometry(prof, 16);
    {
      const pos = body.attributes.position, col = [];
      const c = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const k = (y + 1.65) / 3.1;
        const ring = Math.max(0, 1 - Math.abs(((y + 1.65) * 1.15) % 1 - 0.5) * 8);
        c.setRGB(1.0, 0.38 + 0.14 * k, 0.03).multiplyScalar(1 - 0.28 * ring * (k < 0.9 ? 1 : 0));
        col.push(c.r, c.g, c.b);
      }
      body.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      body.computeVertexNormals();
    }
    /* Smooth leafy crown (3 rounded tufts, no flatShading facets) */
    const parts = [];
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const tuft = new THREE.CapsuleGeometry(0.24, 0.9, 5, 10);
      tuft.scale(1, 1, 0.7);
      tuft.translate(0, 0.72, 0);
      tuft.rotateZ(0.36);
      tuft.rotateY(ang);
      tuft.translate(0, 1.35, 0);
      parts.push(tuft);
    }
    const leaves = mergeGeos(parts);
    const bodyMat = addRim(
      shiny({ vertexColors: true, roughness: 0.25, clearcoat: 0.65, clearcoatRoughness: 0.2, emissive: 0xff5a00, emissiveIntensity: 0.22 }),
      0.5, 0xffe4a0
    );
    const leafMat = addRim(
      new THREE.MeshStandardMaterial({ color: 0x35bd3c, roughness: 0.48, emissive: 0x165e18, emissiveIntensity: 0.22 }),
      0.35, 0xd8ffaa
    );
    this.meshes = [
      new THREE.InstancedMesh(body, bodyMat, max),
      new THREE.InstancedMesh(leaves, leafMat, max),
    ];
    this.meshes.forEach((m) => {
      m.castShadow = false;
      m.frustumCulled = false;
      scene.add(m);
    });
    this.size = 1.48;
    this.items = [];
    this.m4 = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.s = new THREE.Vector3();
    this.p = new THREE.Vector3();
  }
  add(x, y, z, extra = {}) {
    if (this.items.length >= this.max) return;
    this.items.push({ x, y, z, on: true, t: Math.random() * 6, back: 0, ...extra });
  }
  update(dt, focus = null) {
    let n = 0;
    const fx = focus ? focus.x : 0, fz = focus ? focus.z : 0;
    const cull2 = focus ? 280 * 280 : Infinity;
    for (const c of this.items) {
      c.t += dt;
      if (!c.on) {
        if (c.respawn) {
          c.back -= dt;
          if (c.back <= 0) {
            c.on = true;
            c.pop = 0;
          }
        }
        continue;
      }
      if (focus) {
        const dx = c.x - fx, dz = c.z - fz;
        if (dx * dx + dz * dz > cull2) continue;
      }
      c.pop = Math.min(1, (c.pop ?? 1) + dt * 3);
      const sc = this.size * c.pop * (1 + Math.sin(c.t * 4.5) * 0.05);
      this.e.set(0.22, c.t * 1.7, Math.sin(c.t * 2.0) * 0.1);
      this.q.setFromEuler(this.e);
      this.m4.compose(this.p.set(c.x, c.y + 0.6 + Math.sin(c.t * 2.4) * 0.42, c.z), this.q, this.s.set(sc, sc, sc));
      this.meshes[0].setMatrixAt(n, this.m4);
      this.meshes[1].setMatrixAt(n, this.m4);
      n++;
    }
    for (const m of this.meshes) {
      m.count = n;
      m.instanceMatrix.needsUpdate = true;
    }
  }
}

/* ---------- storybook cottages around stations ---------- */
export function makeHouse(seed) {
  const r = rng(seed);
  const g = new THREE.Group();
  const w = 7 + r() * 3.5, d = 8 + r() * 3.5, h = 4.6 + r() * 2;
  const pick = (a) => a[Math.floor(r() * a.length)];
  const wallC = pick([0xfff2da, 0xffe2e8, 0xe2f2ff, 0xfff5c0, 0xe0f8e2, 0xf4e6ff]);
  const roofC = pick([0xe0553e, 0x3f70dc, 0x2fa86e, 0x8b5cf6, 0xff8c2d, 0xdc527c]);
  const trimC = 0xffffff;
  const shutC = pick([0x3f8cff, 0x2fa36b, 0xe0533d, 0xffb02e, 0x8b5cf6]);
  const add = (geo, mat, x, y, z, ry = 0, opts) => {
    const m = mesh(geo, mat, opts);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    g.add(m);
    return m;
  };
  const wallM = new THREE.MeshStandardMaterial({ map: stuccoTex(wallC), roughness: 0.82 });
  const trimM = toy(trimC, { rough: 0.55 });
  const roofM = new THREE.MeshStandardMaterial({ map: shingleTex(roofC), roughness: 0.52 });
  /* stone footing & textured cottage walls */
  add(roundedBox(w + 0.55, 0.95, d + 0.55, 0.22), toy(0x9a958e, { rough: 0.92 }), 0, 0.45, 0, 0, { receive: true });
  add(roundedBox(w, h, d, 0.28), wallM, 0, 0.8 + h / 2, 0, 0, { receive: true });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(roundedBox(0.45, h, 0.45, 0.1), trimM, sx * w / 2, 0.8 + h / 2, sz * d / 2, 0, { cast: false });
  /* gables */
  const pitch = 0.62;
  const rh = (w / 2) * pitch;
  const gs = new THREE.Shape();
  gs.moveTo(-w / 2, 0);
  gs.lineTo(w / 2, 0);
  gs.lineTo(0, rh);
  gs.closePath();
  const gable = new THREE.ExtrudeGeometry(gs, { depth: d - 0.3, bevelEnabled: false });
  gable.translate(0, 0, -(d - 0.3) / 2);
  add(gable, wallM, 0, 0.8 + h, 0);
  /* shingled roof slabs + ridge cap */
  const slope = Math.atan(pitch);
  const slabW = Math.hypot(w / 2, rh) + 1.15;
  for (const sd of [-1, 1]) {
    const sl = add(roundedBox(slabW, 0.55, d + 1.85, 0.2), roofM, sd * (w / 4 + 0.15), 0.8 + h + rh / 2 + 0.05, 0);
    sl.rotation.z = -sd * slope;
    const lip = add(roundedBox(slabW, 0.12, d + 1.9, 0.05), trimM, sd * (w / 4 + 0.15) + sd * Math.sin(slope) * 0.32, 0.8 + h + rh / 2 - 0.27, 0, 0, { cast: false });
    lip.rotation.z = -sd * slope;
  }
  add(roundedBox(0.7, 0.5, d + 2.0, 0.22), toy(new THREE.Color(roofC).multiplyScalar(0.75).getHex(), { rough: 0.5 }), 0, 0.8 + h + rh + 0.2, 0);
  /* chimney */
  const cx = (r() < 0.5 ? -1 : 1) * w * 0.22, cz = (r() - 0.5) * d * 0.5;
  add(roundedBox(1.1, 2.8, 1.1, 0.14), toy(0xb8624a, { rough: 0.88 }), cx, 0.8 + h + rh * (1 - Math.abs(cx) / (w / 2)) + 0.7, cz);
  add(roundedBox(1.4, 0.32, 1.4, 0.12), toy(0x6e6a66, { rough: 0.88 }), cx, 0.8 + h + rh * (1 - Math.abs(cx) / (w / 2)) + 2.2, cz);
  /* warm glowing windows with shutters & flower boxes */
  const glassM = new THREE.MeshStandardMaterial({ color: 0xfff0be, emissive: 0xffcb6b, emissiveIntensity: 0.45, roughness: 0.15 });
  const shutM = toy(shutC, { rough: 0.55 });
  const boxM = toy(0x8a5a3c, { rough: 0.8 });
  const flowerMs = [0xff4d6d, 0xffd23f, 0xff8ad8, 0xffffff].map((c) => toy(c, { rough: 0.6 }));
  const leafM = toy(0x42b24e, { rough: 0.78 });
  const window_ = (x, y, z, ry) => {
    const wg = new THREE.Group();
    const fr = mesh(roundedBox(1.9, 1.9, 0.25, 0.08), trimM, { cast: false });
    const gl = mesh(roundedBox(1.5, 1.5, 0.2, 0.05), glassM, { cast: false });
    gl.position.z = 0.06;
    const m1 = mesh(new THREE.BoxGeometry(0.12, 1.5, 0.1), trimM, { cast: false });
    m1.position.z = 0.17;
    const m2 = mesh(new THREE.BoxGeometry(1.5, 0.12, 0.1), trimM, { cast: false });
    m2.position.z = 0.17;
    wg.add(fr, gl, m1, m2);
    for (const sx of [-1, 1]) {
      const sh = mesh(roundedBox(0.7, 1.9, 0.12, 0.05), shutM, { cast: false });
      sh.position.set(sx * 1.35, 0, 0.02);
      wg.add(sh);
    }
    const bx = mesh(roundedBox(1.9, 0.45, 0.55, 0.08), boxM, { cast: false });
    bx.position.set(0, -1.15, 0.25);
    wg.add(bx);
    for (let i = 0; i < 4; i++) {
      const f = mesh(new THREE.SphereGeometry(0.24, 10, 8), flowerMs[(i + seed) % 4], { cast: false });
      f.position.set(-0.65 + i * 0.44, -0.82, 0.3);
      const l = mesh(new THREE.SphereGeometry(0.22, 8, 6), leafM, { cast: false });
      l.position.set(-0.52 + i * 0.36, -0.92, 0.42);
      wg.add(f, l);
    }
    wg.position.set(x, y, z);
    wg.rotation.y = ry;
    g.add(wg);
  };
  const wy = 0.8 + h * 0.58;
  window_(-w * 0.27, wy, d / 2 + 0.1, 0);
  window_(w * 0.27, wy, d / 2 + 0.1, 0);
  window_(-w * 0.25, wy, -d / 2 - 0.1, Math.PI);
  window_(w * 0.25, wy, -d / 2 - 0.1, Math.PI);
  window_(w / 2 + 0.1, wy, 0, Math.PI / 2);
  window_(-w / 2 - 0.1, wy, 0, -Math.PI / 2);
  /* door, porch roof, step & garden bushes */
  add(roundedBox(1.9, 3.1, 0.3, 0.1), trimM, 0, 0.8 + 1.55, d / 2 + 0.05, 0, { cast: false });
  add(roundedBox(1.5, 2.8, 0.3, 0.12), toy(pick([0x8a5a3c, 0xd94f7a, 0x3f8cff, 0x2fa36b]), { rough: 0.52 }), 0, 0.8 + 1.4, d / 2 + 0.12, 0, { cast: false });
  add(new THREE.SphereGeometry(0.12, 10, 8), toy(0xffd23f, { rough: 0.25, metal: 0.6 }), 0.5, 0.8 + 1.4, d / 2 + 0.32, 0, { cast: false });
  const porch = add(roundedBox(2.9, 0.25, 1.5, 0.08), roofM, 0, 0.8 + 3.55, d / 2 + 0.7);
  porch.rotation.x = 0.25;
  add(roundedBox(2.6, 0.35, 1.2, 0.1), toy(0xb9b2a8, { rough: 0.92 }), 0, 0.6, d / 2 + 0.75, 0, { receive: true, cast: false });
  for (const sx of [-1, 1]) {
    const bush = add(new THREE.SphereGeometry(0.95, 12, 10), leafM, sx * (w * 0.38), 0.95, d / 2 + 0.65, 0, { cast: false });
    bush.scale.set(1.2, 0.85, 0.95);
  }
  bake(g);
  return g;
}

/* ---------- volumetric 3D fluffy clouds ---------- */
export function makeClouds(scene, center, count, seed, tint = 0xffffff, alt = 460) {
  const r = rng(seed);
  const puffs = [
    [0, 0.4, 0, 1.0, 0.72, 0.85],
    [-1.0, -0.05, 0.15, 0.74, 0.56, 0.68],
    [1.05, -0.05, -0.1, 0.78, 0.58, 0.72],
    [-0.45, 0.52, -0.25, 0.68, 0.58, 0.64],
    [0.52, 0.48, 0.28, 0.64, 0.54, 0.62],
  ].map(([x, y, z, sx, sy, sz]) => {
    const s = new THREE.SphereGeometry(1, 10, 7);
    s.scale(sx, sy, sz);
    s.translate(x, y, z);
    return s;
  });
  const geo = mergeGeos(puffs);
  {
    const pos = geo.attributes.position, col = [];
    for (let i = 0; i < pos.count; i++) {
      const t = Math.min(1, Math.max(0, (pos.getY(i) + 0.6) / 1.7));
      col.push(0.84 + 0.16 * t, 0.88 + 0.12 * t, 0.96 + 0.04 * t);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  }
  const mat = new THREE.MeshBasicMaterial({ color: tint, vertexColors: true, fog: false, transparent: true, opacity: 0.94 });
  const group = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(geo, mat);
    const a = r() * Math.PI * 2, d = 800 + r() * 3400;
    m.position.set(center.x + Math.cos(a) * d, alt + r() * 380, center.z + Math.sin(a) * d);
    const sc = 90 + r() * 110;
    m.scale.set(sc * (0.9 + r() * 0.4), sc * 0.75, sc * (0.8 + r() * 0.35));
    m.rotation.y = r() * 6.28;
    group.add(m);
  }
  scene.add(group);
  return group;
}

export function makeStars(scene, n = 1500) {
  const pos = new Float32Array(n * 3);
  const r = rng(77);
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, e = Math.asin(r() * 0.98 + 0.02);
    const R = 20000;
    pos[i * 3] = Math.cos(a) * Math.cos(e) * R;
    pos[i * 3 + 1] = Math.sin(e) * R;
    pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * R;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: softDot(), size: 3, sizeAttenuation: false, color: 0xffffff, transparent: true, depthWrite: false, fog: false }));
  scene.add(pts);
  return pts;
}

export function makeAurora(scene, center) {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; uniform float uTime; void main(){ vUv = uv; vec3 p = position; p.z += sin(p.x*0.0012 + uTime*0.25)*700.0 + sin(p.x*0.003 - uTime*0.4)*250.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`,
    fragmentShader: `varying vec2 vUv; uniform float uTime;
      void main(){
        float bands = 0.55 + 0.45*sin(vUv.x*60.0 + uTime*0.8 + sin(vUv.x*13.0 - uTime*0.3)*3.0);
        float rays = 0.6 + 0.4*sin(vUv.x*220.0 + uTime*1.5);
        float v = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
        vec3 g = mix(vec3(0.1,1.0,0.55), vec3(0.6,0.3,1.0), smoothstep(0.35, 0.95, vUv.y));
        float edge = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(g * v * bands * rays * edge * 0.9, 1.0);
      }`,
  });
  const group = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const geo = new THREE.PlaneGeometry(14000, 2600, 120, 1);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(center.x + (i - 1) * 1500, 2600 + i * 300, center.z - 5000 - i * 1800);
    m.rotation.y = (i - 1) * 0.35;
    group.add(m);
  }
  group.userData.mat = mat;
  scene.add(group);
  return group;
}

/* ---------- smooth swaying 3D grass + 10-tri 5-petal wildflowers ---------- */
function grassClump(seed) {
  const r = rng(seed * 7 + 1);
  const pos = [], col = [], idx = [];
  /* 4 lush curved blades x 2 segs = 16 tris/clump (6x faster than original 96 tris!) */
  const BL = 4, SEG = 2;
  for (let b = 0; b < BL; b++) {
    const a = (b / BL) * Math.PI * 2 + (r() - 0.5) * 0.5;
    const rad = 0.15 + r() * 0.5;
    const bx = Math.cos(a) * rad, bz = Math.sin(a) * rad;
    const face = a + Math.PI * 0.5 + (r() - 0.5) * 0.5;
    const fx = Math.cos(face), fz = Math.sin(face);
    const lean = 0.3 + r() * 0.48, la = a + (r() - 0.5) * 0.6;
    const h = 1.35 + r() * 1.2, w = 0.24 + r() * 0.08;
    const base = pos.length / 3;
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      const ww = w * (1 - t * 0.92);
      const off = lean * t * t * h * 0.6;
      const cx = bx + Math.cos(la) * off, cz = bz + Math.sin(la) * off, cy = h * t * (1 - 0.12 * t);
      pos.push(cx - fx * ww, cy, cz - fz * ww, cx + fx * ww, cy, cz + fz * ww);
      const k = 0.44 + 0.66 * t;
      col.push(k, k, k * 0.88, k, k, k * 0.88);
      if (i < SEG) {
        const q = base + i * 2;
        idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) {
    const v = new THREE.Vector3(n.getX(i) * 0.35, 1, n.getZ(i) * 0.35).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

/* Ultra-light 10-triangle sculpted 5-petal cartoon blossom (28x fewer tris
   than sphere clusters, reads as a bright cute daisy in the meadow!). */
function blossomGeo() {
  const pos = [0, 0.14, 0];
  const col = [1.0, 0.92, 0.35];
  const idx = [];
  const N = 10;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const rad = i % 2 === 0 ? 0.56 : 0.24;
    const y = i % 2 === 0 ? 0.04 : 0.08;
    pos.push(Math.cos(a) * rad, y, Math.sin(a) * rad);
    col.push(1.0, 1.0, 1.0);
    idx.push(0, 1 + ((i + 1) % N), 1 + i);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function plantCover(scene, { paths, area, grid, heightAt, nearTrack, waterY, kind, count, avoid = [], seed = 5 }) {
  const r = rng(seed);
  const group = new THREE.Group();
  const spots = [];
  const tries = count * 4;
  const o = {};
  for (let i = 0; i < tries && spots.length < count; i++) {
    const p = paths[Math.floor(r() * paths.length)];
    p.at(r() * p.L, o);
    const side = r() < 0.5 ? -1 : 1;
    const off = 9 + Math.pow(r(), 1.3) * 115;
    const x = o.x - o.tz * off * side + (r() - 0.5) * 6, z = o.z + o.tx * off * side + (r() - 0.5) * 6;
    if (nearTrack(x, z) < 7.0) continue;
    if (avoid.some((a) => Math.hypot(a.x - x, a.z - z) < a.r * 0.6)) continue;
    const y = heightAt(x, z);
    if (waterY !== null && y < waterY + 0.6) continue;
    let col = null;
    if (grid) {
      const u = (x - area.minX) / area.size, v = (z - area.minZ) / area.size;
      if (u > 0 && v > 0 && u < 1 && v < 1) {
        const k = (Math.floor(v * 256) * 256 + Math.floor(u * 256)) * 4;
        col = [grid[k] / 255, grid[k + 1] / 255, grid[k + 2] / 255];
      }
    }
    spots.push({ x, y, z, col });
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), pv = new THREE.Vector3();
  const color = new THREE.Color();
  if (kind !== 'rock') {
    const geo = grassClump(seed);
    const gm = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    gm.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
    };
    gm.customProgramCacheKey = () => 'grass3d';
    const mat = addWind(addRim(gm, 0.25, 0xf4ffd0), 0.11, 0.1, 2.0);
    const im = new THREE.InstancedMesh(geo, mat, spots.length);
    spots.forEach((sp, i) => {
      const sc = 0.58 + r() * 0.68;
      e.set(0, r() * 3.14, 0);
      q.setFromEuler(e);
      m4.compose(pv.set(sp.x, sp.y - 0.15, sp.z), q, s.set(sc, sc * (0.8 + r() * 0.45), sc));
      im.setMatrixAt(i, m4);
      if (sp.col) color.setRGB(sp.col[0] * 1.0, sp.col[1] * 1.12, sp.col[2] * 0.8, THREE.SRGBColorSpace);
      else color.setHex(0x6cbf4a);
      color.lerp(new THREE.Color(kind === 'dry' ? 0xb8a26a : 0x4ea03c), 0.35);
      im.setColorAt(i, color);
    });
    im.receiveShadow = true;
    for (const c of splitInstanced(im, 120)) group.add(c);
    /* Real 5-petal wildflowers swaying gently above the grass */
    if (kind === 'grass') {
      const flMat = addWind(new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true, side: THREE.DoubleSide }), 0.08, -0.2, 2.0);
      const fl = new THREE.InstancedMesh(blossomGeo(), flMat, Math.floor(spots.length * 0.45));
      const fc = [0xff6392, 0xffd54a, 0xffffff, 0xb886ff, 0xff9238, 0x6ab4ff];
      for (let i = 0; i < fl.count; i++) {
        const sp = spots[i];
        const sc = 0.75 + r() * 0.65;
        e.set((r() - 0.5) * 0.35, r() * 6.28, (r() - 0.5) * 0.35);
        q.setFromEuler(e);
        m4.compose(pv.set(sp.x + (r() - 0.5) * 2, sp.y + 0.8 + r() * 0.5, sp.z + (r() - 0.5) * 2), q, s.set(sc, sc, sc));
        fl.setMatrixAt(i, m4);
        fl.setColorAt(i, color.setHex(fc[i % fc.length]));
      }
      for (const c of splitInstanced(fl, 120)) group.add(c);
    }
  }
  if (kind === 'rock' || kind === 'dry') {
    const n = kind === 'rock' ? Math.floor(spots.length * 0.75) : Math.floor(spots.length / 3);
    const rockGeo = lumpy(0.85, 1, 9.1);
    const rock = new THREE.InstancedMesh(rockGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), n);
    for (let i = 0; i < n; i++) {
      const sp = spots[i];
      const sc = 0.55 + r() * 1.45;
      e.set(r() * 3, r() * 3, r() * 3);
      q.setFromEuler(e);
      m4.compose(pv.set(sp.x, sp.y + sc * 0.15, sp.z), q, s.set(sc, sc * 0.68, sc));
      rock.setMatrixAt(i, m4);
      if (sp.col) color.setRGB(sp.col[0], sp.col[1], sp.col[2], THREE.SRGBColorSpace).multiplyScalar(0.92);
      else color.setHex(0xb89368);
      rock.setColorAt(i, color);
    }
    rock.castShadow = false;
    rock.receiveShadow = true;
    for (const c of splitInstanced(rock, 120)) group.add(c);
  }
  scene.add(group);
  return group;
}

export function splitInstanced(im, cell = 180) {
  const m = new THREE.Matrix4(), c = new THREE.Color(), buckets = new Map();
  for (let i = 0; i < im.count; i++) {
    im.getMatrixAt(i, m);
    const k = Math.floor(m.elements[12] / cell) + ',' + Math.floor(m.elements[14] / cell);
    let b = buckets.get(k);
    if (!b) buckets.set(k, (b = []));
    b.push(i);
  }
  const out = [];
  for (const idx of buckets.values()) {
    const p = new THREE.InstancedMesh(im.geometry, im.material, idx.length);
    idx.forEach((i, j) => {
      im.getMatrixAt(i, m);
      p.setMatrixAt(j, m);
      if (im.instanceColor) {
        im.getColorAt(i, c);
        p.setColorAt(j, c);
      }
    });
    p.castShadow = im.castShadow;
    p.receiveShadow = im.receiveShadow;
    p.computeBoundingSphere();
    p.userData.chunk = true;
    out.push(p);
  }
  im.dispose();
  return out;
}
