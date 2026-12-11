import * as THREE from 'three';
import { toy, mesh, roundedBox, canvas, canvasTexture } from './util.js';
import { makeBunny, makeFamilyMember, makeAnimal, FUR } from './characters.js';

/* Missions: the reason to drive. Kids can pick an adventure on the map
   (Space Rocket, Ice Cream Party, Zoo Safari, Beach Day, Rescue Squad, or
   Surprise Mix) and every station has its own sign, cute animated friends,
   and celebration props. */

export const HOME = { id: 'home', name: 'Home', icon: '🏠', home: true };
export const PLACES = [
  { id: 'beach', name: 'the Beach', icon: '🏖️' },
  { id: 'grandma', name: "Grandma's House", icon: '👵' },
  { id: 'playground', name: 'the Playground', icon: '🛝' },
  { id: 'farm', name: 'the Farm', icon: '🚜' },
  { id: 'icecream', name: 'the Ice Cream Shop', icon: '🍦' },
  { id: 'zoo', name: 'the Zoo', icon: '🦩' },
];

/* Selectable missions kids can pick before rolling out! */
export const ADVENTURES = [
  { id: 'mix', label: 'Surprise Mix', short: 'Mix', icon: '🎲', desc: 'Space, ice cream, zoo & rescues!', go: 'GO! 🚂', accent: '#ff5fa8' },
  { id: 'space', label: 'Space Rocket', short: 'Space', icon: '🚀', desc: 'Take families to the rocket & blast off!', go: 'TO SPACE! 🚀', accent: '#5b6bff' },
  { id: 'icecream', label: 'Ice Cream Trip', short: 'Ice Cream', icon: '🍦', desc: 'Sweet scoops & party balloons!', go: 'ICE CREAM! 🍦', accent: '#ff6fb5' },
  { id: 'zoo', label: 'Zoo Safari', short: 'Zoo', icon: '🦒', desc: 'Visit flamingos & animal friends!', go: 'TO THE ZOO! 🦒', accent: '#28c76f' },
  { id: 'beach', label: 'Beach Day', short: 'Beach', icon: '🏖️', desc: 'Sunshine, sandcastles & rainbows!', go: 'BEACH DAY! 🏖️', accent: '#20b2ff' },
  { id: 'rescue', label: 'Rescue Squad', short: 'Rescue', icon: '🛟', desc: 'Save families from the rain & lost babies!', go: 'RESCUE! 🛟', accent: '#ff8a1c' },
];

export function adventureById(id) {
  return ADVENTURES.find((a) => a.id === id) || ADVENTURES[0];
}

/* One place per station: the first is always Home. If the player picked a
   themed trip (Ice Cream, Zoo, Beach), guarantee that place at station #1
   (right down the line) so mission 1 heads straight there! */
export function placesFor(n, rnd, adventure = 'mix') {
  const pool = PLACES.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const prefer = { icecream: ['icecream', 'zoo', 'beach'], zoo: ['zoo', 'farm', 'icecream'], beach: ['beach', 'icecream', 'playground'], mix: ['icecream', 'zoo', 'beach'] }[adventure];
  if (prefer) {
    for (let k = prefer.length - 1; k >= 0; k--) {
      const idx = pool.findIndex((p) => p.id === prefer[k]);
      if (idx > 0) pool.unshift(pool.splice(idx, 1)[0]);
    }
  }
  return [HOME, ...pool].slice(0, n);
}

/* Which missions a level plays, in order, tailored to the chosen adventure. */
export function missionPlan(count, little, adventure = 'mix') {
  let seq;
  if (adventure === 'space') {
    seq = [{ type: 'space' }, { type: 'space' }, { type: 'space' }, { type: 'space' }, { type: 'space' }];
  } else if (adventure === 'icecream') {
    seq = [
      { type: 'trip', placeId: 'icecream' },
      little ? { type: 'baby' } : { type: 'trip', placeId: 'beach' },
      { type: 'trip', placeId: 'icecream' },
      { type: 'space' },
      { type: 'trip', placeId: 'icecream' },
    ];
  } else if (adventure === 'zoo') {
    seq = [
      { type: 'trip', placeId: 'zoo' },
      little ? { type: 'baby' } : { type: 'trip', placeId: 'farm' },
      { type: 'trip', placeId: 'zoo' },
      { type: 'space' },
      { type: 'trip', placeId: 'zoo' },
    ];
  } else if (adventure === 'beach') {
    seq = [
      { type: 'trip', placeId: 'beach' },
      little ? { type: 'baby' } : { type: 'trip', placeId: 'icecream' },
      { type: 'trip', placeId: 'beach' },
      { type: 'space' },
      { type: 'trip', placeId: 'beach' },
    ];
  } else if (adventure === 'rescue') {
    seq = little
      ? [{ type: 'baby' }, { type: 'rescue' }, { type: 'baby' }, { type: 'rescue' }, { type: 'baby' }]
      : [{ type: 'rescue' }, { type: 'baby' }, { type: 'rescue' }, { type: 'baby' }, { type: 'rescue' }];
  } else {
    seq = little
      ? [{ type: 'space' }, { type: 'trip', placeId: 'icecream' }, { type: 'baby' }, { type: 'trip', placeId: 'zoo' }, { type: 'space' }]
      : [{ type: 'space' }, { type: 'trip', placeId: 'icecream' }, { type: 'rescue' }, { type: 'baby' }, { type: 'trip', placeId: 'zoo' }];
  }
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
    const ball = mesh(new THREE.SphereGeometry(0.65, 20, 14), stripes(0x3f8cff, 0xffd23f, 6, true));
    at(ball, 10.4, -11).position.y = 1.95;
    const castle = mesh(roundedBox(1.6, 1.0, 1.6, 0.2), toy(0xf2d79a, { rough: 0.95 }));
    at(castle, 13.6, -10.5).position.y = 1.8;
    const sand = mesh(new THREE.CylinderGeometry(4.4, 4.8, 0.4, 24), toy(0xf5dfa8, { rough: 1 }), { cast: false });
    at(sand, 12, -12.5).position.y = 1.1;
    /* friendly waving beach turtle! */
    const turt = makeFamilyMember('turtle', 'kid', seed + 120, 1.05);
    if (turt.userData.rig) turt.userData.rig.mood = 'wave';
    critters.push(at(turt, 10.2, -15.2, -Math.PI / 2));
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
    /* Giant triple-scoop ice cream cone with cherry + sprinkles + cheerful bunny server! */
    const cone = mesh(new THREE.ConeGeometry(0.95, 2.7, 16), toy(0xd99a4e, { rough: 0.7 }));
    cone.rotation.x = Math.PI;
    cone.position.y = 1.35;
    const s1 = mesh(new THREE.SphereGeometry(1.05, 20, 14), toy(0xff9fc4, { rough: 0.3 }));
    s1.position.y = 3.05;
    const s2 = mesh(new THREE.SphereGeometry(0.9, 20, 14), toy(0xa8f5d2, { rough: 0.3 }));
    s2.position.y = 4.3;
    const s3 = mesh(new THREE.SphereGeometry(0.75, 18, 12), toy(0xfff5d6, { rough: 0.3 }));
    s3.position.y = 5.35;
    const cherry = mesh(new THREE.SphereGeometry(0.3, 12, 8), toy(0xe0203a, { rough: 0.18 }));
    cherry.position.y = 6.2;
    const ic = at(new THREE.Group().add(cone, s1, s2, s3, cherry), 12.2, -13);
    ic.scale.setScalar(1.3);
    ic.position.y = 1.4;
    /* Pastel striped ice cream umbrella & friendly waving bunny */
    const pole = mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.8, 8), toy(0xffffff));
    pole.position.y = 1.9;
    const um = mesh(new THREE.ConeGeometry(2.3, 1.0, 12, 1, true), stripes(0xff7eb9, 0xfff6d6));
    um.position.y = 3.7;
    at(new THREE.Group().add(pole, um), 13.5, -17.5).position.y = 1.3;
    const server = makeBunny({ fur: FUR.cream, hat: 'flower', size: 1.05, seed: seed + 303 });
    if (server.userData.rig) server.userData.rig.mood = 'wave';
    critters.push(at(server, 10.2, -16.2, -Math.PI / 2));
  } else if (place.id === 'zoo') {
    for (let i = 0; i < 2; i++) {
      const f = makeAnimal('flamingo', seed + 70 + i);
      critters.push(at(f, 11 + i * 2.6, -13 - i * 2.5, -Math.PI / 2));
    }
    const pond = mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.15, 24), toy(0x5fc7ff, { rough: 0.1 }), { cast: false });
    at(pond, 12.2, -14).position.y = 1.32;
    /* Friendly waving baby giraffe greeting visitors at the Zoo! */
    const gir = makeFamilyMember('giraffe', 'kid', seed + 220, 1.1);
    if (gir.userData.rig) gir.userData.rig.mood = 'wave';
    critters.push(at(gir, 10.4, -17.8, -Math.PI / 2));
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

/* Soft vertical sky-beacon shown above the active destination station so
   kids can spot their mission target from far down the tracks (1 draw call). */
export function makeGoalBeacon() {
  const c = canvas(16, 128);
  const ctx = c.getContext('2d');
  const gr = ctx.createLinearGradient(0, 128, 0, 0);
  gr.addColorStop(0, 'rgba(255,255,255,0.68)');
  gr.addColorStop(0.45, 'rgba(255,255,255,0.28)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 16, 128);
  const tex = canvasTexture(c, { srgb: false });
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffdf59,
    map: tex,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 4.2, 58, 16, 1, true), mat);
  beam.position.y = 29;
  beam.renderOrder = 3;
  const g = new THREE.Group();
  g.add(beam);
  g.visible = false;
  g.userData = { beam, mat };
  return g;
}

/* Joyful Rainbow Celebration Arch spanning all 3 tracks for mid-trip story
   surprises — drive under it for sparkles, confetti & bonus carrots! */
export function makeRainbowArch() {
  const g = new THREE.Group();
  const cols = [0xff5f8f, 0xffd23f, 0x45d6ff];
  const radii = [14.2, 13.0, 11.8];
  cols.forEach((col, i) => {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(radii[i], 0.58, 8, 28, Math.PI),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.35 }),
    );
    arc.position.y = 0.8;
    g.add(arc);
  });
  const cloudM = toy(0xffffff, { rough: 0.85 });
  for (const sx of [-1, 1]) {
    for (const [dx, dy, r] of [[0, 1.4, 2.2], [1.6 * sx, 0.9, 1.6], [-1.4 * sx, 0.8, 1.5]]) {
      const puff = mesh(new THREE.SphereGeometry(r, 12, 10), cloudM, { cast: false });
      puff.position.set(sx * 13.0 + dx, dy, 0);
      g.add(puff);
    }
  }
  g.visible = false;
  return g;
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
