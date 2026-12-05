import * as THREE from 'three';
import { toy, mesh, roundedBox, canvas, canvasTexture } from './util.js';
import { makeBunny, makeAnimal, FUR } from './characters.js';

/* Missions: the reason to drive. A family wants to go somewhere (the Beach,
   Grandma's House...), a family is stuck in the rain and needs a ride home,
   or a lost baby needs to get back to Mommy and Daddy. Every station is a
   place with its own sign and something to see, and the train is how the
   families get there. */

export const HOME = { id: 'home', name: 'Home', icon: '🏠', home: true };
export const PLACES = [
  { id: 'beach', name: 'the Beach', icon: '🏖️' },
  { id: 'grandma', name: "Grandma's House", icon: '👵' },
  { id: 'playground', name: 'the Playground', icon: '🛝' },
  { id: 'farm', name: 'the Farm', icon: '🚜' },
  { id: 'icecream', name: 'the Ice Cream Shop', icon: '🍦' },
  { id: 'zoo', name: 'the Zoo', icon: '🦩' },
];

/* One place per station: the first is always Home. */
export function placesFor(n, rnd) {
  const pool = PLACES.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return [HOME, ...pool].slice(0, n);
}

/* Which missions a level plays, in order. */
export function missionPlan(count, little) {
  const seq = little ? ['baby', 'space', 'trip', 'baby', 'space'] : ['trip', 'space', 'rescue', 'baby', 'space', 'trip'];
  return seq.slice(0, count);
}

/* Something to see at each place, set behind the platform (station space:
   +x away from the track, z along it). Returns {group, critters[]} where
   critters want animateRig/animateAnimal each frame. */
export function placeProps(place, seed) {
  const g = new THREE.Group();
  const critters = [];
  const at = (o, x, z, ry = 0) => {
    o.position.set(x, 1.3, z);
    o.rotation.y = ry;
    g.add(o);
    return o;
  };
  if (place.id === 'home') {
    /* a heart on the mailbox and a welcome mat */
    const post = mesh(new THREE.CylinderGeometry(0.15, 0.15, 2.2, 8), toy(0x8a5a3c));
    const box = mesh(roundedBox(0.9, 0.7, 1.3, 0.2), toy(0xff5f8f, { rough: 0.4 }));
    box.position.y = 1.2;
    post.add(box);
    post.position.y = 1.1;
    at(new THREE.Group().add(post), 11, -14);
    const mat = mesh(roundedBox(2.4, 0.08, 1.6, 0.05), toy(0xffd23f, { rough: 0.9 }), { cast: false });
    at(mat, 12.6, 8).position.y = 0.05;
  } else if (place.id === 'beach') {
    const pole = mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.2, 8), toy(0xffffff));
    pole.position.y = 2.1;
    const um = mesh(new THREE.ConeGeometry(2.6, 1.1, 12, 1, true), stripes(0xff4d5e, 0xffffff));
    um.position.y = 4.1;
    const umb = new THREE.Group().add(pole, um);
    at(umb, 12, -14).position.y = 0;
    const ball = mesh(new THREE.SphereGeometry(0.6, 20, 14), stripes(0x3f8cff, 0xffd23f, 6, true));
    at(ball, 10.4, -11).position.y = 1.9;
    const castle = mesh(roundedBox(1.6, 1.0, 1.6, 0.2), toy(0xf2d79a, { rough: 0.95 }));
    at(castle, 13.6, -10.5).position.y = 1.8;
    const sand = mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.4, 24), toy(0xf5dfa8, { rough: 1 }), { cast: false });
    at(sand, 12, -12.5).position.y = 1.1;
  } else if (place.id === 'grandma') {
    const gran = makeBunny({ fur: FUR.grey, hat: 'flower', size: 1.15, seed: seed + 900 });
    gran.userData.rig.mood = 'wave';
    critters.push(at(gran, 10.5, -12, -Math.PI / 2));
    const pie = mesh(new THREE.CylinderGeometry(0.7, 0.6, 0.35, 18), toy(0xd99a4e, { rough: 0.7 }));
    const table = mesh(roundedBox(1.8, 0.2, 1.8, 0.08), toy(0xffffff));
    table.position.y = 1.2;
    pie.position.y = 1.5;
    const leg = mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.2, 8), toy(0x8a5a3c));
    leg.position.y = 0.6;
    at(new THREE.Group().add(table, pie, leg), 12.8, -15);
  } else if (place.id === 'playground') {
    const slide = new THREE.Group();
    const ramp = mesh(roundedBox(1.4, 0.2, 5, 0.08), toy(0xffd23f, { rough: 0.35 }));
    ramp.position.set(0, 1.6, 0);
    ramp.rotation.x = -0.55;
    const tower = mesh(roundedBox(1.8, 3.2, 1.8, 0.15), toy(0x3f8cff, { rough: 0.5 }));
    tower.position.set(0, 1.6, -2.6);
    const roof = mesh(new THREE.ConeGeometry(1.5, 1.2, 4), toy(0xff4d5e, { rough: 0.5 }));
    roof.position.set(0, 3.8, -2.6);
    roof.rotation.y = Math.PI / 4;
    slide.add(ramp, tower, roof);
    at(slide, 12.5, -12, Math.PI / 2).position.y = 1.3;
    const sw = mesh(new THREE.TorusGeometry(1.6, 0.14, 8, 20, Math.PI), toy(0xa66bff));
    sw.position.y = 1.6;
    at(new THREE.Group().add(sw), 12.5, -17);
  } else if (place.id === 'farm') {
    const cow = makeAnimal('cow', seed + 50);
    cow.scale.setScalar(0.8);
    critters.push(at(cow, 12.5, -13, -Math.PI / 2));
    const hay = mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.3, 16), toy(0xe8c25a, { rough: 1 }));
    hay.rotation.z = Math.PI / 2;
    at(hay, 10.6, -17.5).position.y = 2.2;
  } else if (place.id === 'icecream') {
    const cone = mesh(new THREE.ConeGeometry(0.9, 2.6, 16), toy(0xd99a4e, { rough: 0.7 }));
    cone.rotation.x = Math.PI;
    cone.position.y = 1.3;
    const s1 = mesh(new THREE.SphereGeometry(1.0, 20, 14), toy(0xff9fc4, { rough: 0.35 }));
    s1.position.y = 3.0;
    const s2 = mesh(new THREE.SphereGeometry(0.85, 20, 14), toy(0xfff3dc, { rough: 0.35 }));
    s2.position.y = 4.3;
    const cherry = mesh(new THREE.SphereGeometry(0.28, 12, 8), toy(0xe0203a, { rough: 0.2 }));
    cherry.position.y = 5.2;
    const ic = at(new THREE.Group().add(cone, s1, s2, cherry), 12, -13);
    ic.scale.setScalar(1.3);
    ic.position.y = 1.4;
  } else if (place.id === 'zoo') {
    for (let i = 0; i < 2; i++) {
      const f = makeAnimal('flamingo', seed + 70 + i);
      critters.push(at(f, 11 + i * 2.6, -13 - i * 2.5, -Math.PI / 2));
    }
    const pond = mesh(new THREE.CylinderGeometry(3, 3, 0.15, 24), toy(0x5fc7ff, { rough: 0.1 }), { cast: false });
    at(pond, 12.2, -14).position.y = 1.32;
  }
  return { group: g, critters };
}

function stripes(a, b, n = 8, round = false) {
  const c = canvas(128, 64);
  const x = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    x.fillStyle = '#' + new THREE.Color(i % 2 ? b : a).getHexString();
    if (round) x.fillRect(0, (i * 64) / n, 128, 64 / n + 1);
    else x.fillRect((i * 128) / n, 0, 128 / n + 1, 64);
  }
  return new THREE.MeshStandardMaterial({ map: canvasTexture(c), roughness: 0.45, side: THREE.DoubleSide });
}

/* A grey rain cloud over a stranded family, with falling drops. */
export function makeRainCloud() {
  const g = new THREE.Group();
  const m = toy(0x9aa3b5, { rough: 0.9 });
  const puffs = [[0, 0, 0, 1.6], [1.5, -0.2, 0.3, 1.2], [-1.5, -0.1, -0.2, 1.3], [0.4, 0.6, -0.5, 1.1], [-0.6, 0.4, 0.8, 1.0]];
  for (const [x, y, z, r] of puffs) {
    const p = mesh(new THREE.SphereGeometry(r, 16, 12), m, { cast: false });
    p.position.set(x, y, z);
    g.add(p);
  }
  const drops = [];
  const dm = toy(0x6fb8ff, { rough: 0.1 });
  const dg = new THREE.CapsuleGeometry(0.06, 0.4, 2, 6);
  for (let i = 0; i < 16; i++) {
    const d = mesh(dg, dm, { cast: false });
    d.position.set((Math.random() - 0.5) * 3.6, -Math.random() * 5, (Math.random() - 0.5) * 3);
    g.add(d);
    drops.push(d);
  }
  g.userData.drops = drops;
  return g;
}

export function animateRain(cloud, dt) {
  for (const d of cloud.userData.drops) {
    d.position.y -= dt * 9;
    if (d.position.y < -5.5) d.position.y = -0.8;
  }
}

/* "HELP!" sign held up by the stranded family. */
export function makeHelpSign() {
  const c = canvas(256, 128);
  const x = c.getContext('2d');
  x.fillStyle = '#fff8e6';
  x.fillRect(0, 0, 256, 128);
  x.strokeStyle = '#e63946';
  x.lineWidth = 12;
  x.strokeRect(6, 6, 244, 116);
  x.fillStyle = '#e63946';
  x.font = 'bold 78px "Fredoka Variable","Fredoka",sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText('HELP!', 128, 68);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: canvasTexture(c), roughness: 0.6, side: THREE.DoubleSide }));
  board.position.y = 3.2;
  const stick = mesh(new THREE.CylinderGeometry(0.07, 0.07, 3, 6), toy(0x8a5a3c));
  stick.position.y = 1.5;
  const g = new THREE.Group().add(board, stick);
  return g;
}

/* A little suitcase for families going on a trip. */
export function makeSuitcase(color) {
  const g = new THREE.Group();
  const b = mesh(roundedBox(0.9, 0.7, 0.35, 0.1), toy(color, { rough: 0.5 }));
  b.position.y = 0.35;
  const h = mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 12, Math.PI), toy(0x2b2d36));
  h.position.y = 0.72;
  g.add(b, h);
  return g;
}
