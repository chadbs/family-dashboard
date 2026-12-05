import * as THREE from 'three';
import { bake } from './bake.js';
import { toy as flatToy, mesh, roundedBox, canvas, canvasTexture, rng, addRim, shiny } from './util.js';

/* Bunnies, turtles and the animals that wander onto the line. All built from
   soft primitives and animated in code (no rigs), so they squash, hop,
   blink and wiggle. */

const S = (r, w = 32, h = 24) => new THREE.SphereGeometry(Math.max(r, 0.001), Math.max(w, 16), Math.max(h, 12));

/* Character materials: soft velvety sheen on fur and skin plus a bright rim
   light at the edges, so the critters look like modern cartoon-game
   characters instead of plastic toys. Shared per colour. */
const charMats = new Map();
function toy(color, { rough = 0.42, metal = 0, emissive = 0 } = {}) {
  const key = `${color}|${rough}|${metal}|${emissive}`;
  let m = charMats.get(key);
  if (!m) {
    const c = new THREE.Color(color);
    const soft = rough > 0.55; /* fur, felt, skin */
    /* keep white fur off pure white so the bloom doesn't make it glow */
    const lum = c.r * 0.3 + c.g * 0.59 + c.b * 0.11;
    if (soft && lum > 0.8) c.multiplyScalar(0.86);
    m = shiny({
      color: c,
      roughness: soft ? Math.min(0.85, rough) : rough,
      metalness: metal,
      emissive: emissive ? c : 0x000000,
      emissiveIntensity: emissive,
      sheen: soft ? 0.5 : 0,
      sheenRoughness: 0.5,
      sheenColor: c.clone().lerp(new THREE.Color(0xffffff), 0.25),
      clearcoat: soft ? 0 : 0.5,
      clearcoatRoughness: 0.3,
    });
    addRim(m, soft ? 0.24 : 0.16, 0xfff4e6);
    charMats.set(key, m);
  }
  return m;
}
void flatToy;
const geoCache = {};
const G = (k, f) => geoCache[k] || (geoCache[k] = f());

function eye(group, x, y, z, s = 1) {
  /* a white, slightly flattened eyeball with a big dark-brown iris, a black
     pupil and two sparkles: reads as "cute" from far away */
  const e = new THREE.Group();
  e.position.set(x, y + 0.02, z - 0.02);
  e.scale.setScalar(s);
  const part = (k, r, col, o, px, py, pz, sz) => {
    const m = mesh(G(k, () => S(r)), toy(col, o), { cast: false });
    m.position.set(px, py, pz);
    if (sz) m.scale.set(1, 1, sz);
    e.add(m);
    return m;
  };
  const sc = part('sclera', 0.175, 0xffffff, { rough: 0.2 }, 0, 0, 0, 0.7);
  sc.scale.y = 1.1;
  part('iris', 0.12, 0x3a2216, { rough: 0.15 }, 0, -0.012, 0.072, 0.5);
  part('pupil', 0.07, 0x07040a, { rough: 0.1 }, 0, -0.012, 0.1, 0.5);
  part('eyehl', 0.042, 0xffffff, { emissive: 1.2 }, 0.045, 0.045, 0.135, 0.6);
  part('eyehl2', 0.02, 0xffffff, { emissive: 1.2 }, -0.04, -0.055, 0.135, 0.6);
  group.add(e);
  return e;
}

export const FUR = {
  white: 0xfaf6f0,
  cream: 0xf3dcb8,
  brown: 0xb07a52,
  grey: 0xb9bcc6,
  pink: 0xffc6dc,
  choc: 0x7a4b33,
};

/* ---------- bunny ---------- */
export function makeBunny({ fur = FUR.white, inner = 0xff9fbf, hat = null, scarf = null, size = 1, seed = 1 } = {}) {
  const r = rng(seed);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const furM = toy(fur, { rough: 0.75 });
  const bellyM = toy(0xffffff, { rough: 0.8 });
  const pinkM = toy(inner, { rough: 0.6 });

  const torso = mesh(G('torso', () => S(0.75)), furM);
  torso.scale.set(1, 1.1, 0.95);
  torso.position.y = 1.0;
  body.add(torso);
  const belly = mesh(G('belly', () => S(0.55)), bellyM);
  belly.scale.set(1, 1.05, 0.7);
  belly.position.set(0, 0.95, 0.38);
  body.add(belly);

  const head = new THREE.Group();
  head.position.y = 2.0;
  body.add(head);
  const skull = mesh(G('head', () => S(0.7, 24, 18)), furM);
  skull.scale.set(1.05, 0.95, 0.95);
  head.add(skull);
  for (const s of [-1, 1]) {
    const cheek = mesh(G('cheek', () => S(0.28)), bellyM);
    cheek.position.set(0.22 * s, -0.18, 0.5);
    head.add(cheek);
    const blush = mesh(G('blush', () => S(0.12, 10, 8)), toy(0xff8fb1, { rough: 0.9 }), { cast: false });
    blush.scale.set(1, 0.6, 0.3);
    blush.position.set(0.43 * s, -0.08, 0.5);
    head.add(blush);
  }
  const eyes = [eye(head, -0.25, 0.1, 0.57), eye(head, 0.25, 0.1, 0.57)];
  const nose = mesh(G('nose', () => S(0.09, 10, 8)), toy(0xff6f9a, { rough: 0.4 }), { cast: false });
  nose.position.set(0, -0.08, 0.7);
  head.add(nose);

  const ears = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.26 * s, 0.5, -0.05);
    pivot.rotation.z = -0.18 * s;
    const ear = mesh(G('ear', () => new THREE.CapsuleGeometry(0.17, 0.95, 6, 12)), furM);
    ear.position.y = 0.62;
    ear.scale.set(1, 1, 0.6);
    pivot.add(ear);
    const inn = mesh(G('earin', () => new THREE.CapsuleGeometry(0.1, 0.75, 4, 10)), pinkM, { cast: false });
    inn.position.set(0, 0.62, 0.07);
    inn.scale.set(1, 1, 0.4);
    pivot.add(inn);
    head.add(pivot);
    ears.push(pivot);
  }
  /* One floppy ear sometimes. */
  if (r() < 0.3) ears[0].userData.flop = true;

  const arms = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.62 * s, 1.35, 0.1);
    const arm = mesh(G('arm', () => new THREE.CapsuleGeometry(0.14, 0.42, 4, 8)), furM);
    arm.position.y = -0.3;
    pivot.add(arm);
    pivot.rotation.z = 0.35 * s;
    body.add(pivot);
    arms.push(pivot);
  }
  const feet = [];
  for (const s of [-1, 1]) {
    const f = mesh(G('foot', () => S(0.3)), furM);
    f.scale.set(0.9, 0.5, 1.4);
    f.position.set(0.32 * s, 0.14, 0.22);
    body.add(f);
    feet.push(f);
  }
  const tail = mesh(G('tail', () => S(0.27, 12, 10)), bellyM);
  tail.position.set(0, 0.7, -0.72);
  body.add(tail);

  if (hat === 'engineer') {
    const capTex = stripeTex('#2e5fb7', '#ffffff', 8, true);
    const cap = mesh(G('cap', () => new THREE.CylinderGeometry(0.62, 0.66, 0.42, 20)), new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.8 }));
    cap.position.set(0, 0.62, 0);
    head.add(cap);
    const top = mesh(G('captop', () => S(0.62, 20, 8)), new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.8 }));
    top.scale.set(1, 0.35, 1);
    top.position.set(0, 0.83, 0);
    head.add(top);
    const brim = mesh(G('brim', () => new THREE.CylinderGeometry(0.42, 0.42, 0.06, 16, 1, false, -Math.PI / 2, Math.PI)), toy(0x1d3f80));
    brim.position.set(0, 0.45, 0.52);
    brim.scale.set(1.3, 1, 1);
    head.add(brim);
    ears.forEach((e) => (e.position.y = 0.62));
  } else if (hat === 'flower') {
    const fl = flower(0xff6fa8);
    fl.position.set(0.35, 0.55, 0.15);
    head.add(fl);
  } else if (hat === 'bow') {
    const bow = new THREE.Group();
    for (const s of [-1, 1]) {
      const b = mesh(G('bow', () => new THREE.ConeGeometry(0.22, 0.4, 10)), toy(0xff4f8b));
      b.rotation.z = (Math.PI / 2) * s;
      b.position.x = 0.2 * s;
      bow.add(b);
    }
    bow.position.set(0, 0.62, 0.15);
    head.add(bow);
  }
  if (scarf) {
    const sc = mesh(G('scarf', () => new THREE.TorusGeometry(0.5, 0.14, 8, 20)), toy(scarf, { rough: 0.9 }));
    sc.rotation.x = Math.PI / 2;
    sc.position.y = 1.55;
    body.add(sc);
  }

  root.scale.setScalar(size);
  root.userData.rig = { kind: 'bunny', body, head, ears, arms, eyes, feet, t: r() * 10, blink: 2 + r() * 3, mood: 'idle', moodT: 0 };
  bake(root, [], 0.45, { byColor: true });
  return root;
}

function flower(color) {
  const g = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const p = mesh(G('petal', () => S(0.12, 8, 6)), toy(color, { rough: 0.7 }), { cast: false });
    const a = (i / 5) * Math.PI * 2;
    p.position.set(Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0);
    p.scale.set(1, 1, 0.5);
    g.add(p);
  }
  const c = mesh(G('fcenter', () => S(0.09, 8, 6)), toy(0xffd23f), { cast: false });
  g.add(c);
  return g;
}

function stripeTex(a, b, n, vertical = false) {
  const c = canvas(128);
  const g = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? b : a;
    if (vertical) g.fillRect((i * 128) / n, 0, 128 / n + 1, 128);
    else g.fillRect(0, (i * 128) / n, 128, 128 / n + 1);
  }
  return canvasTexture(c);
}

/* ---------- turtle (upright passenger) ---------- */
let shellTexCache = {};
function shellTex(base, line) {
  const k = base + line;
  if (shellTexCache[k]) return shellTexCache[k];
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = line;
  g.lineWidth = 7;
  g.lineJoin = 'round';
  const R = 30;
  for (let row = -1; row < 7; row++)
    for (let col = -1; col < 6; col++) {
      const cx = col * R * 1.75 + (row % 2 ? R * 0.87 : 0), cy = row * R * 1.5;
      g.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.closePath();
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.12)';
      g.beginPath();
      g.arc(cx - 6, cy - 6, R * 0.45, 0, 7);
      g.fill();
    }
  return (shellTexCache[k] = canvasTexture(c));
}

export const SHELLS = [
  ['#3f9b4f', '#23602f'],
  ['#2fa39a', '#166159'],
  ['#8a6bd1', '#4f3a8f'],
  ['#d88b2e', '#8a5414'],
  ['#e0577b', '#8d2643'],
];

export function makeTurtle({ skin = 0x8fd46b, shell = SHELLS[0], size = 1, seed = 1, hat = null } = {}) {
  const r = rng(seed);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skinM = toy(skin, { rough: 0.6 });
  const bellyM = toy(0xf4e29a, { rough: 0.7 });
  const torso = mesh(G('ttorso', () => S(0.7)), bellyM);
  torso.scale.set(1, 1.12, 0.8);
  torso.position.y = 1.0;
  body.add(torso);
  const shellM = new THREE.MeshStandardMaterial({ map: shellTex(shell[0], shell[1]), roughness: 0.4 });
  const sh = mesh(G('tshell', () => new THREE.SphereGeometry(0.85, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2)), shellM);
  sh.rotation.x = -Math.PI / 2;
  sh.scale.set(1.05, 0.75, 1.2);
  sh.position.set(0, 1.05, -0.12);
  body.add(sh);
  const rim = mesh(G('trim', () => new THREE.TorusGeometry(0.86, 0.09, 8, 28)), toy(shell[1] === '#23602f' ? 0x2a7a3a : 0x444444, { rough: 0.5 }));
  rim.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(shell[1]), roughness: 0.5 });
  rim.scale.set(1.05, 1.2, 1);
  rim.position.set(0, 1.05, -0.12);
  body.add(rim);

  const head = new THREE.Group();
  head.position.y = 2.0;
  body.add(head);
  const skull = mesh(G('thead', () => S(0.6, 22, 16)), skinM);
  skull.scale.set(1.1, 0.95, 1);
  head.add(skull);
  const eyes = [eye(head, -0.24, 0.1, 0.48, 1.15), eye(head, 0.24, 0.1, 0.48, 1.15)];
  const smile = mesh(G('smile', () => new THREE.TorusGeometry(0.16, 0.035, 6, 14, Math.PI)), toy(0x2a3a1a), { cast: false });
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.16, 0.55);
  head.add(smile);
  for (const s of [-1, 1]) {
    const blush = mesh(G('blush', () => S(0.12, 10, 8)), toy(0xff8fb1, { rough: 0.9 }), { cast: false });
    blush.scale.set(1, 0.6, 0.3);
    blush.position.set(0.38 * s, -0.08, 0.45);
    head.add(blush);
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.66 * s, 1.35, 0.15);
    const arm = mesh(G('tarm', () => new THREE.CapsuleGeometry(0.15, 0.4, 4, 8)), skinM);
    arm.position.y = -0.28;
    pivot.add(arm);
    pivot.rotation.z = 0.4 * s;
    body.add(pivot);
    arms.push(pivot);
  }
  const feet = [];
  for (const s of [-1, 1]) {
    const f = mesh(G('tfoot', () => S(0.3)), skinM);
    f.scale.set(1, 0.55, 1.25);
    f.position.set(0.33 * s, 0.15, 0.2);
    body.add(f);
    feet.push(f);
  }
  if (hat === 'bow') {
    const bow = new THREE.Group();
    for (const s of [-1, 1]) {
      const b = mesh(G('bow', () => new THREE.ConeGeometry(0.22, 0.4, 10)), toy(0xff4f8b));
      b.rotation.z = (Math.PI / 2) * s;
      b.position.x = 0.2 * s;
      bow.add(b);
    }
    bow.position.set(0, 0.55, 0.1);
    head.add(bow);
  } else if (hat === 'sun') {
    const brim = mesh(G('sunbrim', () => new THREE.CylinderGeometry(0.95, 0.95, 0.06, 20)), toy(0xf2d37a, { rough: 0.9 }));
    brim.position.y = 0.45;
    head.add(brim);
    const crown = mesh(G('suncrown', () => new THREE.CylinderGeometry(0.45, 0.55, 0.4, 16)), toy(0xf2d37a, { rough: 0.9 }));
    crown.position.y = 0.65;
    head.add(crown);
    const band = mesh(G('sunband', () => new THREE.CylinderGeometry(0.56, 0.56, 0.12, 16)), toy(0xff6f61));
    band.position.y = 0.5;
    head.add(band);
  }
  root.scale.setScalar(size);
  root.userData.rig = { kind: 'turtle', body, head, ears: [], arms, eyes, feet, t: r() * 10, blink: 2 + r() * 3, mood: 'idle', moodT: 0 };
  bake(root, [], 0.45, { byColor: true });
  return root;
}

/* ---------- giraffe ---------- */
/* A chubby, upright cartoon giraffe to match the bunnies and turtles: a
   long spotted neck, little horns with round tips, big eyes, a soft muzzle,
   a mane and a tufted tail. Mommy has a bow, Daddy a scarf. */
export function makeGiraffe({ size = 1, seed = 1, hat = null, scarf = null } = {}) {
  const r = rng(seed);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skinM = toy(0xffcf5a, { rough: 0.65 });
  const spotM = toy(0xd9822b, { rough: 0.7 });
  const creamM = toy(0xfff0cc, { rough: 0.7 });
  const hoofM = toy(0x6b4426, { rough: 0.6 });
  const maneM = toy(0xb8601f, { rough: 0.8 });
  const torso = mesh(G('gtorso', () => S(0.62)), skinM);
  torso.scale.set(1, 1.15, 0.88);
  torso.position.y = 1.0;
  body.add(torso);
  const belly = mesh(G('gbelly', () => S(0.42)), creamM);
  belly.scale.set(1, 1.2, 0.5);
  belly.position.set(0, 0.95, 0.38);
  body.add(belly);
  /* the neck, leaning forward a touch */
  const neck = new THREE.Group();
  neck.position.set(0, 1.45, 0.05);
  neck.rotation.x = 0.12;
  body.add(neck);
  const nk = mesh(G('gneck', () => new THREE.CapsuleGeometry(0.25, 1.35, 6, 14)), skinM);
  nk.position.y = 0.75;
  neck.add(nk);
  for (let i = 0; i < 6; i++) {
    const m = mesh(G('gmane', () => S(0.11, 10, 8)), maneM, { cast: false });
    m.position.set(0, 0.25 + i * 0.27, -0.24);
    m.scale.set(0.8, 1.2, 1);
    neck.add(m);
  }
  /* spots: little flattened patches stuck on the body and neck */
  const spot = (parent, x, y, z, nx, nz, sz) => {
    const sp = mesh(G('gspot', () => S(0.12, 10, 8)), spotM, { cast: false });
    sp.position.set(x, y, z);
    sp.scale.set(sz, sz * (0.8 + r() * 0.4), 0.3);
    sp.lookAt(x + nx, y, z + nz);
    parent.add(sp);
  };
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + r() * 0.4;
    if (Math.abs(Math.sin(a)) > 0.92 && Math.cos(a) > 0) continue; /* keep the belly clear */
    const y = 0.75 + r() * 0.55;
    const k = Math.sqrt(Math.max(0, 1 - Math.pow((y - 1.0) / 0.72, 2)));
    const x = Math.sin(a) * 0.62 * k * 1.0, z = Math.cos(a) * 0.62 * k * 0.88;
    if (z > 0.25 && Math.abs(x) < 0.32) continue;
    spot(body, x * 1.01, y, z * 1.01, x, z, 0.9 + r() * 0.5);
  }
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + r();
    const y = 0.3 + i * 0.2;
    spot(neck, Math.sin(a) * 0.25, y, Math.cos(a) * 0.25, Math.sin(a), Math.cos(a), 0.6 + r() * 0.3);
  }
  /* head on top of the neck */
  const head = new THREE.Group();
  head.position.y = 1.65;
  neck.add(head);
  const skull = mesh(G('ghead', () => S(0.5, 22, 16)), skinM);
  skull.scale.set(1, 0.92, 1.05);
  head.add(skull);
  const muzzle = mesh(G('gmuz', () => S(0.34, 18, 12)), creamM);
  muzzle.scale.set(1.15, 0.8, 0.9);
  muzzle.position.set(0, -0.16, 0.36);
  head.add(muzzle);
  for (const sx of [-1, 1]) {
    const n = mesh(G('gnose', () => S(0.045, 8, 6)), hoofM, { cast: false });
    n.position.set(0.1 * sx, -0.08, 0.66);
    head.add(n);
  }
  const eyes = [eye(head, -0.2, 0.12, 0.38, 1.05), eye(head, 0.2, 0.12, 0.38, 1.05)];
  const smile = mesh(G('smile', () => new THREE.TorusGeometry(0.16, 0.035, 6, 14, Math.PI)), toy(0x5a3418), { cast: false });
  smile.rotation.z = Math.PI;
  smile.scale.setScalar(0.8);
  smile.position.set(0, -0.26, 0.6);
  head.add(smile);
  for (const sx of [-1, 1]) {
    const blush = mesh(G('blush', () => S(0.12, 10, 8)), toy(0xff8fb1, { rough: 0.9 }), { cast: false });
    blush.scale.set(1, 0.6, 0.3);
    blush.position.set(0.33 * sx, -0.06, 0.37);
    head.add(blush);
    /* horns with round tips */
    const h = mesh(G('ghorn', () => new THREE.CylinderGeometry(0.06, 0.08, 0.38, 8)), skinM, { cast: false });
    h.position.set(0.16 * sx, 0.52, -0.05);
    h.rotation.z = -0.15 * sx;
    head.add(h);
    const tip = mesh(G('ghtip', () => S(0.1, 10, 8)), maneM, { cast: false });
    tip.position.set(0.19 * sx, 0.72, -0.05);
    head.add(tip);
  }
  const ears = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.42 * sx, 0.3, -0.05);
    const e = mesh(G('gear', () => S(0.16, 12, 8)), skinM, { cast: false });
    e.scale.set(1.5, 0.6, 0.8);
    e.position.x = 0.12 * sx;
    pivot.add(e);
    const ein = mesh(G('gearin', () => S(0.1, 10, 8)), toy(0xffb3c6, { rough: 0.8 }), { cast: false });
    ein.scale.set(1.5, 0.5, 0.5);
    ein.position.set(0.14 * sx, 0, 0.06);
    pivot.add(ein);
    head.add(pivot);
    ears.push(pivot);
  }
  const arms = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.58 * sx, 1.35, 0.12);
    const arm = mesh(G('garm', () => new THREE.CapsuleGeometry(0.13, 0.45, 4, 8)), skinM);
    arm.position.y = -0.3;
    pivot.add(arm);
    const hoof = mesh(G('ghoof', () => S(0.15, 10, 8)), hoofM, { cast: false });
    hoof.position.y = -0.62;
    hoof.scale.set(1, 0.7, 1);
    pivot.add(hoof);
    pivot.rotation.z = 0.4 * sx;
    body.add(pivot);
    arms.push(pivot);
  }
  const feet = [];
  for (const sx of [-1, 1]) {
    const leg = mesh(G('gleg', () => new THREE.CapsuleGeometry(0.15, 0.3, 4, 8)), skinM);
    leg.position.set(0.28 * sx, 0.38, 0.05);
    body.add(leg);
    const f = mesh(G('gfoot', () => S(0.22)), hoofM);
    f.scale.set(1, 0.6, 1.2);
    f.position.set(0.28 * sx, 0.12, 0.12);
    body.add(f);
    feet.push(f);
  }
  /* tail with a tuft */
  const tail = mesh(G('gtail', () => new THREE.CylinderGeometry(0.035, 0.05, 0.6, 6)), skinM, { cast: false });
  tail.position.set(0, 0.9, -0.62);
  tail.rotation.x = 0.6;
  body.add(tail);
  const tuft = mesh(G('gtuft', () => S(0.11, 10, 8)), maneM, { cast: false });
  tuft.position.set(0, 0.66, -0.8);
  body.add(tuft);
  if (hat === 'bow') {
    const bow = new THREE.Group();
    for (const sx of [-1, 1]) {
      const b = mesh(G('bow', () => new THREE.ConeGeometry(0.22, 0.4, 10)), toy(0xff4f8b));
      b.rotation.z = (Math.PI / 2) * sx;
      b.position.x = 0.2 * sx;
      bow.add(b);
    }
    const knot = mesh(G('bowknot', () => S(0.09, 10, 8)), toy(0xff4f8b));
    bow.add(knot);
    bow.position.set(0, 0.55, 0.18);
    bow.scale.setScalar(0.8);
    head.add(bow);
  }
  if (scarf) {
    const sc = mesh(G('gscarf', () => new THREE.TorusGeometry(0.3, 0.1, 8, 18)), toy(scarf, { rough: 0.8 }));
    sc.rotation.x = Math.PI / 2;
    sc.position.y = 0.2;
    neck.add(sc);
  }
  root.scale.setScalar(size);
  root.userData.rig = { kind: 'giraffe', body, head, ears, arms, eyes, feet, t: r() * 10, blink: 2 + r() * 3, mood: 'idle', moodT: 0 };
  bake(root, [], 0.45, { byColor: true });
  return root;
}

/* One member of a family of any kind: mom (bow), dad (hat or scarf),
   kid or baby (small). */
export function makeFamilyMember(kind, role, seed, size = 1) {
  const furs = [FUR.white, FUR.cream, FUR.brown, FUR.grey, FUR.pink, FUR.choc];
  const fam = Math.floor(seed / 5);
  const hat = role === 'mom' ? 'bow' : role === 'dad' ? (kind === 'turtle' ? 'sun' : null) : ['flower', null][seed % 2];
  if (kind === 'turtle') return makeTurtle({ shell: SHELLS[(fam + (role === 'dad' ? 1 : 0)) % SHELLS.length], seed, hat, size });
  if (kind === 'giraffe') return makeGiraffe({ seed, size: size * (role === 'mom' || role === 'dad' ? 0.95 : 1), hat: role === 'mom' ? 'bow' : null, scarf: role === 'dad' ? 0x3f8cff : null });
  return makeBunny({ fur: furs[(fam + (role === 'dad' ? 2 : 0)) % furs.length], seed, hat, scarf: role === 'dad' ? 0x3f8cff : null, size });
}

/* Animate a bunny/turtle rig. mood: idle | wave | cheer | ride | hop | sit */
export function animateRig(obj, dt) {
  const R = obj.userData.rig;
  if (!R) return;
  R.t += dt;
  R.moodT += dt;
  const t = R.t;
  /* blink */
  R.blink -= dt;
  let eyeS = 1;
  if (R.blink < 0.12) eyeS = 0.15;
  if (R.blink < 0) R.blink = 2 + Math.random() * 3.5;
  for (const e of R.eyes) e.scale.y = eyeS * (R.kind === 'turtle' ? 1.15 : 1);

  const b = R.body;
  let bob = Math.sin(t * 2.2) * 0.04;
  let armL = 0.35, armR = 0.35, earSway = Math.sin(t * 1.7) * 0.08;
  b.position.y = 0;
  b.rotation.z = 0;
  b.scale.set(1, 1, 1);
  switch (R.mood) {
    case 'wave':
      armR = 2.5 + Math.sin(t * 9) * 0.35;
      bob = Math.sin(t * 4) * 0.06;
      break;
    case 'cheer': {
      const ph = (t * 3.2) % 1;
      const jump = Math.sin(ph * Math.PI);
      b.position.y = jump * 1.1;
      const sq = ph < 0.1 ? 1 - (0.1 - ph) * 2.5 : 1;
      b.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
      armL = 2.6 + jump * 0.3;
      armR = 2.6 + jump * 0.3;
      earSway = jump * 0.4;
      break;
    }
    case 'ride':
      bob = Math.abs(Math.sin(t * 6)) * 0.08;
      b.rotation.z = Math.sin(t * 1.3) * 0.05;
      armL = 0.9 + Math.sin(t * 3) * 0.1;
      armR = 0.9 + Math.sin(t * 3 + 1) * 0.1;
      break;
    case 'drive':
      bob = Math.abs(Math.sin(t * 6)) * 0.06;
      armL = 1.3;
      armR = 1.3 + Math.sin(t * 2) * 0.1;
      break;
    case 'look':
      R.head.rotation.y = Math.sin(t * 0.8) * 0.6;
      break;
    default:
      break;
  }
  if (R.mood !== 'look') R.head.rotation.y *= 0.9;
  b.position.y += bob;
  R.head.rotation.z = Math.sin(t * 1.1) * 0.06;
  const k = Math.min(1, dt * 10);
  R.arms[0].rotation.z += (-armL - R.arms[0].rotation.z) * k;
  R.arms[1].rotation.z += (armR - R.arms[1].rotation.z) * k;
  for (let i = 0; i < R.ears.length; i++) {
    const e = R.ears[i];
    const s = i ? 1 : -1;
    const flop = e.userData.flop ? -1.1 * s : 0;
    e.rotation.z = -0.18 * s + earSway * s + flop;
    e.rotation.x = Math.sin(t * 2.3 + i) * 0.06;
  }
}

/* ---------- balloons ---------- */
export function makeBalloon(color) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.18, metalness: 0.0, emissive: color, emissiveIntensity: 0.12 });
  const b = mesh(G('balloon', () => S(0.6, 18, 14)), m);
  b.scale.set(1, 1.18, 1);
  b.position.y = 1.6;
  g.add(b);
  const knot = mesh(G('knot', () => new THREE.ConeGeometry(0.12, 0.2, 8)), m, { cast: false });
  knot.position.y = 0.9;
  g.add(knot);
  const str = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.85, 0), new THREE.Vector3(0.05, 0.4, 0), new THREE.Vector3(0, 0, 0)]),
    new THREE.LineBasicMaterial({ color: 0xffffff })
  );
  g.add(str);
  g.userData.ball = b;
  return g;
}

/* ---------- animals ---------- */
function spotsTex(base, spot, seed = 1) {
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  const r = rng(seed);
  g.fillStyle = spot;
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    const x = r() * 256, y = r() * 256, s = 18 + r() * 30;
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * Math.PI * 2;
      const rr = s * (0.7 + r() * 0.5);
      k ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : g.moveTo(x + rr, y);
    }
    g.fill();
  }
  return canvasTexture(c);
}

function legsFor(root, m, xs, zs, len, r = 0.22) {
  const legs = [];
  for (const x of xs)
    for (const z of zs) {
      const pivot = new THREE.Group();
      pivot.position.set(x, len, z);
      const leg = mesh(G('leg' + len + r, () => new THREE.CapsuleGeometry(r, len - r * 2, 4, 8)), m);
      leg.position.y = -len / 2;
      pivot.add(leg);
      root.add(pivot);
      legs.push(pivot);
    }
  return legs;
}

export function makeAnimal(kind, seed = 1) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  let legs = [], head = new THREE.Group(), eyesY = 0, sound = 'moo';
  const addEyes = (hx, hy, hz, s = 1) => {
    eye(head, -hx, hy, hz, s);
    eye(head, hx, hy, hz, s);
  };
  if (kind === 'cow' || kind === 'goat' || kind === 'horse' || kind === 'deer' || kind === 'reindeer' || kind === 'camel') {
    const C = {
      cow: { c: '#fbfbf7', s: '#2b2622', w: 1.9, h: 1.6, l: 3.0, leg: 1.5, neck: 0.4, hs: 0.75, snout: 0xffb3b8, sound: 'moo' },
      goat: { c: '#f1ece0', s: '#c9b89a', w: 1.2, h: 1.1, l: 2.0, leg: 1.2, neck: 0.5, hs: 0.55, snout: 0xd9c8b4, sound: 'baa' },
      horse: { c: '#a8643a', s: '#8c4f2a', w: 1.4, h: 1.5, l: 3.0, leg: 2.0, neck: 1.0, hs: 0.65, snout: 0x6b3a20, sound: 'neigh' },
      deer: { c: '#c98a4f', s: '#f6e6cf', w: 1.1, h: 1.2, l: 2.4, leg: 1.8, neck: 0.9, hs: 0.55, snout: 0x3b2a20, sound: 'boing' },
      reindeer: { c: '#9a7656', s: '#e9dccb', w: 1.4, h: 1.4, l: 2.7, leg: 1.8, neck: 0.8, hs: 0.6, snout: 0xff3b3b, sound: 'boing' },
      camel: { c: '#d9b27a', s: '#c99d62', w: 1.5, h: 1.5, l: 3.0, leg: 2.6, neck: 1.6, hs: 0.6, snout: 0xb88b55, sound: 'boing' },
    }[kind];
    sound = C.sound;
    const tex = spotsTex(C.c, kind === 'cow' ? C.s : C.c, seed);
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
    const dark = toy(kind === 'cow' ? 0x2b2622 : 0x5a3b28, { rough: 0.8 });
    const tor = mesh(roundedBox(C.w, C.h, C.l, 0.5), m);
    tor.position.y = C.leg + C.h / 2 - 0.2;
    body.add(tor);
    legs = legsFor(body, kind === 'cow' ? m : dark, [-C.w * 0.32, C.w * 0.32], [-C.l * 0.32, C.l * 0.32], C.leg, 0.24);
    if (kind === 'camel') {
      const hump = mesh(G('hump', () => S(0.8)), m);
      hump.scale.set(1, 0.9, 1.2);
      hump.position.set(0, C.leg + C.h + 0.2, -0.1);
      body.add(hump);
    }
    const neck = mesh(G('neck' + kind, () => new THREE.CapsuleGeometry(0.32, C.neck, 4, 8)), m);
    neck.position.set(0, C.leg + C.h * 0.8 + C.neck * 0.4, C.l * 0.42);
    neck.rotation.x = 0.5;
    body.add(neck);
    head.position.set(0, C.leg + C.h * 0.85 + C.neck * 0.85, C.l * 0.5 + C.neck * 0.3);
    body.add(head);
    const sk = mesh(roundedBox(C.hs * 1.3, C.hs * 1.2, C.hs * 1.7, C.hs * 0.45), m);
    head.add(sk);
    const sn = mesh(roundedBox(C.hs * 1.15, C.hs * 0.7, C.hs * 0.6, C.hs * 0.25), toy(C.snout, { rough: 0.6 }));
    sn.position.set(0, -C.hs * 0.25, C.hs * 0.85);
    head.add(sn);
    addEyes(C.hs * 0.42, C.hs * 0.2, C.hs * 0.7);
    for (const s of [-1, 1]) {
      const ear = mesh(G('aear', () => S(0.22, 10, 8)), m);
      ear.scale.set(1.4, 0.5, 0.8);
      ear.position.set(C.hs * 0.8 * s, C.hs * 0.35, -C.hs * 0.2);
      head.add(ear);
    }
    if (kind === 'cow' || kind === 'goat') {
      for (const s of [-1, 1]) {
        const h = mesh(G('horn', () => new THREE.ConeGeometry(0.12, 0.5, 8)), toy(0xf3ead2));
        h.position.set(0.35 * s * C.hs * 1.4, C.hs * 0.7, -C.hs * 0.2);
        h.rotation.z = -0.5 * s;
        head.add(h);
      }
      const bell = mesh(G('cowbell', () => new THREE.CylinderGeometry(0.15, 0.3, 0.4, 10)), toy(0xf2c14e, { metal: 0.8, rough: 0.3 }));
      bell.position.set(0, C.leg + C.h * 0.25, C.l * 0.5);
      body.add(bell);
    }
    if (kind === 'deer' || kind === 'reindeer') {
      const am = toy(0xe9dcc4, { rough: 0.7 });
      for (const s of [-1, 1]) {
        const a = new THREE.Group();
        a.position.set(0.3 * s, C.hs * 0.6, -0.1);
        a.rotation.z = -0.4 * s;
        const main = mesh(G('ant', () => new THREE.CylinderGeometry(0.06, 0.09, 1.3, 6)), am);
        main.position.y = 0.6;
        a.add(main);
        for (let k = 0; k < 3; k++) {
          const t = mesh(G('ant2', () => new THREE.CylinderGeometry(0.04, 0.06, 0.6, 6)), am);
          t.position.set(0, 0.4 + k * 0.35, 0.2);
          t.rotation.x = 0.9;
          a.add(t);
        }
        head.add(a);
      }
    }
    if (kind === 'horse') {
      const mane = mesh(roundedBox(0.25, 0.5, C.neck + 0.8, 0.12), dark);
      mane.position.set(0, C.leg + C.h + C.neck * 0.45, C.l * 0.38);
      mane.rotation.x = 0.5;
      body.add(mane);
    }
    const tail = mesh(G('atail', () => new THREE.CapsuleGeometry(0.1, 0.8, 4, 6)), dark);
    tail.position.set(0, C.leg + C.h * 0.6, -C.l / 2 - 0.1);
    tail.rotation.x = -0.4;
    body.add(tail);
  } else if (kind === 'sheep') {
    sound = 'baa';
    const wool = toy(0xfdfcf7, { rough: 1 });
    const r = rng(seed);
    for (let i = 0; i < 14; i++) {
      const p = mesh(G('wool', () => S(0.6, 12, 10)), wool);
      p.position.set((r() - 0.5) * 1.3, 1.9 + (r() - 0.5) * 0.7, (r() - 0.5) * 2.0);
      body.add(p);
    }
    legs = legsFor(body, toy(0x2a2626), [-0.45, 0.45], [-0.7, 0.7], 1.4, 0.16);
    head.position.set(0, 2.3, 1.35);
    body.add(head);
    const sk = mesh(G('sheephead', () => S(0.5, 16, 12)), toy(0x2a2626, { rough: 0.7 }));
    sk.scale.set(0.9, 1, 1.2);
    head.add(sk);
    const tuft = mesh(G('wool', () => S(0.6, 12, 10)), wool);
    tuft.scale.setScalar(0.6);
    tuft.position.set(0, 0.45, -0.05);
    head.add(tuft);
    addEyes(0.22, 0.12, 0.45);
  } else if (kind === 'turtle' || kind === 'tortoise') {
    sound = 'boing';
    const big = kind === 'tortoise';
    const skin = toy(big ? 0x9b8f72 : 0x7ccf8a, { rough: 0.7 });
    const shell = new THREE.MeshStandardMaterial({ map: shellTex(big ? '#7a6243' : '#3fa86b', big ? '#4a3a26' : '#1f6b45'), roughness: 0.5 });
    const sz = big ? 1.5 : 1.1;
    const s = mesh(G('dome', () => new THREE.SphereGeometry(1.3, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2)), shell);
    s.scale.set(sz, sz * (big ? 0.95 : 0.6), sz * 1.2);
    s.position.y = 0.6 * sz;
    body.add(s);
    const under = mesh(G('under', () => new THREE.CylinderGeometry(1.3, 1.2, 0.3, 24)), toy(0xe9d79a));
    under.scale.set(sz, 1, sz * 1.2);
    under.position.y = 0.55 * sz;
    body.add(under);
    legs = legsFor(body, skin, [-0.9 * sz, 0.9 * sz], [-0.9 * sz, 0.9 * sz], 0.65 * sz, 0.28 * sz);
    head.position.set(0, 1.0 * sz, 1.7 * sz);
    body.add(head);
    const sk = mesh(G('thd', () => S(0.5, 16, 12)), skin);
    sk.scale.set(1, 0.9, 1.2);
    sk.scale.multiplyScalar(sz);
    head.add(sk);
    addEyes(0.22 * sz, 0.15 * sz, 0.45 * sz, sz);
  } else if (kind === 'crab') {
    sound = 'boing';
    const red = toy(0xff5a3c, { rough: 0.45 });
    const c = mesh(G('crab', () => S(1)), red);
    c.scale.set(1.3, 0.55, 0.9);
    c.position.y = 1.0;
    body.add(c);
    legs = legsFor(body, red, [-0.9, 0.9], [-0.4, 0, 0.4], 0.9, 0.11);
    legs.forEach((l, i) => (l.rotation.z = i < 3 ? 0.9 : -0.9));
    for (const s of [-1, 1]) {
      const cl = mesh(G('claw', () => S(0.45, 12, 10)), red);
      cl.scale.set(1, 0.7, 1.3);
      cl.position.set(1.4 * s, 1.3, 0.8);
      body.add(cl);
      const stalk = mesh(G('stalk', () => new THREE.CylinderGeometry(0.06, 0.06, 0.6, 6)), red);
      stalk.position.set(0.3 * s, 1.7, 0.45);
      body.add(stalk);
    }
    head.position.set(0, 2.0, 0.45);
    body.add(head);
    addEyes(0.3, 0, 0, 1.2);
  } else if (kind === 'gator') {
    /* a friendly, toothy-grinned alligator: long and low */
    sound = 'boing';
    const skin = toy(0x4f8a3a, { rough: 0.75 });
    const belly = toy(0xd9e3a0, { rough: 0.8 });
    const tor = mesh(roundedBox(1.7, 0.9, 3.6, 0.42), skin);
    tor.position.y = 0.85;
    body.add(tor);
    const bel = mesh(roundedBox(1.5, 0.3, 3.3, 0.14), belly);
    bel.position.y = 0.5;
    body.add(bel);
    for (let i = 0; i < 6; i++) {
      const b = mesh(G('gbump', () => S(0.2, 8, 6)), skin);
      b.position.set(i % 2 ? 0.35 : -0.35, 1.32, 1.3 - i * 0.5);
      body.add(b);
    }
    const tail = mesh(G('gtail', () => new THREE.ConeGeometry(0.5, 3.2, 10)), skin);
    tail.rotation.x = -Math.PI / 2;
    tail.position.set(0, 0.8, -3.2);
    body.add(tail);
    legs = legsFor(body, skin, [-0.95, 0.95], [-1.1, 1.1], 0.55, 0.22);
    head.position.set(0, 1.0, 1.9);
    body.add(head);
    const sk = mesh(roundedBox(1.2, 0.7, 1.0, 0.3), skin);
    sk.position.set(0, 0.1, 0.3);
    head.add(sk);
    const snout = mesh(roundedBox(0.95, 0.42, 1.5, 0.2), skin);
    snout.position.set(0, -0.08, 1.35);
    head.add(snout);
    const grin = mesh(roundedBox(0.98, 0.06, 1.45, 0.03), toy(0xffffff, { rough: 0.4 }));
    grin.position.set(0, -0.2, 1.36);
    head.add(grin);
    for (const sx of [-1, 1]) {
      const bump = mesh(G('geyeb', () => S(0.26, 12, 10)), skin);
      bump.position.set(sx * 0.35, 0.48, 0.25);
      head.add(bump);
    }
    addEyes(0.35, 0.58, 0.4, 0.9);
  } else if (kind === 'flamingo') {
    /* pink, on one long leg (well, two) */
    sound = 'boing';
    const pink = toy(0xff8fb8, { rough: 0.6 });
    const legM = toy(0xff6f9c, { rough: 0.6 });
    const b = mesh(G('fbody', () => S(0.9, 16, 12)), pink);
    b.scale.set(0.85, 0.75, 1.3);
    b.position.y = 3.2;
    body.add(b);
    const wing = mesh(G('fwing', () => S(0.6, 12, 10)), toy(0xff5f93, { rough: 0.6 }));
    wing.scale.set(1.45, 0.7, 1.6);
    wing.position.set(0, 3.35, -0.25);
    body.add(wing);
    legs = legsFor(body, legM, [-0.25, 0.25], [0], 2.7, 0.07);
    const neck = new THREE.Group();
    neck.position.set(0, 3.5, 0.8);
    body.add(neck);
    for (let i = 0; i < 7; i++) {
      const k = i / 6;
      const seg = mesh(G('fneck', () => S(0.18, 10, 8)), pink);
      seg.position.set(0, k * 2.0, Math.sin(k * Math.PI * 1.1) * 0.55);
      neck.add(seg);
    }
    head.position.set(0, 5.6, 0.95);
    body.add(head);
    const sk = mesh(G('fhead', () => S(0.34, 14, 10)), pink);
    head.add(sk);
    const beak = mesh(G('fbeak', () => new THREE.ConeGeometry(0.16, 0.7, 10)), toy(0xfff1e0, { rough: 0.5 }));
    beak.rotation.x = Math.PI / 2 + 0.7;
    beak.position.set(0, -0.2, 0.45);
    head.add(beak);
    const tip = mesh(G('ftip', () => new THREE.ConeGeometry(0.1, 0.3, 8)), toy(0x1b1530));
    tip.rotation.x = Math.PI / 2 + 0.7;
    tip.position.set(0, -0.42, 0.68);
    head.add(tip);
    addEyes(0.2, 0.08, 0.22, 0.7);
  }
  root.userData.rig = { kind, body, head, legs, t: rng(seed)() * 10, sound, mood: 'idle' };
  bake(root, [], 0.45, { byColor: true });
  return root;
}

export function animateAnimal(obj, dt, walking) {
  const R = obj.userData.rig;
  R.t += dt;
  const t = R.t;
  const sp = walking ? 7 : 0;
  R.legs.forEach((l, i) => {
    const ph = i % 2 ? 0 : Math.PI;
    if (R.kind === 'crab') l.rotation.x = Math.sin(t * 14 + ph) * (walking ? 0.4 : 0.05);
    else l.rotation.x = Math.sin(t * sp + ph + (i > 1 ? Math.PI : 0)) * (walking ? 0.5 : 0);
  });
  R.head.rotation.x = Math.sin(t * 1.5) * 0.1 + (R.mood === 'look' ? -0.2 : 0);
  R.head.rotation.y = R.mood === 'look' ? Math.sin(t * 2) * 0.3 : Math.sin(t * 0.5) * 0.2;
  R.body.position.y = walking ? Math.abs(Math.sin(t * sp)) * 0.15 : 0;
}

/* The "!" bubble over an animal on the line. */
export function makeAlert() {
  const c = canvas(128);
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.beginPath();
  g.arc(64, 60, 54, 0, 7);
  g.fill();
  g.beginPath();
  g.moveTo(50, 105);
  g.lineTo(64, 126);
  g.lineTo(78, 105);
  g.fill();
  g.fillStyle = '#ff4d5e';
  g.font = 'bold 90px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('!', 64, 64);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTexture(c), depthTest: false }));
  s.scale.set(3.6, 3.6, 1);
  s.renderOrder = 10;
  return s;
}
