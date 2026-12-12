import * as THREE from 'three';
import { getModel } from './glb.js';
import { buildWorldScene } from './worlds.js';
import { audio } from './audio.js';
import { input } from './input.js';

/**
 * Bunny & Turtle World — 60 FPS 3D Adventure Gameplay Engine
 * Tailored for Addie (4 — full steering, hopping, boosting, missions)
 * and Sophie (2 — joyful 1-button auto-pilot where every tap hops, toots & sparkles!).
 */

function contactShadowTex() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 10, 64, 64, 60);
  g.addColorStop(0, 'rgba(15,24,42,0.45)');
  g.addColorStop(0.6, 'rgba(15,24,42,0.18)');
  g.addColorStop(1, 'rgba(15,24,42,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeBeacon(colorHex = 0xffe066) {
  const grp = new THREE.Group();
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.85, 22, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
  );
  beam.position.y = 11;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.22, 8, 24),
    new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.78 })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.35;
  grp.add(beam, ring);
  return grp;
}

export class WorldGame {
  constructor(world, mission, { profile = 'addie', onMissionDone, onLaunchRocket, onStar, onHud }) {
    this.world = world;
    this.mission = mission;
    this.profile = profile;
    this.sophie = profile === 'sophie';
    this.onMissionDone = onMissionDone;
    this.onLaunchRocket = onLaunchRocket;
    this.onStar = onStar;
    this.onHud = onHud;

    this.disposed = false;
    this.paused = false;
    this.done = false;
    this.t = 0;

    /* Rover transform & bouncy arcade physics */
    this.pos = new THREE.Vector3(0, 2, 14);
    this.yaw = Math.PI; // facing -Z toward landmarks
    this.speed = 0;
    this.vy = 0;
    this.hopY = 0;
    this.boostT = 0;
    this.squash = 1;

    /* Reusable scratch vectors (zero per-frame GC allocations!) */
    this._camTarget = new THREE.Vector3();
    this._lookAt = new THREE.Vector3();
    this._goalPos = new THREE.Vector3();

    /* Mission state */
    this.stage = 'find'; // find -> return (for rescue) | done
    this.targets = [];
    this.followers = [];
    this.beacon = null;
    this.crumbs = [];
    this.confetti = [];
    this.trail = [];
    this.hero = null;
    this.heroBunny = null;
    this.heroTurtle = null;
    this.carriedMesh = null;
    this.worldObj = null;
    this.camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.5, 450);
  }

  async init() {
    this.worldObj = await buildWorldScene(this.world);
    const scene = this.worldObj.scene;
    const heightAt = this.worldObj.heightAt;

    const hp = this.mission.homePos || [0, 0];
    this.pos.set(hp[0], heightAt(hp[0], hp[1]), hp[1] + 9);
    this.yaw = Math.PI;

    /* Build hero vehicle with sculpted Blender Bunny & Turtle riding inside! */
    this.hero = new THREE.Group();
    const veh = await getModel(this.world.vehicle || 'rover');
    veh.scale.setScalar(1.12);
    this.hero.add(veh);

    if (this.world.vehicle !== 'moon_rover') {
      this.heroBunny = await getModel('bunny');
      this.heroBunny.scale.setScalar(0.62);
      this.heroBunny.position.set(-0.36, 1.24, -0.76);
      this.heroBunny.rotation.y = 0;
      this.heroTurtle = await getModel('turtle');
      this.heroTurtle.scale.setScalar(0.58);
      this.heroTurtle.position.set(0.36, 1.28, -0.66);
      this.heroTurtle.rotation.y = 0;
      this.hero.add(this.heroBunny, this.heroTurtle);
    }

    /* Grounded soft contact shadow beneath vehicle */
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 6.4),
      new THREE.MeshBasicMaterial({ map: contactShadowTex(), transparent: true, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.08;
    this.hero.add(sh);
    this.hero.position.copy(this.pos);
    scene.add(this.hero);

    /* Glowing mission beacon + floating golden breadcrumb trail */
    this.beacon = makeBeacon(this.mission.kind === 'prize' ? 0xffe04a : 0x5ef0ff);
    scene.add(this.beacon);

    const crumbGeo = new THREE.SphereGeometry(0.34, 8, 6);
    const crumbMat = new THREE.MeshBasicMaterial({ color: 0xffe66d, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(crumbGeo, crumbMat);
      scene.add(m);
      this.crumbs.push(m);
    }

    /* Confetti pool */
    const cGeo = new THREE.BoxGeometry(0.36, 0.36, 0.08);
    const cPalette = [0xff5c8a, 0xffd23f, 0x4ae0ff, 0x62e874, 0xb678ff];
    for (let i = 0; i < 48; i++) {
      const m = new THREE.Mesh(cGeo, new THREE.MeshBasicMaterial({ color: cPalette[i % cPalette.length] }));
      m.visible = false;
      scene.add(m);
      this.confetti.push({ mesh: m, vel: new THREE.Vector3(), life: 0 });
    }

    await this.setupMission();
    this.emitHud();
    audio.say(this.mission.title);
  }

  async setupMission() {
    const scene = this.worldObj.scene;
    const heightAt = this.worldObj.heightAt;
    const m = this.mission;

    if (m.kind === 'rescue') {
      const [tx, tz] = m.targetPos;
      const baby = await getModel(m.targetModel);
      baby.scale.setScalar(m.targetModel === 'giraffe' ? 0.95 : 1.15);
      baby.position.set(tx, heightAt(tx, tz), tz);
      scene.add(baby);
      this.targets.push({ mesh: baby, x: tx, z: tz, collected: false });

      /* Mommy & Daddy waiting happily at the Home Pavilion! */
      const [hx, hz] = m.homePos;
      for (const sx of [-1.8, 1.8]) {
        const parent = await getModel(m.targetModel);
        parent.scale.setScalar(m.targetModel === 'giraffe' ? 1.25 : 1.45);
        parent.position.set(hx + sx, heightAt(hx + sx, hz - 1.5), hz - 1.5);
        scene.add(parent);
      }
    } else if (m.kind === 'prize') {
      const [tx, tz] = m.targetPos;
      const crate = await getModel('prize_crate');
      crate.scale.setScalar(1.45);
      crate.position.set(tx, heightAt(tx, tz), tz);
      scene.add(crate);
      this.targets.push({ mesh: crate, x: tx, z: tz, collected: false });
    } else if (m.kind === 'parade') {
      for (const [sx, sz] of m.spots) {
        const friend = await getModel(m.targetModel);
        friend.scale.setScalar(m.targetModel === 'crystal' ? 1.35 : 1.18);
        friend.position.set(sx, heightAt(sx, sz), sz);
        scene.add(friend);
        this.targets.push({ mesh: friend, x: sx, z: sz, collected: false });
      }
    } else if (m.kind === 'launch') {
      const [tx, tz] = m.targetPos;
      this.targets.push({ mesh: this.worldObj.padRocket, x: tx, z: tz, collected: false });
    }
  }

  activeGoal() {
    const heightAt = this.worldObj.heightAt;
    if (this.mission.kind === 'rescue' && this.stage === 'return') {
      const [hx, hz] = this.mission.homePos;
      return this._goalPos.set(hx, heightAt(hx, hz), hz + 2.5);
    }
    let best = null;
    let bestD = Infinity;
    for (const tg of this.targets) {
      if (tg.collected) continue;
      const d = Math.hypot(tg.x - this.pos.x, tg.z - this.pos.z);
      if (d < bestD) { bestD = d; best = tg; }
    }
    if (!best) return null;
    return this._goalPos.set(best.x, heightAt(best.x, best.z), best.z);
  }

  burstConfetti(origin, count = 32) {
    let n = 0;
    for (const c of this.confetti) {
      if (n >= count) break;
      c.mesh.visible = true;
      c.mesh.position.set(origin.x, origin.y + 1.8, origin.z);
      const a = Math.random() * Math.PI * 2;
      const sp = 4 + Math.random() * 7;
      c.vel.set(Math.cos(a) * sp, 7 + Math.random() * 8, Math.sin(a) * sp);
      c.life = 1.6 + Math.random() * 0.8;
      n++;
    }
  }

  doAction() {
    if (this.done || this.paused) return;
    /* Joyful hop + friendly toot! */
    if (this.hopY <= 0.08) {
      this.vy = this.world.id === 'space' ? 13.5 : 11.5;
      this.squash = 1.25;
      audio.hop();
    } else {
      audio.toot();
    }
    this.burstConfetti(this.pos, 14);
  }

  doBoost() {
    if (this.done || this.paused) return;
    this.boostT = 2.4;
    audio.sparkle(4);
    this.burstConfetti(this.pos, 18);
  }

  emitHud() {
    if (!this.onHud) return;
    const total = this.targets.length;
    const got = this.targets.filter((x) => x.collected).length;
    let label = this.mission.title;
    if (this.mission.kind === 'rescue' && this.stage === 'return') {
      label = `🏠 Bring ${this.mission.targetLabel} Home to Mommy & Daddy!`;
    } else if (this.mission.kind === 'parade') {
      label = `${this.mission.emoji} ${this.mission.targetLabel}: ${got} / ${total}`;
    } else if (this.mission.kind === 'launch') {
      label = `🚀 Drive to the Launchpad to Blast Off!`;
    }
    this.onHud({ label, emoji: this.mission.emoji, progress: total ? got / total : 0 });
  }

  update(dt, renderer) {
    if (this.disposed || !this.worldObj || !this.hero) return;
    if (!this.paused) this._step(dt);
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    renderer.render(this.worldObj.scene, this.camera);
  }

  _step(dt) {
    this.t += dt;
    const heightAt = this.worldObj.heightAt;
    const goal = this.activeGoal();

    /* Controls: Sophie (Age 2) auto-steers smoothly toward the goal; Addie (Age 4) steers freely! */
    let steer = input.steer;
    let throttle = input.throttle;

    if (this.sophie && goal && !this.done) {
      const wantYaw = Math.atan2(goal.x - this.pos.x, goal.z - this.pos.z);
      let diff = wantYaw - this.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      steer = Math.max(-1, Math.min(1, diff * 1.8));
      throttle = 0.72;
    } else if (!this.sophie && !this.done) {
      /* Gentle friendly default cruise if Addie presses only left/right or boost */
      if (this.boostT > 0 && throttle <= 0) throttle = 1;
      if (Math.abs(steer) > 0.1 && throttle === 0) throttle = 0.55;
    }

    if (this.boostT > 0) this.boostT -= dt;
    const maxSpeed = (this.sophie ? 13.5 : 18.5) * (this.boostT > 0 ? 1.45 : 1.0);
    const targetSpeed = this.done ? 0 : throttle * maxSpeed;
    this.speed += (targetSpeed - this.speed) * Math.min(1, dt * 5.0);

    const turnRate = (this.sophie ? 2.4 : 2.35) * (this.speed >= -0.5 ? 1 : -1);
    this.yaw -= steer * turnRate * dt;

    /* Move along +Z forward heading */
    const nx = this.pos.x + Math.sin(this.yaw) * this.speed * dt;
    const nz = this.pos.z + Math.cos(this.yaw) * this.speed * dt;
    const nr = Math.hypot(nx, nz);
    const maxR = this.world.radius || 72;
    if (nr < maxR) {
      const ny = heightAt(nx, nz);
      /* Keep rover gently out of deep water */
      if (this.world.waterY === null || ny > this.world.waterY - 0.15) {
        this.pos.x = nx;
        this.pos.z = nz;
      } else {
        /* Soft bounce back toward center */
        this.pos.x *= 0.985;
        this.pos.z *= 0.985;
      }
    } else {
      this.pos.x = (nx / nr) * (maxR - 0.5);
      this.pos.z = (nz / nr) * (maxR - 0.5);
    }

    /* Vertical hop physics (floaty on Moon!) */
    this.vy -= this.world.gravity * dt;
    this.hopY += this.vy * dt;
    if (this.hopY <= 0) {
      if (this.vy < -3) this.squash = 0.84;
      this.hopY = 0;
      this.vy = 0;
    }
    this.squash += (1 - this.squash) * Math.min(1, dt * 10);

    const groundY = heightAt(this.pos.x, this.pos.z);
    this.pos.y = groundY + this.hopY;

    /* Place hero vehicle with gentle bounce & turn lean */
    this.hero.position.copy(this.pos);
    this.hero.rotation.set(0, this.yaw, -steer * 0.08 * Math.min(1, Math.abs(this.speed) / 10));
    const bob = Math.abs(this.speed) > 0.5 ? Math.sin(this.t * 14) * 0.04 : 0;
    this.hero.scale.set(1 / Math.sqrt(this.squash), this.squash + bob, 1 / Math.sqrt(this.squash));

    if (this.heroBunny) {
      this.heroBunny.position.y = 1.24 + Math.sin(this.t * 6.5) * 0.05;
      this.heroBunny.rotation.y = -steer * 0.45;
    }
    if (this.heroTurtle) {
      this.heroTurtle.position.y = 1.28 + Math.cos(this.t * 6.0) * 0.05;
      this.heroTurtle.rotation.y = -steer * 0.45;
    }

    /* Record breadcrumb trail for parade followers */
    if (this.trail.length === 0 || this.trail[0].distanceTo(this.pos) > 1.4) {
      this.trail.unshift(this.pos.clone());
      if (this.trail.length > 60) this.trail.length = 60;
    }
    this.followers.forEach((f, idx) => {
      const ti = Math.min(this.trail.length - 1, (idx + 1) * 4);
      const tp = this.trail[ti];
      if (!tp) return;
      f.position.lerp(tp, Math.min(1, dt * 7));
      f.position.y = heightAt(f.position.x, f.position.z) + Math.abs(Math.sin(this.t * 6 + idx)) * 0.65;
      f.rotation.y = Math.atan2(this.pos.x - f.position.x, this.pos.z - f.position.z);
    });

    /* Animate world, pickups, and mission targets */
    this.worldObj.update(dt, this.t, this.pos);

    /* Collect golden stars along the way */
    for (const p of this.worldObj.pickups) {
      if (!p.active) continue;
      if (Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 4.2) {
        p.active = false;
        p.mesh.visible = false;
        p.respawn = 18;
        audio.sparkle(Math.floor(this.t * 3));
        if (this.onStar) this.onStar(1);
      }
    }

    /* Animate mission targets & check proximity */
    for (const tg of this.targets) {
      if (tg.collected) continue;
      if (tg.mesh && this.mission.kind !== 'launch') {
        tg.mesh.rotation.y += dt * (this.mission.kind === 'prize' ? 1.2 : 0.7);
        tg.mesh.position.y = heightAt(tg.x, tg.z) + Math.abs(Math.sin(this.t * 3.2 + tg.x)) * (this.world.id === 'space' ? 1.1 : 0.45);
      }
      const dist = Math.hypot(tg.x - this.pos.x, tg.z - this.pos.z);
      if (dist < (this.mission.kind === 'launch' ? 9.5 : 5.6)) {
        this._hitTarget(tg);
      }
    }

    /* Check rescue delivery home */
    if (this.mission.kind === 'rescue' && this.stage === 'return' && !this.done) {
      const [hx, hz] = this.mission.homePos;
      if (Math.hypot(hx - this.pos.x, hz + 2.5 - this.pos.z) < 6.5) {
        this._completeMission(`Hooray! ${this.mission.targetLabel} is home safe!`);
      }
    }

    /* Update beacon & golden sparkle breadcrumbs */
    if (goal && !this.done) {
      this.beacon.visible = true;
      this.beacon.position.copy(goal);
      this.beacon.rotation.y = this.t * 1.4;
      for (let i = 0; i < this.crumbs.length; i++) {
        const u = ((i + (this.t * 0.7) % 1) / this.crumbs.length);
        const cx = this.pos.x + (goal.x - this.pos.x) * u;
        const cz = this.pos.z + (goal.z - this.pos.z) * u;
        this.crumbs[i].visible = true;
        this.crumbs[i].position.set(cx, heightAt(cx, cz) + 1.2 + Math.sin(this.t * 4 + i) * 0.25, cz);
      }
    } else {
      this.beacon.visible = false;
      for (const c of this.crumbs) c.visible = false;
    }

    /* Update 3D confetti */
    for (const c of this.confetti) {
      if (c.life <= 0) continue;
      c.life -= dt;
      c.vel.y -= 14 * dt;
      c.mesh.position.addScaledVector(c.vel, dt);
      c.mesh.rotation.x += dt * 7;
      c.mesh.rotation.y += dt * 5;
      if (c.life <= 0) c.mesh.visible = false;
    }

    /* Silky smooth chase camera behind rover */
    const backDist = this.sophie ? 14.5 : 15.5;
    const camH = this.world.id === 'space' ? 8.2 : 7.6;
    this._camTarget.set(
      this.pos.x - Math.sin(this.yaw) * backDist,
      groundY + camH + this.hopY * 0.35,
      this.pos.z - Math.cos(this.yaw) * backDist
    );
    this.camera.position.lerp(this._camTarget, Math.min(1, dt * 4.8));
    this._lookAt.set(
      this.pos.x + Math.sin(this.yaw) * 6.5,
      this.pos.y + 2.2,
      this.pos.z + Math.cos(this.yaw) * 6.5
    );
    this.camera.lookAt(this._lookAt);
  }

  _hitTarget(tg) {
    tg.collected = true;
    this.burstConfetti(this.pos, 36);
    audio.sparkle(2);

    if (this.mission.kind === 'rescue') {
      /* Hop the rescued baby right into the rear coral basket! */
      this.stage = 'return';
      if (tg.mesh) {
        tg.mesh.parent?.remove(tg.mesh);
        tg.mesh.position.set(0, 1.38, -1.78);
        tg.mesh.scale.multiplyScalar(0.55);
        tg.mesh.rotation.set(0, 0, 0);
        this.hero.add(tg.mesh);
      }
      audio.fanfare();
      audio.say(`Yay! You found ${this.mission.targetLabel}! Let's bring them home!`);
      this.emitHud();
    } else if (this.mission.kind === 'prize') {
      if (tg.mesh) tg.mesh.visible = false;
      this._completeMission(`Woohoo! You found the ${this.mission.targetLabel}!`);
    } else if (this.mission.kind === 'parade') {
      if (this.mission.targetModel === 'crystal') {
        if (tg.mesh) tg.mesh.visible = false;
      } else if (tg.mesh) {
        this.followers.push(tg.mesh);
      }
      this.emitHud();
      const rem = this.targets.filter((x) => !x.collected).length;
      if (rem === 0) {
        this._completeMission(`Hooray! What an awesome ${this.mission.targetLabel}!`);
      } else {
        audio.toot();
      }
    } else if (this.mission.kind === 'launch') {
      this.done = true;
      this.paused = true;
      if (this.onLaunchRocket) this.onLaunchRocket();
    }
  }

  _completeMission(msg) {
    if (this.done) return;
    this.done = true;
    this.burstConfetti(this.pos, 48);
    audio.fanfare();
    audio.say(msg, true);
    setTimeout(() => {
      if (!this.disposed && this.onMissionDone) this.onMissionDone(msg);
    }, 1100);
  }

  dispose() {
    this.disposed = true;
  }
}
