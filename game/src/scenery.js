import * as THREE from 'three';
import { bake } from './bake.js';
import { toy, mesh, roundedBox, canvas, canvasTexture, rng, softDot, PALETTE, hex, addRim, shiny } from './util.js';

/* ---------- trees ---------- */

/* Lumpy foliage: an icosphere pushed in and out by smooth noise, so a crown
   reads as a mass of leaves rather than a ball. */
function lumpy(r, detail, seed) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    const k = 1 + 0.13 * Math.sin(n.x * 5.1 + seed) * Math.sin(n.y * 4.3 + seed * 1.7) * Math.sin(n.z * 4.7 + seed * 0.6)
      + 0.06 * Math.sin(n.x * 11 + n.z * 9 + seed);
    v.multiplyScalar(k);
    if (v.y < -r * 0.35) v.y = -r * 0.35 + (v.y + r * 0.35) * 0.4; /* flatter underside */
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/* Shade a part dark at the bottom and sunlit at the top (baked ambient
   occlusion), with a little speckle, as vertex colours. */
function shadeY(geo, y0, y1, lo = 0.5, hi = 1.12, seed = 1) {
  const pos = geo.attributes.position, col = [];
  for (let i = 0; i < pos.count; i++) {
    const t = Math.min(1, Math.max(0, (pos.getY(i) - y0) / (y1 - y0)));
    const sp = 0.94 + 0.12 * Math.abs(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453 % 1);
    const k = (lo + (hi - lo) * Math.pow(t, 0.8)) * sp;
    col.push(k, k, k);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return geo;
}

function treeParts(kind) {
  const trunkM = new THREE.MeshStandardMaterial({ color: 0x5c3d26, roughness: 0.95 });
  const leaf = (c) => addRim(new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, vertexColors: true }), 0.3, 0xe8ffb0);
  const P = [];
  const add = (geo, mat, x, y, z, tint) => {
    geo.translate(x, y, z);
    P.push({ geo, mat, tint });
  };
  if (kind === 'round' || kind === 'blossom') {
    const trunk = new THREE.CylinderGeometry(0.38, 0.7, 6.4, 8);
    trunk.translate(0, 3.2, 0);
    const br1 = new THREE.CylinderGeometry(0.18, 0.3, 2.6, 6);
    br1.rotateZ(0.8); br1.translate(0.9, 5.6, 0);
    const br2 = new THREE.CylinderGeometry(0.16, 0.28, 2.4, 6);
    br2.rotateZ(-0.75); br2.rotateY(0.6); br2.translate(-0.8, 5.4, 0.4);
    add(shadeY(mergeGeos([trunk, br1, br2]), 0, 7, 0.75, 1.05), trunkM, 0, 0, 0);
    trunkM.vertexColors = true;
    const m = leaf(0xffffff);
    const blobs = [
      [0, 1.2, 0, 3.3], [1.9, 0.1, 0.8, 2.4], [-1.8, 0.0, -0.5, 2.5], [0.4, -0.3, -1.9, 2.3],
      [-0.6, 0.2, 1.9, 2.2], [0.7, 2.6, 0.3, 2.1], [-1.0, 2.2, -0.6, 1.8],
    ].map(([x, y, z, r], i) => {
      const g = lumpy(r, i === 0 ? 2 : 1, i * 2.3 + 1); /* low-poly: 660 triangles a tree, not 2240 */
      g.translate(x, y, z);
      return g;
    });
    const crown = mergeGeos(blobs);
    shadeY(crown, -2.2, 4.8, 0.42, 1.15, 3);
    add(crown, m, 0, 7.8, 0, true);
  } else if (kind === 'pine' || kind === 'snowpine') {
    add(new THREE.CylinderGeometry(0.4, 0.6, 4, 6), trunkM, 0, 2, 0);
    const m = leaf(0xffffff);
    const cones = [];
    [[3.4, 5, 4.6], [2.7, 4.4, 7.0], [1.9, 3.6, 9.2]].forEach(([r, h, y]) => {
      const c = new THREE.ConeGeometry(r, h, 9);
      c.translate(0, y, 0);
      cones.push(c);
    });
    add(shadeY(mergeGeos(cones), 2.0, 11.0, 0.45, 1.1), m, 0, 0, 0, true);
    if (kind === 'snowpine') {
      const caps = [];
      [[2.0, 2.2, 6.5], [1.5, 2.0, 8.6], [1.0, 1.8, 10.5]].forEach(([r, h, y]) => {
        const c = new THREE.ConeGeometry(r, h, 9);
        c.translate(0, y, 0);
        caps.push(c);
      });
      add(mergeGeos(caps), new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.7 }), 0, 0, 0);
    }
  } else if (kind === 'palm') {
    /* a chunky cartoon palm: a gently curving ringed trunk, a big crown of
       folded fronds that catch the light on both sides, and coconuts */
    const segs = [];
    const lean = (y) => 0.018 * y * y;
    for (let i = 0; i < 8; i++) {
      const y0 = i * 1.35;
      const c = new THREE.CylinderGeometry(0.62 - i * 0.035, 0.72 - i * 0.035, 1.25, 9);
      c.translate(0, 0.62, 0);
      /* bulge in the middle of each ring for the classic stacked look */
      const pp = c.attributes.position;
      for (let k = 0; k < pp.count; k++) {
        const t = pp.getY(k) / 1.25;
        const b = 1 + 0.12 * Math.sin(t * Math.PI);
        pp.setX(k, pp.getX(k) * b);
        pp.setZ(k, pp.getZ(k) * b);
      }
      c.computeVertexNormals();
      c.rotateZ(-0.035 * i);
      c.translate(lean(y0 + 0.6), y0, 0);
      segs.push(c);
    }
    const trunk = mergeGeos(segs);
    {
      /* ring bands: darker at each joint, lighter on the bulge */
      const tp = trunk.attributes.position, col = [];
      for (let k = 0; k < tp.count; k++) {
        const f = (tp.getY(k) / 1.35) % 1;
        const v = 0.74 + 0.34 * Math.sin(Math.min(1, Math.max(0, f)) * Math.PI);
        col.push(v, v * 0.97, v * 0.93);
      }
      trunk.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    }
    add(trunk, new THREE.MeshStandardMaterial({ color: 0xc49a66, roughness: 0.9, vertexColors: true }), 0, 0, 0);
    const topX = lean(10.8), topY = 10.8;
    const leaves = [];
    const N = 9;
    for (let i = 0; i < N; i++) {
      /* a frond: a long leaf folded down its spine (a shallow V), arching
         out and drooping, widest a third of the way along */
      const L = 6.2 + (i % 3) * 0.6;
      const segN = 8;
      const verts = [], idx = [];
      for (let k = 0; k <= segN; k++) {
        const t = k / segN;
        const w = 1.35 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * (1 - t * 0.85);
        const x = t * L;
        const y = Math.sin(t * Math.PI * 0.6) * 1.6 - t * t * 3.4;
        verts.push(x, y + 0.25, 0); /* spine, a little raised */
        verts.push(x, y - 0.15, -w);
        verts.push(x, y - 0.15, w);
      }
      for (let k = 0; k < segN; k++) {
        const a = k * 3, b2 = (k + 1) * 3;
        idx.push(a, b2, a + 1, a + 1, b2, b2 + 1, a, a + 2, b2, a + 2, b2 + 2, b2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      /* light the fronds from above whichever side faces us */
      const nn = g.attributes.normal;
      for (let k = 0; k < nn.count; k++) nn.setXYZ(k, nn.getX(k) * 0.35, 1, nn.getZ(k) * 0.35);
      g.rotateZ(0.15 - (i % 2) * 0.25);
      g.rotateY((i / N) * Math.PI * 2 + (i % 2) * 0.2);
      g.translate(topX, topY, 0);
      g.deleteAttribute('uv');
      leaves.push(g);
    }
    const lg = mergeGeos(leaves.map((g) => { g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; }));
    const lm = leaf(0xffffff);
    lm.side = THREE.DoubleSide;
    add(shadeY(lg, topY - 4, topY + 1.5, 0.6, 1.12), lm, 0, 0, 0, true);
    const nuts = [];
    for (let i = 0; i < 3; i++) {
      const n = new THREE.SphereGeometry(0.42, 10, 8);
      n.translate(topX + Math.cos(i * 2.1) * 0.6, topY - 0.45, Math.sin(i * 2.1) * 0.6);
      nuts.push(n);
    }
    add(mergeGeos(nuts), new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.7 }), 0, 0, 0);
  } else if (kind === 'cactus') {
    const m = leaf(0xffffff);
    const main = new THREE.CapsuleGeometry(0.8, 6, 4, 10);
    main.translate(0, 3.8, 0);
    const a1 = new THREE.CapsuleGeometry(0.5, 2.4, 4, 8);
    a1.translate(1.5, 4.8, 0);
    const c1 = new THREE.CylinderGeometry(0.5, 0.5, 1.2, 8);
    c1.rotateZ(Math.PI / 2);
    c1.translate(1.0, 3.6, 0);
    const a2 = new THREE.CapsuleGeometry(0.45, 1.8, 4, 8);
    a2.translate(-1.4, 4.0, 0);
    const c2 = new THREE.CylinderGeometry(0.45, 0.45, 1.0, 8);
    c2.rotateZ(Math.PI / 2);
    c2.translate(-0.9, 3.0, 0);
    add(shadeY(mergeGeos([main, a1, c1, a2, c2]), 0, 8, 0.6, 1.08), m, 0, 0, 0, true);
  }
  return P;
}

export function mergeGeos(list) {
  let total = 0, itotal = 0;
  const geos = list.map((g) => (g.index ? g : g.toNonIndexed()));
  const nonIdx = list.some((g) => !g.index);
  const src = nonIdx ? list.map((g) => (g.index ? g.toNonIndexed() : g)) : geos;
  for (const g of src) {
    total += g.attributes.position.count;
    if (!nonIdx) itotal += g.index.count;
  }
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2);
  const idx = nonIdx ? null : new Uint32Array(itotal);
  let o = 0, io = 0;
  for (const g of src) {
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (idx) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[io + k] = gi[k] + o;
      io += gi.length;
    }
    o += n;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (idx) out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

const TINTS = {
  round: [0x3f8f3a, 0x2f7a34, 0x569c3c, 0x3b8442, 0x6aa040, 0x4b7f2e],
  rounddark: [0x2e6b34, 0x3c7d3a, 0x2a5e2e, 0x4a8a3c],
  blossom: [0xffb7d5, 0xffc8e0, 0xff9ec7, 0xfff0f6, 0xffaad0],
  pine: [0x2f6b45, 0x24593a, 0x3a7d50],
  snowpine: [0x2f5f4a, 0x2a5241],
  palm: [0x4fae3c, 0x63c04a, 0x3d9a2f],
  cactus: [0x4f9a4a, 0x5aa852, 0x468a40],
};

/* Place trees where the satellite shows trees (green, darker pixels), away
   from the track and the water. */
export function plantTrees(scene, opts) {
  const { kind, count, grid, area, heightAt, nearTrack, waterY, seed = 1, dark = false, avoid = [] } = opts;
  const r = rng(seed);
  const spots = [];
  const tries = count * 30;
  for (let i = 0; i < tries && spots.length < count; i++) {
    const u = r(), v = r();
    const x = area.minX + u * area.size, z = area.minZ + v * area.size;
    let score = 0.25;
    if (grid) {
      const gx = Math.floor(u * 256), gy = Math.floor(v * 256);
      const k = (gy * 256 + gx) * 4;
      const R = grid[k], Gc = grid[k + 1], B = grid[k + 2];
      const lum = (R + Gc + B) / 765;
      if (kind === 'cactus') score = lum > 0.25 && lum < 0.75 ? 0.25 : 0;
      else if (kind === 'palm') score = Gc > R * 0.95 && Gc > B ? 0.55 : 0.05;
      else score = Gc >= R * 0.98 && Gc > B * 1.02 && lum < 0.45 ? 0.95 : lum < 0.3 ? 0.15 : 0.02;
    }
    if (r() > score) continue;
    if (nearTrack(x, z) < 16) continue;
    if (avoid.some((a) => Math.hypot(a.x - x, a.z - z) < a.r)) continue;
    const y = heightAt(x, z);
    if (waterY !== null && y < waterY + 1) continue;
    spots.push([x, y, z]);
  }
  const parts = treeParts(kind);
  const tints = TINTS[kind === 'round' && dark ? 'rounddark' : kind] || TINTS.round;
  const group = new THREE.Group();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler();
  const col = new THREE.Color();
  for (const part of parts) {
    const im = new THREE.InstancedMesh(part.geo, part.mat, spots.length);
    const rr = rng(seed + 7);
    spots.forEach(([x, y, z], i) => {
      const sc = 1.2 + rr() * 0.9;
      e.set((rr() - 0.5) * 0.08, rr() * 6.28, (rr() - 0.5) * 0.08);
      q.setFromEuler(e);
      m4.compose(p.set(x, y - 0.3, z), q, s.set(sc, sc * (0.85 + rr() * 0.3), sc));
      im.setMatrixAt(i, m4);
      if (part.tint) im.setColorAt(i, col.setHex(tints[Math.floor(rr() * tints.length)]).offsetHSL(0, 0, (rr() - 0.5) * 0.06));
    });
    im.castShadow = true;
    im.receiveShadow = true;
    for (const c of splitInstanced(im)) group.add(c);
  }
  scene.add(group);
  return { group, spots };
}

/* ---------- pyramids ---------- */
export function makePyramid(base, h) {
  const c = canvas(512);
  const g = c.getContext('2d');
  g.fillStyle = '#d9b77c';
  g.fillRect(0, 0, 512, 512);
  const r = rng(4);
  for (let y = 0; y < 512; y += 8) {
    g.fillStyle = `rgba(120,85,40,${0.25 + r() * 0.15})`;
    g.fillRect(0, y, 512, 2);
    for (let x = 0; x < 512; x += 14 + r() * 20) {
      g.fillStyle = `rgba(90,60,30,${0.15 + r() * 0.2})`;
      g.fillRect(x, y, 2, 8);
    }
  }
  const tex = canvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 6);
  const geo = new THREE.ConeGeometry(base / Math.SQRT2, h, 4, 1);
  geo.rotateY(Math.PI / 4);
  geo.translate(0, h / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, flatShading: true }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/* ---------- stations ---------- */
function signTex(color, icon) {
  const c = canvas(256);
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(128, 128, 124, 0, 7);
  g.fill();
  g.fillStyle = hex(color);
  g.beginPath();
  g.arc(128, 128, 108, 0, 7);
  g.fill();
  g.font = '130px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(icon, 128, 138);
  return canvasTexture(c);
}

export function makeStation(colorName, icon) {
  const color = PALETTE[colorName];
  const g = new THREE.Group();
  const stone = toy(0xeee4d4, { rough: 0.85 });
  const plat = mesh(roundedBox(8, 2.6, 46, 0.3), stone, { receive: true });
  plat.position.set(7.6, 0.0, 0);
  g.add(plat);
  const edge = mesh(roundedBox(0.8, 0.12, 46, 0.05), toy(0xffd23f, { rough: 0.6 }), { cast: false });
  edge.position.set(4.2, 1.32, 0);
  g.add(edge);
  const roofM = toy(color, { rough: 0.45 });
  const white = toy(0xffffff, { rough: 0.5 });
  for (const z of [-10, -3.4, 3.4, 10])
    for (const x of [6.0, 10.4]) {
      const p = mesh(new THREE.CylinderGeometry(0.22, 0.22, 6.2, 8), white);
      p.position.set(x, 4.3, z);
      g.add(p);
    }
  const roof = mesh(roundedBox(7.6, 0.5, 24, 0.2), roofM);
  roof.position.set(8.2, 7.6, 0);
  roof.rotation.z = -0.08;
  g.add(roof);
  for (let i = 0; i < 12; i++) {
    const sc = mesh(new THREE.SphereGeometry(0.55, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), i % 2 ? white : roofM, { cast: false });
    sc.position.set(4.45, 7.55, -11 + i * 2);
    sc.scale.set(0.3, 0.7, 1.8);
    g.add(sc);
  }
  /* building behind */
  const house = new THREE.Group();
  const walls = mesh(roundedBox(9, 7, 14, 0.3), toy(0xfff3dc, { rough: 0.8 }));
  walls.position.y = 3.5;
  house.add(walls);
  const rs = new THREE.Shape();
  rs.moveTo(-5.4, 0);
  rs.lineTo(5.4, 0);
  rs.lineTo(0, 4.2);
  rs.closePath();
  const rg = new THREE.ExtrudeGeometry(rs, { depth: 15.4, bevelEnabled: false });
  rg.translate(0, 0, -7.7);
  const hr = mesh(rg, roofM);
  hr.position.y = 7;
  house.add(hr);
  for (const z of [-3.6, 3.6]) {
    const w = mesh(roundedBox(0.3, 2.2, 2.2, 0.1), toy(0x9fd8ff, { rough: 0.1, metal: 0.2 }), { cast: false });
    w.position.set(-4.55, 4.2, z);
    house.add(w);
  }
  const door = mesh(roundedBox(0.3, 4, 2.6, 0.12), toy(0x8a5a3c), { cast: false });
  door.position.set(-4.55, 2.0, 0);
  house.add(door);
  const chim = mesh(roundedBox(1.2, 3, 1.2, 0.1), toy(0xc0583e));
  chim.position.set(2.2, 10, 4);
  house.add(chim);
  house.position.set(17.5, 0, 8);
  g.add(house);
  /* big round sign */
  const sign = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), new THREE.MeshStandardMaterial({ map: signTex(color, icon), roughness: 0.4, side: THREE.DoubleSide }));
  sign.position.set(8.2, 10.6, 0);
  sign.rotation.y = Math.PI / 2;
  g.add(sign);
  const sp = mesh(new THREE.CylinderGeometry(0.2, 0.2, 3, 8), white);
  sp.position.set(8.2, 8.6, 0);
  g.add(sp);
  /* flower boxes */
  const r = rng(colorName.length);
  for (let i = 0; i < 26; i++) {
    const f = mesh(new THREE.SphereGeometry(0.4, 8, 6), toy([0xff6f91, 0xffd23f, 0xffffff, 0xa66bff, 0xff8a2b][i % 5], { rough: 0.7 }), { cast: false });
    f.position.set(11.2 + r() * 0.6, 1.6 + r() * 0.3, -21 + i * 1.65);
    g.add(f);
  }
  /* lamp posts */
  for (const z of [-18, 18]) {
    const lp = mesh(new THREE.CylinderGeometry(0.15, 0.2, 5, 8), toy(0x2b2d36));
    lp.position.set(5.5, 3.8, z);
    g.add(lp);
    const bulb = mesh(new THREE.SphereGeometry(0.5, 12, 8), new THREE.MeshStandardMaterial({ color: 0xfff1b0, emissive: 0xffe08a, emissiveIntensity: 1.5 }), { cast: false });
    bulb.position.set(5.5, 6.5, z);
    g.add(bulb);
  }
  /* stop ring on the track (shown when the station wants the train) */
  const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.35, 8, 40), ringMat);
  ring.position.set(0, 5, 0);
  ring.userData.mat = ringMat;
  g.add(ring);
  g.userData.ring = ring;
  g.userData.color = color;
  bake(g);
  return g;
}

/* ---------- signals ---------- */
export function makeSignal() {
  const g = new THREE.Group();
  const post = mesh(new THREE.CylinderGeometry(0.25, 0.3, 9, 8), toy(0x2b2d36));
  post.position.y = 4.5;
  g.add(post);
  const box = mesh(roundedBox(1.6, 3.4, 1.2, 0.3), toy(0x1c1d22));
  box.position.y = 9.5;
  g.add(box);
  const red = new THREE.MeshStandardMaterial({ color: 0x401010, emissive: 0xff2020, emissiveIntensity: 0 });
  const green = new THREE.MeshStandardMaterial({ color: 0x0e3a14, emissive: 0x20ff50, emissiveIntensity: 0 });
  const r = mesh(new THREE.SphereGeometry(0.55, 14, 10), red, { cast: false });
  r.position.set(0, 10.4, 0.5);
  const gr = mesh(new THREE.SphereGeometry(0.55, 14, 10), green, { cast: false });
  gr.position.set(0, 8.6, 0.5);
  g.add(r, gr);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: 0xff3030, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.set(5, 5, 1);
  halo.position.set(0, 10.4, 0.9);
  g.add(halo);
  g.userData.set = (state) => {
    red.emissiveIntensity = state === 'red' ? 2.5 : 0;
    green.emissiveIntensity = state === 'green' ? 2.5 : 0;
    halo.material.color.setHex(state === 'red' ? 0xff3030 : 0x30ff60);
    halo.position.y = state === 'red' ? 10.4 : 8.6;
  };
  g.userData.set('green');
  bake(g);
  return g;
}

/* ---------- carrots (instanced, spinning, glowing) ---------- */
export class CarrotField {
  constructor(scene, max) {
    this.max = max;
    /* A big, unmistakable cartoon carrot: a fat bright-orange root with
       dark growth lines, a bushy crown of three-lobed green leaves, and a
       bold dark outline round both (an "inverted hull") so its shape reads
       from across the room on a TV. */
    const prof = [];
    const N = 40;
    for (let i = 0; i <= N; i++) {
      const t = i / N; /* 0 = tip, 1 = shoulder */
      const r = 0.95 * Math.pow(Math.sin((t * Math.PI) / 2), 0.65) * (t > 0.9 ? 1 - Math.pow((t - 0.9) * 10, 2) * 0.35 : 1);
      prof.push(new THREE.Vector2(Math.max(0.03, r), -1.7 + t * 3.2));
    }
    prof.push(new THREE.Vector2(0.001, 1.52));
    const body = new THREE.LatheGeometry(prof, 24);
    {
      const pos = body.attributes.position, col = [];
      const c = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const k = (y + 1.7) / 3.2;
        /* three dark rings across the root */
        const ring = Math.max(0, 1 - Math.abs(((y + 1.7) * 1.25) % 1 - 0.5) * 9);
        c.setRGB(0.95, 0.22 + 0.1 * k, 0.01).multiplyScalar(1 - 0.45 * ring * (k < 0.92 ? 1 : 0));
        col.push(c.r, c.g, c.b);
      }
      body.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      body.computeVertexNormals();
    }
    /* leaves: three fat stalks, each ending in a round leafy puff */
    const parts = [];
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const tilt = 0.42;
      const stalk = new THREE.CylinderGeometry(0.11, 0.15, 1.3, 7);
      stalk.translate(0, 0.65, 0);
      stalk.rotateZ(tilt);
      stalk.rotateY(ang);
      stalk.translate(0, 1.4, 0);
      parts.push(stalk);
      for (const [h, r, o] of [[1.3, 0.33, 0], [0.95, 0.26, 0.24], [1.0, 0.26, -0.24]]) {
        const puff = new THREE.IcosahedronGeometry(r, 1);
        puff.scale(1, 1.25, 0.7);
        puff.translate(o, h, 0);
        puff.rotateZ(tilt);
        puff.rotateY(ang);
        puff.translate(0, 1.4, 0);
        parts.push(puff);
      }
    }
    const leaves = mergeGeos(parts);
    const hull = (g, w) => {
      /* a slightly fatter copy pushed out along the normals, drawn
         back-face only: a cartoon outline that costs one cheap pass */
      const h = g.clone();
      const p = h.attributes.position, n = h.attributes.normal;
      for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * w, p.getY(i) + n.getY(i) * w, p.getZ(i) + n.getZ(i) * w);
      h.deleteAttribute('color');
      return h;
    };
    const bodyMat = addRim(shiny({ vertexColors: true, roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.3, emissive: 0xff4a00, emissiveIntensity: 0.07 }), 0.35, 0xffd0a0);
    const leafMat = addRim(new THREE.MeshStandardMaterial({ color: 0x2a9e2e, roughness: 0.6, emissive: 0x0f4a0a, emissiveIntensity: 0.2, flatShading: true }), 0.3, 0xd0ffa0);
    const lineB = new THREE.MeshBasicMaterial({ color: 0x4a1c00, side: THREE.BackSide });
    const lineL = new THREE.MeshBasicMaterial({ color: 0x0b3a0e, side: THREE.BackSide });
    this.meshes = [
      new THREE.InstancedMesh(body, bodyMat, max),
      new THREE.InstancedMesh(leaves, leafMat, max),
      new THREE.InstancedMesh(hull(body, 0.11), lineB, max),
      new THREE.InstancedMesh(hull(leaves, 0.09), lineL, max),
    ];
    this.meshes.forEach((m, i) => {
      m.castShadow = i < 2;
      m.frustumCulled = false;
      scene.add(m);
    });
    this.size = 1.5;
    this.items = [];
    this.m4 = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.s = new THREE.Vector3();
    this.p = new THREE.Vector3();
  }
  add(x, y, z, extra = {}) {
    if (this.items.length >= this.max) return;
    this.items.push({ x, y, z, on: true, t: Math.random() * 6, back: 0, ...extra });
  }
  update(dt) {
    let n = 0;
    for (const c of this.items) {
      c.t += dt;
      if (!c.on) {
        if (c.respawn) {
          c.back -= dt;
          if (c.back <= 0) {
            c.on = true;
            c.pop = 0;
          }
        }
        continue;
      }
      c.pop = Math.min(1, (c.pop ?? 1) + dt * 3);
      const sc = this.size * c.pop * (1 + Math.sin(c.t * 5) * 0.05);
      this.e.set(0.22, c.t * 1.8, Math.sin(c.t * 2.2) * 0.12);
      this.q.setFromEuler(this.e);
      this.m4.compose(this.p.set(c.x, c.y + 0.6 + Math.sin(c.t * 2.5) * 0.45, c.z), this.q, this.s.set(sc, sc, sc));
      for (const m of this.meshes) m.setMatrixAt(n, this.m4);
      n++;
    }
    for (const m of this.meshes) {
      m.count = n;
      m.instanceMatrix.needsUpdate = true;
    }
  }
}

/* ---------- toy houses and fences around stations ---------- */
export function makeHouse(seed) {
  /* a chunky cartoon cottage: stone footing, a thick overhanging roof with
     a ridge cap, a chimney, framed windows with shutters and flower boxes,
     and a little porch over the door */
  const r = rng(seed);
  const g = new THREE.Group();
  const w = 7 + r() * 3.5, d = 8 + r() * 3.5, h = 4.6 + r() * 2;
  const pick = (a) => a[Math.floor(r() * a.length)];
  const wallC = pick([0xfff1d6, 0xffdfe6, 0xdff0ff, 0xfff3b8, 0xdcf7df, 0xf3e3ff]);
  const roofC = pick([0xe0533d, 0x3f6fd8, 0x2fa36b, 0x8b5cf6, 0xff8a2b, 0xd94f7a]);
  const trimC = 0xffffff;
  const shutC = pick([0x3f8cff, 0x2fa36b, 0xe0533d, 0xffb02e, 0x8b5cf6]);
  const add = (geo, mat, x, y, z, ry = 0, opts) => {
    const m = mesh(geo, mat, opts);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    g.add(m);
    return m;
  };
  const wallM = toy(wallC, { rough: 0.85 });
  const trimM = toy(trimC, { rough: 0.6 });
  const roofM = toy(roofC, { rough: 0.55 });
  /* footing and walls */
  add(roundedBox(w + 0.5, 0.9, d + 0.5, 0.2), toy(0x9a958e, { rough: 0.95 }), 0, 0.45, 0, 0, { receive: true });
  add(roundedBox(w, h, d, 0.25), wallM, 0, 0.8 + h / 2, 0, 0, { receive: true });
  /* corner trims */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(roundedBox(0.45, h, 0.45, 0.1), trimM, sx * w / 2, 0.8 + h / 2, sz * d / 2, 0, { cast: false });
  /* gables */
  const pitch = 0.62;
  const rh = (w / 2) * pitch;
  const gs = new THREE.Shape();
  gs.moveTo(-w / 2, 0);
  gs.lineTo(w / 2, 0);
  gs.lineTo(0, rh);
  gs.closePath();
  const gable = new THREE.ExtrudeGeometry(gs, { depth: d - 0.3, bevelEnabled: false });
  gable.translate(0, 0, -(d - 0.3) / 2);
  add(gable, wallM, 0, 0.8 + h, 0);
  /* roof: two thick slabs with a generous overhang, and a ridge cap */
  const slope = Math.atan(pitch);
  const slabW = Math.hypot(w / 2, rh) + 1.1;
  for (const sd of [-1, 1]) {
    const sl = add(roundedBox(slabW, 0.55, d + 1.8, 0.2), roofM, sd * (w / 4 + 0.15), 0.8 + h + rh / 2 + 0.05, 0);
    sl.rotation.z = -sd * slope;
    /* a lighter underside lip so the overhang reads */
    const lip = add(roundedBox(slabW, 0.12, d + 1.85, 0.05), trimM, sd * (w / 4 + 0.15) + sd * Math.sin(slope) * 0.32, 0.8 + h + rh / 2 - 0.27, 0, 0, { cast: false });
    lip.rotation.z = -sd * slope;
  }
  add(roundedBox(0.7, 0.5, d + 2.0, 0.22), toy(new THREE.Color(roofC).multiplyScalar(0.75).getHex(), { rough: 0.5 }), 0, 0.8 + h + rh + 0.2, 0);
  /* chimney */
  const cx = (r() < 0.5 ? -1 : 1) * w * 0.22, cz = (r() - 0.5) * d * 0.5;
  add(roundedBox(1.1, 2.8, 1.1, 0.12), toy(0xb8624a, { rough: 0.9 }), cx, 0.8 + h + rh * (1 - Math.abs(cx) / (w / 2)) + 0.7, cz);
  add(roundedBox(1.4, 0.3, 1.4, 0.1), toy(0x6e6a66, { rough: 0.9 }), cx, 0.8 + h + rh * (1 - Math.abs(cx) / (w / 2)) + 2.2, cz);
  /* windows: frame, glass with a cross, shutters, a flower box */
  const glassM = toy(0x7fcaff, { rough: 0.08 });
  const shutM = toy(shutC, { rough: 0.6 });
  const boxM = toy(0x8a5a3c, { rough: 0.8 });
  const flowerMs = [0xff4d6d, 0xffd23f, 0xff8ad8, 0xffffff].map((c) => toy(c, { rough: 0.6 }));
  const leafM = toy(0x3fae4a, { rough: 0.8 });
  const window_ = (x, y, z, ry) => {
    const wg = new THREE.Group();
    const fr = mesh(roundedBox(1.9, 1.9, 0.25, 0.08), trimM, { cast: false });
    const gl = mesh(roundedBox(1.5, 1.5, 0.2, 0.05), glassM, { cast: false });
    gl.position.z = 0.06;
    const m1 = mesh(new THREE.BoxGeometry(0.12, 1.5, 0.1), trimM, { cast: false });
    m1.position.z = 0.17;
    const m2 = mesh(new THREE.BoxGeometry(1.5, 0.12, 0.1), trimM, { cast: false });
    m2.position.z = 0.17;
    wg.add(fr, gl, m1, m2);
    for (const sx of [-1, 1]) {
      const sh = mesh(roundedBox(0.7, 1.9, 0.12, 0.05), shutM, { cast: false });
      sh.position.set(sx * 1.35, 0, 0.02);
      wg.add(sh);
    }
    const bx = mesh(roundedBox(1.9, 0.45, 0.55, 0.08), boxM, { cast: false });
    bx.position.set(0, -1.15, 0.25);
    wg.add(bx);
    for (let i = 0; i < 5; i++) {
      const f = mesh(new THREE.SphereGeometry(0.22, 8, 6), flowerMs[(i + seed) % 4], { cast: false });
      f.position.set(-0.75 + i * 0.37, -0.82, 0.3);
      const l = mesh(new THREE.SphereGeometry(0.2, 6, 5), leafM, { cast: false });
      l.position.set(-0.6 + i * 0.3, -0.92, 0.42);
      wg.add(f, l);
    }
    wg.position.set(x, y, z);
    wg.rotation.y = ry;
    g.add(wg);
  };
  const wy = 0.8 + h * 0.58;
  window_(-w * 0.27, wy, d / 2 + 0.1, 0);
  window_(w * 0.27, wy, d / 2 + 0.1, 0);
  window_(-w * 0.25, wy, -d / 2 - 0.1, Math.PI);
  window_(w * 0.25, wy, -d / 2 - 0.1, Math.PI);
  window_(w / 2 + 0.1, wy, 0, Math.PI / 2);
  window_(-w / 2 - 0.1, wy, 0, -Math.PI / 2);
  /* door, porch roof and step (front, between the windows) */
  add(roundedBox(1.9, 3.1, 0.3, 0.1), trimM, 0, 0.8 + 1.55, d / 2 + 0.05, 0, { cast: false });
  add(roundedBox(1.5, 2.8, 0.3, 0.12), toy(pick([0x8a5a3c, 0xd94f7a, 0x3f8cff, 0x2fa36b]), { rough: 0.55 }), 0, 0.8 + 1.4, d / 2 + 0.12, 0, { cast: false });
  add(new THREE.SphereGeometry(0.12, 8, 6), toy(0xffd23f, { rough: 0.25, metal: 0.6 }), 0.5, 0.8 + 1.4, d / 2 + 0.32, 0, { cast: false });
  const porch = add(roundedBox(2.9, 0.25, 1.5, 0.08), roofM, 0, 0.8 + 3.55, d / 2 + 0.7);
  porch.rotation.x = 0.25;
  add(roundedBox(2.6, 0.35, 1.2, 0.1), toy(0xb9b2a8, { rough: 0.95 }), 0, 0.6, d / 2 + 0.75, 0, { receive: true, cast: false });
  bake(g);
  return g;
}

/* ---------- sky dressing ---------- */
export function makeClouds(scene, center, count, seed, tint = 0xffffff, alt = 500) {
  const c = canvas(256, 128);
  const g = c.getContext('2d');
  const r = rng(seed);
  for (let i = 0; i < 26; i++) {
    const x = 40 + r() * 176, y = 50 + r() * 40, rad = 18 + r() * 30;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(255,255,255,0.95)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, rad, 0, 7);
    g.fill();
  }
  const tex = canvasTexture(c);
  const group = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: tint, transparent: true, depthWrite: false, fog: false, opacity: 0.9 }));
    const a = r() * Math.PI * 2, d = 900 + r() * 3500;
    s.position.set(center.x + Math.cos(a) * d, alt + r() * 450, center.z + Math.sin(a) * d);
    const w = 500 + r() * 700;
    s.scale.set(w, w * 0.45, 1);
    group.add(s);
  }
  scene.add(group);
  return group;
}

export function makeStars(scene, n = 1500) {
  const pos = new Float32Array(n * 3);
  const r = rng(77);
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, e = Math.asin(r() * 0.98 + 0.02);
    const R = 20000;
    pos[i * 3] = Math.cos(a) * Math.cos(e) * R;
    pos[i * 3 + 1] = Math.sin(e) * R;
    pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * R;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: softDot(), size: 3, sizeAttenuation: false, color: 0xffffff, transparent: true, depthWrite: false, fog: false }));
  scene.add(pts);
  return pts;
}

export function makeAurora(scene, center) {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; uniform float uTime; void main(){ vUv = uv; vec3 p = position; p.z += sin(p.x*0.0012 + uTime*0.25)*700.0 + sin(p.x*0.003 - uTime*0.4)*250.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`,
    fragmentShader: `varying vec2 vUv; uniform float uTime;
      void main(){
        float bands = 0.55 + 0.45*sin(vUv.x*60.0 + uTime*0.8 + sin(vUv.x*13.0 - uTime*0.3)*3.0);
        float rays = 0.6 + 0.4*sin(vUv.x*220.0 + uTime*1.5);
        float v = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
        vec3 g = mix(vec3(0.1,1.0,0.55), vec3(0.6,0.3,1.0), smoothstep(0.35, 0.95, vUv.y));
        float edge = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(g * v * bands * rays * edge * 0.9, 1.0);
      }`,
  });
  const group = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const geo = new THREE.PlaneGeometry(14000, 2600, 160, 1);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(center.x + (i - 1) * 1500, 2600 + i * 300, center.z - 5000 - i * 1800);
    m.rotation.y = (i - 1) * 0.35;
    group.add(m);
  }
  group.userData.mat = mat;
  scene.add(group);
  return group;
}

/* ---------- ground cover: grass tufts, flowers and rocks near the line ---------- */
function grassTex() {
  const c = canvas(128);
  const g = c.getContext('2d');
  const r = rng(12);
  for (let i = 0; i < 46; i++) {
    const x = 10 + r() * 108, h = 50 + r() * 75, lean = (r() - 0.5) * 40;
    const shade = 150 + r() * 105;
    g.strokeStyle = `rgb(${shade},${shade},${shade})`;
    g.lineWidth = 3 + r() * 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x, 128);
    g.quadraticCurveTo(x + lean * 0.3, 128 - h * 0.6, x + lean, 128 - h);
    g.stroke();
  }
  const t = canvasTexture(c, { srgb: true });
  return t;
}

function grassClump(seed) {
  const r = rng(seed * 7 + 1);
  const pos = [], col = [], idx = [];
  const BL = 12, SEG = 4;
  for (let b = 0; b < BL; b++) {
    const a = r() * Math.PI * 2, rad = Math.pow(r(), 0.6) * 0.75;
    const bx = Math.cos(a) * rad, bz = Math.sin(a) * rad;
    const face = r() * Math.PI;
    const fx = Math.cos(face), fz = Math.sin(face);
    const lean = 0.25 + r() * 0.55, la = a + (r() - 0.5) * 0.8;
    const h = 1.3 + r() * 1.5, w = 0.13 + r() * 0.06;
    const base = pos.length / 3;
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      const ww = w * (1 - t * 0.92);
      const off = lean * t * t * h * 0.6;
      const cx = bx + Math.cos(la) * off, cz = bz + Math.sin(la) * off, cy = h * t * (1 - 0.12 * t);
      pos.push(cx - fx * ww, cy, cz - fz * ww, cx + fx * ww, cy, cz + fz * ww);
      const k = 0.35 + 0.75 * t;
      col.push(k, k, k * 0.9, k, k, k * 0.9);
      if (i < SEG) {
        const q = base + i * 2;
        idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  /* point the normals mostly up so clumps take the light like a lawn does */
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) {
    const v = new THREE.Vector3(n.getX(i) * 0.4, 1, n.getZ(i) * 0.4).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

export function plantCover(scene, { paths, area, grid, heightAt, nearTrack, waterY, kind, count, avoid = [], seed = 5 }) {
  const r = rng(seed);
  const group = new THREE.Group();
  const spots = [];
  const tries = count * 4;
  const o = {};
  for (let i = 0; i < tries && spots.length < count; i++) {
    const p = paths[Math.floor(r() * paths.length)];
    p.at(r() * p.L, o);
    const side = r() < 0.5 ? -1 : 1;
    const off = 9 + Math.pow(r(), 1.3) * 120;
    const x = o.x - o.tz * off * side + (r() - 0.5) * 6, z = o.z + o.tx * off * side + (r() - 0.5) * 6;
    if (nearTrack(x, z) < 6.5) continue;
    if (avoid.some((a) => Math.hypot(a.x - x, a.z - z) < a.r * 0.6)) continue;
    const y = heightAt(x, z);
    if (waterY !== null && y < waterY + 0.6) continue;
    let col = null;
    if (grid) {
      const u = (x - area.minX) / area.size, v = (z - area.minZ) / area.size;
      if (u > 0 && v > 0 && u < 1 && v < 1) {
        const k = (Math.floor(v * 256) * 256 + Math.floor(u * 256)) * 4;
        col = [grid[k] / 255, grid[k + 1] / 255, grid[k + 2] / 255];
      }
    }
    spots.push({ x, y, z, col });
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), pv = new THREE.Vector3();
  const color = new THREE.Color();
  if (kind !== 'rock') {
    /* real 3D grass: a clump of curved, tapering blades, dark at the root
       and sunlit at the tips (the clump's colour comes from the photo) */
    const geo = grassClump(seed);
    const gm = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    /* both faces of a blade take the light from above */
    gm.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
    };
    gm.customProgramCacheKey = () => 'grass3d';
    const mat = addRim(gm, 0.3, 0xf4ffd0);
    const im = new THREE.InstancedMesh(geo, mat, spots.length);
    spots.forEach((sp, i) => {
      const sc = 0.55 + r() * 0.7;
      e.set(0, r() * 3.14, 0);
      q.setFromEuler(e);
      m4.compose(pv.set(sp.x, sp.y - 0.15, sp.z), q, s.set(sc, sc * (0.8 + r() * 0.5), sc));
      im.setMatrixAt(i, m4);
      if (sp.col) color.setRGB(sp.col[0] * 1.0, sp.col[1] * 1.12, sp.col[2] * 0.8, THREE.SRGBColorSpace);
      else color.setHex(0x6cbf4a);
      color.lerp(new THREE.Color(kind === 'dry' ? 0xb8a26a : 0x4a8f38), 0.3);
      im.setColorAt(i, color);
    });
    im.receiveShadow = true;
    for (const c of splitInstanced(im, 120)) group.add(c);
    /* flowers in the grass */
    if (kind === 'grass') {
      const fl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.38, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), Math.floor(spots.length * 0.6));
      const fc = [0xff5f8f, 0xffd23f, 0xffffff, 0xb07bff, 0xff8a2b, 0x5fa8ff];
      for (let i = 0; i < fl.count; i++) {
        const sp = spots[i];
        m4.compose(pv.set(sp.x + (r() - 0.5) * 2, sp.y + 0.9 + r() * 0.8, sp.z + (r() - 0.5) * 2), q.identity(), s.set(1, 1, 1));
        fl.setMatrixAt(i, m4);
        fl.setColorAt(i, color.setHex(fc[i % fc.length]));
      }
      for (const c of splitInstanced(fl, 120)) group.add(c);
    }
  }
  if (kind === 'rock' || kind === 'dry') {
    const n = kind === 'rock' ? spots.length : Math.floor(spots.length / 3);
    const rock = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.9, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true }), n);
    for (let i = 0; i < n; i++) {
      const sp = spots[i];
      const sc = 0.5 + r() * 1.6;
      e.set(r() * 3, r() * 3, r() * 3);
      q.setFromEuler(e);
      m4.compose(pv.set(sp.x, sp.y + sc * 0.2, sp.z), q, s.set(sc, sc * 0.7, sc));
      rock.setMatrixAt(i, m4);
      if (sp.col) color.setRGB(sp.col[0], sp.col[1], sp.col[2], THREE.SRGBColorSpace).multiplyScalar(0.9);
      else color.setHex(0xb08a60);
      rock.setColorAt(i, color);
    }
    rock.castShadow = true;
    rock.receiveShadow = true;
    for (const c of splitInstanced(rock, 120)) group.add(c);
  }
  scene.add(group);
  return group;
}

/* One big InstancedMesh draws every copy everywhere, every frame (and again
   into the shadow map). Split into map squares, each with its own bounds,
   the renderer skips squares that are off screen or outside the shadow
   box, and the game hides squares lost in the fog (userData.chunk). */
export function splitInstanced(im, cell = 180) {
  const m = new THREE.Matrix4(), c = new THREE.Color(), buckets = new Map();
  for (let i = 0; i < im.count; i++) {
    im.getMatrixAt(i, m);
    const k = Math.floor(m.elements[12] / cell) + ',' + Math.floor(m.elements[14] / cell);
    let b = buckets.get(k);
    if (!b) buckets.set(k, (b = []));
    b.push(i);
  }
  const out = [];
  for (const idx of buckets.values()) {
    const p = new THREE.InstancedMesh(im.geometry, im.material, idx.length);
    idx.forEach((i, j) => {
      im.getMatrixAt(i, m);
      p.setMatrixAt(j, m);
      if (im.instanceColor) {
        im.getColorAt(i, c);
        p.setColorAt(j, c);
      }
    });
    p.castShadow = im.castShadow;
    p.receiveShadow = im.receiveShadow;
    p.computeBoundingSphere();
    p.userData.chunk = true;
    out.push(p);
  }
  im.dispose();
  return out;
}
