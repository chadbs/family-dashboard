import * as THREE from 'three';
import { getModel } from './glb.js';

/**
 * 4 Iconic Handcrafted 3D Diorama Worlds:
 *   1. Michigan  — Great Lakes Lighthouse, Sleeping Bear Dunes, Cherry & Maple Woods
 *   2. Florida   — Space Coast Rocket Launchpad, Turquoise Turtle Beach & Flamingos
 *   3. Arizona   — Golden Red-Rock Mesas, Natural Sandstone Arch, Cactus Oasis & Giraffes
 *   4. Space     — Low-Gravity Moon Base, Glowing Star Crystals, Earth & ISS in the Sky
 */

export const WORLDS = [
  {
    id: 'michigan',
    name: 'Michigan',
    subtitle: 'Great Lakes & Cherry Dunes',
    emoji: '🌲',
    card: './assets/art/card_michigan.jpg',
    sat: { lat: 44.872, lon: -86.058, zoom: 13 }, // Sleeping Bear Dunes & Lake Michigan
    spyPalette: ['#3d9458', '#1d6fa3'],
    skyTop: 0x3b96f0,
    skyHorizon: 0xdff4ff,
    fogColor: 0xd3f0ff,
    sunColor: 0xfff3d4,
    sunPos: [60, 72, 42],
    waterY: -0.4,
    waterColor: 0x1ca3d8,
    gravity: 28,
    vehicle: 'rover',
    radius: 74,
    missions: [
      { id: 'mi_bunny', kind: 'rescue', emoji: '🐰', targetModel: 'bunny', targetLabel: 'Baby Bunny', title: 'Find Baby Bunny by the Dunes', homePos: [0, 0], targetPos: [-36, -24], seed: 1.1 },
      { id: 'mi_prize', kind: 'prize',  emoji: '🎁', targetModel: 'prize_crate', targetLabel: 'Golden Prize', title: 'Open the Lighthouse Prize', homePos: [0, 0], targetPos: [28, -42], seed: 2.4 },
      { id: 'mi_parade', kind: 'parade', emoji: '🐢', targetModel: 'turtle', targetLabel: 'Lake Turtles', title: 'Start a Turtle Parade!', homePos: [0, 0], spots: [[-26, 22], [18, 32], [38, -8]], seed: 3.7 },
    ],
  },
  {
    id: 'florida',
    name: 'Florida',
    subtitle: 'Space Coast & Turtle Beach',
    emoji: '🌴',
    card: './assets/art/card_florida.jpg',
    sat: { lat: 28.573, lon: -80.649, zoom: 13 }, // Kennedy Space Center & Space Coast
    spyPalette: ['#2fa8a8', '#186a9e'],
    skyTop: 0x2299ff,
    skyHorizon: 0xfff0c8,
    fogColor: 0xe3f6ff,
    sunColor: 0xfff6dc,
    sunPos: [55, 80, 35],
    waterY: -0.35,
    waterColor: 0x18c9c0,
    gravity: 28,
    vehicle: 'rover',
    radius: 74,
    missions: [
      { id: 'fl_turtle', kind: 'rescue', emoji: '🐢', targetModel: 'turtle', targetLabel: 'Baby Sea Turtle', title: 'Help Baby Sea Turtle Home', homePos: [-10, 8], targetPos: [38, 18], seed: 1.9 },
      { id: 'fl_parade', kind: 'parade', emoji: '🦩', targetModel: 'flamingo', targetLabel: 'Pink Flamingos', title: 'Flamingo Beach Parade!', homePos: [-10, 8], spots: [[32, -16], [42, 6], [24, 34]], seed: 3.1 },
      { id: 'fl_prize',  kind: 'prize',  emoji: '🎁', targetModel: 'prize_crate', targetLabel: 'Beach Treasure', title: 'Find the Palm Cove Prize', homePos: [-10, 8], targetPos: [-36, 30], seed: 4.3 },
      { id: 'fl_rocket', kind: 'launch', emoji: '🚀', targetModel: 'rocket', targetLabel: 'Space Rocket', title: 'Launch the Space Coast Rocket!', homePos: [-10, 8], targetPos: [-28, -36], seed: 5.2 },
    ],
  },
  {
    id: 'arizona',
    name: 'Arizona',
    subtitle: 'Red Rock Canyon & Oasis',
    emoji: '🌵',
    card: './assets/art/card_arizona.jpg',
    sat: { lat: 36.998, lon: -110.098, zoom: 13 }, // Monument Valley / Red Rock Country
    spyPalette: ['#cf6f46', '#7a3524'],
    skyTop: 0x3b86df,
    skyHorizon: 0xffd2a6,
    fogColor: 0xffe0be,
    sunColor: 0xffe4b0,
    sunPos: [-65, 58, 45],
    waterY: -0.5,
    waterColor: 0x2ec4b6,
    gravity: 28,
    vehicle: 'rover',
    radius: 74,
    missions: [
      { id: 'az_giraffe', kind: 'rescue', emoji: '🦒', targetModel: 'giraffe', targetLabel: 'Baby Giraffe', title: 'Find Baby Giraffe by the Arch', homePos: [0, 14], targetPos: [30, -34], seed: 1.5 },
      { id: 'az_prize',   kind: 'prize',  emoji: '🎁', targetModel: 'prize_crate', targetLabel: 'Canyon Treasure', title: 'Find the Oasis Prize Chest', homePos: [0, 14], targetPos: [-34, -22], seed: 2.9 },
      { id: 'az_parade',  kind: 'parade', emoji: '🐰', targetModel: 'bunny', targetLabel: 'Desert Bunnies', title: 'Canyon Bunny Parade!', homePos: [0, 14], spots: [[-28, 20], [28, 24], [4, -40]], seed: 4.1 },
    ],
  },
  {
    id: 'space',
    name: 'Space',
    subtitle: 'Rocket Launch, Orbit & Moon',
    emoji: '🚀',
    card: './assets/art/card_space.jpg',
    sat: { lat: 28.573, lon: -80.649, zoom: 5 }, // Earth from Orbit
    spyPalette: ['#243b7a', '#0c1438'],
    skyTop: 0x080d28,
    skyHorizon: 0x223474,
    fogColor: 0x162254,
    sunColor: 0xfff8e6,
    sunPos: [70, 62, -45],
    waterY: null,
    waterColor: null,
    gravity: 12.5, // Floaty low-gravity Moon bounces!
    vehicle: 'moon_rover',
    radius: 72,
    missions: [
      { id: 'sp_crystals', kind: 'parade', emoji: '⭐', targetModel: 'crystal', targetLabel: 'Star Crystals', title: 'Collect 3 Moon Star Crystals!', homePos: [0, 10], spots: [[-28, -22], [32, -18], [6, -42]], seed: 1.7 },
      { id: 'sp_turtle',   kind: 'rescue', emoji: '🐢', targetModel: 'turtle', targetLabel: 'Space Turtle', title: 'Rescue the Floating Space Turtle!', homePos: [0, 10], targetPos: [34, 20], seed: 2.6 },
      { id: 'sp_prize',    kind: 'prize',  emoji: '🎁', targetModel: 'prize_crate', targetLabel: 'Starlight Chest', title: 'Pop the Crater Prize Chest', homePos: [0, 10], targetPos: [-34, 24], seed: 3.9 },
      { id: 'sp_launch',   kind: 'launch', emoji: '🚀', targetModel: 'rocket', targetLabel: 'Moon Rocket', title: 'Blast Off & Parachute Home!', homePos: [0, 10], targetPos: [0, -28], seed: 5.5 },
    ],
  },
];

export function getWorld(id) {
  return WORLDS.find((w) => w.id === id) || WORLDS[0];
}

/* Smooth deterministic value noise */
function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function smoothNoise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}
function fbm(x, z) {
  return smoothNoise(x, z) * 0.65 + smoothNoise(x * 2.1 + 11.3, z * 2.1 - 7.4) * 0.35;
}
const smoothstep = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Analytical smooth terrain height for each world (so both mesh & physics agree 100%).
 */
export function makeHeightFn(worldId) {
  return (x, z) => {
    const r = Math.hypot(x, z);
    if (worldId === 'michigan') {
      /* Rolling grassy island dropping gently into Lake Michigan on the east/north-east */
      const lakeSide = smoothstep(26, 78, x + z * 0.15 + 14);
      const outerDrop = smoothstep(66, 92, r);
      const bluff = Math.exp(-((x - 28) ** 2 + (z + 44) ** 2) / (2 * 22 * 22)) * 5.2;
      const dunes = (fbm(x * 0.032, z * 0.032) - 0.45) * 3.4;
      const roadFlat = 1 - Math.exp(-((r - 30) ** 2) / 48) * 0.72;
      const h = (1.6 + dunes * roadFlat + bluff) * (1 - outerDrop) - lakeSide * 1.9 - outerDrop * 4.5;
      return h;
    }
    if (worldId === 'florida') {
      /* Gentle tropical coast: golden beach sloping to turquoise ocean on the east */
      const seaSlope = smoothstep(32, 74, x + 6);
      const outerDrop = smoothstep(68, 94, r);
      const padMound = Math.exp(-((x + 28) ** 2 + (z + 36) ** 2) / (2 * 16 * 16)) * 2.2;
      const dunes = (fbm(x * 0.035 + 4, z * 0.035) - 0.5) * 2.1;
      return (1.4 + dunes + padMound) * (1 - outerDrop) - seaSlope * 2.6 - outerDrop * 4.2;
    }
    if (worldId === 'arizona') {
      /* Warm flat canyon basin with oasis dip in center-west and soft dunes */
      const oasis = Math.exp(-((x + 22) ** 2 + (z + 10) ** 2) / (2 * 13 * 13)) * 2.3;
      const rim = smoothstep(58, 92, r) * 9.5;
      const roll = (fbm(x * 0.03 + 9, z * 0.03) - 0.5) * 2.2;
      return 1.2 + roll + rim - oasis;
    }
    /* Space: sculpted cratered Moon surface! */
    const craters = [
      [-28, -22, 13, 1.8],
      [30, -18, 15, 2.0],
      [-32, 24, 12, 1.6],
      [26, 26, 14, 1.9],
      [2, -40, 11, 1.4],
    ];
    let h = 0.8 + (fbm(x * 0.04, z * 0.04) - 0.5) * 2.2;
    for (const [cx, cz, cr, depth] of craters) {
      const d = Math.hypot(x - cx, z - cz) / cr;
      if (d < 1.5) {
        const bowl = Math.exp(-d * d * 2.4) * depth;
        const lip = Math.exp(-((d - 0.95) ** 2) / 0.08) * depth * 0.45;
        h += lip - bowl;
      }
    }
    const rim = smoothstep(64, 92, r) * 6.0;
    return h + rim;
  };
}

function makeSkyDome(world) {
  const geo = new THREE.SphereGeometry(280, 28, 18);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color(world.skyTop) },
      uBot: { value: new THREE.Color(world.skyHorizon) },
      uSun: { value: new THREE.Vector3(...world.sunPos).normalize() },
      uSpace: { value: world.id === 'space' ? 1.0 : 0.0 },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop, uBot, uSun;
      uniform float uSpace;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        float k = pow(clamp(vDir.y, 0.0, 1.0), 0.58);
        vec3 col = mix(uBot, uTop, k);
        float s = max(dot(normalize(vDir), uSun), 0.0);
        col += vec3(1.0, 0.92, 0.72) * pow(s, 18.0) * (uSpace > 0.5 ? 0.25 : 0.55);
        col += vec3(1.0, 0.97, 0.85) * pow(s, 180.0) * (uSpace > 0.5 ? 0.4 : 0.85);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return new THREE.Mesh(geo, mat);
}

function buildTerrainMesh(world, heightAt) {
  const SIZE = 210;
  const SEG = 110;
  const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  const c = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = heightAt(x, z);
    pos.setY(i, y);

    const r = Math.hypot(x, z);
    const n = fbm(x * 0.07, z * 0.07);
    const onPath = Math.exp(-((r - 30) ** 2) / 14);

    if (world.id === 'michigan') {
      const sand = new THREE.Color(0xf4dc9c);
      const meadow = new THREE.Color(0x52b848).lerp(new THREE.Color(0x82cf48), n);
      const dirt = new THREE.Color(0xdcb47e);
      c.copy(y < 0.75 ? sand : meadow);
      if (y > 0.5) c.lerp(dirt, onPath * 0.72);
    } else if (world.id === 'florida') {
      const sand = new THREE.Color(0xfbe5a4).lerp(new THREE.Color(0xf2cf84), n);
      const grass = new THREE.Color(0x4ac45c).lerp(new THREE.Color(0x74d652), n);
      const pad = new THREE.Color(0xb8c2cc);
      const beachMix = smoothstep(-5, 22, x);
      c.copy(grass).lerp(sand, beachMix);
      if (y < 0.4) c.copy(sand);
      const onPad = Math.exp(-((x + 28) ** 2 + (z + 36) ** 2) / (2 * 11 * 11));
      c.lerp(pad, onPad * 0.85);
    } else if (world.id === 'arizona') {
      const sand = new THREE.Color(0xe6955a).lerp(new THREE.Color(0xf4b678), n);
      const mesa = new THREE.Color(0xc95a38).lerp(new THREE.Color(0xe07448), n);
      const oasis = new THREE.Color(0x56b654);
      c.copy(sand).lerp(mesa, smoothstep(2.4, 7.5, y));
      const nearOasis = Math.exp(-((x + 22) ** 2 + (z + 10) ** 2) / (2 * 14 * 14));
      c.lerp(oasis, nearOasis * 0.65);
      c.lerp(new THREE.Color(0xf5cb94), onPath * 0.4);
    } else {
      /* Moon surface: soft pastel lilac-silver regolith */
      const base = new THREE.Color(0xb8b8d6).lerp(new THREE.Color(0xd8d8ee), n);
      const craterShade = new THREE.Color(0x8c8cb8);
      c.copy(base).lerp(craterShade, smoothstep(0.6, -0.9, y) * 0.55);
    }
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: world.id === 'space' ? 0.92 : 0.86,
    metalness: 0.0,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

function buildWater(world) {
  if (world.waterY === null) return null;
  const geo = new THREE.PlaneGeometry(340, 340, 28, 28);
  geo.rotateX(-Math.PI / 2);
  const uniforms = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color(world.waterColor).multiplyScalar(0.68) },
    uShallow: { value: new THREE.Color(world.waterColor) },
  };
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms,
    vertexShader: `
      uniform float uTime;
      varying vec3 vW;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * 0.14 + uTime * 1.6) * 0.12 + cos(p.z * 0.16 + uTime * 1.3) * 0.10;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vW = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeep, uShallow;
      varying vec3 vW;
      void main() {
        float w = sin(vW.x * 0.25 + uTime * 1.8) * cos(vW.z * 0.22 - uTime * 1.4);
        vec3 col = mix(uDeep, uShallow, 0.55 + 0.35 * w);
        float sparkle = smoothstep(0.84, 0.98, sin(vW.x * 0.9 + uTime * 2.2) * cos(vW.z * 0.85 - uTime * 1.7));
        col += vec3(0.9, 0.98, 1.0) * sparkle * 0.38;
        gl_FragColor = vec4(col, 0.86);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = world.waterY;
  return { mesh, uniforms };
}

function buildFluffyClouds(count = 14) {
  const grp = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, emissive: 0xfff8ee, emissiveIntensity: 0.16 });
  const puffGeo = new THREE.SphereGeometry(1, 10, 8);
  for (let i = 0; i < count; i++) {
    const cg = new THREE.Group();
    const ang = (i / count) * Math.PI * 2 + 0.3;
    const dist = 55 + (i % 4) * 32;
    cg.position.set(Math.cos(ang) * dist, 34 + (i % 3) * 9, Math.sin(ang) * dist);
    const sc = 3.2 + (i % 3) * 1.3;
    for (const [px, py, pz, r] of [[0, 0, 0, 1.2], [-1.2, -0.2, 0.1, 0.9], [1.2, -0.15, -0.1, 0.95], [0.4, 0.5, 0.2, 0.85], [-0.5, 0.45, -0.2, 0.8]]) {
      const m = new THREE.Mesh(puffGeo, mat);
      m.position.set(px * sc, py * sc, pz * sc);
      m.scale.set(r * sc * 1.2, r * sc * 0.82, r * sc);
      cg.add(m);
    }
    cg.userData.speed = 0.4 + (i % 4) * 0.18;
    grp.add(cg);
  }
  return grp;
}

function buildArizonaLandmarks(scene, heightAt) {
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xd4623d, roughness: 0.85 });
  const rockTop = new THREE.MeshStandardMaterial({ color: 0xe68255, roughness: 0.82 });

  /* Iconic drive-through Natural Sandstone Arch near [30, -34]! */
  const arch = new THREE.Group();
  const ay = heightAt(30, -34);
  arch.position.set(30, ay - 0.5, -34);
  arch.rotation.y = 0.45;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(9.5, 2.3, 10, 20, Math.PI), rockMat);
  ring.scale.set(1.05, 1.12, 0.85);
  ring.castShadow = true;
  ring.receiveShadow = true;
  arch.add(ring);
  for (const sx of [-9.6, 9.6]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 3.6, 4.5, 12), rockMat);
    leg.position.set(sx, 1.4, 0);
    leg.castShadow = true;
    arch.add(leg);
  }
  scene.add(arch);

  /* Towering flat-topped Monument Valley mesas around the horizon */
  const mesas = [[-66, -68, 16, 26], [68, -70, 14, 22], [-74, 48, 15, 20], [74, 52, 17, 24], [0, -82, 22, 30]];
  for (const [mx, mz, mr, mh] of mesas) {
    const g = new THREE.Group();
    g.position.set(mx, heightAt(mx, mz) - 2, mz);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(mr * 0.65, mr, mh, 14), rockMat);
    base.position.y = mh * 0.5;
    base.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(mr * 0.68, mr * 0.70, mh * 0.18, 14), rockTop);
    cap.position.y = mh + mh * 0.06;
    g.add(base, cap);
    scene.add(g);
  }
}

function buildSpaceSkyObjects(scene) {
  /* Twinkling 3D starfield */
  const N = 700;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const c = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const u = Math.random(), v = Math.random();
    const th = u * Math.PI * 2;
    const ph = Math.acos(2 * v - 1);
    const rad = 180 + Math.random() * 65;
    pos[i * 3] = rad * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = Math.abs(rad * Math.cos(ph)) + 8;
    pos[i * 3 + 2] = rad * Math.sin(ph) * Math.sin(th);
    c.setHSL(0.55 + Math.random() * 0.25, 0.5, 0.78 + Math.random() * 0.22);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  const sgeo = new THREE.BufferGeometry();
  sgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  sgeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  scene.add(new THREE.Points(sgeo, new THREE.PointsMaterial({ size: 2.2, vertexColors: true })));

  /* Giant glowing Planet Earth hanging majestically in the Moon sky! */
  const earthGrp = new THREE.Group();
  earthGrp.position.set(-8, 28, -96);
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 128;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#1b6ed6';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#47b85e';
  for (const [x, y, rx, ry] of [[60, 48, 34, 24], [86, 86, 18, 22], [150, 56, 36, 26], [198, 84, 20, 14], [140, 24, 24, 12]]) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath(); ctx.ellipse((i * 41) % 256, 18 + (i * 19) % 92, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(26, 28, 20),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65, emissive: 0x0c2c66, emissiveIntensity: 0.35 })
  );
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(27.6, 24, 18),
    new THREE.MeshBasicMaterial({ color: 0x66c2ff, transparent: true, opacity: 0.20, side: THREE.BackSide })
  );
  earthGrp.add(earth, halo);
  scene.add(earthGrp);

  /* Little drifting Space Station (ISS) orbiting in the sky */
  const iss = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 5.2, 10), new THREE.MeshStandardMaterial({ color: 0xeeeeee, metalness: 0.5, roughness: 0.3 }));
  body.rotation.z = Math.PI / 2;
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x2a66cc, metalness: 0.6, roughness: 0.25, emissive: 0x103066, emissiveIntensity: 0.35 });
  for (const sx of [-2.2, 2.2]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 4.8), panelMat);
    p.position.x = sx;
    iss.add(p);
  }
  iss.add(body);
  iss.position.set(30, 44, -75);
  scene.add(iss);

  return { earth, iss };
}

/**
 * Builds the entire 3D world scene using our Blender 4.0 .glb models!
 */
export async function buildWorldScene(world) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(world.fogColor, world.id === 'space' ? 0.0022 : 0.0036);

  const heightAt = makeHeightFn(world.id);

  /* Lighting: bright sunny Pixar key + sky/ground hemisphere fill */
  const hemi = new THREE.HemisphereLight(
    world.id === 'space' ? 0x8ea8ff : 0xd8f0ff,
    world.id === 'space' ? 0x2c2a4a : 0x769458,
    world.id === 'space' ? 0.95 : 1.05
  );
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(world.sunColor, world.id === 'space' ? 1.85 : 2.15);
  sun.position.set(...world.sunPos);
  sun.castShadow = true;
  const isTV = document.body.classList.contains('tv');
  const sm = isTV || document.body.classList.contains('touch') ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.camera.left = -56;
  sun.shadow.camera.right = 56;
  sun.shadow.camera.top = 56;
  sun.shadow.camera.bottom = -56;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 210;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  scene.add(sun.target);

  scene.add(makeSkyDome(world));
  scene.add(buildTerrainMesh(world, heightAt));

  const water = buildWater(world);
  if (water) scene.add(water.mesh);

  const clouds = world.id === 'space' ? null : buildFluffyClouds(14);
  if (clouds) scene.add(clouds);

  const spaceSky = world.id === 'space' ? buildSpaceSkyObjects(scene) : null;
  if (world.id === 'arizona') buildArizonaLandmarks(scene, heightAt);

  /* Home Pavilion / Clubhouse cottage (on Earth worlds) */
  let homePos = new THREE.Vector3(0, 0, 0);
  const firstHome = world.missions[0]?.homePos || [0, 0];
  homePos.set(firstHome[0], heightAt(firstHome[0], firstHome[1]), firstHome[1]);
  if (world.id !== 'space') {
    const cottage = await getModel('cottage');
    cottage.position.set(homePos.x, homePos.y - 0.1, homePos.z - 6.5);
    cottage.scale.setScalar(1.35);
    scene.add(cottage);
  }

  /* Signature landmarks + biome Blender trees/props */
  let padRocket = null;
  const placeProp = async (name, x, z, sc = 1, ry = 0) => {
    const m = await getModel(name);
    const y = heightAt(x, z);
    if (world.waterY !== null && y < world.waterY + 0.15) return null;
    m.position.set(x, y - 0.12, z);
    m.scale.setScalar(sc);
    m.rotation.y = ry;
    scene.add(m);
    return m;
  };

  if (world.id === 'michigan') {
    await placeProp('lighthouse', 28, -46, 1.55, -0.4);
    const spots = [
      ['tree_pine', -24, -36, 1.3], ['tree_maple', -14, -38, 1.25], ['tree_cherry', -42, -14, 1.2],
      ['tree_pine', -46, 10, 1.4], ['tree_maple', -34, 34, 1.2], ['tree_cherry', -16, 42, 1.25],
      ['tree_pine', 6, 46, 1.35], ['tree_maple', 28, 36, 1.2], ['tree_cherry', 14, -46, 1.15],
      ['tree_pine', -48, -32, 1.45], ['tree_maple', -52, 24, 1.3], ['tree_pine', -18, 24, 1.1],
      ['tree_cherry', 20, -24, 1.15], ['tree_pine', 42, -32, 1.25], ['tree_maple', 46, 16, 1.15],
      ['tree_pine', -8, -48, 1.35],
    ];
    for (let i = 0; i < spots.length; i++) {
      await placeProp(spots[i][0], spots[i][1], spots[i][2], spots[i][3], i * 1.1);
    }
  } else if (world.id === 'florida') {
    /* Space Coast Launchpad & gleaming Rocket! */
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(8.5, 10.5, 1.2, 20),
      new THREE.MeshStandardMaterial({ color: 0x9aa4b2, roughness: 0.7 })
    );
    const py = heightAt(-28, -36);
    pad.position.set(-28, py + 0.3, -36);
    pad.receiveShadow = true;
    scene.add(pad);
    padRocket = await getModel('rocket');
    padRocket.position.set(-28, py + 0.9, -36);
    padRocket.scale.setScalar(1.65);
    scene.add(padRocket);

    const palms = [
      [-42, -12], [-48, 12], [-34, 38], [-12, 46], [14, 42], [28, 28],
      [26, -24], [12, -44], [-46, -28], [-22, 24], [18, 8], [8, -28],
    ];
    for (let i = 0; i < palms.length; i++) {
      await placeProp('tree_palm', palms[i][0], palms[i][1], 1.2 + (i % 3) * 0.18, i * 1.3);
    }
  } else if (world.id === 'arizona') {
    const cacti = [
      [-40, -34], [-48, -6], [-42, 24], [-22, 42], [12, 44], [38, 34],
      [48, 8], [46, -20], [16, -46], [-14, -44], [-28, 12], [22, -12], [32, 12],
    ];
    for (let i = 0; i < cacti.length; i++) {
      await placeProp('cactus', cacti[i][0], cacti[i][1], 1.1 + (i % 3) * 0.22, i * 1.5);
    }
    await placeProp('tree_palm', -26, -16, 1.1, 0.5);
    await placeProp('tree_palm', -16, -14, 1.0, 2.2);
  } else {
    /* Space Moon Base: Launch Rocket + decorative glowing star crystal clusters */
    const py = heightAt(0, -28);
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(8.0, 9.5, 0.9, 20),
      new THREE.MeshStandardMaterial({ color: 0x7480a6, roughness: 0.6, metalness: 0.3 })
    );
    pad.position.set(0, py + 0.2, -28);
    scene.add(pad);
    padRocket = await getModel('rocket');
    padRocket.position.set(0, py + 0.65, -28);
    padRocket.scale.setScalar(1.55);
    scene.add(padRocket);

    const decors = [[-44, -36], [46, -34], [-48, 8], [48, 12], [-22, 44], [24, 42]];
    for (let i = 0; i < decors.length; i++) {
      await placeProp('crystal', decors[i][0], decors[i][1], 1.45 + (i % 2) * 0.4, i * 1.2);
    }
  }

  /* Collectible floating golden stars scattered along scenic loops */
  const starGeo = new THREE.OctahedronGeometry(0.85, 0);
  const starMat = new THREE.MeshStandardMaterial({
    color: 0xffd84a,
    emissive: 0xffa800,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.4,
  });
  const pickups = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rad = 26 + (i % 2) * 8;
    const x = Math.cos(a) * rad;
    const z = Math.sin(a) * rad;
    const y = heightAt(x, z);
    if (world.waterY !== null && y < world.waterY + 0.3) continue;
    const m = new THREE.Mesh(starGeo, starMat);
    m.position.set(x, y + 1.5, z);
    scene.add(m);
    pickups.push({ mesh: m, x, z, baseY: y + 1.5, active: true, respawn: 0 });
  }

  return {
    scene,
    sun,
    heightAt,
    water,
    clouds,
    spaceSky,
    homePos,
    padRocket,
    pickups,
    update(dt, t, focusPos) {
      if (water) water.uniforms.uTime.value = t;
      if (clouds) {
        for (const c of clouds.children) {
          c.position.x += c.userData.speed * dt;
          if (c.position.x > 130) c.position.x = -130;
        }
      }
      if (spaceSky) {
        spaceSky.earth.rotation.y += dt * 0.04;
        spaceSky.iss.position.x = Math.sin(t * 0.12) * 48;
        spaceSky.iss.position.y = 44 + Math.cos(t * 0.2) * 4;
      }
      if (focusPos) {
        sun.position.set(focusPos.x + world.sunPos[0] * 0.8, focusPos.y + world.sunPos[1] * 0.8, focusPos.z + world.sunPos[2] * 0.8);
        sun.target.position.copy(focusPos);
      }
      for (const p of pickups) {
        if (!p.active) {
          p.respawn -= dt;
          if (p.respawn <= 0) { p.active = true; p.mesh.visible = true; }
          continue;
        }
        p.mesh.rotation.y = t * 2.2 + p.x;
        p.mesh.position.y = p.baseY + Math.sin(t * 3.0 + p.z) * 0.35;
      }
    },
  };
}
