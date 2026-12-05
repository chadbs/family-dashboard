import * as THREE from 'three';
import { Area, loadMosaic, loadHeights, colorGrid } from './geo.js';
import { Terrain, groundMaterial, makeWater } from './terrain.js';
import { NearTiles } from './neartiles.js';
import { buildNetwork, buildTrackMesh, offsetPath, LANES, LANE_W } from './track.js';
import { plantTrees, plantCover, makePyramid, makeClouds, makeStars, makeAurora, makeHouse } from './scenery.js';
import { PYRAMIDS } from './levels.js';
import { canvasTexture, rng, smooth } from './util.js';
import { makeSkyDome, trackMask } from './skydome.js';

/* Builds one place: ground from the real photo and elevation, sky and
   light for its time of day, the track network, trees and landmarks. */

export const TIMES = {
  morning: { elev: 24, az: 115, turb: 3.5, ray: 1.4, sun: 0xfff0d8, sunI: 3.0, hemiS: 0xcfe6ff, hemiG: 0x6c7f5a, hemiI: 0.62, fog: 0xa8c6e4, density: 0.00007, exposure: 0.96 },
  noon: { elev: 62, az: 170, turb: 2.5, ray: 1.0, sun: 0xffffff, sunI: 3.3, hemiS: 0xd2ebff, hemiG: 0x7a8a60, hemiI: 0.58, fog: 0xa4c4e6, density: 0.000065, exposure: 0.85 },
  golden: { elev: 13, az: 245, turb: 5, ray: 2.0, sun: 0xffcf8a, sunI: 3.1, hemiS: 0xffe2c4, hemiG: 0x7a6040, hemiI: 0.6, fog: 0xe0bf98, density: 0.00008, exposure: 0.96 },
  sunset: { elev: 5, az: 262, turb: 7, ray: 2.6, sun: 0xffa060, sunI: 2.8, hemiS: 0xffc2a6, hemiG: 0x6a4a3a, hemiI: 0.65, fog: 0xe39a76, density: 0.00008, exposure: 1.08 },
  night: { elev: 30, az: 200, sun: 0xa8c0ff, sunI: 0.9, hemiS: 0x3a5aa8, hemiG: 0x1a2340, hemiI: 0.9, fog: 0x0d1838, density: 0.00012, exposure: 1.47, night: true },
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
  /* one big loop, three tracks side by side (the train steers between them) */
  const net = buildNetwork({ ...level, branches: [] }, ground, waterY, inner);
  net.lanes = LANES.map((l) => (l === 0 ? net.main : offsetPath(net.main, l)));
  const stations = placeStations(level, net);
  const pads = stations.map((s) => ({ x: s.px, z: s.pz, y: s.y + 0.3, r: 16 }));

  const terrain = new Terrain(inner, ground, 255);
  terrain.carve(net.lanes, pads);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const tvBox = /BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent);
  /* Full anisotropic filtering keeps the photo sharp out to the horizon.
     The TV gets less map data: the photo at most 2048 px (it mostly only
     says where grass and roads go under the painted ground) and 4x
     filtering, since the ground fills most of the screen every frame. */
  const shrink = (c, max) => {
    if (!tvBox || c.width <= max) return c;
    const d = document.createElement('canvas');
    d.width = d.height = max;
    d.getContext('2d').drawImage(c, 0, 0, max, max);
    return d;
  };
  const an = Math.min(tvBox ? 4 : 16, maxAniso);
  const tIn = canvasTexture(shrink(innerC, 2048), { aniso: an });
  const tOut = canvasTexture(shrink(outerC, 1024), { aniso: an });
  const sat = level.time === 'night' ? 1.0 : 1.06;
  /* the painted ground up close (?photo shows the plain satellite photo) */
  const paint = !level.snow && inner.online !== false && !/[?&]photo/.test(location.search);
  /* Sharper photos streamed in around the train (see neartiles.js). Only
     where the plain photo shows up close (snow, ?photo) and never on the
     TV: under the painted ground they added almost nothing, and every
     tile meant a picture decode plus rebuilding a 2048x2048 texture's
     mipmaps mid-drive, which showed up as hitches. */
  const wantNear = /[?&]near\b/.test(location.search) || (!paint && !tvBox && !/[?&]nonear/.test(location.search));
  const near = inner.online !== false && wantNear ? new NearTiles(renderer, inner) : null;
  /* where the track runs, so the ground can seat it in a worn shoulder */
  const mask = trackMask(inner, [net.main], LANE_W + 4.2);
  /* deserts keep their sand */
  const dry = { giza: 1, monument: 1, galapagos: 0.35 }[level.id] || 0;
  const sand = level.id === 'monument' ? 0xd99a6c : 0xe2bd84;
  const gIn = terrain.mesh(groundMaterial(tIn, { snow: level.snow, sat, near, paint, mask, dry, sand, waterY }), { skirt: 5 });
  scene.add(gIn);

  const far = new Terrain(outer, outerGround, 160);
  /* Sink the far ground well under the near ground so cuttings never meet it. */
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
    /* the painted sky; the far distance fades into its horizon */
    sky = makeSkyDome(level.time, sunDir);
    scene.add(sky);
    const P = sky.userData.palette;
    fogC = new THREE.Color(P.horizon).lerp(new THREE.Color(P.haze), 0.25).getHex();
  } else {
    scene.background = nightSky();
    stars = makeStars(scene);
    aurora = makeAurora(scene, { x: 0, z: 0 });
  }
  scene.fog = new THREE.FogExp2(fogC, T.night ? T.density : T.density * 2.1);
  if (water) water.material.uniforms.uSun.value.copy(sunDir);

  /* bright, sky-blue fill: stylised shadows stay light and cool, never black */
  const hemi = new THREE.HemisphereLight(T.hemiS, T.hemiG, T.night ? T.hemiI : T.hemiI * 1.55);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(T.sun, T.sunI);
  sun.position.copy(sunDir).multiplyScalar(300);
  sun.castShadow = true;
  const sm = 2048;
  sun.shadow.mapSize.set(sm, sm);
  const sc = sun.shadow.camera;
  sc.left = -75; sc.right = 75; sc.top = 75; sc.bottom = -75; sc.near = 10; sc.far = 900;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.06;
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
  scene.environmentIntensity = T.night ? 0.5 : 0.32;
  pmrem.dispose();

  /* trees, where the photo has trees */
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
  const trees = plantTrees(scene, {
    kind: level.trees.kind, count: renderer.userData?.quality === 'low' ? Math.round(level.trees.count * 0.6) : level.trees.count,
    grid, area: inner, heightAt: groundAt, nearTrack, waterY, seed: level.loop.seed, dark: level.trees.dark, avoid,
  });

  const coverKind = level.snow ? null : level.id === 'giza' || level.id === 'monument' ? 'rock' : level.id === 'galapagos' ? 'dry' : 'grass';
  if (coverKind) {
    plantCover(scene, {
      paths: allPaths, area: inner, grid, heightAt: groundAt, nearTrack, waterY, kind: coverKind, avoid,
      count: renderer.userData?.quality === 'low' ? 1800 : 3600, seed: level.loop.seed + 11,
    });
  }

  /* a few toy houses around each station */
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

  const clouds = T.night ? null : makeClouds(scene, { x: 0, z: 0 }, 22, level.loop.seed, level.time === 'sunset' ? 0xffd3c0 : 0xffffff);

  return {
    scene, inner, outer, terrain, net, stations, waterY, water, sky, stars, aurora, sun, hemi, T,
    groundAt, nearTrack, sunDir, innerCanvas: innerC, near, trees, clouds, props, online: inner.online,
    update(dt, t, focus) {
      if (water) water.material.uniforms.uTime.value = t;
      gIn.material.userData.uTime.value = t;
      if (aurora) aurora.userData.mat.uniforms.uTime.value = t;
      if (focus) {
        sun.position.copy(focus).addScaledVector(sunDir, 300);
        sun.target.position.copy(focus);
        if (stars) stars.position.copy(focus);
      }
      if (clouds) clouds.children.forEach((c, i) => { c.position.x += dt * (4 + (i % 3)); });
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
