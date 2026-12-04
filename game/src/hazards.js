import * as THREE from 'three';
import { bake } from './bake.js';
import { roundedBox, toy, mesh, rng, canvas, canvasTexture } from './util.js';

/* Things on the track to steer around. Each is a toy built from shapes,
   about one track wide (the tracks are 5.4 m apart). */

export const HAZARD_INFO = {
  rocks: { emoji: '🪨', say: 'Rocks', hard: true },
  log: { emoji: '🪵', say: 'A log', hard: true },
  hay: { emoji: '🌾', say: 'Hay bales', hard: true },
  cones: { emoji: '🚧', say: 'Cones', hard: true },
  crates: { emoji: '📦', say: 'Boxes', hard: true },
  mud: { emoji: '💩', say: 'Mud', hard: false },
};
/* Animals in a track use the animal's own name. */
export const ANIMAL_EMOJI = {
  cow: '🐄', sheep: '🐑', turtle: '🐢', crab: '🦀', camel: '🐪', goat: '🐐', horse: '🐴', deer: '🦌',
  tortoise: '🐢', reindeer: '🦌', gator: '🐊', flamingo: '🦩',
};

export function makeHazard(kind, seed = 1) {
  const g = new THREE.Group();
  const r = rng(seed * 13 + 5);
  if (kind === 'rocks') {
    const m = toy(0x9a958c, { rough: 0.9, flat: true });
    const m2 = toy(0x7d776d, { rough: 0.9, flat: true });
    for (let i = 0; i < 5; i++) {
      const s = 0.9 + r() * 0.9;
      const b = mesh(new THREE.DodecahedronGeometry(s, 0), i % 2 ? m : m2);
      b.position.set((r() - 0.5) * 3.2, s * 0.6, (r() - 0.5) * 2);
      b.rotation.set(r() * 3, r() * 3, r() * 3);
      g.add(b);
    }
  } else if (kind === 'log') {
    const bark = toy(0x8a5a33, { rough: 0.85 });
    const end = toy(0xe6c08a, { rough: 0.7 });
    const l = mesh(new THREE.CylinderGeometry(0.85, 0.85, 4.6, 14), bark);
    l.rotation.z = Math.PI / 2;
    l.position.y = 0.85;
    g.add(l);
    for (const sx of [-1, 1]) {
      const e = mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.06, 14), end);
      e.rotation.z = Math.PI / 2;
      e.position.set(sx * 2.31, 0.85, 0);
      g.add(e);
    }
    const leaf = mesh(new THREE.SphereGeometry(0.5, 8, 6), toy(0x4fbf4a));
    leaf.scale.set(1, 0.5, 1.2);
    leaf.position.set(0.8, 1.7, 0.2);
    g.add(leaf);
  } else if (kind === 'hay') {
    const m = new THREE.MeshStandardMaterial({ map: hayTex(), roughness: 1 });
    for (const [x, y] of [[-1.2, 0.8], [1.2, 0.8], [0, 2.35]]) {
      const b = mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.6, 16), m);
      b.rotation.x = Math.PI / 2;
      b.position.set(x, y, 0);
      g.add(b);
    }
  } else if (kind === 'cones') {
    const or = toy(0xff6a1a, { rough: 0.5 });
    const wh = toy(0xffffff, { rough: 0.5 });
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.6;
      const c = mesh(new THREE.ConeGeometry(0.55, 1.8, 14), or);
      c.position.set(x, 0.95, 0);
      const band = mesh(new THREE.CylinderGeometry(0.33, 0.4, 0.3, 14), wh);
      band.position.set(x, 1.05, 0);
      const base = mesh(new THREE.BoxGeometry(1.2, 0.15, 1.2), or);
      base.position.set(x, 0.08, 0);
      g.add(c, band, base);
    }
    const bar = mesh(new THREE.BoxGeometry(4.4, 0.4, 0.15), new THREE.MeshStandardMaterial({ map: stripeTex(), roughness: 0.5 }));
    bar.position.set(0, 1.5, 0.45);
    g.add(bar);
  } else if (kind === 'crates') {
    const m = new THREE.MeshStandardMaterial({ map: crateTex(), roughness: 0.8 });
    for (const [x, y, z, s] of [[-1.1, 0.8, 0, 1.6], [1.0, 0.75, 0.2, 1.5], [-0.1, 2.3, 0.05, 1.4]]) {
      const b = mesh(new THREE.BoxGeometry(s, s, s), m);
      b.position.set(x, y, z);
      b.rotation.y = (r() - 0.5) * 0.4;
      g.add(b);
    }
  } else if (kind === 'mud') {
    const m = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.15, metalness: 0.0 });
    const p = mesh(new THREE.CircleGeometry(2.6, 24), m, { cast: false, receive: true });
    p.rotation.x = -Math.PI / 2;
    p.scale.set(1, 1.3, 1);
    p.position.y = 0.32;
    g.add(p);
    for (let i = 0; i < 4; i++) {
      const b = mesh(new THREE.SphereGeometry(0.3 + r() * 0.2, 8, 6), m, { cast: false });
      b.scale.y = 0.35;
      b.position.set((r() - 0.5) * 3, 0.35, (r() - 0.5) * 3.5);
      g.add(b);
    }
  }
  bake(g);
  return g;
}

function hayTex() {
  const c = canvas(64, 64);
  const x = c.getContext('2d');
  x.fillStyle = '#e8c35a';
  x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 120; i++) {
    x.strokeStyle = Math.random() < 0.5 ? '#c99a32' : '#f7dc84';
    x.beginPath();
    const a = Math.random() * 64, b = Math.random() * 64;
    x.moveTo(a, b);
    x.lineTo(a + 8, b + (Math.random() - 0.5) * 3);
    x.stroke();
  }
  return canvasTexture(c);
}
function stripeTex() {
  const c = canvas(128, 16);
  const x = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    x.fillStyle = i % 2 ? '#ffffff' : '#ff3b3b';
    x.beginPath();
    x.moveTo(i * 16, 0);
    x.lineTo(i * 16 + 16, 0);
    x.lineTo(i * 16 + 8, 16);
    x.lineTo(i * 16 - 8, 16);
    x.fill();
  }
  return canvasTexture(c);
}
function crateTex() {
  const c = canvas(64, 64);
  const x = c.getContext('2d');
  x.fillStyle = '#c98b4a';
  x.fillRect(0, 0, 64, 64);
  x.strokeStyle = '#8a5526';
  x.lineWidth = 6;
  x.strokeRect(3, 3, 58, 58);
  x.beginPath();
  x.moveTo(3, 3);
  x.lineTo(61, 61);
  x.stroke();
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
  const pad = mesh(new THREE.CylinderGeometry(22, 24, 3, 24), toy(0xb9b6ae, { rough: 0.9 }), { receive: true });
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
  const top = mesh(new THREE.ConeGeometry(0.4, 6, 6), steel);
  top.position.y = 69;
  tower.add(top);
  g.add(tower);
  /* rocket */
  const rocket = new THREE.Group();
  rocket.position.y = 3;
  const body = mesh(new THREE.CylinderGeometry(3.4, 3.4, 44, 24), white);
  body.position.y = 26;
  rocket.add(body);
  for (const y of [12, 36]) {
    const band = mesh(new THREE.CylinderGeometry(3.45, 3.45, 2, 24), dark);
    band.position.y = y;
    rocket.add(band);
  }
  const nose = mesh(new THREE.ConeGeometry(3.4, 11, 24), red);
  nose.position.y = 53.5;
  rocket.add(nose);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fin = mesh(new THREE.BoxGeometry(0.6, 9, 4.5), red);
    fin.position.set(Math.cos(a) * 4.2, 7, Math.sin(a) * 4.2);
    fin.rotation.y = -a;
    rocket.add(fin);
    const boost = mesh(new THREE.CylinderGeometry(1.2, 1.2, 22, 14), white);
    boost.position.set(Math.cos(a + Math.PI / 4) * 4.6, 13, Math.sin(a + Math.PI / 4) * 4.6);
    rocket.add(boost);
    const bcap = mesh(new THREE.ConeGeometry(1.2, 3.5, 14), white);
    bcap.position.set(Math.cos(a + Math.PI / 4) * 4.6, 25.7, Math.sin(a + Math.PI / 4) * 4.6);
    rocket.add(bcap);
  }
  /* a round window with a bunny astronaut peeking out */
  const win = mesh(new THREE.CircleGeometry(1.5, 20), new THREE.MeshStandardMaterial({ color: 0x9fe0ff, emissive: 0x3aa0ff, emissiveIntensity: 0.6, roughness: 0.1 }));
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
  const c = canvas(64, 40);
  const x = c.getContext('2d');
  for (let i = 0; i < 7; i++) {
    x.fillStyle = i % 2 ? '#ffffff' : '#d8303f';
    x.fillRect(0, (i * 40) / 7, 64, 40 / 7 + 1);
  }
  x.fillStyle = '#28408f';
  x.fillRect(0, 0, 28, 22);
  return canvasTexture(c);
}
