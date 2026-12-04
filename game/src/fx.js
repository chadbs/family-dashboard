import * as THREE from 'three';
import { softDot, canvas, canvasTexture } from './util.js';

/* One GPU particle pool per look (steam, sparkle, confetti). Particles are
   simulated on the CPU (a few hundred at most) and drawn as points. */

function starTex() {
  const c = canvas(128);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.2, 'rgba(255,255,255,0.6)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#fff';
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i % 2 ? 10 : 62;
    const x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.fill();
  return canvasTexture(c, { srgb: false });
}

function squareTex() {
  const c = canvas(32);
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.fillRect(4, 8, 24, 16);
  return canvasTexture(c, { srgb: false });
}

function heartTex() {
  const c = canvas(64);
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.beginPath();
  g.moveTo(32, 56);
  g.bezierCurveTo(6, 38, 2, 22, 12, 13);
  g.bezierCurveTo(21, 5, 30, 10, 32, 18);
  g.bezierCurveTo(34, 10, 43, 5, 52, 13);
  g.bezierCurveTo(62, 22, 58, 38, 32, 56);
  g.fill();
  return canvasTexture(c, { srgb: false });
}

export class Particles {
  constructor(max, { texture = softDot(), additive = false, depthWrite = false, nearFade = 0 } = {}) {
    this.max = max;
    this.n = 0;
    this.p = [];
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 4);
    this.size = new Float32Array(max);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { map: { value: texture }, scale: { value: 600 }, nearFade: { value: nearFade } },
      vertexShader: `
        attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale; uniform float nearFade;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0);
          /* puffs close to the camera thin out, so they never fill the screen */
          if (nearFade > 0.0) vC.a *= smoothstep(nearFade * 0.35, nearFade, -mv.z);
          gl_PointSize = min(size * scale / -mv.z, 420.0); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `
        uniform sampler2D map; varying vec4 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }`,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  emit(o) {
    if (this.p.length >= this.max) this.p.shift();
    this.p.push({
      x: o.x, y: o.y, z: o.z,
      vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0,
      life: o.life || 1, age: 0,
      s0: o.s0 ?? 1, s1: o.s1 ?? o.s0 ?? 1,
      r: o.r ?? 1, g: o.g ?? 1, b: o.b ?? 1, a: o.a ?? 1,
      grav: o.grav || 0, drag: o.drag ?? 0.5,
      fadeIn: o.fadeIn ?? 0.05,
      hue: o.hue,
    });
  }

  update(dt, viewportH) {
    this.mat.uniforms.scale.value = viewportH * 0.9;
    const P = this.p;
    let w = 0;
    for (let i = 0; i < P.length; i++) {
      const q = P[i];
      q.age += dt;
      if (q.age >= q.life) continue;
      const d = Math.exp(-q.drag * dt);
      q.vx *= d; q.vy = q.vy * d - q.grav * dt; q.vz *= d;
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
      P[w++] = q;
    }
    P.length = w;
    const n = Math.min(P.length, this.max);
    for (let i = 0; i < n; i++) {
      const q = P[i];
      const t = q.age / q.life;
      this.pos[i * 3] = q.x; this.pos[i * 3 + 1] = q.y; this.pos[i * 3 + 2] = q.z;
      let r = q.r, g = q.g, b = q.b;
      if (q.hue !== undefined) {
        const c = _c.setHSL((q.hue + q.age * 0.4) % 1, 0.9, 0.62);
        r = c.r; g = c.g; b = c.b;
      }
      this.col[i * 4] = r; this.col[i * 4 + 1] = g; this.col[i * 4 + 2] = b;
      const fin = Math.min(1, q.age / q.fadeIn);
      this.col[i * 4 + 3] = q.a * fin * (1 - t) * (1 - t * 0.3);
      this.size[i] = q.s0 + (q.s1 - q.s0) * t;
    }
    const geo = this.points.geometry;
    geo.setDrawRange(0, n);
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
    geo.attributes.size.needsUpdate = true;
  }
}
const _c = new THREE.Color();

export class FX {
  constructor(scene) {
    this.steam = new Particles(420, { nearFade: 34 });
    this.spark = new Particles(500, { texture: starTex(), additive: true });
    this.confetti = new Particles(600, { texture: squareTex() });
    this.glow = new Particles(200, { additive: true });
    this.heart = new Particles(160, { texture: heartTex() });
    for (const p of [this.steam, this.spark, this.confetti, this.glow, this.heart]) scene.add(p.points);
  }

  puff(x, y, z, { vx = 0, vy = 6, vz = 0, big = 1, color = null, hue } = {}) {
    const c = color || { r: 1, g: 1, b: 1 };
    this.steam.emit({
      x: x + (Math.random() - 0.5) * 0.6, y, z: z + (Math.random() - 0.5) * 0.6,
      vx: vx + (Math.random() - 0.5) * 2, vy: vy + Math.random() * 2, vz: vz + (Math.random() - 0.5) * 2,
      life: 2.2 + Math.random() * 1.2, s0: 1.6 * big, s1: 9 * big,
      r: c.r, g: c.g, b: c.b, a: 0.6, drag: 1.3, grav: -1.2, fadeIn: 0.12, hue,
    });
  }

  sparkle(x, y, z, n = 18, color = { r: 1, g: 0.85, b: 0.3 }, spread = 10) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, e = Math.random() * Math.PI - Math.PI / 2;
      const s = spread * (0.4 + Math.random() * 0.8);
      this.spark.emit({
        x, y, z,
        vx: Math.cos(a) * Math.cos(e) * s, vy: Math.sin(e) * s + 4, vz: Math.sin(a) * Math.cos(e) * s,
        life: 0.7 + Math.random() * 0.6, s0: 2.4, s1: 0.4,
        r: color.r, g: color.g, b: color.b, a: 1, drag: 2.2, grav: 6,
      });
    }
    this.glow.emit({ x, y, z, life: 0.45, s0: 4, s1: 16, r: color.r, g: color.g, b: color.b, a: 0.8, drag: 0 });
  }

  confettiBurst(x, y, z, n = 80, spread = 14) {
    const cols = [[1, 0.3, 0.37], [0.25, 0.55, 1], [1, 0.79, 0.16], [0.25, 0.81, 0.43], [0.65, 0.42, 1], [1, 0.48, 0.76]];
    for (let i = 0; i < n; i++) {
      const c = cols[i % cols.length];
      const a = Math.random() * Math.PI * 2;
      const s = spread * (0.3 + Math.random());
      this.confetti.emit({
        x, y, z,
        vx: Math.cos(a) * s, vy: 10 + Math.random() * 14, vz: Math.sin(a) * s,
        life: 2.2 + Math.random() * 1.5, s0: 0.9, s1: 0.7,
        r: c[0], g: c[1], b: c[2], a: 1, drag: 1.4, grav: 9, fadeIn: 0.01,
      });
    }
  }

  /* little love hearts floating up */
  hearts(x, y, z, n = 12) {
    for (let i = 0; i < n; i++) {
      const pink = Math.random() < 0.5;
      this.heart.emit({
        x: x + (Math.random() - 0.5) * 3, y: y + Math.random() * 2, z: z + (Math.random() - 0.5) * 3,
        vx: (Math.random() - 0.5) * 3, vy: 4 + Math.random() * 4, vz: (Math.random() - 0.5) * 3,
        life: 1.6 + Math.random() * 0.8, s0: 1.4, s1: 2.6,
        r: 1, g: pink ? 0.45 : 0.25, b: pink ? 0.7 : 0.35, a: 1, drag: 0.8, grav: -0.5, fadeIn: 0.05,
      });
    }
  }

  firework(x, y, z) {
    const hue = Math.random();
    const c = new THREE.Color().setHSL(hue, 0.9, 0.6);
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * Math.PI * 2, e = Math.acos(2 * Math.random() - 1);
      const s = 28 + Math.random() * 6;
      this.spark.emit({
        x, y, z,
        vx: Math.sin(e) * Math.cos(a) * s, vy: Math.cos(e) * s, vz: Math.sin(e) * Math.sin(a) * s,
        life: 1.4 + Math.random() * 0.6, s0: 4, s1: 1, r: c.r, g: c.g, b: c.b, a: 1, drag: 1.6, grav: 5,
      });
    }
    this.glow.emit({ x, y, z, life: 0.6, s0: 20, s1: 70, r: c.r, g: c.g, b: c.b, a: 0.9, drag: 0 });
  }

  update(dt, h) {
    this.steam.update(dt, h);
    this.spark.update(dt, h);
    this.confetti.update(dt, h);
    this.glow.update(dt, h);
    this.heart.update(dt, h);
  }
}
