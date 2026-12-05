import * as THREE from 'three';
import { bake } from './bake.js';
import { roundedBox, toy, mesh, rng, canvas, canvasTexture, addRim } from './util.js';

/* Things on the track to steer around. Smooth, sculpted modern cartoon props
   (no sharp low-poly blocks or 64px textures), cached textures shared across
   instances for crisp visuals and low draw calls. */

export const HAZARD_INFO = {
  rocks: { emoji: '🪨', say: 'Rocks', hard: true },
  log: { emoji: '🪵', say: 'A log', hard: true },
  hay: { emoji: '🌾', say: 'Hay bales', hard: true },
  cones: { emoji: '🚧', say: 'Cones', hard: true },
  crates: { emoji: '📦', say: 'Boxes', hard: true },
  mud: { emoji: '💦', say: 'Mud', hard: false },
};

/* Animals in a track use the animal's own name. */
export const ANIMAL_EMOJI = {
  cow: '🐄', sheep: '🐑', turtle: '🐢', crab: '🦀', camel: '🐪', goat: '🐐', horse: '🐴', deer: '🦌',
  tortoise: '🐢', reindeer: '🦌', gator: '🐊', flamingo: '🦩',
};

/* Smooth sculpted river boulder (replaces jagged flat-shaded dodecahedrons). */
function smoothRock(radius, seed) {
  const g = new THREE.IcosahedronGeometry(radius, 2);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const col = [];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = v.clone().normalize();
    const bump = 1
      + 0.14 * Math.sin(n.x * 3.1 + seed) * Math.cos(n.z * 2.9 + seed * 1.3)
      + 0.08 * Math.sin(n.y * 4.5 + n.x * 2.7 + seed * 2.1);
    v.multiplyScalar(bump);
    /* Gently flattened bottom so boulders sit naturally on the ballast */
    if (v.y < -radius * 0.45) v.y = -radius * 0.45 + (v.y + radius * 0.45) * 0.25;
    p.setXYZ(i, v.x, v.y, v.z);
    const shade = 0.72 + 0.34 * Math.max(0, Math.min(1, (n.y + 1) * 0.5));
    col.push(shade, shade * 0.98, shade * 0.95);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

let _hayMat = null, _stripeMat = null, _crateMat = null, _barkMat = null, _ringMat = null;

function hayMat() {
  if (!_hayMat) _hayMat = new THREE.MeshStandardMaterial({ map: hayTex(), roughness: 0.92 });
  return _hayMat;
}
function stripeMat() {
  if (!_stripeMat) _stripeMat = new THREE.MeshStandardMaterial({ map: stripeTex(), roughness: 0.38 });
  return _stripeMat;
}
function crateMat() {
  if (!_crateMat) _crateMat = new THREE.MeshStandardMaterial({ map: crateTex(), roughness: 0.72 });
  return _crateMat;
}
function barkMat() {
  if (!_barkMat) _barkMat = new THREE.MeshStandardMaterial({ map: barkTex(), roughness: 0.88 });
  return _barkMat;
}
function ringMat() {
  if (!_ringMat) _ringMat = new THREE.MeshStandardMaterial({ map: ringTex(), roughness: 0.65 });
  return _ringMat;
}

export function makeHazard(kind, seed = 1) {
  const g = new THREE.Group();
  const r = rng(seed * 13 + 5);
  if (kind === 'rocks') {
    const m1 = addRim(new THREE.MeshStandardMaterial({ color: 0x9c968b, roughness: 0.82, vertexColors: true }), 0.22, 0xfff5e4);
    const m2 = addRim(new THREE.MeshStandardMaterial({ color: 0x7e7a73, roughness: 0.85, vertexColors: true }), 0.2, 0xfff5e4);
    const moss = toy(0x5fa846, { rough: 0.85 });
    const specs = [
      [-1.0, 0.85, 0.15, 1.15],
      [0.95, 0.78, -0.2, 1.05],
      [0.05, 1.25, -0.05, 0.92],
      [-0.35, 0.55, 0.95, 0.65],
      [1.45, 0.5, 0.6, 0.58],
    ];
    specs.forEach(([x, y, z, s], i) => {
      const b = mesh(smoothRock(s, seed + i * 3.1), i % 2 ? m2 : m1);
      b.position.set(x + (r() - 0.5) * 0.3, y, z + (r() - 0.5) * 0.3);
      b.rotation.set((r() - 0.5) * 0.4, r() * 6.28, (r() - 0.5) * 0.4);
      g.add(b);
    });
    const cap = mesh(new THREE.SphereGeometry(0.55, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), moss, { cast: false });
    cap.position.set(0.05, 1.85, -0.05);
    cap.scale.set(1.2, 0.45, 1.1);
    g.add(cap);
  } else if (kind === 'log') {
    const l = mesh(new THREE.CylinderGeometry(0.84, 0.92, 4.7, 20), barkMat());
    l.rotation.z = Math.PI / 2;
    l.position.y = 0.86;
    g.add(l);
    for (const [sx, rad] of [[-1, 0.82], [1, 0.88]]) {
      const e = mesh(new THREE.CircleGeometry(rad, 20), ringMat(), { cast: false });
      e.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
      e.position.set(sx * 2.36, 0.86, 0);
      g.add(e);
    }
    /* Cute little leafy branch + red-capped toadstool on the log */
    const twig = mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.9, 10), barkMat());
    twig.position.set(0.9, 1.75, 0.15);
    twig.rotation.z = -0.35;
    g.add(twig);
    for (const [dx, dy, dz, sc] of [[1.15, 2.15, 0.15, 0.46], [0.7, 2.05, 0.25, 0.36]]) {
      const lf = mesh(new THREE.SphereGeometry(sc, 12, 10), toy(0x4bc84f, { rough: 0.6 }));
      lf.scale.set(1.2, 0.65, 0.9);
      lf.position.set(dx, dy, dz);
      g.add(lf);
    }
    const stem = mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.42, 10), toy(0xfff4df, { rough: 0.7 }), { cast: false });
    stem.position.set(-0.95, 1.82, 0.2);
    const mcap = mesh(new THREE.SphereGeometry(0.32, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), toy(0xf04848, { rough: 0.35 }), { cast: false });
    mcap.position.set(-0.95, 2.0, 0.2);
    g.add(stem, mcap);
  } else if (kind === 'hay') {
    const twine = toy(0xa67432, { rough: 0.85 });
    for (const [x, y] of [[-1.18, 0.9], [1.18, 0.9], [0, 2.48]]) {
      const b = mesh(new THREE.CylinderGeometry(0.98, 0.98, 1.65, 22), hayMat());
      b.rotation.x = Math.PI / 2;
      b.position.set(x, y, 0);
      g.add(b);
      for (const tz of [-0.45, 0.45]) {
        const band = mesh(new THREE.TorusGeometry(0.99, 0.045, 6, 22), twine, { cast: false });
        band.position.set(x, y, tz);
        g.add(band);
      }
    }
  } else if (kind === 'cones') {
    const or = toy(0xff6b1a, { rough: 0.32 });
    const wh = toy(0xffffff, { rough: 0.28 });
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.6;
      const c = mesh(new THREE.CylinderGeometry(0.12, 0.56, 1.85, 18), or);
      c.position.set(x, 0.98, 0);
      const band = mesh(new THREE.CylinderGeometry(0.28, 0.39, 0.36, 18), wh);
      band.position.set(x, 1.05, 0);
      const base = mesh(roundedBox(1.22, 0.18, 1.22, 0.06, 2), or);
      base.position.set(x, 0.09, 0);
      g.add(c, band, base);
    }
    const bar = mesh(roundedBox(4.45, 0.44, 0.18, 0.06, 2), stripeMat());
    bar.position.set(0, 1.52, 0.45);
    g.add(bar);
  } else if (kind === 'crates') {
    for (const [x, y, z, s] of [[-1.1, 0.82, 0, 1.62], [1.02, 0.76, 0.18, 1.52], [-0.08, 2.34, 0.05, 1.42]]) {
      const b = mesh(roundedBox(s, s, s, 0.12, 2), crateMat());
      b.position.set(x, y, z);
      b.rotation.y = (r() - 0.5) * 0.35;
      g.add(b);
    }
  } else if (kind === 'mud') {
    const m = new THREE.MeshStandardMaterial({ color: 0x6b4829, roughness: 0.12, metalness: 0.08 });
    const rim = new THREE.MeshStandardMaterial({ color: 0x52361c, roughness: 0.75 });
    const p = mesh(new THREE.CircleGeometry(2.65, 28), m, { cast: false, receive: true });
    p.rotation.x = -Math.PI / 2;
    p.scale.set(1, 1.32, 1);
    p.position.y = 0.33;
    const outer = mesh(new THREE.RingGeometry(2.45, 2.95, 28), rim, { cast: false, receive: true });
    outer.rotation.x = -Math.PI / 2;
    outer.scale.set(1, 1.32, 1);
    outer.position.y = 0.31;
    g.add(p, outer);
    for (let i = 0; i < 4; i++) {
      const b = mesh(new THREE.SphereGeometry(0.32 + r() * 0.2, 12, 8), m, { cast: false });
      b.scale.y = 0.32;
      b.position.set((r() - 0.5) * 3, 0.36, (r() - 0.5) * 3.4);
      g.add(b);
    }
  }
  bake(g);
  return g;
}

function hayTex() {
  const c = canvas(256, 256);
  const x = c.getContext('2d');
  const r = rng(41);
  x.fillStyle = '#e7c157';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    x.strokeStyle = ['#c9962d', '#f7de88', '#d9a93d', '#fae8a4'][Math.floor(r() * 4)];
    x.lineWidth = 1.5 + r() * 2;
    x.beginPath();
    const a = r() * 256, b = r() * 256;
    x.moveTo(a, b);
    x.lineTo(a + 18 + r() * 22, b + (r() - 0.5) * 8);
    x.stroke();
  }
  return canvasTexture(c);
}

function barkTex() {
  const c = canvas(256, 256);
  const x = c.getContext('2d');
  const r = rng(73);
  x.fillStyle = '#7e5230';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) {
    x.fillStyle = r() < 0.5 ? 'rgba(65,36,16,0.35)' : 'rgba(155,110,68,0.28)';
    x.fillRect(r() * 256, 0, 3 + r() * 9, 256);
  }
  for (let i = 0; i < 90; i++) {
    x.strokeStyle = 'rgba(48,25,10,0.4)';
    x.lineWidth = 2;
    const xx = r() * 256, yy = r() * 256;
    x.beginPath();
    x.moveTo(xx, yy);
    x.lineTo(xx + (r() - 0.5) * 8, yy + 25 + r() * 40);
    x.stroke();
  }
  return canvasTexture(c, { repeat: true });
}

function ringTex() {
  const c = canvas(256, 256);
  const x = c.getContext('2d');
  x.fillStyle = '#edd09c';
  x.fillRect(0, 0, 256, 256);
  for (let rad = 115; rad > 10; rad -= 14) {
    x.strokeStyle = 'rgba(145,98,50,0.45)';
    x.lineWidth = 3;
    x.beginPath();
    x.arc(128, 128, rad, 0, Math.PI * 2);
    x.stroke();
  }
  return canvasTexture(c);
}

function stripeTex() {
  const c = canvas(256, 32);
  const x = c.getContext('2d');
  for (let i = 0; i < 10; i++) {
    x.fillStyle = i % 2 ? '#ffffff' : '#ff4040';
    x.beginPath();
    x.moveTo(i * 32, 0);
    x.lineTo(i * 32 + 32, 0);
    x.lineTo(i * 32 + 16, 32);
    x.lineTo(i * 32 - 16, 32);
    x.fill();
  }
  return canvasTexture(c);
}

function crateTex() {
  const c = canvas(256, 256);
  const x = c.getContext('2d');
  x.fillStyle = '#d49a58';
  x.fillRect(0, 0, 256, 256);
  /* horizontal planks */
  for (let i = 0; i < 4; i++) {
    x.fillStyle = i % 2 ? '#cf914d' : '#dba362';
    x.fillRect(18, 18 + i * 55, 220, 53);
    x.strokeStyle = '#9c662e';
    x.lineWidth = 3;
    x.strokeRect(18, 18 + i * 55, 220, 53);
  }
  /* diagonal brace */
  x.strokeStyle = '#b47838';
  x.lineWidth = 22;
  x.beginPath();
  x.moveTo(24, 24);
  x.lineTo(232, 232);
  x.stroke();
  /* outer frame */
  x.strokeStyle = '#a0682f';
  x.lineWidth = 24;
  x.strokeRect(12, 12, 232, 232);
  /* brass corner rivets */
  x.fillStyle = '#ffd25a';
  for (const px of [18, 238]) for (const py of [18, 238]) {
    x.beginPath();
    x.arc(px, py, 6, 0, 7);
    x.fill();
  }
  return canvasTexture(c);
}

/* The Florida rocket on its launch tower. userData.rocket is the part that
   flies; userData.flame its fire. About 60 m tall. */
export function makeRocket() {
  const g = new THREE.Group();
  const white = toy(0xf6f6f2, { rough: 0.35 });
  const red = toy(0xff4d5e, { rough: 0.35 });
  const dark = toy(0x2a2d3a, { rough: 0.5, metal: 0.4 });
  const steel = toy(0xc7462f, { rough: 0.6, metal: 0.3 });
  /* pad */
  const pad = mesh(new THREE.CylinderGeometry(22, 24, 3, 28), toy(0xb9b6ae, { rough: 0.9 }), { receive: true });
  pad.position.y = 1.5;
  g.add(pad);
  /* tower: a red lattice */
  const tower = new THREE.Group();
  tower.position.set(13, 3, 0);
  for (const [x, z] of [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]]) {
    const leg = mesh(new THREE.BoxGeometry(0.6, 66, 0.6), steel);
    leg.position.set(x, 33, z);
    tower.add(leg);
  }
  for (let y = 4; y < 66; y += 5) {
    for (const [w, d, x, z] of [[5.6, 0.4, 0, -2.5], [5.6, 0.4, 0, 2.5], [0.4, 5.6, -2.5, 0], [0.4, 5.6, 2.5, 0]]) {
      const b = mesh(new THREE.BoxGeometry(w, 0.4, d), steel);
      b.position.set(x, y, z);
      tower.add(b);
    }
  }
  for (const y of [20, 40, 55]) {
    const arm = mesh(new THREE.BoxGeometry(8, 0.8, 1.6), steel);
    arm.position.set(-6, y, 0);
    tower.add(arm);
  }
  const top = mesh(new THREE.ConeGeometry(0.4, 6, 8), steel);
  top.position.y = 69;
  tower.add(top);
  g.add(tower);
  /* rocket */
  const rocket = new THREE.Group();
  rocket.position.y = 3;
  const body = mesh(new THREE.CylinderGeometry(3.4, 3.4, 44, 28), white);
  body.position.y = 26;
  rocket.add(body);
  for (const y of [12, 36]) {
    const band = mesh(new THREE.CylinderGeometry(3.45, 3.45, 2, 28), dark);
    band.position.y = y;
    rocket.add(band);
  }
  const nose = mesh(new THREE.ConeGeometry(3.4, 11, 28), red);
  nose.position.y = 53.5;
  rocket.add(nose);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fin = mesh(roundedBox(0.6, 9, 4.5, 0.15, 2), red);
    fin.position.set(Math.cos(a) * 4.2, 7, Math.sin(a) * 4.2);
    fin.rotation.y = -a;
    rocket.add(fin);
    const boost = mesh(new THREE.CylinderGeometry(1.2, 1.2, 22, 16), white);
    boost.position.set(Math.cos(a + Math.PI / 4) * 4.6, 13, Math.sin(a + Math.PI / 4) * 4.6);
    rocket.add(boost);
    const bcap = mesh(new THREE.ConeGeometry(1.2, 3.5, 16), white);
    bcap.position.set(Math.cos(a + Math.PI / 4) * 4.6, 25.7, Math.sin(a + Math.PI / 4) * 4.6);
    rocket.add(bcap);
  }
  const win = mesh(new THREE.CircleGeometry(1.5, 24), new THREE.MeshStandardMaterial({ color: 0x9fe0ff, emissive: 0x3aa0ff, emissiveIntensity: 0.6, roughness: 0.1 }));
  win.position.set(0, 44, 3.45);
  rocket.add(win);
  const flag = mesh(new THREE.PlaneGeometry(4, 2.6), new THREE.MeshStandardMaterial({ map: flagTex(), roughness: 0.6, side: THREE.DoubleSide }));
  flag.position.set(0, 28, 3.42);
  rocket.add(flag);
  const flame = new THREE.Group();
  const fm = new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(3, 16, 16), fm);
  f1.rotation.x = Math.PI;
  f1.position.y = -8;
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(1.8, 10, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
  f2.rotation.x = Math.PI;
  f2.position.y = -5;
  flame.add(f1, f2);
  flame.visible = false;
  rocket.add(flame);
  const light = new THREE.PointLight(0xffb060, 0, 400, 1.2);
  light.position.y = -6;
  rocket.add(light);
  g.add(rocket);
  g.userData = { rocket, flame, light, tower };
  bake(g, [rocket, flame]);
  return g;
}

function flagTex() {
  const c = canvas(128, 80);
  const x = c.getContext('2d');
  for (let i = 0; i < 7; i++) {
    x.fillStyle = i % 2 ? '#ffffff' : '#d8303f';
    x.fillRect(0, (i * 80) / 7, 128, 80 / 7 + 1);
  }
  x.fillStyle = '#28408f';
  x.fillRect(0, 0, 56, 44);
  return canvasTexture(c);
}
