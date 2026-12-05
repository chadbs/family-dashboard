import * as THREE from 'three';
import { rng, smooth, canvas, canvasTexture, noise2, fbm } from './util.js';
import { splitInstanced } from './scenery.js';

/* Track geometry is a "path": evenly spaced samples (every DS metres) with
   position, height and heading. The network is one closed main loop plus
   branches that leave it and rejoin it further on. */

export const DS = 2;
/* Three parallel tracks, this far apart (centre to centre). */
export const LANE_W = 5.4;
export const LANES = [LANE_W, 0, -LANE_W]; /* lateral offset (left +) of lanes 0 (left), 1, 2 (right) */

export const GAUGE = 3.0;

export class Path {
  constructor(xs, zs, closed) {
    this.closed = closed;
    this.n = xs.length;
    this.x = Float32Array.from(xs);
    this.z = Float32Array.from(zs);
    this.y = new Float32Array(this.n);
    this.tx = new Float32Array(this.n);
    this.tz = new Float32Array(this.n);
    this.L = closed ? this.n * DS : (this.n - 1) * DS;
    for (let i = 0; i < this.n; i++) {
      const a = this.idx(i - 1), b = this.idx(i + 1);
      let dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a];
      const l = Math.hypot(dx, dz) || 1;
      this.tx[i] = dx / l;
      this.tz[i] = dz / l;
    }
  }
  idx(i) {
    if (this.closed) return ((i % this.n) + this.n) % this.n;
    return Math.max(0, Math.min(this.n - 1, i));
  }
  wrap(s) {
    if (!this.closed) return Math.max(0, Math.min(this.L, s));
    return ((s % this.L) + this.L) % this.L;
  }
  /* Interpolated sample at arc length s. */
  at(s, out = {}) {
    s = this.wrap(s);
    const f = s / DS;
    const i = Math.floor(f), t = f - i;
    const a = this.idx(i), b = this.idx(i + 1);
    out.x = this.x[a] + (this.x[b] - this.x[a]) * t;
    out.y = this.y[a] + (this.y[b] - this.y[a]) * t;
    out.z = this.z[a] + (this.z[b] - this.z[a]) * t;
    let tx = this.tx[a] + (this.tx[b] - this.tx[a]) * t;
    let tz = this.tz[a] + (this.tz[b] - this.tz[a]) * t;
    const l = Math.hypot(tx, tz) || 1;
    out.tx = tx / l;
    out.tz = tz / l;
    out.grade = (this.y[b] - this.y[a]) / DS;
    return out;
  }
  /* Curvature (radians per metre) around s, for picking straight bits. */
  curvature(s, span = 30) {
    const a = this.at(s - span), b = this.at(s + span);
    const d = Math.atan2(a.tx * b.tz - a.tz * b.tx, a.tx * b.tx + a.tz * b.tz);
    return Math.abs(d) / (2 * span);
  }
  /* Curvature with sign: >0 turning right. */
  turn(s, span = 25) {
    const a = this.at(s - span), b = this.at(s + span);
    return Math.atan2(a.tx * b.tz - a.tz * b.tx, a.tx * b.tx + a.tz * b.tz) / (2 * span);
  }
}

/* Resample a polyline to even DS spacing. */
function resample(pts, closed) {
  const xs = [], zs = [];
  const seg = [];
  let total = 0;
  const m = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < m; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const l = Math.hypot(b.x - a.x, b.z - a.z);
    seg.push(l);
    total += l;
  }
  const n = closed ? Math.round(total / DS) : Math.round(total / DS) + 1;
  const step = closed ? total / n : total / (n - 1);
  let si = 0, acc = 0;
  for (let k = 0; k < n; k++) {
    const target = k * step;
    while (si < seg.length - 1 && acc + seg[si] < target) {
      acc += seg[si];
      si++;
    }
    const a = pts[si], b = pts[(si + 1) % pts.length];
    const t = seg[si] ? (target - acc) / seg[si] : 0;
    xs.push(a.x + (b.x - a.x) * t);
    zs.push(a.z + (b.z - a.z) * t);
  }
  return { xs, zs };
}

function gaussianSmooth(arr, sigma, closed) {
  const n = arr.length;
  const r = Math.ceil(sigma * 2.5);
  const w = [];
  let ws = 0;
  for (let k = -r; k <= r; k++) {
    const v = Math.exp(-(k * k) / (2 * sigma * sigma));
    w.push(v);
    ws += v;
  }
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0, tw = 0;
    for (let k = -r; k <= r; k++) {
      let j = i + k;
      if (closed) j = ((j % n) + n) % n;
      else if (j < 0 || j >= n) continue;
      s += arr[j] * w[k + r];
      tw += w[k + r];
    }
    out[i] = s / tw;
  }
  return out;
}

function limitGrade(y, maxGrade, closed) {
  const n = y.length, d = maxGrade * DS;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 1; i < n + (closed ? n : 0); i++) {
      const a = (i - 1) % n, b = i % n;
      if (y[b] > y[a] + d) y[b] = y[a] + d;
      if (y[b] < y[a] - d) y[b] = y[a] - d;
    }
    for (let i = n - 2 + (closed ? n : 0); i >= 0; i--) {
      const a = (i + 1) % n, b = i % n;
      if (y[b] > y[a] + d) y[b] = y[a] + d;
      if (y[b] < y[a] - d) y[b] = y[a] - d;
    }
  }
}

export function buildNetwork(level, groundRaw, waterY, area) {
  const L = level.loop;
  const r = rng(L.seed);
  const p1 = r() * 6.28, p2 = r() * 6.28, p3 = r() * 6.28;
  const a = (L.rot * Math.PI) / 180;
  const ctrl = [];
  const N = 18;
  for (let i = 0; i < N; i++) {
    const th = (i / N) * Math.PI * 2;
    const k = 1 + L.wob * (0.55 * Math.sin(2 * th + p1) + 0.3 * Math.sin(3 * th + p2) + 0.15 * Math.sin(5 * th + p3));
    const mx = Math.cos(th) * L.rx * k, my = Math.sin(th) * L.rz * k;
    const rx = mx * Math.cos(a) - my * Math.sin(a);
    const ry = mx * Math.sin(a) + my * Math.cos(a);
    ctrl.push(new THREE.Vector3(L.dx + rx, 0, L.dz - ry));
  }
  /* Keep the whole loop (and its branches) inside the detailed photo. */
  if (area) {
    const m = 320;
    let k = 1;
    for (const p of ctrl) {
      const dx = p.x - L.dx, dz = p.z - L.dz;
      const lim = (v, d, lo, hi) => (d > 0 ? (hi - v) / d : d < 0 ? (lo - v) / d : Infinity);
      k = Math.min(k, lim(L.dx, dx, area.minX + m, area.minX + area.size - m), lim(L.dz, dz, area.minZ + m, area.minZ + area.size - m));
    }
    if (k < 1) for (const p of ctrl) { p.x = L.dx + (p.x - L.dx) * k; p.z = L.dz + (p.z - L.dz) * k; }
  }
  const curve = new THREE.CatmullRomCurve3(ctrl, true, 'centripetal', 0.5);
  const dense = curve.getSpacedPoints(Math.round(curve.getLength() / 1));
  dense.pop();
  /* Counter-clockwise on the map: the inside of the loop is on the left. */
  const { xs, zs } = resample(dense, true);
  const main = new Path(xs, zs, true);
  profile(main, groundRaw, waterY, true);

  const branches = [];
  for (const b of level.branches || []) {
    const sA = main.L * b.at, sB = main.L * (b.at + b.len);
    const pts = [];
    const o = {};
    for (let s = sA; s <= sB; s += 1) {
      const t = (s - sA) / (sB - sA);
      const bump = smooth(0, 0.28, t) * smooth(1, 0.72, t);
      main.at(s, o);
      const off = b.side * b.width * bump;
      pts.push({ x: o.x - o.tz * off, z: o.z + o.tx * off });
    }
    const rs = resample(pts, false);
    const path = new Path(rs.xs, rs.zs, false);
    /* Heights: its own ground, eased into the main line at both ends. */
    const raw = new Float32Array(path.n);
    for (let i = 0; i < path.n; i++) raw[i] = groundRaw(path.x[i], path.z[i]);
    const sm = gaussianSmooth(raw, 18, false);
    for (let i = 0; i < path.n; i++) {
      const t = i / (path.n - 1);
      const bump = smooth(0, 0.28, t) * smooth(1, 0.72, t);
      const my = main.at(sA + t * (sB - sA)).y;
      let y = sm[i];
      if (waterY !== null) y = Math.max(y, waterY + 3.5);
      path.y[i] = my + (y - my) * bump;
    }
    limitGrade(path.y, 0.06, false);
    path.y[0] = main.at(sA).y;
    path.y[path.n - 1] = main.at(sB).y;
    branches.push({ path, sA, sB, kind: b.kind, side: b.side, choice: 0 });
  }
  return { main, branches };
}

function profile(path, groundRaw, waterY, closed) {
  const raw = new Float32Array(path.n);
  for (let i = 0; i < path.n; i++) raw[i] = groundRaw(path.x[i], path.z[i]);
  const sm = gaussianSmooth(raw, 26, closed);
  for (let i = 0; i < path.n; i++) {
    let y = sm[i] + 0.4;
    if (waterY !== null) y = Math.max(y, waterY + 3.5);
    path.y[i] = y;
  }
  limitGrade(path.y, 0.05, closed);
  /* Second pass: smooth the grade limiter's corners. */
  const s2 = gaussianSmooth(path.y, 6, closed);
  path.y.set(s2);
}

/* ---------- meshes ---------- */

function gravelTexture() {
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = '#8b8378';
  g.fillRect(0, 0, 256, 256);
  const r = rng(5);
  for (let i = 0; i < 2600; i++) {
    const v = 90 + r() * 110;
    g.fillStyle = `rgb(${v},${v * 0.95},${v * 0.88})`;
    g.beginPath();
    g.arc(r() * 256, r() * 256, 1 + r() * 3, 0, 7);
    g.fill();
  }
  return canvasTexture(c, { repeat: true });
}

function woodTexture() {
  const c = canvas(64, 256);
  const g = c.getContext('2d');
  g.fillStyle = '#7a4a2a';
  g.fillRect(0, 0, 64, 256);
  const n = noise2(3);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 64; x += 2) {
      const v = fbm(n, x / 30, y / 4, 3);
      g.fillStyle = `rgba(40,20,8,${0.25 + v * 0.4})`;
      g.fillRect(x, y, 2, 1);
    }
  return canvasTexture(c, { repeat: true });
}

/* Sweep a 2D profile (offset across, offset up) along a path range. */
function sweep(path, profilePts, from, to, { vScale = 0.25, closedLoop = false, step = 1 } = {}) {
  const pos = [], uv = [], idx = [];
  const m = profilePts.length;
  const rows = [];
  for (let i = from; i <= to; i += step) rows.push(i);
  if (rows[rows.length - 1] !== to) rows.push(to);
  if (closedLoop) rows.push(from);
  const across = [0];
  for (let k = 1; k < m; k++) {
    const dx = profilePts[k][0] - profilePts[k - 1][0], dy = profilePts[k][1] - profilePts[k - 1][1];
    across.push(across[k - 1] + Math.hypot(dx, dy));
  }
  rows.forEach((i, ri) => {
    const ii = path.idx(i);
    const x = path.x[ii], y = path.y[ii], z = path.z[ii];
    const rx = -path.tz[ii], rz = path.tx[ii];
    for (let k = 0; k < m; k++) {
      const [ox, oy] = profilePts[k];
      pos.push(x + rx * ox, y + oy, z + rz * ox);
      uv.push(across[k] / across[m - 1], (ri * DS * step) * vScale);
    }
  });
  for (let r = 0; r < rows.length - 1; r++)
    for (let k = 0; k < m - 1; k++) {
      const a = r * m + k, b = a + 1, c = a + m, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

let shared = null;
function materials() {
  if (shared) return shared;
  shared = {
    ballast: new THREE.MeshStandardMaterial({ map: gravelTexture(), roughness: 1 }),
    rail: new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 0.85, roughness: 0.28 }),
    railSide: new THREE.MeshStandardMaterial({ color: 0x6b5a4c, metalness: 0.4, roughness: 0.6 }),
    sleeper: new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.85 }),
    pier: new THREE.MeshStandardMaterial({ color: 0xd8c7a8, roughness: 0.9 }),
    girder: new THREE.MeshStandardMaterial({ color: 0xd2453b, roughness: 0.5, metalness: 0.3 }),
    rainbow: null,
  };
  return shared;
}

export function buildTrackMesh(path, groundAt, opts = {}) {
  const M = materials();
  const lanes = opts.lanes || [0];
  const W = Math.max(...lanes.map(Math.abs));
  const g = new THREE.Group();
  const closed = path.closed;
  const last = closed ? path.n - 1 : path.n - 1;

  const ballast = new THREE.Mesh(
    sweep(path, [[-4.7 - W, -1.6], [-3.4 - W, -0.35], [-2.8 - W, 0.02], [2.8 + W, 0.02], [3.4 + W, -0.35], [4.7 + W, -1.6]], 0, last, { closedLoop: closed, vScale: 0.12, step: 2 }),
    M.ballast
  );
  ballast.receiveShadow = true;
  g.add(ballast);

  for (const lane of lanes) for (const side of [-1, 1]) {
    const c = lane + side * GAUGE / 2;
    const rail = new THREE.Mesh(
      sweep(path, [[c - 0.18, 0.28], [c - 0.16, 0.74], [c + 0.16, 0.74], [c + 0.18, 0.28]], 0, last, { closedLoop: closed, step: 2 }),
      M.rail
    );
    /* Thin rails don't need shadow-map draws (caused jagged shadow shimmer on TV) */
    rail.castShadow = false;
    rail.receiveShadow = true;
    g.add(rail);
  }

  /* Sleepers: spatially chunked so only nearby track ties render each frame */
  const per = Math.floor(path.L / 2.0);
  const count = per * lanes.length;
  const sl = new THREE.InstancedMesh(new THREE.BoxGeometry(4.7, 0.34, 0.85), M.sleeper, count);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const o = {};
  for (let i = 0; i < count; i++) {
    path.at((i % per) * 2.0 + 1.0, o);
    const lat = lanes[Math.floor(i / per)];
    e.set(0, Math.atan2(o.tx, o.tz), 0);
    q.setFromEuler(e);
    v.set(o.x + o.tz * lat, o.y + 0.14, o.z - o.tx * lat);
    m4.compose(v, q, one);
    sl.setMatrixAt(i, m4);
  }
  sl.receiveShadow = true;
  for (const ch of splitInstanced(sl, 160)) g.add(ch);

  /* Bridges: wherever the line runs well above the ground. */
  const gap = new Float32Array(path.n);
  for (let i = 0; i < path.n; i++) gap[i] = path.y[i] - groundAt(path.x[i], path.z[i]);
  const spans = [];
  let start = -1;
  for (let i = 0; i <= path.n; i++) {
    const on = i < path.n && gap[i] > 2.2;
    if (on && start < 0) start = i;
    if (!on && start >= 0) {
      if (i - start > 3) spans.push([Math.max(0, start - 3), Math.min(path.n - 1, i + 2)]);
      start = -1;
    }
  }
  const piers = [];
  for (const [a, b] of spans) {
    const deck = new THREE.Mesh(sweep(path, [[-4.4 - W, -1.4], [-4.4 - W, -3.2], [4.4 + W, -3.2], [4.4 + W, -1.4]], a, b), M.girder);
    deck.castShadow = true;
    deck.receiveShadow = true;
    g.add(deck);
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(
        sweep(path, [[side * (4.3 + W), 1.6], [side * (4.3 + W), 2.0], [side * (4.0 + W), 2.0]], a, b),
        M.girder
      );
      g.add(rail);
    }
    for (let i = a; i <= b; i += 8) {
      if (gap[i] > 3) piers.push(i);
    }
  }
  if (piers.length) {
    const pg = new THREE.CylinderGeometry(1.6, 2.2, 1, 10);
    pg.translate(0, -0.5, 0);
    const pm = new THREE.InstancedMesh(pg, M.pier, piers.length * 2);
    let k = 0;
    for (const i of piers) {
      for (const side of [-1, 1]) {
        const x = path.x[i] - path.tz[i] * side * (2.6 + W), z = path.z[i] + path.tx[i] * side * (2.6 + W);
        const top = path.y[i] - 3.1;
        const h = Math.max(1, top - groundAt(x, z) + 3);
        m4.compose(v.set(x, top, z), q.identity(), new THREE.Vector3(1, h, 1));
        pm.setMatrixAt(k++, m4);
      }
    }
    pm.castShadow = true;
    pm.receiveShadow = true;
    g.add(pm);
  }
  path.bridgeGap = gap;
  return g;
}

/* A copy of a path shifted sideways (left +), sharing its heights and
   sample spacing: sample i of both is the same cross-section. */
export function offsetPath(path, lat) {
  const xs = [], zs = [];
  for (let i = 0; i < path.n; i++) {
    xs.push(path.x[i] + path.tz[i] * lat);
    zs.push(path.z[i] - path.tx[i] * lat);
  }
  const p = new Path(xs, zs, path.closed);
  p.y.set(path.y);
  return p;
}
