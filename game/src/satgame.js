import * as THREE from 'three';
import { makeSatellite, animateSatellite } from './satellites.js';
import { SATS } from './orbits.js';
import { audio, speak } from './audio.js';
import { addPhoto } from './album.js';
import { $ } from './ui.js';
import { canvas, softDot, easeInOut, clamp } from './util.js';

/* "Say cheese!" Every so often a camera satellite comes over, hovers high
   above the line and shines a light down on the track ahead. Drive into
   the light and toot: the satellite takes a real picture of the train from
   straight above (on top of the real satellite photo of the place). The
   picture goes in the Space Photos album. Little engineers just need to
   roll into the light.

   Also here: the satellite you zoom down past at the start of each level,
   and satellites gliding across the night sky. */

const R = 16; /* light radius on the ground, metres */
const HOVER = 170;
const CAMERAS = SATS.filter((s) => s.kind === 'camera');

export class SatEvent {
  constructor(game) {
    this.g = game;
    const scene = game.scene;
    this.pick = CAMERAS[(game.level.loop.seed || 0) % CAMERAS.length];
    this.obj = makeSatellite('camera', this.pick.color);
    this.obj.scale.setScalar(5);
    this.obj.visible = false;
    scene.add(this.obj);
    this.phase = 'idle';
    this.t = 0;
    this.next = Infinity; /* the families take the pictures now (space missions) */
    this.center = new THREE.Vector3();
    this.from = new THREE.Vector3();
    this.to = new THREE.Vector3();
    this.taken = 0;

    /* the light: a soft cone and a glowing ring on the ground */
    this.beamMat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uOp: { value: 0 }, uCol: { value: new THREE.Color(0xbfefff) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform float uT; uniform float uOp; uniform vec3 uCol; varying vec2 vUv;
        void main(){
          float a = uOp * (0.10 + 0.32 * pow(1.0 - vUv.y, 1.5)) * (0.7 + 0.3 * sin(vUv.y * 40.0 + uT * 7.0));
          a *= 0.6 + 0.4 * sin(vUv.x * 6.2832 * 6.0 - uT * 2.0) * 0.5 + 0.2;
          gl_FragColor = vec4(uCol, a);
        }`,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const cone = new THREE.CylinderGeometry(1.4, R, 1, 40, 1, true);
    cone.translate(0, -0.5, 0);
    this.beam = new THREE.Mesh(cone, this.beamMat);
    this.beam.visible = false;
    this.beam.frustumCulled = false;
    scene.add(this.beam);

    this.spotMat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uOp: { value: 0 }, uIn: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform float uT; uniform float uOp; uniform float uIn; varying vec2 vUv;
        void main(){
          float r = length(vUv);
          if (r > 1.0) discard;
          float ang = atan(vUv.y, vUv.x);
          float ring = smoothstep(0.80, 0.86, r) * (1.0 - smoothstep(0.95, 1.0, r));
          float dash = step(0.0, sin(ang * 12.0 + uT * 3.0)) * smoothstep(0.66, 0.7, r) * (1.0 - smoothstep(0.74, 0.78, r));
          float fill = (1.0 - smoothstep(0.0, 0.85, r)) * (0.18 + 0.1 * sin(uT * 5.0));
          float pulse = smoothstep(0.0, 0.04, abs(r - fract(uT * 0.6)) ) ;
          vec3 c = mix(vec3(0.55, 0.9, 1.0), vec3(1.0, 0.85, 0.3), uIn);
          float a = (ring * 0.95 + dash * 0.8 + fill + (1.0 - pulse) * 0.35 * (1.0 - r)) * uOp;
          gl_FragColor = vec4(c, a);
        }`,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      fog: false,
    });
    this.spot = new THREE.Mesh(new THREE.PlaneGeometry(2 * R + 4, 2 * R + 4).rotateX(-Math.PI / 2), this.spotMat);
    this.spot.visible = false;
    this.spot.renderOrder = 2;
    scene.add(this.spot);

    /* satellites crossing the night sky */
    this.skySats = [];
    if (game.world.T.night) {
      for (let i = 0; i < 4; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: 0xfff6dd, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
        sp.scale.setScalar(55);
        scene.add(sp);
        const axis = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.3, Math.random() - 0.5).normalize();
        const start = new THREE.Vector3().randomDirection().cross(axis).normalize();
        this.skySats.push({ sp, axis, start, speed: 0.025 + Math.random() * 0.03, ph: Math.random() * 6.28 });
      }
    }
    this.introSaid = false;
  }

  get open() {
    return this.phase === 'open';
  }

  update(dt) {
    const g = this.g;
    this.t += dt;
    this.beamMat.uniforms.uT.value = this.t;
    this.spotMat.uniforms.uT.value = this.t;
    animateSatellite(this.obj, this.t);
    for (const s of this.skySats) {
      const a = s.ph + this.t * s.speed;
      const v = s.start.clone().applyAxisAngle(s.axis, a);
      s.sp.visible = v.y > 0.05;
      s.sp.position.copy(g.locoPos).addScaledVector(v, 5000);
    }

    if (g.state === 'intro') {
      /* the satellite we start beside, high above the place */
      const L = g.locoPos, F = g.locoFwd;
      const right = new THREE.Vector3(F.z, 0, -F.x);
      this.obj.visible = true;
      this.obj.scale.setScalar(6);
      this.obj.position.copy(L).addScaledVector(F, -48).addScaledVector(right, 26);
      this.obj.position.y += 1150 + Math.sin(this.t) * 3;
      this.obj.rotation.set(-1.1, Math.atan2(F.x, F.z), 0);
      if (!this.introSaid) {
        this.introSaid = true;
        g.hud.toast('Zooming down from space!', '🛰️');
        audio.satBeeps();
      }
      return;
    }
    if (this.introSaid === true) {
      this.introSaid = 'done';
      this.obj.visible = false;
      this.obj.scale.setScalar(5);
      this.obj.rotation.set(0, 0, 0);
    }
    if (g.state !== 'play') {
      g.cheesePrompt = false;
      return;
    }

    if (this.phase === 'idle') {
      if (!g.dwell) this.next -= dt;
      if (this.next <= 0 && !g.dwell && !g.cur.branch && g.v > 1) this.begin();
      return;
    }
    if (this.phase === 'coming') {
      const k = easeInOut(clamp(this.t0 / 4.5, 0, 1));
      this.t0 += dt;
      this.obj.position.lerpVectors(this.from, this.to, k);
      this.obj.position.y += Math.sin(k * Math.PI) * 120;
      this.face();
      if (this.t0 > 4.5) {
        this.phase = 'open';
        this.t0 = 0;
        this.inT = 0;
        this.wasIn = false;
        audio.satBeeps();
        this.beam.visible = this.spot.visible = true;
      }
      return;
    }
    if (this.phase === 'open') {
      this.t0 += dt;
      const op = clamp(this.t0 / 0.8, 0, 1);
      this.beamMat.uniforms.uOp.value = op;
      this.spotMat.uniforms.uOp.value = op;
      this.obj.position.copy(this.to);
      this.obj.position.y += Math.sin(this.t * 1.3) * 2;
      this.face();
      this.placeBeam();
      const c = this.center;
      const dMid = Math.hypot(g.midPos.x - c.x, g.midPos.z - c.z);
      const dLoco = Math.hypot(g.locoPos.x - c.x, g.locoPos.z - c.z);
      const inside = dMid < R + 3 || dLoco < R - 2;
      this.spotMat.uniforms.uIn.value = inside ? 1 : 0;
      g.cheesePrompt = inside;
      if (inside) {
        this.wasIn = true;
        this.inT += dt;
        if (g.little && this.inT > 0.9) this.snap();
      } else if (this.wasIn) {
        this.miss('Whoops, we zoomed past the light! It will come back soon.');
      } else if (this.t0 > (g.little ? 70 : 50)) {
        this.miss('The satellite had to go. It will come back soon!');
      }
      return;
    }
    if (this.phase === 'leaving') {
      this.t0 += dt;
      const k = easeInOut(clamp(this.t0 / 4, 0, 1));
      const op = clamp(1 - this.t0 / 0.6, 0, 1);
      this.beamMat.uniforms.uOp.value = op;
      this.spotMat.uniforms.uOp.value = op;
      if (op <= 0) this.beam.visible = this.spot.visible = false;
      this.obj.position.lerpVectors(this.to, this.away, k);
      this.face();
      if (this.t0 > 4) {
        this.obj.visible = false;
        this.phase = 'idle';
      }
    }
  }

  begin() {
    const g = this.g;
    const main = g.main;
    let s = g.cur.s + (g.little ? 150 : 200);
    /* keep clear of stations and things on the track */
    for (let pass = 0; pass < 4; pass++) {
      let moved = false;
      for (const st of g.stations) if (Math.abs(main.wrap(st.stopS - s + main.L / 2) - main.L / 2) < 55) { s += 70; moved = true; }
      for (const row of g.rows || []) if (Math.abs(main.wrap(row.s - s + main.L / 2) - main.L / 2) < 50) { s += 60; moved = true; }
      if (!moved) break;
    }
    s = main.wrap(s);
    this.s = s;
    const o = main.at(s);
    this.center.set(o.x, o.y, o.z);
    this.to.set(o.x, o.y + HOVER, o.z);
    const a = Math.random() * Math.PI * 2;
    this.from.set(o.x + Math.cos(a) * 1100, o.y + 520, o.z + Math.sin(a) * 1100);
    this.away = new THREE.Vector3(o.x - Math.cos(a) * 1300, o.y + 700, o.z - Math.sin(a) * 1300);
    this.obj.position.copy(this.from);
    this.obj.visible = true;
    this.phase = 'coming';
    this.t0 = 0;
    const name = this.pick.name === 'WorldView-3' ? 'World View 3' : this.pick.name;
    g.hud.toast(`${this.pick.name} is coming to take our picture!`, '🛰️');
    speak(g.little ? `A satellite is coming! Drive into the light!` : `${name} is coming to take our picture! Drive into the light and toot!`);
    audio.satBeeps();
  }

  face() {
    const cam = this.g.cam.position;
    const p = this.obj.position;
    this.obj.rotation.set(0, Math.atan2(cam.x - p.x, cam.z - p.z), 0);
  }

  placeBeam() {
    const top = this.obj.position;
    const c = this.center;
    const h = top.y - 1.8 * 5 - (c.y + 0.3);
    this.beam.position.set(c.x, top.y - 1.8 * 5, c.z);
    this.beam.scale.set(1, h, 1);
    this.spot.position.set(c.x, c.y + 0.45, c.z);
  }

  miss(text) {
    const g = this.g;
    g.cheesePrompt = false;
    g.hud.toast(text, '🛰️');
    if (!g.little) speak(text);
    audio.oops();
    this.leave(g.little ? 18 : 24);
  }

  leave(next) {
    this.phase = 'leaving';
    this.t0 = 0;
    this.next = next;
  }

  /* Toot pressed: if we're in the light, take the picture. */
  toot() {
    if (this.phase !== 'open' || !this.g.cheesePrompt) return false;
    this.snap();
    return true;
  }

  snap() {
    const g = this.g;
    g.cheesePrompt = false;
    const pic = this.capture();
    audio.shutter();
    $('flash').classList.remove('on');
    void $('flash').offsetWidth;
    $('flash').classList.add('on');
    this.taken++;
    g.addCarrots(10, 'Say cheese!');
    g.fx.confettiBurst(g.midPos.x, g.midPos.y + 4, g.midPos.z, 60, 12);
    g.fx.sparkle(g.midPos.x, g.midPos.y + 6, g.midPos.z, 40, { r: 0.7, g: 0.95, b: 1 }, 16);
    for (const p of g.riders) if (p.obj) { p.obj.userData.rig && (p.obj.userData.rig.mood = 'cheer'); }
    setTimeout(() => {
      audio.cheer();
      speak(g.little ? 'Click! Say cheese!' : 'Click! A picture from space! Great job!');
    }, 350);
    if (pic) {
      const L = g.level;
      $('polImg').src = pic.big;
      $('polImg').style.display = '';
      const cv = $('polaroid').querySelector('canvas');
      if (cv) cv.remove();
      $('polText').innerHTML = `📸 ${L.flag} ${L.name}<small>taken by 🛰️ ${this.pick.name}</small>`;
      const pol = $('polaroid');
      pol.classList.remove('in');
      void pol.offsetWidth;
      pol.classList.add('in');
      addPhoto({ who: g.prof.id, level: L.id, name: L.name, flag: L.flag, sat: this.pick.name, data: pic.small, at: Date.now() });
    }
    this.leave(g.little ? 40 : 60);
  }

  /* Render the scene from straight above the train and keep the middle. */
  capture() {
    const g = this.g;
    const R0 = g.app.renderer;
    const el = R0.domElement;
    const W = el.width, H = el.height;
    const c = g.midPos;
    const cam = new THREE.PerspectiveCamera(30, W / H, 20, 4000);
    cam.position.set(c.x, c.y + 150, c.z);
    cam.up.copy(g.locoFwd);
    cam.lookAt(c.x, c.y, c.z);
    const hidden = [this.beam, this.spot, this.obj];
    const was = hidden.map((o) => o.visible);
    hidden.forEach((o) => { o.visible = false; });
    const fog = g.scene.fog;
    const fd = fog && fog.density;
    if (fog) fog.density = fd * 0.2;
    let out = null;
    try {
      R0.render(g.scene, cam);
      const side = Math.min(W, H) * 0.86;
      const big = canvas(560);
      const x = big.getContext('2d');
      x.drawImage(el, (W - side) / 2, (H - side) / 2, side, side, 0, 0, 560, 560);
      decorate(x, 560, g, this.pick);
      const small = canvas(320);
      small.getContext('2d').drawImage(big, 0, 0, 320, 320);
      out = { big: big.toDataURL('image/jpeg', 0.88), small: small.toDataURL('image/jpeg', 0.8) };
    } catch (e) {
      out = null;
    }
    if (fog) fog.density = fd;
    hidden.forEach((o, i) => { o.visible = was[i]; });
    return out;
  }

  dispose() {
    for (const o of [this.obj, this.beam, this.spot, ...this.skySats.map((s) => s.sp)]) o.parent && o.parent.remove(o);
    this.g.cheesePrompt = false;
  }
}

/* Viewfinder marks, the place and the time, like a real satellite frame. */
function decorate(x, S, g, sat) {
  const L = g.level;
  const lat = L.lat - g.midPos.z / 111320;
  const lon = L.lon + g.midPos.x / (111320 * Math.cos((L.lat * Math.PI) / 180));
  x.strokeStyle = 'rgba(255,255,255,0.9)';
  x.lineWidth = 4;
  const m = 18, k = 46;
  for (const [cx, cy, dx, dy] of [[m, m, 1, 1], [S - m, m, -1, 1], [m, S - m, 1, -1], [S - m, S - m, -1, -1]]) {
    x.beginPath();
    x.moveTo(cx, cy + dy * k);
    x.lineTo(cx, cy);
    x.lineTo(cx + dx * k, cy);
    x.stroke();
  }
  const grad = x.createLinearGradient(0, S - 90, 0, S);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.55)');
  x.fillStyle = grad;
  x.fillRect(0, S - 90, S, 90);
  x.fillStyle = '#fff';
  x.font = '600 22px Fredoka, sans-serif';
  x.textBaseline = 'alphabetic';
  x.fillText(`🛰️ ${sat.name}`, 30, S - 46);
  x.font = '500 17px Fredoka, sans-serif';
  const ns = lat >= 0 ? 'N' : 'S', ew = lon >= 0 ? 'E' : 'W';
  x.fillText(`${Math.abs(lat).toFixed(4)}°${ns}  ${Math.abs(lon).toFixed(4)}°${ew}`, 30, S - 24);
  x.textAlign = 'right';
  x.fillText(new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }), S - 30, S - 24);
  x.textAlign = 'left';
  x.fillStyle = '#ff3b5c';
  x.beginPath();
  x.arc(S - 40, 40, 8, 0, 7);
  x.fill();
}
