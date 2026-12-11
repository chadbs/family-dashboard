import * as THREE from 'three';
import { bake } from './bake.js';
import { toy, mesh, roundedBox, canvas, canvasTexture, rng, shiny } from './util.js';
import { makeBunny, FUR } from './characters.js';

/* The toy steam train. Models face +Z; origin on the rails, centred. */

export const ENGINE_COLORS = {
  red: 0xe63946, blue: 0x2f6fe4, green: 0x1fae5b, yellow: 0xffc21a, pink: 0xff5fa8,
  purple: 0x8b5cf6, orange: 0xff7b1c, teal: 0x14b8a6, black: 0x26262e, gold: 0xd4a017,
};
export const TRIM_FOR = { red: 0xffd23f, blue: 0xffd23f, green: 0xffd23f, yellow: 0xe63946, pink: 0xffffff, purple: 0xffd23f, orange: 0x2f6fe4, teal: 0xffd23f, black: 0xd4a017, gold: 0x26262e };

const geo = {};
const GG = (k, f) => geo[k] || (geo[k] = f());

let _shMat = null;
function contactShadowMat() {
  if (_shMat) return _shMat;
  const c = canvas(128, 128);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 10, 64, 64, 62);
  gr.addColorStop(0, 'rgba(18, 22, 38, 0.52)');
  gr.addColorStop(0.6, 'rgba(18, 22, 38, 0.24)');
  gr.addColorStop(1, 'rgba(18, 22, 38, 0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  _shMat = new THREE.MeshBasicMaterial({ map: canvasTexture(c, { srgb: false }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  return _shMat;
}

function wheelFaceTex(color) {
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = '#222';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = color;
  g.beginPath();
  g.arc(128, 128, 118, 0, 7);
  g.fill();
  g.fillStyle = '#222';
  g.beginPath();
  g.arc(128, 128, 96, 0, 7);
  g.fill();
  g.strokeStyle = color;
  g.lineWidth = 16;
  g.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.beginPath();
    g.moveTo(128, 128);
    g.lineTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100);
    g.stroke();
  }
  g.fillStyle = '#e8e8e8';
  g.beginPath();
  g.arc(128, 128, 26, 0, 7);
  g.fill();
  g.fillStyle = color;
  g.beginPath();
  g.arc(128, 128, 14, 0, 7);
  g.fill();
  return canvasTexture(c);
}

function faceTex() {
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = '#3a3d4a';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#4a4e5e';
  g.beginPath();
  g.arc(128, 128, 120, 0, 7);
  g.fill();
  /* eyes */
  for (const x of [84, 172]) {
    g.fillStyle = '#fff';
    g.beginPath();
    g.ellipse(x, 104, 26, 32, 0, 0, 7);
    g.fill();
    g.fillStyle = '#1b1420';
    g.beginPath();
    g.ellipse(x + 4, 110, 15, 19, 0, 0, 7);
    g.fill();
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(x + 9, 102, 6, 0, 7);
    g.fill();
  }
  g.fillStyle = 'rgba(255,120,150,0.55)';
  for (const x of [56, 200]) {
    g.beginPath();
    g.ellipse(x, 160, 20, 12, 0, 0, 7);
    g.fill();
  }
  g.strokeStyle = '#1b1420';
  g.lineWidth = 10;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(128, 150, 40, 0.2 * Math.PI, 0.8 * Math.PI);
  g.stroke();
  return canvasTexture(c);
}

function rivetTex() {
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = '#3a3d4a';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#555a6b';
  g.beginPath();
  g.arc(128, 128, 118, 0, 7);
  g.fill();
  g.fillStyle = '#c9ccd6';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.beginPath();
    g.arc(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100, 6, 0, 7);
    g.fill();
  }
  g.fillStyle = '#ffd23f';
  g.beginPath();
  g.arc(128, 128, 30, 0, 7);
  g.fill();
  return canvasTexture(c);
}

function canopyTex(color) {
  const c = canvas(256);
  const g = c.getContext('2d');
  const col = '#' + new THREE.Color(color).getHexString();
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#ffffff' : col;
    g.fillRect((i * 256) / 8, 0, 33, 256);
  }
  return canvasTexture(c);
}

/* Both wheels of an axle as one mesh with one material (the tyre takes the
   hub's light grey from the face texture): one draw call instead of six. */
function axle(r, x, faceMat, w = 0.4) {
  const g = GG(`axle${r}_${x}_${w}`, () => {
    const one = (sx) => {
      const c = new THREE.CylinderGeometry(r, r, w, 28);
      const uv = c.attributes.uv;
      const side = (1 + 1) * (28 + 1); /* torso vertices come first */
      for (let i = 0; i < side; i++) uv.setXY(i, 0.5, 0.5);
      c.rotateZ(Math.PI / 2);
      c.translate(sx * x, 0, 0);
      return c;
    };
    const a = one(-1), b = one(1);
    const out = new THREE.BufferGeometry();
    for (const k of ['position', 'normal', 'uv']) {
      const A = a.attributes[k], B = b.attributes[k];
      const arr = new Float32Array(A.array.length + B.array.length);
      arr.set(A.array, 0);
      arr.set(B.array, A.array.length);
      out.setAttribute(k, new THREE.BufferAttribute(arr, A.itemSize));
    }
    const ia = a.index.array, ib = b.index.array, n = a.attributes.position.count;
    const idx = new Uint32Array(ia.length + ib.length);
    idx.set(ia, 0);
    for (let i = 0; i < ib.length; i++) idx[ia.length + i] = ib[i] + n;
    out.setIndex(new THREE.BufferAttribute(idx, 1));
    return out;
  });
  const m = new THREE.Mesh(g, faceMat);
  m.userData.noShadow = true;
  return m;
}

function wheel(r, faceMat, tireMat, w = 0.4) {
  const g = GG('wheel' + r, () => {
    const c = new THREE.CylinderGeometry(r, r, w, 28);
    c.rotateZ(Math.PI / 2);
    return c;
  });
  const m = new THREE.Mesh(g, [tireMat, faceMat, faceMat]);
  m.castShadow = true;
  return m;
}

export function defaultLook() {
  return { engine: 'red', cars: 'blue', chimney: 'classic', count: 2, face: true, steam: 'white', driver: 'white' };
}

export class Train {
  constructor(look = defaultLook()) {
    this.look = { ...defaultLook(), ...look };
    this.vehicles = [];
    this.wheels = [];
    this.rods = [];
    this.seats = [];
    this.group = new THREE.Group();
    this.build();
  }

  build() {
    const L = this.look;
    const main = ENGINE_COLORS[L.engine] ?? ENGINE_COLORS.red;
    const trim = TRIM_FOR[L.engine] ?? 0xffd23f;
    const carC = ENGINE_COLORS[L.cars] ?? ENGINE_COLORS.blue;
    const paint = shiny({ color: main, roughness: 0.42, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.18 });
    const trimM = new THREE.MeshStandardMaterial({ color: trim, roughness: 0.4, metalness: 0.05 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.22, metalness: 0.9 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2b2d36, roughness: 0.55, metalness: 0.3 });
    const black = new THREE.MeshStandardMaterial({ color: 0x1c1d22, roughness: 0.5, metalness: 0.4 });
    const tire = new THREE.MeshStandardMaterial({ color: 0x9aa0aa, roughness: 0.3, metalness: 0.9 });
    const faceW = new THREE.MeshStandardMaterial({ map: wheelFaceTex('#' + new THREE.Color(trim === 0x26262e ? 0xe63946 : main).getHexString()), roughness: 0.4 });
    const carPaint = shiny({ color: carC, roughness: 0.42, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.18 });
    this.mats = { paint, carPaint };

    /* ---- locomotive ---- */
    const loco = new THREE.Group();
    const frame = mesh(roundedBox(3.4, 0.7, 12.6, 0.2), dark);
    frame.position.set(0, 1.55, 0);
    loco.add(frame);
    const board = mesh(roundedBox(4.3, 0.26, 9.4, 0.1), trimM);
    board.position.set(0, 2.05, 0.9);
    loco.add(board);
    const boiler = mesh(GG('boiler', () => new THREE.CylinderGeometry(1.65, 1.65, 7.0, 32).rotateX(Math.PI / 2)), paint);
    boiler.position.set(0, 3.75, 1.8);
    loco.add(boiler);
    for (const z of [-0.6, 1.8, 4.2]) {
      const band = mesh(GG('band', () => new THREE.CylinderGeometry(1.7, 1.7, 0.22, 32).rotateX(Math.PI / 2)), gold);
      band.position.set(0, 3.75, z);
      loco.add(band);
    }
    const smoke = mesh(GG('smokebox', () => new THREE.CylinderGeometry(1.72, 1.72, 1.3, 32).rotateX(Math.PI / 2)), black);
    smoke.position.set(0, 3.75, 5.75);
    loco.add(smoke);
    const front = new THREE.Mesh(GG('front', () => new THREE.CircleGeometry(1.72, 32)), new THREE.MeshStandardMaterial({ map: L.face ? faceTex() : rivetTex(), roughness: 0.5 }));
    front.position.set(0, 3.75, 6.41);
    loco.add(front);

    const chimney = new THREE.Group();
    chimney.position.set(0, 5.2, 5.4);
    let tipY = 2;
    if (L.chimney === 'funnel') {
      const c = mesh(GG('funnel', () => new THREE.CylinderGeometry(1.15, 0.5, 1.9, 20)), black);
      c.position.y = 0.95;
      chimney.add(c);
      const rim = mesh(GG('frim', () => new THREE.TorusGeometry(1.15, 0.12, 8, 24).rotateX(Math.PI / 2)), gold);
      rim.position.y = 1.9;
      chimney.add(rim);
      tipY = 2;
    } else if (L.chimney === 'tall') {
      const c = mesh(GG('tall', () => new THREE.CylinderGeometry(0.5, 0.6, 3.0, 18)), black);
      c.position.y = 1.5;
      chimney.add(c);
      const cap = mesh(GG('tcap', () => new THREE.CylinderGeometry(0.75, 0.55, 0.4, 18)), gold);
      cap.position.y = 3.1;
      chimney.add(cap);
      tipY = 3.3;
    } else {
      const c = mesh(GG('classic', () => new THREE.CylinderGeometry(0.62, 0.72, 1.7, 18)), black);
      c.position.y = 0.85;
      chimney.add(c);
      const cap = mesh(GG('ccap', () => new THREE.CylinderGeometry(0.92, 0.65, 0.42, 18)), L.chimney === 'gold' ? gold : black);
      cap.position.y = 1.85;
      chimney.add(cap);
      const rim = mesh(GG('crim', () => new THREE.TorusGeometry(0.9, 0.09, 8, 24).rotateX(Math.PI / 2)), gold);
      rim.position.y = 2.05;
      chimney.add(rim);
      tipY = 2.1;
      if (L.chimney === 'star') {
        const st = mesh(starGeo(), gold);
        st.position.y = 3.0;
        st.userData.spin = true;
        chimney.add(st);
        this.star = st;
      }
    }
    loco.add(chimney);
    this.chimneyTip = new THREE.Object3D();
    this.chimneyTip.position.set(0, 5.2 + tipY, 5.4);
    loco.add(this.chimneyTip);

    const dome = mesh(GG('dome', () => new THREE.SphereGeometry(0.85, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2)), gold);
    dome.position.set(0, 5.25, 2.3);
    dome.scale.set(1, 1.1, 1.2);
    loco.add(dome);
    const sand = mesh(GG('sand', () => new THREE.SphereGeometry(0.6, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2)), paint);
    sand.position.set(0, 5.3, 0.4);
    loco.add(sand);
    const whistle = mesh(GG('whistle', () => new THREE.CylinderGeometry(0.16, 0.22, 0.9, 10)), gold);
    whistle.position.set(0, 5.6, -0.9);
    loco.add(whistle);
    this.whistleTip = new THREE.Object3D();
    this.whistleTip.position.set(0, 6.2, -0.9);
    loco.add(this.whistleTip);

    /* lamp */
    const lamp = mesh(GG('lamp', () => new THREE.CylinderGeometry(0.42, 0.42, 0.6, 16).rotateX(Math.PI / 2)), gold);
    lamp.position.set(0, 5.55, 6.0);
    loco.add(lamp);
    const lens = new THREE.Mesh(GG('lens', () => new THREE.CircleGeometry(0.34, 16)), new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xfff0a0, emissiveIntensity: 2.2 }));
    lens.position.set(0, 5.55, 6.31);
    loco.add(lens);
    this.lamp = lens;

    /* buffer beam + cowcatcher */
    const beam = mesh(roundedBox(4.0, 0.7, 0.45, 0.1), trimM);
    beam.position.set(0, 1.65, 6.45);
    loco.add(beam);
    for (const s of [-1, 1]) {
      const bf = mesh(GG('buffer', () => new THREE.CylinderGeometry(0.22, 0.22, 0.5, 10).rotateX(Math.PI / 2)), dark);
      bf.position.set(1.4 * s, 1.65, 6.85);
      loco.add(bf);
    }
    const cc = mesh(GG('cow', () => {
      const s = new THREE.Shape();
      s.moveTo(-1.9, 0);
      s.lineTo(1.9, 0);
      s.lineTo(1.2, 1.1);
      s.lineTo(-1.2, 1.1);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: 1.3, bevelEnabled: false });
      g.rotateX(-Math.PI / 2);
      g.translate(0, 0, 0);
      return g;
    }), trimM);
    cc.position.set(0, 0.35, 7.9);
    cc.rotation.x = -0.15;
    cc.scale.set(1, 1, 1);
    loco.add(cc);

    /* cylinders */
    for (const s of [-1, 1]) {
      const cyl = mesh(GG('cyl', () => new THREE.CylinderGeometry(0.55, 0.55, 1.8, 16).rotateX(Math.PI / 2)), paint);
      cyl.position.set(1.95 * s, 1.75, 4.6);
      loco.add(cyl);
    }

    /* cab */
    const cabBack = -6.0, cabFront = -2.2;
    const cab = new THREE.Group();
    const wallM = paint;
    const lower = mesh(roundedBox(4.1, 1.7, cabFront - cabBack, 0.25), wallM);
    lower.position.set(0, 2.95, (cabBack + cabFront) / 2);
    cab.add(lower);
    const frontWall = mesh(roundedBox(4.1, 3.2, 0.35, 0.12), wallM);
    frontWall.position.set(0, 4.6, cabFront);
    cab.add(frontWall);
    for (const s of [-1, 1]) {
      const win = new THREE.Mesh(GG('cabwin', () => new THREE.CircleGeometry(0.5, 18)), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, roughness: 0.05, metalness: 0.3 }));
      win.position.set(1.05 * s, 5.0, cabFront + 0.19);
      cab.add(win);
    }
    for (const x of [-1.85, 1.85])
      for (const z of [cabBack + 0.25, cabFront - 0.2]) {
        const post = mesh(GG('post', () => new THREE.CylinderGeometry(0.15, 0.15, 3.0, 8)), trimM);
        post.position.set(x, 5.2, z);
        cab.add(post);
      }
    const roof = mesh(roundedBox(4.7, 0.45, cabFront - cabBack + 1.2, 0.2), trimM);
    roof.position.set(0, 6.8, (cabBack + cabFront) / 2);
    cab.add(roof);
    loco.add(cab);

    const driver = makeBunny({ fur: FUR[L.driver] ?? FUR.white, hat: 'engineer', seed: 3, size: 1.0 });
    driver.position.set(0, 2.3, -4.0);
    driver.userData.rig.mood = 'drive';
    loco.add(driver);
    this.driver = driver;

    /* wheels */
    const drivers = [-0.9, 2.0];
    for (const z of drivers) {
      const w = axle(1.3, 1.72, faceW);
      w.position.set(0, 1.3, z);
      loco.add(w);
      this.wheels.push({ m: w, r: 1.3 });
    }
    for (const z of [4.6, -4.6]) {
      const w = axle(0.75, 1.7, faceW, 0.35);
      w.position.set(0, 0.75, z);
      loco.add(w);
      this.wheels.push({ m: w, r: 0.75 });
    }
    for (const s of [-1, 1]) {
      const rod = mesh(GG('rod', () => new THREE.BoxGeometry(0.2, 0.32, 3.4)), new THREE.MeshStandardMaterial({ color: 0xd9dde5, metalness: 0.9, roughness: 0.25 }));
      rod.position.set(2.0 * s, 1.3, 0.55);
      loco.add(rod);
      this.rods.push({ m: rod, phase: s > 0 ? 0 : Math.PI / 2, cy: 1.3, cz: 0.55 });
    }
    loco.userData.len = 14.5;
    this.loco = loco;
    this.vehicles.push(loco);
    this.group.add(loco);

    /* ---- tender with carrots ---- */
    const tender = new THREE.Group();
    const tf = mesh(roundedBox(3.2, 0.6, 6.2, 0.15), dark);
    tf.position.y = 1.4;
    tender.add(tf);
    const tb = mesh(roundedBox(4.0, 2.2, 6.0, 0.35), paint);
    tb.position.y = 2.8;
    tender.add(tb);
    const tstripe = mesh(roundedBox(4.08, 0.3, 6.08, 0.12), trimM);
    tstripe.position.y = 3.3;
    tender.add(tstripe);
    const pile = new THREE.Group();
    const carrotM = toy(0xff8a1c, { rough: 0.5 });
    const leafM = toy(0x3fbf4f, { rough: 0.6 });
    const r = rng(9);
    for (let i = 0; i < 16; i++) {
      const c = new THREE.Group();
      const body = mesh(GG('carrot', () => new THREE.ConeGeometry(0.32, 1.5, 10).rotateX(Math.PI)), carrotM);
      c.add(body);
      const lf = mesh(GG('leaf', () => new THREE.ConeGeometry(0.22, 0.6, 6)), leafM);
      lf.position.y = 1.0;
      c.add(lf);
      c.position.set((r() - 0.5) * 3, 4.1 + r() * 0.5, (r() - 0.5) * 4.8);
      c.rotation.set((r() - 0.5) * 2.5, r() * 6, (r() - 0.5) * 2.5);
      pile.add(c);
    }
    tender.add(pile);
    for (const z of [-1.8, 1.8]) {
      const w = axle(0.75, 1.7, faceW, 0.35);
      w.position.set(0, 0.75, z);
      tender.add(w);
      this.wheels.push({ m: w, r: 0.75 });
    }
    tender.userData.len = 7;
    this.vehicles.push(tender);
    this.group.add(tender);

    /* ---- passenger cars ---- */
    const canopy = new THREE.MeshStandardMaterial({ map: canopyTex(carC), roughness: 0.7 });
    for (let k = 0; k < L.count; k++) {
      const car = new THREE.Group();
      const f = mesh(roundedBox(3.2, 0.6, 9.2, 0.15), dark);
      f.position.y = 1.4;
      car.add(f);
      const tub = mesh(roundedBox(4.1, 1.7, 9.0, 0.45), carPaint);
      tub.position.y = 2.55;
      car.add(tub);
      const lip = mesh(roundedBox(4.25, 0.25, 9.15, 0.12), trimM);
      lip.position.y = 3.4;
      car.add(lip);
      const floor = mesh(roundedBox(3.5, 0.2, 8.4, 0.08), toy(0x7a4a2a, { rough: 0.8 }), { cast: false });
      floor.position.y = 3.3;
      car.add(floor);
      for (const x of [-1.85, 1.85])
        for (const z of [-4.1, 4.1]) {
          const p = mesh(GG('cpost', () => new THREE.CylinderGeometry(0.12, 0.12, 3.6, 8)), toy(0xffffff, { rough: 0.4 }));
          p.position.set(x, 5.1, z);
          car.add(p);
        }
      const roof = mesh(roundedBox(4.6, 0.35, 9.6, 0.15), canopy);
      roof.position.y = 7.0;
      car.add(roof);
      /* scalloped valance */
      for (let i = 0; i < 9; i++)
        for (const s of [-1, 1]) {
          const sc = mesh(GG('scallop', () => new THREE.SphereGeometry(0.5, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), i % 2 ? toy(0xffffff, { rough: 0.7 }) : carPaint, { cast: false });
          sc.position.set(2.28 * s, 6.85, -4.2 + i * 1.05);
          sc.scale.set(0.25, 0.6, 1);
          car.add(sc);
        }
      const seatsHere = [];
      for (const z of [-2.2, 2.0]) {
        const bench = mesh(roundedBox(3.4, 0.5, 1.0, 0.15), trimM);
        bench.position.set(0, 3.55, z - 0.9);
        car.add(bench);
        const seat = new THREE.Object3D();
        seat.position.set(0, 2.85, z);
        car.add(seat);
        seatsHere.push(seat);
      }
      for (const z of [-3.0, 3.0]) {
        const w = axle(0.75, 1.7, faceW, 0.35);
        w.position.set(0, 0.75, z);
        car.add(w);
        this.wheels.push({ m: w, r: 0.75 });
      }
      car.userData.len = 10;
      this.vehicles.push(car);
      this.seats.push(...seatsHere);
      this.group.add(car);
    }
    /* Soft grounded contact-shadow oval beneath every car so the train feels
       solidly planted on the rails from any camera angle */
    const shMat = contactShadowMat();
    for (const v of this.vehicles) {
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.6, v.userData.len + 1.4).rotateX(-Math.PI / 2), shMat);
      sh.position.y = 0.08;
      sh.userData.noShadow = true;
      sh.userData.noBake = true;
      sh.renderOrder = 1;
      v.add(sh);
    }
    this.group.traverse((o) => {
      if (o.isMesh) o.castShadow = !o.userData.noShadow;
    });
    const keep = [...this.wheels.map((w) => w.m), ...this.rods.map((r) => r.m), ...this.seats, this.chimneyTip, this.whistleTip];
    for (const v of this.vehicles) bake(v, keep);
  }

  /* Distances from the front of the train to each vehicle's centre. */
  offsets() {
    const out = [];
    let d = 0;
    for (const v of this.vehicles) {
      const l = v.userData.len;
      out.push(d + l / 2);
      d += l + 0.6;
    }
    return out;
  }

  animate(dt, speed, t) {
    for (const w of this.wheels) w.m.rotation.x += (speed * dt) / w.r;
    const ang = this.wheels[0] ? this.wheels[0].m.rotation.x : 0;
    for (const r of this.rods) {
      r.m.position.y = r.cy + Math.sin(ang + r.phase) * 0.55;
      r.m.position.z = r.cz + Math.cos(ang + r.phase) * 0.55;
    }
    if (this.star) this.star.rotation.y += dt * 2;
  }

  dispose() {
    this.group.traverse((o) => {
      if (o.isMesh && o.geometry && !Object.values(geo).includes(o.geometry)) o.geometry.dispose?.();
    });
  }
}

function starGeo() {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 ? 0.35 : 0.8;
    i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
  g.center();
  return g;
}
