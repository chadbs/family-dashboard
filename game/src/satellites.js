import * as THREE from 'three';
import { bake } from './bake.js';
import { canvas, canvasTexture, roundedBox, toy, mesh, softDot } from './util.js';

/* Toy satellites, built from shapes like everything else: the Space
   Station, a space telescope, camera satellites (with a friendly face: the
   kids' "picture-taker"), and weather satellites. One unit is about a
   metre at scale 1. */

let panelTex, foilTex;
function panelTexture() {
  if (panelTex) return panelTex;
  const c = canvas(256, 128);
  const g = c.getContext('2d');
  g.fillStyle = '#0d2a6b';
  g.fillRect(0, 0, 256, 128);
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 16; x++) {
      const v = 30 + ((x * 7 + y * 13) % 5) * 6;
      g.fillStyle = `rgb(${v * 0.4},${v * 0.9},${v * 2.6 + 40})`;
      g.fillRect(x * 16 + 1, y * 16 + 1, 14, 14);
      g.fillStyle = 'rgba(255,255,255,0.18)';
      g.fillRect(x * 16 + 2, y * 16 + 2, 5, 2);
    }
  g.strokeStyle = '#c9b067';
  g.lineWidth = 3;
  g.strokeRect(1, 1, 254, 126);
  panelTex = canvasTexture(c);
  return panelTex;
}
function foilTexture() {
  if (foilTex) return foilTex;
  const c = canvas(128, 128);
  const g = c.getContext('2d');
  g.fillStyle = '#e0a82a';
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 140; i++) {
    const x = Math.random() * 128, y = Math.random() * 128, r = 3 + Math.random() * 12;
    g.fillStyle = Math.random() < 0.5 ? 'rgba(255,240,170,0.35)' : 'rgba(120,70,0,0.25)';
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + r, y + r * 0.3);
    g.lineTo(x + r * 0.2, y + r);
    g.fill();
  }
  foilTex = canvasTexture(c);
  return foilTex;
}

function panel(w, h) {
  const m = new THREE.MeshStandardMaterial({ map: panelTexture(), roughness: 0.3, metalness: 0.5, side: THREE.DoubleSide, emissive: 0x0a1840, emissiveIntensity: 0.6 });
  const p = mesh(new THREE.BoxGeometry(w, 0.08, h), m);
  return p;
}

function foilBox(w, h, d) {
  const m = new THREE.MeshStandardMaterial({ map: foilTexture(), roughness: 0.35, metalness: 0.75, color: 0xffffff });
  return mesh(roundedBox(w, h, d, Math.min(w, h, d) * 0.12, 2), m);
}

function blinker(color = 0xff3344) {
  const g = new THREE.Group();
  const b = mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color }));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.setScalar(1.6);
  g.add(b, halo);
  g.userData.halo = halo;
  return g;
}

function face(group, z, y = 0, s = 1) {
  const white = toy(0xffffff, { rough: 0.3 }), black = toy(0x1b1530, { rough: 0.2 });
  for (const sx of [-1, 1]) {
    const e = mesh(new THREE.SphereGeometry(0.26 * s, 16, 12), white);
    e.scale.z = 0.5;
    e.position.set(sx * 0.42 * s, y + 0.15 * s, z);
    const p = mesh(new THREE.SphereGeometry(0.15 * s, 12, 10), black);
    p.position.set(sx * 0.42 * s, y + 0.15 * s, z + 0.1 * s);
    const hl = mesh(new THREE.SphereGeometry(0.05 * s, 8, 6), white);
    hl.position.set(sx * 0.42 * s + 0.05 * s, y + 0.21 * s, z + 0.22 * s);
    group.add(e, p, hl);
  }
  const smile = mesh(new THREE.TorusGeometry(0.22 * s, 0.05 * s, 6, 16, Math.PI), black);
  smile.rotation.z = Math.PI;
  smile.position.set(0, y - 0.18 * s, z + 0.02);
  group.add(smile);
  for (const sx of [-1, 1]) {
    const ch = mesh(new THREE.SphereGeometry(0.12 * s, 10, 8), toy(0xff8fb0, { rough: 0.6 }));
    ch.scale.z = 0.3;
    ch.position.set(sx * 0.7 * s, y - 0.12 * s, z);
    group.add(ch);
  }
}

export function makeSatellite(kind = 'camera', color = 0xff5fa8) {
  const g = new THREE.Group();
  const spin = new THREE.Group(); /* turns slowly; panels track the sun */
  g.add(spin);
  const panels = [];
  const blinks = [];
  const white = toy(0xf4f2ee, { rough: 0.45, metal: 0.1 });
  const grey = toy(0xb7bcc8, { rough: 0.35, metal: 0.6 });
  const accent = toy(color, { rough: 0.35 });
  let lens = null;

  if (kind === 'station') {
    /* the long truss with solar wings at each end, modules in the middle */
    const truss = mesh(new THREE.BoxGeometry(14, 0.45, 0.45), grey);
    spin.add(truss);
    for (const sx of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.x = sx * 6.2;
      for (const sz of [-1, 1]) {
        for (const off of [-0.7, 0.7]) {
          const p = panel(1.2, 5.2);
          p.position.set(off, 0, sz * 3.0);
          wing.add(p);
        }
      }
      spin.add(wing);
      panels.push(wing);
      const rad = mesh(new THREE.BoxGeometry(0.1, 1.6, 2.6), toy(0xffffff, { rough: 0.8 }));
      rad.position.set(sx * 3, -1.1, 0);
      spin.add(rad);
    }
    const cyl = new THREE.CylinderGeometry(0.55, 0.55, 1, 16);
    const mods = [[0, 0, 0, 4.2, 'z', white], [0, 0, 2.6, 2.2, 'z', accent], [0, 0, -2.4, 2.4, 'z', white], [1.3, 0, 0.6, 2.2, 'x', white], [-1.3, 0, -0.4, 2.0, 'x', white]];
    for (const [x, y, z, len, ax, m] of mods) {
      const c = mesh(cyl, m);
      c.scale.y = len;
      c.position.set(x, y - 0.8, z);
      if (ax === 'z') c.rotation.x = Math.PI / 2;
      else c.rotation.z = Math.PI / 2;
      spin.add(c);
    }
    const win = mesh(new THREE.SphereGeometry(0.5, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x9fe0ff, emissive: 0x58b8ff, emissiveIntensity: 0.6, roughness: 0.1, metalness: 0.3 }));
    win.position.set(0, -1.4, 0);
    win.rotation.x = Math.PI;
    spin.add(win);
    for (const [x, c] of [[-7, 0xff3344], [7, 0x44ff77]]) {
      const b = blinker(c);
      b.position.set(x, 0.3, 0);
      spin.add(b);
      blinks.push(b);
    }
  } else if (kind === 'telescope') {
    const tube = mesh(new THREE.CylinderGeometry(0.95, 0.95, 4.6, 24), toy(0xd9dde6, { rough: 0.25, metal: 0.85 }));
    tube.rotation.x = Math.PI / 2;
    spin.add(tube);
    const aft = mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.4, 24), new THREE.MeshStandardMaterial({ map: foilTexture(), roughness: 0.35, metalness: 0.75 }));
    aft.rotation.x = Math.PI / 2;
    aft.position.z = -2.9;
    spin.add(aft);
    const door = mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.08, 24), accent);
    door.geometry.translate(0, 0, 1.0);
    door.position.set(0, 0, 2.3);
    door.rotation.x = Math.PI / 2 - 1.1;
    spin.add(door);
    const hole = mesh(new THREE.CircleGeometry(0.88, 24), new THREE.MeshBasicMaterial({ color: 0x090b18 }));
    hole.position.z = 2.31;
    spin.add(hole);
    for (const sx of [-1, 1]) {
      const p = panel(3.6, 1.3);
      p.position.set(sx * 2.9, 0, -0.6);
      spin.add(p);
      panels.push(p);
      const arm = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 6), grey);
      arm.rotation.z = Math.PI / 2;
      arm.position.set(sx * 1.2, 0, -0.6);
      spin.add(arm);
    }
    const b = blinker(0xff3344);
    b.position.set(0, 1.05, -2);
    spin.add(b);
    blinks.push(b);
  } else {
    /* camera / weather: a foil-wrapped body, face forward, a lens below */
    const body = foilBox(2, 2, 2);
    spin.add(body);
    const top = mesh(roundedBox(2.15, 0.25, 2.15, 0.08, 2), accent);
    top.position.y = 1.08;
    spin.add(top);
    const front = mesh(roundedBox(1.7, 1.5, 0.12, 0.1, 2), white);
    front.position.set(0, 0, 1.02);
    spin.add(front);
    face(spin, 1.1, 0.05, 1);
    if (kind === 'camera') {
      const barrel = mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.9, 20), toy(0x2a2a38, { rough: 0.4, metal: 0.5 }));
      barrel.position.y = -1.4;
      spin.add(barrel);
      lens = mesh(new THREE.SphereGeometry(0.48, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x6fd0ff, emissive: 0x2a8fff, emissiveIntensity: 0.8, roughness: 0.05, metalness: 0.4 }));
      lens.position.y = -1.82;
      spin.add(lens);
      for (const sx of [-1, 1]) {
        const p = panel(3.4, 1.6);
        p.position.set(sx * 3.0, 0.2, 0);
        spin.add(p);
        panels.push(p);
      }
    } else {
      const p = panel(5.6, 1.8);
      p.position.set(-4.0, 0.3, 0);
      spin.add(p);
      panels.push(p);
      const dish = mesh(new THREE.SphereGeometry(0.8, 18, 8, 0, Math.PI * 2, 0, 1.0), toy(0xffffff, { rough: 0.5 }));
      dish.material.side = THREE.DoubleSide;
      dish.position.set(1.3, -0.9, 0);
      dish.rotation.z = -2.3;
      spin.add(dish);
    }
    const ant = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 6), grey);
    ant.position.set(0.6, 1.7, -0.4);
    spin.add(ant);
    const b = blinker(0xff3344);
    b.position.set(0.6, 2.35, -0.4);
    spin.add(b);
    blinks.push(b);
  }
  g.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  g.userData = { spin, panels, blinks, lens, kind, seed: Math.random() * 10 };
  bake(g);
  return g;
}

export function animateSatellite(obj, t) {
  const u = obj.userData;
  u.panels.forEach((p, i) => { p.rotation.x = Math.sin(t * 0.4 + u.seed + i) * 0.25; });
  u.blinks.forEach((b, i) => {
    const on = ((t + u.seed + i * 0.5) % 1.4) < 0.18;
    b.visible = on;
  });
  if (u.kind !== 'station') u.spin.rotation.z = Math.sin(t * 0.7 + u.seed) * 0.12;
  if (u.lens) u.lens.material.emissiveIntensity = 0.6 + Math.sin(t * 4) * 0.3;
}
