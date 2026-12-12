import * as THREE from 'three';
import { getModel } from './glb.js';
import { audio } from './audio.js';
import { addPhoto } from './save.js';

/**
 * Interactive Multi-Phase Space & Rocket Adventure!
 *   Phase 1 — Customize rocket paint (Coral / Starburst Blue / Sunshine Gold / Bunny Pink) & Launch!
 *   Phase 2 — Interactive 5-4-3-2-1 Blast Off with flames, volumetric smoke puffs, and camera climb!
 *   Phase 3 — Orbital Earth Photo Snap + choice: Land on Moon Base OR Rainbow Parachute Splashdown!
 */

const PAINTS = [
  { name: 'Coral Explorer',  hex: 0xf25c42 },
  { name: 'Starburst Blue',  hex: 0x3b8cff },
  { name: 'Sunshine Gold',   hex: 0xffc42e },
  { name: 'Bunny Pink',      hex: 0xff6fa8 },
];

export class RocketSequence {
  constructor(overlayEl, { onFinish }) {
    this.el = overlayEl;
    this.onFinish = onFinish;
    this.active = false;
    this.phase = 'prep'; // prep | countdown | launch | orbit | splash | done
    this.paintIdx = 0;
    this.count = 5;
    this.t = 0;
    this.worldName = 'Space Coast';
    this.rocket = null;
    this.plumes = [];
    this.parachute = null;
    this.scene = null;
    this.camera = null;
    this.earth = null;
    this.timers = [];
  }

  after(ms, fn) {
    const id = setTimeout(() => {
      if (this.active) fn();
    }, ms);
    this.timers.push(id);
  }

  clearTimers() {
    for (const id of this.timers) clearTimeout(id);
    this.timers.length = 0;
  }

  async start(worldName = 'Florida Space Coast', startPaint = 0) {
    this.clearTimers();
    this.active = true;
    this.phase = 'prep';
    this.worldName = worldName;
    this.paintIdx = startPaint % PAINTS.length;
    this.t = 0;

    /* Build dedicated crisp 3D launchpad-to-orbit mini-scene */
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x4ba6f5);
    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.5, 500);
    this.camera.position.set(0, 7.5, 21);
    this.camera.lookAt(0, 5.5, 0);

    this.scene.add(new THREE.HemisphereLight(0xdff2ff, 0x6b7a8c, 1.1));
    const sun = new THREE.DirectionalLight(0xfff4d6, 2.2);
    sun.position.set(18, 28, 22);
    this.scene.add(sun);

    /* Launchpad deck */
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(7.5, 9.2, 1.4, 24),
      new THREE.MeshStandardMaterial({ color: 0x9aa6b4, roughness: 0.7 })
    );
    pad.position.y = -0.7;
    this.scene.add(pad);

    const grass = new THREE.Mesh(
      new THREE.CircleGeometry(90, 32),
      new THREE.MeshStandardMaterial({ color: 0x4fc46a, roughness: 0.9 })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.y = -1.4;
    this.scene.add(grass);
    this.groundGroup = new THREE.Group();
    this.groundGroup.add(pad, grass);
    this.scene.add(this.groundGroup);

    /* Starfield visible as we climb into space */
    const sn = 450;
    const sp = new Float32Array(sn * 3);
    for (let i = 0; i < sn; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 180;
      sp[i * 3 + 1] = 20 + Math.random() * 140;
      sp[i * 3 + 2] = -30 - Math.random() * 120;
    }
    const sgeo = new THREE.BufferGeometry();
    sgeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sgeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.1, transparent: true, opacity: 0 }));
    this.scene.add(this.stars);

    /* Glowing Earth below in orbit */
    this.earth = new THREE.Mesh(
      new THREE.SphereGeometry(28, 28, 20),
      new THREE.MeshStandardMaterial({ color: 0x2682e0, roughness: 0.65, emissive: 0x103a80, emissiveIntensity: 0.3 })
    );
    this.earth.position.set(0, -34, -22);
    this.earth.visible = false;
    this.scene.add(this.earth);

    /* Load sculpted Blender rocket! */
    this.rocket = await getModel('rocket');
    this.rocket.scale.setScalar(1.35);
    this.applyPaint();
    this.scene.add(this.rocket);

    /* Volumetric exhaust flame & smoke puffs */
    this.plumes = [];
    const puffGeo = new THREE.SphereGeometry(0.9, 10, 8);
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(
        puffGeo,
        new THREE.MeshBasicMaterial({ color: i < 8 ? 0xffaa22 : 0xfff5e4, transparent: true, opacity: 0 })
      );
      m.userData = { life: Math.random(), flame: i < 8 };
      this.scene.add(m);
      this.plumes.push(m);
    }

    /* Rainbow parachute (hidden until splashdown) */
    this.parachute = new THREE.Group();
    const canopy = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
      new THREE.MeshStandardMaterial({ color: 0xff5a8a, roughness: 0.5, side: THREE.DoubleSide })
    );
    canopy.position.y = 11.5;
    this.parachute.add(canopy);
    this.parachute.visible = false;
    this.rocket.add(this.parachute);

    this.el.classList.add('on');
    this.renderUI();
    audio.say('Pick your rocket color, then press Blast Off!');
  }

  applyPaint() {
    if (!this.rocket) return;
    const hex = PAINTS[this.paintIdx].hex;
    this.rocket.traverse((o) => {
      if (o.isMesh && o.material && /RocketCoral/i.test(o.material.name || '')) {
        o.material = o.material.clone();
        o.material.color.setHex(hex);
      }
    });
  }

  cyclePaint(dir = 1) {
    if (this.phase !== 'prep') return;
    this.paintIdx = (this.paintIdx + dir + PAINTS.length) % PAINTS.length;
    this.applyPaint();
    audio.click();
    this.renderUI();
  }

  triggerAction() {
    if (!this.active) return;
    if (this.phase === 'prep') {
      this.beginCountdown();
    } else if (this.phase === 'orbit') {
      this.snapSpacePhoto();
    } else if (this.phase === 'splash') {
      this.finish('splash');
    }
  }

  beginCountdown() {
    this.phase = 'countdown';
    this.count = 5;
    this.renderUI();
    const tick = () => {
      if (!this.active) return;
      if (this.count > 0) {
        audio.countdown(this.count);
        audio.say(String(this.count), true);
        this.renderUI();
        this.count--;
        this.after(820, tick);
      } else {
        this.phase = 'launch';
        this.t = 0;
        audio.countdown(0);
        audio.rocketRoar();
        audio.say('Blast off!', true);
        this.renderUI();
        this.after(3400, () => {
          this.phase = 'orbit';
          this.t = 0;
          this.groundGroup.visible = false;
          this.earth.visible = true;
          this.rocket.position.set(0, 2, 0);
          this.rocket.rotation.set(0.15, 0, -0.35);
          this.camera.position.set(0, 4, 18);
          this.camera.lookAt(0, 2, 0);
          audio.fanfare();
          audio.say('We are in space! Press OK to take a space photo!');
          this.renderUI();
        });
      }
    };
    tick();
  }

  snapSpacePhoto(renderer) {
    if (this.phase !== 'orbit') return;
    audio.shutter();
    audio.sparkle(3);
    /* Save Space Photo to album */
    try {
      const cv = document.querySelector('#c');
      if (cv) {
        const thumb = document.createElement('canvas');
        thumb.width = 256;
        thumb.height = 256;
        const s = Math.min(cv.width, cv.height);
        thumb.getContext('2d').drawImage(cv, (cv.width - s) / 2, (cv.height - s) / 2, s, s, 0, 0, 256, 256);
        addPhoto({
          img: thumb.toDataURL('image/jpeg', 0.8),
          label: `🚀 ${PAINTS[this.paintIdx].name}`,
          world: 'Outer Space',
          time: Date.now(),
        });
      }
    } catch {}
    this.phase = 'splash';
    this.t = 0;
    this.parachute.visible = true;
    this.rocket.rotation.set(0, 0, 0);
    this.rocket.position.set(0, 6, 0);
    this.earth.visible = false;
    this.scene.background = new THREE.Color(0x52b6ff);
    audio.say('Awesome photo! Here comes the rainbow parachute! Splashdown!');
    this.renderUI();
    this.after(2600, () => this.finish('moon'));
  }

  finish(nextAction = 'moon') {
    if (!this.active) return;
    this.clearTimers();
    this.active = false;
    this.el.classList.remove('on');
    audio.fanfare();
    if (this.onFinish) this.onFinish({ paintIdx: this.paintIdx, nextAction });
  }

  stop() {
    this.clearTimers();
    this.active = false;
    this.el.classList.remove('on');
  }

  renderUI() {
    const title = this.el.querySelector('#rkTitle');
    const big = this.el.querySelector('#rkBig');
    const row = this.el.querySelector('#rkControls');
    if (!title || !big || !row) return;

    if (this.phase === 'prep') {
      title.textContent = `🚀 ${PAINTS[this.paintIdx].name}`;
      big.textContent = '';
      row.innerHTML = `
        <button class="pill" id="rkColorBtn">🎨 Change Color</button>
        <button class="big-btn" id="rkGoBtn">🚀 BLAST OFF!</button>
      `;
      row.querySelector('#rkColorBtn').onclick = () => this.cyclePaint(1);
      row.querySelector('#rkGoBtn').onclick = () => this.beginCountdown();
    } else if (this.phase === 'countdown') {
      title.textContent = 'Get Ready for Liftoff!';
      big.textContent = String(this.count);
      row.innerHTML = '';
    } else if (this.phase === 'launch') {
      title.textContent = '🔥 BLAST OFF!!';
      big.textContent = '🚀';
      row.innerHTML = '';
    } else if (this.phase === 'orbit') {
      title.textContent = '🌌 Floating in Outer Space!';
      big.textContent = '';
      row.innerHTML = `
        <button class="big-btn" id="rkSnapBtn">📸 Snap Space Photo!</button>
        <button class="pill" id="rkMoonBtn">🌕 Visit Moon Base</button>
      `;
      row.querySelector('#rkSnapBtn').onclick = () => this.snapSpacePhoto();
      row.querySelector('#rkMoonBtn').onclick = () => this.finish('moon');
    } else if (this.phase === 'splash') {
      title.textContent = '🪂 Rainbow Parachute Splashdown!';
      big.textContent = '🌊';
      row.innerHTML = '';
    }
  }

  update(dt, renderer) {
    if (!this.active || !this.scene || !this.camera) return;
    this.t += dt;
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();

    if (this.phase === 'prep') {
      this.rocket.rotation.y += dt * 0.65;
      this.rocket.position.set(0, 0, 0);
    } else if (this.phase === 'countdown') {
      /* Gentle pre-ignition rumble */
      this.rocket.position.x = (Math.random() - 0.5) * 0.14;
      this.rocket.position.z = (Math.random() - 0.5) * 0.14;
    } else if (this.phase === 'launch') {
      const climb = this.t * this.t * 4.5;
      this.rocket.position.set((Math.random() - 0.5) * 0.12, climb, 0);
      this.camera.position.set(0, 7.5 + climb * 0.85, 21 + this.t * 2.5);
      this.camera.lookAt(0, climb + 4.5, 0);
      /* Transition sky from bright blue to deep starry space! */
      const k = Math.min(1, this.t / 2.6);
      this.scene.background.setHex(0x4ba6f5).lerp(new THREE.Color(0x070d26), k);
      this.stars.material.opacity = k;
      /* Exhaust flame & billowing smoke puffs */
      for (const p of this.plumes) {
        p.userData.life = (p.userData.life + dt * (p.userData.flame ? 3.5 : 1.4)) % 1;
        const l = p.userData.life;
        const spread = p.userData.flame ? 0.6 : 2.8;
        p.position.set(
          Math.sin(l * 19 + p.id) * spread * l,
          climb - l * (p.userData.flame ? 3.8 : 7.5),
          Math.cos(l * 17 + p.id) * spread * l
        );
        const sc = p.userData.flame ? (1.2 - l * 0.8) : (0.8 + l * 2.4);
        p.scale.setScalar(sc);
        p.material.opacity = (1 - l) * (p.userData.flame ? 0.92 : 0.65);
      }
    } else if (this.phase === 'orbit') {
      for (const p of this.plumes) p.material.opacity = 0;
      this.rocket.position.y = 2 + Math.sin(this.t * 1.8) * 0.6;
      this.rocket.rotation.y += dt * 0.4;
      this.earth.rotation.y += dt * 0.08;
      this.stars.material.opacity = 1;
    } else if (this.phase === 'splash') {
      this.rocket.position.y = Math.max(-2, 6 - this.t * 2.4);
      this.rocket.rotation.z = Math.sin(this.t * 2.6) * 0.16;
      this.stars.material.opacity = 0;
    }

    renderer.render(this.scene, this.camera);
  }
}
