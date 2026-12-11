import * as THREE from 'three';
import { Area, loadMosaic, loadHeights, colorGrid } from './geo.js';
import { Terrain, groundMaterial, makeWater } from './terrain.js';
import { NearTiles } from './neartiles.js';
import { buildNetwork, buildTrackMesh, offsetPath, LANES, LANE_W } from './track.js';
import { plantTrees, plantCover, makePyramid, makeClouds, makeStars, makeAurora, makeHouse, WIND } from './scenery.js';
import { PYRAMIDS } from './levels.js';
import { canvasTexture, rng, smooth } from './util.js';
import { makeSkyDome, trackMask } from './skydome.js';

/* Builds one place: ground from the real photo and elevation, sky and
   light for its time of day, the track network, trees and landmarks. */

export const TIMES = {
  morning: { elev: 26, az: 115, turb: 3.5, ray: 1.4, sun: 0xfff1dc, sunI: 2.85, hemiS: 0xd0e9ff, hemiG: 0x73885e, hemiI: 0.72, fog: 0xa8c6e4, density: 0.00007, exposure: 1.04 },
  noon: { elev: 60, az: 170, turb: 2.5, ray: 1.0, sun: 0xfffdf8, sunI: 3.05, hemiS: 0xd4edff, hemiG: 0x7c9062, hemiI: 0.68, fog: 0xa4c4e6, density: 0.000065, exposure: 0.96 },
  golden: { elev: 15, az: 245, turb: 5, ray: 2.0, sun: 0xffd18f, sunI: 2.95, hemiS: 0xffe4c6, hemiG: 0x806444, hemiI: 0.70, fog: 0xe0bf98, density: 0.00008, exposure: 1.04 },
  sunset: { elev: 7, az: 262, turb: 7, ray: 2.6, sun: 0xffa666, sunI: 2.75, hemiS: 0xffc6aa, hemiG: 0x6f4d3c, hemiI: 0.75, fog: 0xe39a76, density: 0.00008, exposure: 1.12 },
  night: { elev: 30, az: 200, sun: 0xb0c8ff, sunI: 1.05, hemiS: 0x4264b8, hemiG: 0x1e2a4a, hemiI: 1.0, fog: 0x0d1838, density: 0.00012, exposure: 1.42, night: true },
};

export async function buildWorld(level, renderer, onProgress) {
  const T = TIMES[level.time] || TIMES.noon;
  const scene = new THREE.Scene();
  const Z = level.z || 17;
  const inner = new Area(level.lat, level.lon, Z, level.innerN || 12);
  const outer = new Area(level.lat, level.lon, level.outerZ || Z - 3, level.outerN || 8);
  const N1 = inner.N * inner.N, N2 = outer.N * outer.N;
  let done = 0;
  const total = N1 + N2 + 20;
  const tick = () => onProgress && onProgress(Math.min(1, ++done / total));
  const fb = { base: level.snow ? [200, 205, 215] : level.time === 'sunset' || level.id === 'giza' ? [200, 150, 100] : [92, 140, 70] };

  const [innerC, outerC, hIn, hOut] = await Promise.all([
    loadMosaic(inner, tick, fb),
    loadMosaic(outer, tick, fb),
    loadHeights(inner, Z - 2, tick),
    loadHeights(outer, outer.z - 2, tick),
  ]);
  const exag = level.exag || 1;
  const L = level.loop;
  const base = hIn(L.dx, L.dz);
  const ground = (x, z) => {
    const h = inner.minX < x && x < inner.minX + inner.size && inner.minZ < z && z < inner.minZ + inner.size ? hIn(x, z) : hOut(x, z);
    return (Math.max(h, -12) - base) * exag;
  };
  const outerGround = (x, z) => (Math.max(hOut(x, z), -12) - base) * exag;
  const waterY = level.sea ? (0 - base) * exag + 0.3 : null;

  /* track */
  const net = buildNetwork({ ...level, branches: [] }, ground, waterY, inner);
  net.lanes = LANES.map((l) => (l === 0 ? net.main : offsetPath(net.main, l)));
  const stations = placeStations(level, net);
  const pads = stations.map((s) => ({ x: s.px, z: s.pz, y: s.y + 0.3, r: 16 }));

  const terrain = new Terrain(inner, ground, 180);
  terrain.carve(net.lanes, pads);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const tvBox = /BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent) || /[?&]tv\b/.test(location.search);
  /* Cap TV ground texture size (2048px inner / 1024px outer, 4x aniso) so
     Tegra X1 spends far less texture bandwidth under the painted ground. */
  const shrink = (c, max) => {
    if (!tvBox || c.width <= max) return c;
    const d = document.createElement('canvas');
    d.width = d.height = max;
    d.getContext('2d').drawImage(c, 0, 0, max, max);
    return d;
  };
  const an = Math.min(tvBox ? 4 : 8, maxAniso);
  const tIn = canvasTexture(shrink(innerC, 2048), { aniso: an });
  const tOut = canvasTexture(shrink(outerC, 1024), { aniso: Math.min(4, an) });
  const sat = level.time === 'night' ? 1.04 : 1.12;
  /* Painted ground up close (?photo shows the plain satellite photo) */
  const paint = !level.snow && inner.online !== false && !/[?&]photo/.test(location.search);
  /* Skip zoom-19 NearTiles under painted ground and on TV to eliminate
     mid-drive 2048x2048 mipmap upload hitches (opt in with ?near). */
  const wantNear = /[?&]near\b/.test(location.search) || (!paint && !tvBox && !/[?&]nonear/.test(location.search));
  const near = inner.online !== false && wantNear ? new NearTiles(renderer, inner) : null;
  const mask = trackMask(inner, [net.main], LANE_W + 4.4);
  const dry = { giza: 1, monument: 1, galapagos: 0.35 }[level.id] || 0;
  const sand = level.id === 'monument' ? 0xd99a6c : 0xe4c28a;
  const gIn = terrain.mesh(groundMaterial(tIn, { snow: level.snow, sat, near, paint, mask, dry, sand, waterY }), { skirt: 5 });
  scene.add(gIn);

  const far = new Terrain(outer, outerGround, 80);
  {
    const n = far.n, cell = far.step;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = outer.minX + i * cell, z = outer.minZ + j * cell;
        const m = cell * 1.5;
        const deep = x > inner.minX + m && x < inner.minX + inner.size - m && z > inner.minZ + m && z < inner.minZ + inner.size - m;
        far.h[j * n + i] += deep ? -80 : -3;
      }
  }
  const gOut = far.mesh(groundMaterial(tOut, { snow: level.snow, sat, paint, dry, sand }));
  gOut.receiveShadow = false;
  scene.add(gOut);

  let water = null;
  if (waterY !== null) {
    water = makeWater(waterY, outer.size, outer.minX + outer.size / 2, outer.minZ + outer.size / 2, new THREE.Vector3(0, 1, 0));
    scene.add(water);
  }

  /* track meshes */
  const groundAt = (x, z) => terrain.heightAt(x, z);
  scene.add(buildTrackMesh(net.main, groundAt, { lanes: LANES }));

  /* sky + light */
  const sunDir = new THREE.Vector3();
  const phi = THREE.MathUtils.degToRad(90 - T.elev), theta = THREE.MathUtils.degToRad(T.az);
  sunDir.setFromSphericalCoords(1, phi, theta);
  let sky = null, stars = null, aurora = null;
  let fogC = T.fog;
  if (!T.night) {
    sky = makeSkyDome(level.time, sunDir);
    scene.add(sky);
    const P = sky.userData.palette;
    fogC = new THREE.Color(P.horizon).lerp(new THREE.Color(P.haze), 0.25).getHex();
  } else {
    scene.background = nightSky();
    stars = makeStars(scene);
    aurora = makeAurora(scene, { x: 0, z: 0 });
  }
  scene.fog = new THREE.FogExp2(fogC, T.night ? T.density : T.density * 2.05);
  if (water) water.material.uniforms.uSun.value.copy(sunDir);

  /* Warm key sun + bright sky fill so shadows stay soft and colorful */
  const hemi = new THREE.HemisphereLight(T.hemiS, T.hemiG, T.night ? T.hemiI : T.hemiI * 1.45);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(T.sun, T.sunI);
  sun.position.copy(sunDir).multiplyScalar(280);
  sun.castShadow = true;
  /* Tight shadow box + 1024 map on TV/mobile = crisp soft shadows at 4x less GPU cost */
  const mobileOrTV = !!(renderer.userData?.mobile || renderer.userData?.tv || renderer.userData?.quality === 'low');
  const sm = mobileOrTV ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  const sc = sun.shadow.camera;
  sc.left = -56; sc.right = 56; sc.top = 56; sc.bottom = -56; sc.near = 20; sc.far = 650;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.07;
  scene.add(sun, sun.target);

  /* environment reflections from the sky */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  if (sky) {
    const s2 = makeSkyDome(level.time, sunDir);
    s2.scale.setScalar(100);
    envScene.add(s2);
  } else {
    envScene.background = new THREE.Color(0x1a2a55);
  }
  const env = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = T.night ? 0.52 : 0.36;
  pmrem.dispose();

  /* trees */
  const grid = inner.online !== false ? colorGrid(innerC) : null;
  const allPaths = net.lanes;
  const nearTrack = trackDistance(allPaths);
  const avoid = stations.map((s) => ({ x: s.px, z: s.pz, r: 45 }));
  const props = [];
  if ((level.props || []).includes('pyramids')) {
    for (const p of PYRAMIDS) {
      const w = inner.world(p.lat, p.lon);
      const py = makePyramid(p.base, p.h * exag);
      const y = Math.min(groundAt(w.x, w.z), groundAt(w.x + p.base / 3, w.z), groundAt(w.x - p.base / 3, w.z));
      py.position.set(w.x, y - 2, w.z);
      scene.add(py);
      avoid.push({ x: w.x, z: w.z, r: p.base * 0.8 });
      props.push(py);
    }
  }
  const treeScale = renderer.userData?.quality === 'low' ? 0.55 : mobileOrTV ? 0.78 : 1;
  const trees = plantTrees(scene, {
    kind: level.trees.kind, count: Math.round(level.trees.count * treeScale),
    grid, area: inner, heightAt: groundAt, nearTrack, waterY, seed: level.loop.seed, dark: level.trees.dark, avoid,
  });

  const coverKind = level.snow ? null : level.id === 'giza' || level.id === 'monument' ? 'rock' : level.id === 'galapagos' ? 'dry' : 'grass';
  if (coverKind) {
    plantCover(scene, {
      paths: allPaths, area: inner, grid, heightAt: groundAt, nearTrack, waterY, kind: coverKind, avoid,
      count: renderer.userData?.quality === 'low' ? 1400 : mobileOrTV ? 2100 : 2800, seed: level.loop.seed + 11,
    });
  }

  /* storybook cottages around each station */
  const r = rng(level.loop.seed + 3);
  for (const s of stations) {
    for (let i = 0; i < 3; i++) {
      const h = makeHouse(level.loop.seed * 10 + i + s.idx * 3);
      const side = 1;
      const along = (i - 1) * 26 + (r() - 0.5) * 6;
      const out = 42 + r() * 18;
      const x = s.px + s.tx * along + s.tz * out * side, z = s.pz + s.tz * along - s.tx * out * side;
      if (nearTrack(x, z) < 22) continue;
      h.position.set(x, groundAt(x, z) - 0.2, z);
      h.rotation.y = Math.atan2(-s.tz, s.tx) + (r() - 0.5) * 0.5;
      h.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      scene.add(h);
    }
  }

  const clouds = T.night ? null : makeClouds(scene, { x: 0, z: 0 }, 20, level.loop.seed, level.time === 'sunset' ? 0xffd8c6 : 0xffffff);

  return {
    scene, inner, outer, terrain, net, stations, waterY, water, sky, stars, aurora, sun, hemi, T,
    groundAt, nearTrack, sunDir, innerCanvas: innerC, near, trees, clouds, props, online: inner.online,
    update(dt, t, focus, fwd) {
      WIND.uTime.value = t;
      if (water) water.material.uniforms.uTime.value = t;
      gIn.material.userData.uTime.value = t;
      if (aurora) aurora.userData.mat.uniforms.uTime.value = t;
      if (focus) {
        /* Lead the shadow box slightly ahead of the train where the eye looks */
        const fx = focus.x + (fwd ? fwd.x * 26 : 0);
        const fz = focus.z + (fwd ? fwd.z * 26 : 0);
        sun.position.set(fx + sunDir.x * 280, focus.y + sunDir.y * 280, fz + sunDir.z * 280);
        sun.target.position.set(fx, focus.y, fz);
        if (stars) stars.position.copy(focus);
      }
      if (clouds) {
        for (let i = 0; i < clouds.children.length; i++) {
          const c = clouds.children[i];
          c.position.x += dt * (3.2 + (i % 3) * 1.1);
          if (c.position.x > 4200) c.position.x = -4200;
        }
      }
    },
    dispose() {
      if (near) near.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const ms = Array.isArray(o.material) ? o.material : [o.material];
          ms.forEach((m) => {
            if (m.map && m.map !== tIn) m.map.dispose?.();
            m.dispose();
          });
        }
      });
      tIn.dispose();
      tOut.dispose();
      env.dispose();
    },
  };
}

function nightSky() {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#03061a');
  gr.addColorStop(0.55, '#0b1640');
  gr.addColorStop(1, '#1b2c66');
  g.fillStyle = gr;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* Stations sit on the straightest stretches, spread around the loop and
   clear of the junctions. */
function placeStations(level, net) {
  const main = net.main;
  const n = level.stations;
  const out = [];
  const blocked = (s) =>
    net.branches.some((b) => {
      const a = b.sA - 120, c = b.sB + 120;
      return (s > a && s < c) || (s + main.L > a && s + main.L < c);
    });
  for (let i = 0; i < n; i++) {
    const center = (main.L * (i + 0.15)) / n;
    let best = null, bestScore = 1e9;
    for (let k = -0.3; k <= 0.3; k += 0.01) {
      const s = main.wrap(center + (k * main.L) / n);
      if (blocked(s)) continue;
      const c = main.curvature(s, 30) + main.curvature(s + 25, 30) + main.curvature(s - 25, 30);
      const g = Math.abs(main.at(s + 25).y - main.at(s - 25).y) / 50;
      const score = c * 400 + g * 20 + Math.abs(k) * 0.4;
      if (score < bestScore) { bestScore = score; best = s; }
    }
    if (best === null) best = main.wrap(center);
    const o = main.at(best);
    out.push({
      idx: i, s: best, x: o.x, y: o.y, z: o.z, tx: o.tx, tz: o.tz,
      /* the station sits beside the LEFT track */
      lx: o.x + o.tz * LANE_W, lz: o.z - o.tx * LANE_W,
      px: o.x + o.tz * (9 + LANE_W), pz: o.z - o.tx * (9 + LANE_W),
    });
  }
  return out;
}

/* Distance to the nearest track sample, via a coarse grid. */
export function trackDistance(paths) {
  const cell = 40;
  const grid = new Map();
  const key = (a, b) => a * 92821 + b;
  for (const p of paths)
    for (let i = 0; i < p.n; i += 2) {
      const k = key(Math.floor(p.x[i] / cell), Math.floor(p.z[i] / cell));
      let a = grid.get(k);
      if (!a) grid.set(k, (a = []));
      a.push(p.x[i], p.z[i]);
    }
  return (x, z) => {
    const cx = Math.floor(x / cell), cz = Math.floor(z / cell);
    let best = 1e9;
    for (let dz = -1; dz <= 1; dz++)
      for (let dx = -1; dx <= 1; dx++) {
        const a = grid.get(key(cx + dx, cz + dz));
        if (!a) continue;
        for (let q = 0; q < a.length; q += 2) {
          const d = (a[q] - x) ** 2 + (a[q + 1] - z) ** 2;
          if (d < best) best = d;
        }
      }
    return Math.sqrt(best);
  };
}

export { smooth };
