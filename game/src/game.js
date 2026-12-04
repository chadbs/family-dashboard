import * as THREE from 'three';
import { Train } from './train.js';
import { FX } from './fx.js';
import { makeBunny, makeTurtle, makeBalloon, makeAnimal, animateRig, animateAnimal, makeAlert, FUR, SHELLS } from './characters.js';
import { makeStation, makeSignal, CarrotField } from './scenery.js';
import { audio, speak } from './audio.js';
import { input } from './input.js';
import { rng, clamp, damp, lerp, easeInOut, smooth, PALETTE, STATION_COLORS, STATION_ICONS } from './util.js';
import { profile as getProfile, save } from './save.js';
import { SatEvent } from './satgame.js';

const CAM_NAMES = ['Chase camera', 'Sky camera', 'Side camera', 'Satellite view'];

const SPEED = { '-1': -5, 0: 0, 1: 9, 2: 17, 3: 26 };
const TURBO = 40;
const TRAIL_N = 1024, TRAIL_STEP = 0.5;
const COLOR_WORDS = { red: 'Red', blue: 'Blue', yellow: 'Yellow', green: 'Green', purple: 'Purple' };

export class Game {
  constructor(app, level, prof, world) {
    this.app = app;
    this.level = level;
    this.prof = prof; /* {id,name,mode,...} */
    this.save = getProfile(prof.id);
    this.little = prof.mode === 'little';
    this.hard = !!prof.hard;
    this.world = world;
    this.scene = world.scene;
    this.hud = app.hud;
    this.r = rng(level.loop.seed * 7 + 1);
    this.t = 0;
    this.time = 0;
    this.paused = false;
    this.state = 'intro';
    this.introT = 0;
    this.delivered = 0;
    this.deliveredKinds = [];
    this.carrots = 0;
    this.carrotsGot = 0;
    this.power = 0;
    this.turboT = 0;
    this.goal = level.goal;
    this.fx = new FX(this.scene);

    /* train */
    this.train = new Train(this.save.look);
    this.scene.add(this.train.group);
    this.offsets = this.train.offsets();
    this.main = world.net.main;
    this.branches = world.net.branches;
    const s0 = world.stations.length ? world.stations[0].s + 20 + 150 : 0;
    this.cur = { path: this.main, branch: null, s: this.main.wrap(s0) };
    this.v = 0;
    this.throttle = 0;
    this.od = 2000;
    this.trail = new Float32Array(TRAIL_N * 3);
    this.trailMax = this.od;
    const o = {};
    for (let k = 0; k < TRAIL_N; k++) {
      const d = this.od - k * TRAIL_STEP;
      this.main.at(this.cur.s - k * TRAIL_STEP, o);
      this.setTrail(d, o.x, o.y, o.z);
    }
    this.lastPos = new THREE.Vector3(o.x, o.y, o.z);
    this.main.at(this.cur.s, o);
    this.lastPos.set(o.x, o.y, o.z);
    this.chuffAcc = 0;
    this.idlePuff = 0;
    this.locoPos = new THREE.Vector3();
    this.locoFwd = new THREE.Vector3(0, 0, 1);
    this.front = new THREE.Vector3();
    this.midPos = new THREE.Vector3();

    if (world.T.night) {
      const spot = new THREE.SpotLight(0xfff0c0, 900, 260, 0.5, 0.6, 1.4);
      spot.position.set(0, 5.5, 6.5);
      spot.target.position.set(0, 0, 60);
      this.train.loco.add(spot, spot.target);
      const pl = new THREE.PointLight(0xffd9a0, 60, 40, 1.6);
      pl.position.set(0, 6, -4);
      this.train.loco.add(pl);
    }

    this.setupStations();
    this.setupCarrots();
    this.setupObstacles();
    this.setupSignals();
    this.setupDecor();
    this.satEvent = new SatEvent(this);

    /* camera */
    this.cam = app.camera;
    this.camMode = 0;
    this.camPos = new THREE.Vector3();
    this.camLook = new THREE.Vector3();
    this.fov = 58;

    this.unsub = input.on((a) => this.onAction(a));
    this.hud.startLevel(this);
    this.placeTrain(0);
    this.camLook.copy(this.locoPos);
    this.camPos.copy(this.locoPos).add(new THREE.Vector3(0, 1400, 10));
  }

  /* ---------- trail ---------- */
  setTrail(d, x, y, z) {
    const i = ((Math.round(d / TRAIL_STEP) % TRAIL_N) + TRAIL_N) % TRAIL_N;
    this.trail[i * 3] = x; this.trail[i * 3 + 1] = y; this.trail[i * 3 + 2] = z;
  }
  trailAt(d, out) {
    if (d >= this.od) {
      return out.copy(this.lastPos);
    }
    const f = d / TRAIL_STEP;
    const a = Math.floor(f), t = f - a;
    const ia = ((a % TRAIL_N) + TRAIL_N) % TRAIL_N, ib = (((a + 1) % TRAIL_N) + TRAIL_N) % TRAIL_N;
    const T = this.trail;
    if (a + 1 > this.trailMax / TRAIL_STEP) {
      out.set(T[ia * 3], T[ia * 3 + 1], T[ia * 3 + 2]);
      return out.lerp(this.lastPos, clamp((d - a * TRAIL_STEP) / Math.max(0.01, this.od - a * TRAIL_STEP), 0, 1));
    }
    return out.set(lerp(T[ia * 3], T[ib * 3], t), lerp(T[ia * 3 + 1], T[ib * 3 + 1], t), lerp(T[ia * 3 + 2], T[ib * 3 + 2], t));
  }

  /* ---------- setup ---------- */
  setupStations() {
    const W = this.world;
    this.stations = W.stations.map((st, i) => {
      const colorName = STATION_COLORS[i % STATION_COLORS.length];
      const g = makeStation(colorName, STATION_ICONS[i % STATION_ICONS.length]);
      g.position.set(st.x, st.y + 0.2, st.z);
      g.rotation.y = Math.atan2(st.tx, st.tz);
      g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
      this.scene.add(g);
      return { ...st, i, colorName, color: PALETTE[colorName], group: g, waiting: [], stopS: this.main.wrap(st.s + 20) };
    });
    this.riders = [];
    this.seatFree = this.train.seats.map(() => true);
    this.passengers = [];
    this.pseed = 1;
    const n = Math.min(this.goal, this.stations.length + 1);
    for (let k = 0; k < n; k++) this.spawnPassenger(k % this.stations.length);
  }

  spawnPassenger(stIdx) {
    const st = this.stations[stIdx];
    const others = this.stations.filter((x) => x !== st);
    const dest = others[Math.floor(this.r() * others.length)];
    const seed = this.pseed++;
    const isTurtle = seed % 2 === 0;
    const furs = [FUR.white, FUR.cream, FUR.brown, FUR.grey, FUR.pink, FUR.choc];
    const obj = isTurtle
      ? makeTurtle({ shell: SHELLS[seed % SHELLS.length], seed, hat: ['bow', 'sun', null][seed % 3] })
      : makeBunny({ fur: furs[seed % furs.length], seed, hat: ['flower', 'bow', null][seed % 3], scarf: seed % 4 === 1 ? 0x3f8cff : null });
    const balloon = makeBalloon(dest.color);
    balloon.position.set(0.75, 1.3, 0.25);
    obj.add(balloon);
    obj.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    const p = { obj, balloon, kind: isTurtle ? 'turtle' : 'bunny', dest, from: st, state: 'waiting', seat: -1 };
    st.waiting.push(p);
    this.passengers.push(p);
    st.group.add(obj);
    this.layoutWaiting(st);
    obj.scale.setScalar(0.01);
    p.grow = 0;
  }

  layoutWaiting(st) {
    st.waiting.forEach((p, k) => {
      if (p.state !== 'waiting') return;
      p.home = new THREE.Vector3(6.6, 1.3, -6 + k * 3.6);
      if (!p.hopping) {
        p.obj.position.copy(p.home);
        p.obj.rotation.y = -Math.PI / 2;
      }
    });
  }

  setupCarrots() {
    this.carrotField = new CarrotField(this.scene, 260);
    const L = this.main.L;
    const o = {};
    const busy = (s) =>
      this.stations.some((st) => Math.abs(this.main.wrap(s - st.s + L / 2) - L / 2) < 90) ||
      this.branches.some((b) => s > b.sA - 40 && s < b.sB + 40);
    const groups = Math.floor(L / 230);
    for (let gi = 0; gi < groups; gi++) {
      const s0 = (gi + 0.5) * (L / groups);
      if (busy(s0)) continue;
      const style = gi % 3;
      for (let k = 0; k < 6; k++) {
        const s = s0 + k * 9;
        this.main.at(s, o);
        const lift = style === 1 ? Math.sin((k / 5) * Math.PI) * 5 : 0;
        this.carrotField.add(o.x, o.y + 4 + lift, o.z, { respawn: true, path: 'main' });
      }
    }
    for (const b of this.branches) {
      for (let s = 30; s < b.path.L - 30; s += 11) {
        b.path.at(s, o);
        this.carrotField.add(o.x, o.y + 4 + Math.sin(s / 20) * 1.5, o.z, { respawn: true });
      }
      /* rainbow arch over the branch */
      b.path.at(b.path.L / 2, o);
      const arch = new THREE.Group();
      const cols = [0xff4d5e, 0xff8a2b, 0xffd23f, 0x3fcf6e, 0x3f8cff, 0xa66bff];
      cols.forEach((c, i) => {
        const t = new THREE.Mesh(new THREE.TorusGeometry(10 - i * 0.7, 0.36, 8, 40, Math.PI), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.4 }));
        arch.add(t);
      });
      arch.position.set(o.x, o.y + 0.5, o.z);
      arch.rotation.y = Math.atan2(o.tx, o.tz) + Math.PI / 2;
      this.scene.add(arch);
    }
    /* balloon bunches beside the line: toot to pop them */
    this.bunches = [];
    const nb = Math.floor(L / 420);
    for (let i = 0; i < nb; i++) {
      const s = (i + 0.25) * (L / nb);
      this.main.at(s, o);
      const side = i % 2 ? 1 : -1;
      const x = o.x - o.tz * 22 * side, z = o.z + o.tx * 22 * side;
      const g = new THREE.Group();
      for (let k = 0; k < 4; k++) {
        const b = makeBalloon([0xff4d5e, 0x3f8cff, 0xffc928, 0xa66bff, 0x3fcf6e][(i + k) % 5]);
        b.position.set((k - 1.5) * 1.4, (k % 2) * 1.2, 0);
        b.scale.setScalar(1.6);
        g.add(b);
      }
      g.position.set(x, this.world.groundAt(x, z) + 9, z);
      this.scene.add(g);
      this.bunches.push({ g, s, on: true, back: 0, x, z });
    }
  }

  setupObstacles() {
    const L = this.main.L;
    const n = Math.round(this.level.obstacles * (this.hard ? 1.5 : 1));
    this.obstacles = [];
    for (let i = 0; i < n; i++) {
      let s = ((i + 0.6) / n) * L;
      for (let tries = 0; tries < 20; tries++) {
        const near = this.stations.some((st) => Math.abs(this.main.wrap(s - st.s + L / 2) - L / 2) < 160) || this.branches.some((b) => s > b.sA - 80 && s < b.sB + 30);
        if (!near) break;
        s += 47;
      }
      s = this.main.wrap(s);
      const kind = this.level.animals[i % this.level.animals.length];
      const a = makeAnimal(kind, i + 3);
      a.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      const alert = makeAlert();
      alert.visible = false;
      this.scene.add(a, alert);
      const ob = { s, kind, a, alert, state: 'away', side: i % 2 ? 1 : -1, t: 0 };
      this.placeObstacle(ob, 26);
      this.obstacles.push(ob);
    }
  }

  placeObstacle(ob, off) {
    const o = this.main.at(ob.s);
    const x = o.x - o.tz * off * ob.side, z = o.z + o.tx * off * ob.side;
    const y = off < 5 ? o.y + 0.75 : this.world.groundAt(x, z);
    ob.a.position.set(x, y, z);
    ob.base = { x: o.x, y: o.y, z: o.z, tx: o.tx, tz: o.tz };
  }

  setupSignals() {
    const L = this.main.L;
    this.signals = [];
    const n = this.level.signals;
    for (let i = 0; i < n; i++) {
      let s = ((i + 0.3) / n) * L;
      for (let k = 0; k < 20; k++) {
        const near =
          this.stations.some((st) => Math.abs(this.main.wrap(s - st.s + L / 2) - L / 2) < 140) ||
          this.obstacles.some((ob) => Math.abs(this.main.wrap(s - ob.s + L / 2) - L / 2) < 140) ||
          this.branches.some((b) => s > b.sA - 100 && s < b.sB + 30);
        if (!near) break;
        s += 53;
      }
      s = this.main.wrap(s);
      const g = makeSignal();
      const o = this.main.at(s);
      g.position.set(o.x - o.tz * 5.5, o.y, o.z + o.tx * 5.5);
      g.rotation.y = Math.atan2(o.tx, o.tz) + Math.PI;
      this.scene.add(g);
      this.signals.push({ s, g, state: 'green', armed: true, t: 0, stopT: 0 });
    }
  }

  setupDecor() {
    /* wild bunnies hopping in the fields, and grazing animals */
    this.critters = [];
    const r = this.r;
    const o = {};
    for (let i = 0; i < 10; i++) {
      const s = r() * this.main.L;
      this.main.at(s, o);
      const side = r() < 0.5 ? -1 : 1;
      const off = 30 + r() * 40;
      const x = o.x - o.tz * off * side, z = o.z + o.tx * off * side;
      if (this.world.waterY !== null && this.world.groundAt(x, z) < this.world.waterY + 1) continue;
      const isB = i % 3 !== 2;
      const obj = isB ? makeBunny({ fur: [FUR.white, FUR.brown, FUR.grey, FUR.cream][i % 4], seed: 50 + i, size: 0.9 }) : makeAnimal(this.level.animals[i % this.level.animals.length], 60 + i);
      obj.position.set(x, this.world.groundAt(x, z), z);
      obj.rotation.y = r() * 6.28;
      obj.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      this.scene.add(obj);
      this.critters.push({ obj, bunny: isB, home: obj.position.clone(), hopT: r() * 3, jump: 0, vy: 0 });
    }
  }

  /* ---------- input ---------- */
  onAction(a) {
    if (this.paused || this.state === 'results') return;
    if (a === 'back') {
      this.app.pause(this);
      return;
    }
    if (this.state === 'intro') {
      if (a === 'ok') this.introT = Math.max(this.introT, 3.2);
      return;
    }
    if (this.state === 'finish') return;
    if (a === 'ok') this.toot();
    else if (a === 'turbo') this.tryTurbo();
    else if (a === 'camera') {
      this.camMode = (this.camMode + 1) % 4;
      audio.click();
      this.hud.toast(CAM_NAMES[this.camMode], ['🎥', '🦅', '👀', '🛰️'][this.camMode]);
      if (this.camMode === 3) {
        audio.satBeeps();
        speak('Satellite view!');
      }
    } else if (a === 'up') {
      if (this.dwell) return;
      const max = 3;
      this.throttle = Math.min(max, this.throttle + 1);
      if (this.little && this.throttle < 1) this.throttle = 1;
      this.hud.setThrottle(this.throttle);
      audio.move();
    } else if (a === 'down') {
      if (this.dwell) return;
      const min = this.little ? 1 : this.v < 0.5 && this.throttle <= 0 ? -1 : 0;
      this.throttle = Math.max(min, this.throttle - 1);
      this.hud.setThrottle(this.throttle);
      audio.move();
    } else if (a === 'left' || a === 'right') {
      const j = this.upcomingJunction();
      if (!j) {
        this.waveHi(a);
        return;
      }
      if (j) {
        const side = a === 'left' ? -1 : 1;
        const want = side === j.b.side ? 1 : 0;
        if (j.b.choice !== want) {
          j.b.choice = want;
          audio.click();
          audio.tone(want ? 880 : 660, { type: 'triangle', peak: 0.12, rel: 0.15 });
        }
      }
    }
  }

  /* Left/right with no fork ahead: everyone waves at the world. */
  waveHi(a) {
    if ((this.waveT || 0) > this.t) return;
    this.waveT = this.t + 0.8;
    const dr = this.train.driver.userData.rig;
    dr.mood = 'wave';
    dr.moodT = 0;
    setTimeout(() => { if (dr.mood === 'wave') dr.mood = 'drive'; }, 1600);
    for (const p of this.riders) {
      const r = p.obj.userData.rig;
      if (!r) continue;
      r.mood = 'cheer';
      r.moodT = 0;
      setTimeout(() => { if (r.mood === 'cheer') r.mood = 'ride'; }, 1500);
    }
    audio.tone(a === 'left' ? 784 : 988, { type: 'square', peak: 0.07, rel: 0.12, verb: 0.1 });
    audio.tone(a === 'left' ? 988 : 1175, { type: 'square', peak: 0.07, rel: 0.12, verb: 0.1, t: audio.t + 0.13 });
    const hp = this.train.loco.getWorldPosition(_v2);
    this.fx.sparkle(hp.x, hp.y + 8, hp.z, 10, { r: 1, g: 0.8, b: 0.95 }, 8);
    for (const c of this.critters) if (c.obj.visible && c.obj.position.distanceTo(this.locoPos) < 90) c.jump = 0.01;
    this.hud.toast(a === 'left' ? 'Beep beep! 👋' : 'Hello! 👋', a === 'left' ? '🐰' : '🐢');
  }

  toot() {
    audio.whistle();
    this.satEvent.toot();
    this.tootT = 1.2;
    const wp = this.train.whistleTip.getWorldPosition(new THREE.Vector3());
    for (let i = 0; i < 6; i++) this.fx.puff(wp.x, wp.y, wp.z, { vy: 9, big: 0.5 });
    /* animals on the line */
    for (const ob of this.obstacles) {
      if (ob.state !== 'blocking' && ob.state !== 'crossing') continue;
      const d = this.aheadMain(ob.s);
      if (d !== null && d < 200) this.shoo(ob);
    }
    /* balloons */
    for (const b of this.bunches) {
      if (!b.on) continue;
      if (Math.hypot(b.x - this.locoPos.x, b.z - this.locoPos.z) < 85) {
        b.on = false;
        b.back = 60;
        b.g.visible = false;
        audio.pop();
        setTimeout(() => audio.pop(), 90);
        this.fx.sparkle(b.x, b.g.position.y + 2, b.z, 30, { r: 1, g: 0.6, b: 0.9 }, 14);
        this.fx.confettiBurst(b.x, b.g.position.y, b.z, 40, 10);
        this.addCarrots(4, 'Pop!');
      }
    }
    for (const c of this.critters) {
      if (c.obj.position.distanceTo(this.locoPos) < 120) c.jump = 0.01;
    }
  }

  tryTurbo() {
    if (this.power >= 1 && this.turboT <= 0 && !this.dwell) {
      this.turboT = 7;
      this.power = 0;
      audio.whoosh();
      speak('Super speed!');
      this.hud.turbo(true);
      if (this.throttle < 2) this.throttle = 2;
      this.hud.setThrottle(this.throttle);
    } else if (this.power < 1) {
      audio.oops();
      this.hud.toast('Collect more carrots for Super Speed!', '🥕');
    }
  }

  addCarrots(n, label) {
    this.carrots = Math.max(0, this.carrots + n);
    if (n > 0) this.carrotsGot += n;
    this.hud.setCarrots(this.carrots, n);
  }

  shoo(ob) {
    ob.state = 'leaving';
    ob.t = 0;
    ob.alert.visible = false;
    audio.animal(ob.a.userData.rig.sound);
    this.addCarrots(5);
    this.hud.toast('Thank you! 💛', '🎉');
    this.fx.sparkle(ob.a.position.x, ob.a.position.y + 3, ob.a.position.z, 24);
  }

  /* Distance ahead along the main line to arc length s (null if not on main
     or the train is going the other way). */
  aheadMain(s) {
    if (this.cur.branch) return null;
    return this.main.wrap(s - this.cur.s);
  }

  upcomingJunction() {
    if (this.cur.branch) return null;
    let best = null;
    for (const b of this.branches) {
      const d = this.main.wrap(b.sA - this.cur.s);
      if (d < 260 && (!best || d < best.d)) best = { b, d };
    }
    return best;
  }

  /* ---------- main update ---------- */
  update(dt) {
    if (this.paused) return;
    this.t += dt;
    input.poll();
    if (this.state === 'intro') this.introT += dt;
    if (this.state === 'intro' && this.introT > 4.2) {
      this.state = 'play';
      this.throttle = this.little ? 2 : 0;
      this.hud.setThrottle(this.throttle);
      speak(this.little ? 'Here we go! Choo choo!' : 'Press up to go! Choo choo!');
      this.hud.hint(this.little ? null : 'go');
    }
    if (this.state === 'play') this.time += dt;
    this.drive(dt);
    this.updateStations(dt);
    this.updateObstacles(dt);
    this.updateSignals(dt);
    this.updateCarrots(dt);
    this.updateDecor(dt);
    this.satEvent.update(dt);
    this.cullFar(dt);
    this.updateCamera(dt);
    this.fx.update(dt, this.app.viewH);
    this.world.update(dt, this.t, this.locoPos);
    for (const p of this.passengers) {
      if (p.grow !== undefined && p.grow < 1) {
        p.grow = Math.min(1, p.grow + dt * 2.5);
        p.obj.scale.setScalar(Math.max(0.01, easeOutBackLocal(p.grow)));
      }
      animateRig(p.obj, dt);
      if (p.balloon) {
        const bb = p.balloon.userData.ball;
        bb.position.x = Math.sin(this.t * 1.7 + p.obj.id) * 0.15;
        p.balloon.rotation.x = p.state === 'riding' ? -Math.min(0.6, Math.abs(this.v) * 0.025) : Math.sin(this.t + p.obj.id) * 0.06;
      }
    }
    animateRig(this.train.driver, dt);
    this.hud.update(this, dt);
    if (this.state === 'finish') this.updateFinish(dt);
    if (this.tootT > 0) this.tootT -= dt;
  }

  targetSpeed() {
    if (this.state !== 'play') return 0;
    if (this.dwell) return 0;
    let thr = this.throttle;
    let vt = SPEED[thr];
    /* With the lever at STOP (or for little drivers), the brakes glide the
       train in to a station or a red light that is close ahead. */
    if (vt === 0 || this.little) {
      const glide = (d) => d !== null && d > 1 && d < 200;
      const st = this.stations.some((x) => this.hasBusiness(x) && glide(this.aheadMain(x.stopS)));
      const sg = this.signals.some((x) => x.state === 'red' && glide(this.aheadMain(x.s) - 14));
      if ((st || sg) && vt === 0) vt = SPEED[1];
    }
    if (this.turboT > 0 && thr > 0) vt = TURBO;
    if (this.hard && vt > 0) vt *= 1.12;
    let limit = Infinity;
    const brakeTo = (dist) => Math.sqrt(2 * 3.2 * Math.max(0, dist));
    /* stations with business: Little stops automatically; Big stops when
       the lever is at STOP (the brakes guide it to the platform). */
    for (const st of this.stations) {
      if (!this.hasBusiness(st)) continue;
      const d = this.aheadMain(st.stopS);
      if (d === null) continue;
      if (vt >= 0 && d < 200) {
        if (this.little || thr === 0) limit = Math.min(limit, brakeTo(d) + 0.4);
      }
      if (vt < 0) {
        const back = this.main.L - d; /* how far we have overshot */
        if (back < 90) limit = Math.min(limit, brakeTo(back) + 0.25);
      }
    }
    for (const ob of this.obstacles) {
      if (ob.state !== 'blocking' && ob.state !== 'crossing') continue;
      const d = this.aheadMain(ob.s);
      if (d !== null && d < 260) limit = Math.min(limit, brakeTo(d - 24));
    }
    for (const sg of this.signals) {
      if (sg.state !== 'red') continue;
      const d = this.aheadMain(sg.s);
      if (d === null || d > 250) continue;
      if (this.little || thr === 0) limit = Math.min(limit, brakeTo(d - 14));
    }
    if (vt > 0) return Math.min(vt, limit);
    if (vt < 0) return Math.max(vt, -limit);
    return 0;
  }

  drive(dt) {
    const vt = this.targetSpeed();
    const acc = this.turboT > 0 ? 10 : 5;
    const dec = 9;
    if (this.v < vt) this.v = Math.min(vt, this.v + (this.v < 0 ? dec : acc) * dt);
    else if (this.v > vt) this.v = Math.max(vt, this.v - (this.v > 0 ? dec : acc) * dt);
    if (Math.abs(this.v) < 0.02 && vt === 0) this.v = 0;
    if (this.turboT > 0) {
      this.turboT -= dt;
      if (this.turboT <= 0) this.hud.turbo(false);
    }
    const ds = this.v * dt;
    const prevS = this.cur.s;
    let s = this.cur.s + ds;
    /* junctions */
    if (!this.cur.branch) {
      if (ds > 0) {
        for (const b of this.branches) {
          const before = this.main.wrap(b.sA - prevS);
          if (before <= ds && before >= 0 && b.choice === 1) {
            this.cur = { path: b.path, branch: b, s: ds - before };
            this.hud.toast(branchName(b.kind), '🌈');
            audio.cheer();
            s = this.cur.s;
            break;
          }
        }
      }
      if (!this.cur.branch) this.cur.s = this.main.wrap(s);
    } else {
      const b = this.cur.branch;
      if (s >= b.path.L) {
        this.cur = { path: this.main, branch: null, s: this.main.wrap(b.sB + (s - b.path.L)) };
      } else if (s < 0) {
        this.cur = { path: this.main, branch: null, s: this.main.wrap(b.sA + s) };
      } else this.cur.s = s;
    }
    /* signals: running a red */
    if (!this.cur.branch && ds > 0) {
      for (const sg of this.signals) {
        const before = this.main.wrap(sg.s - prevS);
        if (before <= ds && sg.state === 'red') {
          sg.state = 'green';
          sg.g.userData.set('green');
          sg.armed = false;
          audio.oops();
          this.addCarrots(-3);
          this.hud.toast('Oops! Red light means STOP!', '🚦');
          speak('Oops! Red means stop!');
        }
      }
    }
    this.od += ds;
    const o = this.cur.path.at(this.cur.s);
    const cx = o.x, cy = o.y, cz = o.z;
    /* record the trail */
    if (this.od > this.trailMax) {
      const from = this.trailMax, to = this.od;
      for (let d = Math.ceil((from + 1e-6) / TRAIL_STEP) * TRAIL_STEP; d <= to; d += TRAIL_STEP) {
        const t = (d - (to - ds)) / (ds || 1);
        this.setTrail(d, lerp(this.lastPos.x, cx, t), lerp(this.lastPos.y, cy, t), lerp(this.lastPos.z, cz, t));
      }
      this.trailMax = this.od;
    }
    this.lastPos.set(cx, cy, cz);
    this.placeTrain(dt);

    /* chuffs and steam */
    const sp = Math.abs(this.v);
    this.chuffAcc += Math.abs(ds);
    const tip = this.train.chimneyTip.getWorldPosition(_v1);
    const steam = this.save.look.steam;
    const col = steam === 'pink' ? { r: 1, g: 0.75, b: 0.88 } : steam === 'blue' ? { r: 0.7, g: 0.85, b: 1 } : null;
    const hue = steam === 'rainbow' || this.turboT > 0 ? (this.t * 0.3) % 1 : undefined;
    if (this.chuffAcc > 2.1) {
      this.chuffAcc = 0;
      audio.chuff(clamp(0.5 + sp / 25, 0.5, 1.4));
      const back = this.locoFwd;
      this.fx.puff(tip.x, tip.y, tip.z, { vx: -back.x * sp * 0.6, vy: 7 + sp * 0.15, vz: -back.z * sp * 0.6, big: 1 + sp / 30, color: col, hue });
    }
    this.idlePuff -= dt;
    if (sp < 1 && this.idlePuff < 0) {
      this.idlePuff = 0.9;
      this.fx.puff(tip.x, tip.y, tip.z, { vy: 4, big: 0.7, color: col, hue });
    }
    this.train.animate(dt, this.v, this.t);
  }

  placeTrain() {
    const T = this.train;
    const pf = _v2, pr = _v3;
    for (let i = 0; i < T.vehicles.length; i++) {
      const v = T.vehicles[i];
      const l = v.userData.len;
      const c = this.od - this.offsets[i];
      this.trailAt(c + l * 0.32, pf);
      this.trailAt(c - l * 0.32, pr);
      v.position.set((pf.x + pr.x) / 2, (pf.y + pr.y) / 2 + 0.75, (pf.z + pr.z) / 2);
      _v4.set(pf.x, pf.y + 0.75, pf.z);
      if (pf.distanceToSquared(pr) > 0.01) v.lookAt(_v4);
      if (i === 0) {
        this.locoPos.copy(v.position);
        this.locoFwd.set(pf.x - pr.x, 0, pf.z - pr.z).normalize();
        this.front.copy(v.position).addScaledVector(this.locoFwd, 7);
      }
    }
    const last = T.vehicles[T.vehicles.length - 1];
    this.midPos.copy(this.locoPos).lerp(last.position, 0.5);
  }

  /* ---------- stations ---------- */
  hasBusiness(st) {
    if (this.state !== 'play') return false;
    if (this.riders.some((p) => p.dest === st)) return true;
    return st.waiting.some((p) => p.state === 'waiting') && this.seatFree.some((f) => f);
  }

  updateStations(dt) {
    let stopPrompt = null;
    for (const st of this.stations) {
      const biz = this.hasBusiness(st);
      const ring = st.group.userData.ring;
      ring.visible = biz && !this.dwell;
      if (ring.visible) {
        ring.rotation.y += dt * 1.5;
        ring.material.opacity = 0.55 + Math.sin(this.t * 6) * 0.3;
        const sc = 1 + Math.sin(this.t * 4) * 0.06;
        ring.scale.set(sc, sc, sc);
        ring.position.z = 20;
      }
      /* waiting passengers wave when the train is close */
      const near = this.locoPos.distanceTo(st.group.position) < 160;
      for (const p of st.waiting) if (p.state === 'waiting') p.obj.userData.rig.mood = near ? 'wave' : 'look';
      if (!biz || this.dwell || this.state !== 'play') continue;
      const d = this.aheadMain(st.stopS);
      if (d === null) continue;
      const overshoot = this.main.L - d;
      if (Math.abs(this.v) < 0.35 && (d < 7 || overshoot < 7)) {
        this.beginDwell(st);
        continue;
      }
      if (!this.little && d < 170 && this.throttle > 0) stopPrompt = 'stop';
      if (!this.little && overshoot < 90 && overshoot > 7 && this.v <= 0.3) stopPrompt = 'backup';
      if (this.little && overshoot < 90 && overshoot > 7 && Math.abs(this.v) < 0.3) {
        this.throttle = -1;
      }
    }
    if (this.dwell) this.updateDwell(dt);
    this.stopPrompt = stopPrompt;
  }

  beginDwell(st) {
    this.v = 0;
    this.dwell = { st, t: 0, queue: [], phase: 'arrive' };
    if (this.throttle < 0) this.throttle = 0;
    this.throttle = 0;
    this.hud.setThrottle(0);
    audio.bell();
    const leaving = this.riders.filter((p) => p.dest === st);
    const q = this.dwell.queue;
    leaving.forEach((p) => q.push({ type: 'off', p }));
    const waiting = st.waiting.filter((p) => p.state === 'waiting');
    let free = this.seatFree.filter((f) => f).length + leaving.length;
    for (const p of waiting) {
      if (free <= 0) break;
      q.push({ type: 'on', p });
      free--;
    }
    speak(leaving.length ? `${COLOR_WORDS[st.colorName]} station! Everybody off!` : `${COLOR_WORDS[st.colorName]} station! All aboard!`);
    this.hud.hint(null);
  }

  updateDwell(dt) {
    const D = this.dwell;
    D.t += dt;
    if (D.busy) return;
    if (D.wait > 0) {
      D.wait -= dt;
      return;
    }
    if (D.t < 0.8) return;
    const job = D.queue.shift();
    if (job) {
      D.busy = true;
      if (job.type === 'off') this.hopOff(job.p, D.st, () => { D.busy = false; D.wait = 0.15; });
      else this.hopOn(job.p, D.st, () => { D.busy = false; D.wait = 0.15; });
      return;
    }
    if (D.phase !== 'ready') {
      D.phase = 'ready';
      D.readyT = 0;
      audio.whistle(true);
      this.hud.toast('All aboard!', '🚂');
      /* keep the station stocked */
      this.topUpPassengers(D.st);
      if (this.delivered >= this.goal) {
        this.finish();
        this.dwell = null;
        return;
      }
      if (!this.little) this.hud.hint('go');
      const next = this.riders[0];
      if (next) setTimeout(() => speak(`Next stop: ${COLOR_WORDS[next.dest.colorName]} station!`), 1300);
    }
    D.readyT += dt;
    if (this.little && D.readyT > 1.4) {
      this.dwell = null;
      this.throttle = 2;
      this.hud.setThrottle(2);
    }
  }

  topUpPassengers(cur) {
    const outstanding = this.passengers.filter((p) => p.state === 'waiting' || p.state === 'riding' || p.state === 'boarding').length;
    let need = this.goal - this.delivered - outstanding;
    const anyWaiting = this.stations.some((s) => s.waiting.some((p) => p.state === 'waiting'));
    const want = Math.min(need, anyWaiting ? 1 : 2);
    for (let i = 0; i < want; i++) {
      const choices = this.stations.filter((s) => s !== cur && s.waiting.filter((p) => p.state === 'waiting').length < 3);
      if (!choices.length) break;
      this.spawnPassenger(choices[Math.floor(this.r() * choices.length)].i);
    }
  }

  hopOn(p, st, done) {
    const seatIdx = this.seatFree.findIndex((f) => f);
    if (seatIdx < 0) return done();
    this.seatFree[seatIdx] = false;
    p.state = 'boarding';
    st.waiting = st.waiting.filter((x) => x !== p);
    const seat = this.train.seats[seatIdx];
    p.seat = seatIdx;
    p.obj.userData.rig.mood = 'cheer';
    this.tween(p.obj, seat, 0.75, 5, () => {
      p.state = 'riding';
      p.obj.userData.rig.mood = 'ride';
      p.obj.rotation.set(0, 0, 0);
      p.balloon.position.set(2.3 * (p.seat % 2 ? 1 : -1), 1.4, -0.6);
      this.riders.push(p);
      audio.hop();
      done();
    });
    audio.boing();
  }

  hopOff(p, st, done) {
    this.seatFree[p.seat] = true;
    this.riders = this.riders.filter((x) => x !== p);
    p.state = 'leaving';
    const spot = new THREE.Object3D();
    spot.position.set(7.4 + (this.r() - 0.5) * 2, 1.3, -14 + this.r() * 10);
    st.group.add(spot);
    p.balloon.position.set(0.75, 1.3, 0.25);
    this.tween(p.obj, spot, 0.75, 5, () => {
      p.obj.userData.rig.mood = 'cheer';
      p.obj.rotation.y = -Math.PI / 2;
      this.delivered++;
      this.deliveredKinds.push(p.kind);
      this.addCarrots(5);
      const wp = p.obj.getWorldPosition(new THREE.Vector3());
      this.fx.confettiBurst(wp.x, wp.y + 3, wp.z, 70, 10);
      this.fx.sparkle(wp.x, wp.y + 3, wp.z, 20);
      audio.cheer();
      this.hud.delivered(this.delivered, this.goal, p.kind);
      const left = this.goal - this.delivered;
      const NUM = ['zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
      if (left > 0) setTimeout(() => speak(`${NUM[this.delivered] || this.delivered} home! ${left === 1 ? 'Just one more!' : `${NUM[left] ? NUM[left].toLowerCase() : left} to go!`}`), 900);
      /* float the balloon away */
      const b = p.balloon;
      this.scene.attach(b);
      this.floaters = this.floaters || [];
      this.floaters.push({ o: b, t: 0 });
      p.balloon = null;
      setTimeout(() => {
        p.leaveT = 0;
      }, 1800);
      done();
    });
    audio.boing();
  }

  tween(obj, target, dur, arc, cb) {
    this.scene.attach(obj);
    const from = obj.position.clone();
    const q0 = obj.quaternion.clone();
    this.tweens = this.tweens || [];
    this.tweens.push({ obj, target, from, q0, t: 0, dur, arc, cb });
  }

  updateTweens(dt) {
    if (!this.tweens) return;
    const to = new THREE.Vector3(), tq = new THREE.Quaternion();
    this.tweens = this.tweens.filter((tw) => {
      tw.t += dt / tw.dur;
      const k = Math.min(1, tw.t);
      tw.target.getWorldPosition(to);
      tw.target.getWorldQuaternion(tq);
      tw.obj.position.lerpVectors(tw.from, to, easeInOut(k));
      tw.obj.position.y += Math.sin(k * Math.PI) * tw.arc;
      tw.obj.quaternion.slerpQuaternions(tw.q0, tq, k);
      if (k >= 1) {
        tw.target.attach(tw.obj);
        tw.obj.position.set(0, 0, 0);
        tw.obj.quaternion.identity();
        tw.cb && tw.cb();
        return false;
      }
      return true;
    });
  }

  /* ---------- obstacles, signals, carrots, decor ---------- */
  updateObstacles(dt) {
    let tootPrompt = false;
    for (const ob of this.obstacles) {
      ob.t += dt;
      const d = this.aheadMain(ob.s);
      const behind = d === null ? 999 : this.main.L - d;
      const a = ob.a, B = ob.base;
      switch (ob.state) {
        case 'away':
          animateAnimal(a, dt, false);
          if (this.state === 'play' && d !== null && d < 330 && d > 150) {
            ob.state = 'crossing';
            ob.t = 0;
          }
          break;
        case 'crossing': {
          const k = Math.min(1, ob.t / 3.5);
          const off = 26 * (1 - k);
          const x = B.x - B.tz * off * ob.side, z = B.z + B.tx * off * ob.side;
          a.position.set(x, lerp(this.world.groundAt(x, z), B.y + 0.75, smooth(0.5, 1, k)), z);
          a.rotation.y = Math.atan2(-(-B.tz * ob.side), -(B.tx * ob.side));
          animateAnimal(a, dt, true);
          if (k >= 1) {
            ob.state = 'blocking';
            ob.t = 0;
            a.rotation.y = Math.atan2(B.tx, B.tz) + Math.PI;
            a.userData.rig.mood = 'look';
            audio.animal(a.userData.rig.sound);
          }
          break;
        }
        case 'blocking':
          animateAnimal(a, dt, false);
          ob.alert.visible = true;
          ob.alert.position.set(a.position.x, a.position.y + 7 + Math.sin(this.t * 5) * 0.4, a.position.z);
          if (d !== null && d < 220) tootPrompt = true;
          if (!ob.said && d !== null && d < 200) {
            ob.said = true;
            speak(`Uh oh! A ${ob.kind} on the track! Toot toot!`);
            this.hud.toast(`A ${ob.kind} is on the track! Toot!`, '📯');
          }
          if (this.little && d !== null && d < 40 && Math.abs(this.v) < 0.3) {
            ob.wait = (ob.wait || 0) + dt;
            if (ob.wait > 4) this.toot();
          }
          break;
        case 'leaving': {
          const k = Math.min(1, ob.t / 1.4);
          const off = 30 * k;
          const x = B.x + B.tz * off * ob.side, z = B.z - B.tx * off * ob.side;
          a.position.set(x, lerp(B.y + 0.75, this.world.groundAt(x, z), k) + Math.sin(k * Math.PI) * 6, z);
          a.rotation.y = Math.atan2(B.tz * ob.side, -B.tx * ob.side);
          animateAnimal(a, dt, true);
          if (k >= 1) {
            ob.state = 'done';
            ob.side = -ob.side;
            ob.said = false;
            ob.wait = 0;
            a.userData.rig.mood = 'idle';
          }
          break;
        }
        case 'done':
          animateAnimal(a, dt, false);
          if (behind > 400 && behind < this.main.L - 600) ob.state = 'away';
          break;
      }
    }
    this.tootPrompt = tootPrompt;
  }

  updateSignals(dt) {
    let red = false;
    for (const sg of this.signals) {
      const d = this.aheadMain(sg.s);
      if (sg.state === 'green' && sg.armed && this.state === 'play' && d !== null && d < 230 && d > 90) {
        sg.state = 'red';
        sg.t = 0;
        sg.stopT = 0;
        sg.g.userData.set('red');
        speak('Red light! Stop the train!');
      }
      if (sg.state === 'red') {
        sg.t += dt;
        if (d !== null && d < 200) red = true;
        if (Math.abs(this.v) < 0.3 && d !== null && d < 60) sg.stopT += dt;
        if (sg.stopT > 2.2 || sg.t > 16) {
          sg.state = 'green';
          sg.g.userData.set('green');
          sg.armed = false;
          if (sg.stopT > 2.2) {
            this.addCarrots(5);
            audio.cheer();
            this.hud.toast('Green light! Great waiting!', '🟢');
            speak('Green means go!');
          }
        }
      }
      if (!sg.armed && d !== null && this.main.L - d > 300 && d > 400) sg.armed = true;
    }
    this.redPrompt = red;
  }

  updateCarrots(dt) {
    const F = this.carrotField;
    const fx = this.front;
    for (const c of F.items) {
      if (!c.on) continue;
      const dx = c.x - fx.x, dz = c.z - fx.z, dy = c.y - (fx.y + 2);
      if (dx * dx + dz * dz < 30 && Math.abs(dy) < 8) {
        c.on = false;
        c.back = 45;
        this.addCarrots(1);
        this.power = Math.min(1, this.power + 0.07);
        audio.carrot();
        /* streaks: grab carrots in a row for a combo, 10 in a row is a party */
        this.combo = this.t - (this.comboT || -9) < 1.6 ? (this.combo || 0) + 1 : 1;
        this.comboT = this.t;
        if (this.combo >= 3) this.hud.combo(this.combo);
        if (this.combo === 10) {
          this.addCarrots(5, 'Carrot party!');
          this.hud.toast('CARROT PARTY! +5', '🥕');
          speak('Carrot party!');
          audio.fanfare();
          this.fx.confettiBurst(c.x, c.y + 2, c.z, 80, 12);
        }
        this.fx.sparkle(c.x, c.y, c.z, 12, { r: 1, g: 0.6, b: 0.15 }, 8);
        if (this.power >= 1 && !this.powerSaid) {
          this.powerSaid = true;
          speak('Super speed is ready!');
          this.hud.toast('Super Speed ready!', '⚡');
        }
      }
    }
    if (this.power < 1) this.powerSaid = false;
    F.update(dt);
    for (const b of this.bunches) {
      if (!b.on) {
        b.back -= dt;
        if (b.back <= 0) {
          b.on = true;
          b.g.visible = true;
        }
      } else {
        b.g.position.y += Math.sin(this.t * 1.3 + b.s) * 0.01;
        b.g.rotation.y = Math.sin(this.t * 0.5 + b.s) * 0.3;
      }
    }
  }

  updateDecor(dt) {
    this.updateTweens(dt);
    for (const c of this.critters) {
      if (!c.obj.visible) continue;
      if (c.bunny) {
        animateRig(c.obj, dt);
        c.hopT -= dt;
        if (c.hopT < 0 && c.jump <= 0) {
          c.hopT = 1.5 + Math.random() * 3;
          c.jump = 0.01;
          c.obj.rotation.y += (Math.random() - 0.5) * 2;
        }
      } else animateAnimal(c.obj, dt, false);
      if (c.jump > 0) {
        c.jump += dt / 0.55;
        const k = Math.min(1, c.jump);
        const f = _v1.set(Math.sin(c.obj.rotation.y), 0, Math.cos(c.obj.rotation.y));
        if (c.bunny) c.obj.position.addScaledVector(f, dt * 6);
        if (c.obj.position.distanceTo(c.home) > 25) c.obj.rotation.y += Math.PI;
        const g = this.world.groundAt(c.obj.position.x, c.obj.position.z);
        c.obj.position.y = g + Math.sin(k * Math.PI) * 2.2;
        if (k >= 1) c.jump = 0;
      }
    }
    for (const p of this.passengers) {
      if (p.leaveT !== undefined) {
        p.leaveT += dt;
        const k = p.leaveT / 0.6;
        p.obj.scale.setScalar(Math.max(0.001, 1 - k));
        if (k >= 1) {
          p.obj.parent && p.obj.parent.remove(p.obj);
          p.leaveT = undefined;
          p.state = 'gone';
        }
      }
    }
    this.passengers = this.passengers.filter((p) => p.state !== 'gone');
    if (this.floaters) {
      this.floaters = this.floaters.filter((f) => {
        f.t += dt;
        f.o.position.y += dt * 6;
        f.o.position.x += Math.sin(f.t * 2) * dt * 2;
        if (f.t > 8) {
          f.o.parent && f.o.parent.remove(f.o);
          return false;
        }
        return true;
      });
    }
  }

  /* Characters far from the camera are a few pixels tall but cost ~16 draw
     calls each; hide them (and stop animating them) until we get closer. */
  cullFar(dt) {
    this.cullT = (this.cullT || 0) - dt;
    if (this.cullT > 0) return;
    this.cullT = 0.2;
    const c = this.cam.position;
    const far = this.camMode === 3 ? 380 : this.app.renderer.userData.quality === 'low' ? 230 : 300;
    const f2 = far * far;
    const vis = (o) => {
      const wp = o.getWorldPosition(_v3);
      return wp.distanceToSquared(c) < f2;
    };
    for (const cr of this.critters) cr.obj.visible = vis(cr.obj);
    for (const p of this.passengers) if (p.state !== 'riding') p.obj.visible = vis(p.obj);
    for (const ob of this.obstacles) ob.a.visible = vis(ob.a);
  }

  /* ---------- camera ---------- */
  updateCamera(dt) {
    const L = this.locoPos, F = this.locoFwd;
    const right = _v1.set(F.z, 0, -F.x); /* left-hand? x/z swap: this is the train's left */
    const sp = Math.abs(this.v);
    const want = new THREE.Vector3(), look = new THREE.Vector3();
    let lam = 3.2;
    if (this.state === 'finish') {
      const a = this.t * 0.25;
      want.set(this.midPos.x + Math.cos(a) * 55, this.midPos.y + 22, this.midPos.z + Math.sin(a) * 55);
      look.copy(this.midPos).y += 4;
      lam = 2;
    } else if (this.dwell) {
      /* look across the train at the platform (platform is on the train's left) */
      want.copy(this.midPos).addScaledVector(right, -30).addScaledVector(F, -2);
      want.y += 24;
      look.copy(this.midPos).addScaledVector(right, 7);
      look.y += 1;
      lam = 2.2;
    } else if (this.camMode === 1) {
      want.copy(L).addScaledVector(F, -62);
      want.y += 48;
      look.copy(L).addScaledVector(F, 30);
    } else if (this.camMode === 3) {
      /* straight down from high above, front of the train at the top */
      want.copy(this.midPos).addScaledVector(F, 6 + sp * 0.6);
      want.y += 190 + sp * 2;
      look.copy(this.midPos).addScaledVector(F, 6 + sp * 0.6);
      lam = 2.4;
    } else if (this.camMode === 2) {
      want.copy(L).addScaledVector(right, -26).addScaledVector(F, 10);
      want.y += 5;
      look.copy(this.midPos);
      look.y += 3;
    } else {
      /* behind and above the whole train, a little to the outside of the loop */
      want.copy(L).addScaledVector(F, -(26 + sp * 0.45)).addScaledVector(right, -(17 + sp * 0.1));
      want.y += 14 + sp * 0.12;
      look.copy(L).addScaledVector(F, 12 + sp * 0.7);
      look.y += 2.5;
    }
    if (this.state === 'intro') {
      const k = easeInOut(clamp((this.introT - 0.6) / 3.4, 0, 1));
      const top = _v4.copy(L);
      top.y += 1300;
      top.addScaledVector(F, -60);
      this.camPos.lerpVectors(top, want, k);
      this.camLook.copy(look);
    } else {
      this.camPos.x = damp(this.camPos.x, want.x, lam, dt);
      this.camPos.y = damp(this.camPos.y, want.y, lam, dt);
      this.camPos.z = damp(this.camPos.z, want.z, lam, dt);
      this.camLook.x = damp(this.camLook.x, look.x, lam * 1.6, dt);
      this.camLook.y = damp(this.camLook.y, look.y, lam * 1.6, dt);
      this.camLook.z = damp(this.camLook.z, look.z, lam * 1.6, dt);
    }
    const g = this.world.groundAt(this.camPos.x, this.camPos.z);
    if (this.camPos.y < g + 3) this.camPos.y = g + 3;
    this.cam.position.copy(this.camPos);
    const sat = this.camMode === 3 && this.state === 'play' && !this.dwell;
    this.satK = damp(this.satK || 0, sat ? 1 : 0, 3, dt);
    if (sat !== this.satOn) {
      this.satOn = sat;
      document.body.classList.toggle('satcam', sat);
    }
    this.cam.up.set(0, 1, 0).lerp(_v4.copy(F).setY(0).normalize(), this.satK).normalize();
    this.cam.lookAt(this.camLook);
    if (sat) {
      this.satAltT = (this.satAltT || 0) - dt;
      if (this.satAltT <= 0) {
        this.satAltT = 0.25;
        const Lv = this.level;
        const lat = Lv.lat - L.z / 111320, lon = Lv.lon + L.x / (111320 * Math.cos((Lv.lat * Math.PI) / 180));
        $satAlt().textContent = `${lat.toFixed(4)}°${lat >= 0 ? 'N' : 'S'}  ${Math.abs(lon).toFixed(4)}°${lon >= 0 ? 'E' : 'W'}  ·  ${Math.round(this.camPos.y - L.y)} m up`;
      }
    }
    const fov = sat ? 44 : 56 + (this.turboT > 0 ? 16 : sp * 0.12);
    this.fov = damp(this.fov, fov, 3, dt);
    if (Math.abs(this.cam.fov - this.fov) > 0.01) {
      this.cam.fov = this.fov;
      this.cam.updateProjectionMatrix();
    }
  }

  /* ---------- the end ---------- */
  finish() {
    this.state = 'finish';
    this.finishT = 0;
    this.throttle = 1;
    this.hud.hint(null);
    audio.fanfare();
    speak('Hooray! You did it! Every friend got home!');
    this.hud.toast('You did it!', '🏆');
  }

  updateFinish(dt) {
    this.finishT += dt;
    this.fwT = (this.fwT || 0) - dt;
    if (this.fwT < 0) {
      this.fwT = 0.35 + Math.random() * 0.4;
      const a = Math.random() * 6.28;
      const p = this.midPos;
      this.fx.firework(p.x + Math.cos(a) * 60, p.y + 50 + Math.random() * 30, p.z + Math.sin(a) * 60);
      audio.firework();
    }
    if (this.finishT > 6 && this.state === 'finish') {
      this.state = 'results';
      const L = this.level;
      const par = L.par * (this.hard ? 0.85 : 1) * (this.little ? 1.4 : 1);
      const stars = 1 + (this.carrotsGot >= L.carrotGoal ? 1 : 0) + (this.time <= par ? 1 : 0);
      const S = this.save;
      const prev = S.stars[L.id] || 0;
      S.stars[L.id] = Math.max(prev, stars);
      S.carrots += this.carrots;
      if (!S.best[L.id] || this.time < S.best[L.id]) S.best[L.id] = Math.round(this.time);
      if (!S.postcards.includes(L.id)) S.postcards.push(L.id);
      save();
      this.app.results(this, { stars, carrots: this.carrots, carrotsGot: this.carrotsGot, time: this.time, par, newBest: stars > prev });
    }
  }

  dispose() {
    this.unsub && this.unsub();
    this.satEvent.dispose();
    document.body.classList.remove('satcam');
    this.cam.up.set(0, 1, 0);
    this.train.dispose();
  }
}

function easeOutBackLocal(t) {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function branchName(kind) {
  return {
    carrots: 'Carrot Lane!', beach: 'Beach Run!', oasis: 'Oasis Loop!', canyon: 'Canyon Cutoff!',
    blossom: 'Blossom Lane!', tortoise: 'Tortoise Trail!', lights: 'Starlight Loop!',
  }[kind] || 'Secret path!';
}

const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3();

const $satAlt = () => document.getElementById('satAlt');
