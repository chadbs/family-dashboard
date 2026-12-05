import * as THREE from 'three';
import { Train } from './train.js';
import { FX } from './fx.js';
import { makeBunny, makeTurtle, makeGiraffe, makeFamilyMember, makeBalloon, makeAnimal, animateRig, animateAnimal, makeAlert, FUR, SHELLS } from './characters.js';
import { makeStation, makeSignal, CarrotField } from './scenery.js';
import { audio, speak, preloadSpeech } from './audio.js';
import { input } from './input.js';
import { rng, clamp, damp, lerp, easeInOut, smooth, PALETTE, STATION_COLORS, STATION_ICONS } from './util.js';
import { profile as getProfile, save } from './save.js';
import { SatEvent } from './satgame.js';
import { SpaceTrip, SPACE_LINES } from './spacetrip.js';
import { SkyWatch, SKY_LINES, WAVE_LINES, WHERE_LINES } from './skywatch.js';
import { LANES, LANE_W } from './track.js';
import { makeTunnel } from './tunnel.js';
import { LEVELS } from './levels.js';
import { makeHazard, makeRocket, HAZARD_INFO, ANIMAL_EMOJI } from './hazards.js';
import { placesFor, missionPlan, placeProps, makeRainCloud, animateRain, makeHelpSign, makeSuitcase } from './missions.js';

const CAM_NAMES = ['Chase camera', 'Sky camera', 'Side camera', 'Satellite view', 'Driver view'];
const CAM_ICONS = ['🎥', '🦅', '👀', '🛰️', '🚂'];
/* the order the camera button steps through */
const CAM_ORDER = [0, 4, 1, 2, 3];

const SPEED = { 0: 0, 1: 15, 2: 24, 3: 31 };
const TURBO = 45;
const STATICS = ['rocks', 'log', 'hay', 'cones', 'crates', 'mud'];
const DIRS = ['left', 'middle', 'right'];
const TRAIL_N = 1024, TRAIL_STEP = 0.5;
/* trips longer than this take a rainbow tunnel shortcut that comes out
   KEEP metres before the station: about a minute of driving, never four */
const LEG_MAX = 1450, KEEP_BIG = 1050, KEEP_LITTLE = 880;
/* a critically damped spring step (stable at any frame time) */
function smoothDamp(x, v, target, st, dt) {
  const w = 2 / st, X = w * dt;
  const k = 1 / (1 + X + 0.48 * X * X + 0.235 * X * X * X);
  const ch = x - target, tmp = (v + w * ch) * dt;
  return [target + (ch + tmp) * k, (v - w * tmp) * k];
}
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
    /* the level is a handful of missions (see missions.js) */
    this.goal = this.little ? 3 : clamp(Math.round(level.goal / 2), 3, 5);
    this.fx = new FX(this.scene);
    /* how hard: later places are faster and busier */
    this.levelIdx = Math.max(0, LEVELS.findIndex((l) => l.id === level.id));
    this.diff = clamp(this.levelIdx / (LEVELS.length - 1) + (this.hard ? 0.3 : 0), 0, 1.3);
    this.speedMul = this.little ? 0.8 : 1 + this.diff * 0.28;
    /* three tracks: 0 left (the station side), 1 middle, 2 right */
    this.lane = world.stations.length ? 0 : 1; /* pull straight into the first station */
    this.latCur = LANES[this.lane];
    this.roll = 0;
    this.maxHearts = this.hard ? 3 : 4; /* grown-ups get fewer */
    this.hearts = this.maxHearts;
    this.bonks = 0;
    this.dodged = 0;
    this.dodgeRun = 0;
    this.slowT = 0;
    this.shake = 0;
    this.scanT = 1.5;

    /* train */
    this.train = new Train(this.save.look);
    this.scene.add(this.train.group);
    this.offsets = this.train.offsets();
    this.main = world.net.main;
    this.branches = world.net.branches;
    const s0 = world.stations.length ? world.stations[0].s + 20 - 130 : 0;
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
    this.signals = [];
    this.obstacles = [];
    this.setupHazards();
    this.setupCarrots();
    this.setupDecor();
    this.satEvent = new SatEvent(this);
    this.skyWatch = new SkyWatch(this);
    this.space = new SpaceTrip(this);

    /* camera */
    this.cam = app.camera;
    this.camMode = 0;
    this.camPos = new THREE.Vector3();
    this.camLook = new THREE.Vector3();
    this.fov = 58;
    this.setupStreaks();

    /* have this place's voice lines ready before they are needed */
    {
      const what = [...Object.values(HAZARD_INFO).map((x) => x.say), ...level.animals.map((x) => `A ${x}`)];
      const pre = this.little ? ['Here we go! Press the button to jump!', 'Jump! Press the button!', 'Yay! Baby is home with Mommy and Daddy!', 'Mommy and Daddy give baby a big hug!', 'Hello baby bunnies!', 'Hello baby turtles!', 'Hello baby giraffes!'] : ['Here we go! Press left and right to change tracks!', 'Bonk! Watch out!', 'Bonk! Oopsie!', 'Great driving!', 'Splash! Muddy wheels!'];
      for (const w of what) pre.push(`${w} ahead! Go left!`, `${w} ahead! Go right!`);
      for (const st of this.stations) pre.push(`${COLOR_WORDS[st.colorName]} station! Go to the left track!`, `${COLOR_WORDS[st.colorName]} station! All aboard!`, `${COLOR_WORDS[st.colorName]} station! Everybody off!`);
      pre.push(...SPACE_LINES, 'Rainbow tunnel! Wheee!');
      for (const st of this.stations) {
        const P = st.place.name;
        pre.push(`Pick them up at the ${COLOR_WORDS[st.colorName]} station!`, `All aboard! Next stop, ${P}!`, `Mission complete! Have fun at ${P}!`);
        for (const k of ['bunny', 'turtle', 'giraffe']) pre.push(`New mission! The ${k} family wants to go to ${P}!`);
      }
      for (const k of ['bunny', 'turtle', 'giraffe']) pre.push(`Rescue mission! The ${k} family is stuck in the rain! Go save them!`, `Mission! Baby ${k} is lost! Let's take baby home to Mommy and Daddy!`);
      pre.push('Animals on every track! Toot toot!', 'Almost there! Hold on, we are coming!', 'Almost there! Keep going!');
      pre.push('You saved them! Now let\'s take them home!', 'Home sweet home! Mission complete!', ...SKY_LINES, ...WAVE_LINES, ...WHERE_LINES);
      preloadSpeech(pre);
    }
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
    const places = placesFor(W.stations.length, rng(this.level.loop.seed * 3 + 5));
    this.placeCritters = [];
    this.stations = W.stations.map((st, i) => {
      const colorName = STATION_COLORS[i % STATION_COLORS.length];
      const place = places[i] || places[0];
      const g = makeStation(colorName, place.icon);
      const pp = placeProps(place, i * 31 + 7);
      g.add(pp.group);
      this.placeCritters.push(...pp.critters);
      g.position.set(st.lx, st.y + 0.2, st.lz);
      g.rotation.y = Math.atan2(st.tx, st.tz);
      g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
      this.scene.add(g);
      return { ...st, i, colorName, place, color: PALETTE[colorName], group: g, waiting: [], stopS: this.main.wrap(st.s + 20) };
    });
    this.riders = [];
    this.seatFree = this.train.seats.map(() => true);
    this.passengers = [];
    this.fading = [];
    this.pseed = 1;
    this.plan = missionPlan(this.goal, this.little);
    this.mission = null;
    this.missionN = 0;
    this.startMission(null, true);
  }

  /* ---------- missions ---------- */
  startMission(cur, first = false) {
    let type = this.plan[this.missionN % this.plan.length];
    const kind = ['bunny', 'turtle', 'giraffe'][this.missionN % 3];
    const S = this.stations;
    const home = S.find((s) => s.place.home) || S[0];
    /* the next station along the line from arc length s (excluding one) */
    const order = (s, not) => S.filter((x) => x !== not).sort((p, q) => this.main.wrap(p.stopS - s) - this.main.wrap(q.stopS - s));
    const here = cur || order(this.cur.s - 30)[0];
    if (type === 'rescue' && S.length < 2) type = 'trip';
    let from;
    if (type === 'rescue') {
      /* a family stuck in the rain somewhere up the line: race to save them */
      from = order(here.stopS, here).find((x) => x !== home) || order(here.stopS, here)[0];
      if (from === home) type = 'trip';
    }
    if (type !== 'rescue') from = here; /* everyone else is waiting right here */
    let dest;
    if (type === 'rescue') dest = home;
    else {
      /* the next place along: short, busy trips */
      const ahead = order(from.stopS, from);
      dest = ahead[0] || from;
    }
    const m = { n: this.missionN++, type, kind, from, dest, members: [], arrived: 0, boarded: 0, done: false };
    this.mission = m;
    const seats = this.train.seats.length;
    const seed = this.pseed;
    this.pseed += 5;
    if (type === 'baby') {
      m.members.push(this.spawnPassenger(from.i, { dest, kind, role: 'baby', seed }));
    } else {
      const kids = Math.max(0, Math.min(seats - 2, 1 + (this.r() < 0.5 ? 1 : 0)));
      const roles = seats >= 2 ? ['mom', 'dad'] : ['mom'];
      for (let k = 0; k < kids; k++) roles.push('kid');
      roles.forEach((role, k) => m.members.push(this.spawnPassenger(from.i, { dest, kind, role, seed: seed + k })));
      if (type === 'space') this.space.prepare(m);
      else if (type === 'trip') {
        const sc = makeSuitcase([0xff4d5e, 0x3f8cff, 0xffc928][m.n % 3]);
        sc.position.set(0.9, -1.3, -0.5);
        m.members[1 % m.members.length].obj.add(sc);
        m.props = [sc];
      } else {
        const cloud = makeRainCloud();
        cloud.position.set(6.8, 9.5, -6 + (m.members.length - 1) * 1.8);
        from.group.add(cloud);
        const sign = makeHelpSign();
        sign.position.set(5.6, 1.3, -9.2);
        sign.rotation.y = -Math.PI / 2;
        from.group.add(sign);
        m.cloud = cloud;
        m.sign = sign;
      }
    }
    this.hud.mission(m);
    const K = kind;
    const P = dest.place.name;
    const pick = from === cur ? null : `Pick them up at the ${COLOR_WORDS[from.colorName]} station!`;
    const intro = type === 'space' ? `Space mission! The ${K} family wants to go to space!` : type === 'trip' ? `New mission! The ${K} family wants to go to ${P}!` : type === 'rescue' ? `Rescue mission! The ${K} family is stuck in the rain! Go save them!` : `Mission! Baby ${K} is lost! Let's take baby home to Mommy and Daddy!`;
    this.hud.toast(type === 'rescue' ? 'Rescue mission!' : type === 'space' ? 'Space mission!' : 'New mission!', type === 'rescue' ? '🆘' : type === 'baby' ? '🍼' : type === 'space' ? '🚀' : dest.place.icon);
    setTimeout(() => {
      if (this.state === 'finish' || this.state === 'results') return;
      speak(intro);
      if (pick) setTimeout(() => speak(pick), 3800);
    }, first ? 5200 : 400);
  }

  /* everyone in a mission has boarded */
  missionBoarded(m) {
    if (m.cloud) {
      m.cloud.parent && m.cloud.parent.remove(m.cloud);
      m.sign.parent && m.sign.parent.remove(m.sign);
      m.cloud = null;
    }
    this.hud.mission(m);
    const P = m.dest.place.name;
    setTimeout(() => speak(m.type === 'space' ? 'All aboard! Next stop, the rocket!' : m.type === 'trip' ? `All aboard! Next stop, ${P}!` : m.type === 'rescue' ? 'You saved them! Now let\'s take them home!' : 'Let’s take baby home to Mommy and Daddy!'), 1200);
  }

  /* everyone in a mission is where they wanted to be */
  missionDone(m, p) {
    m.done = true;
    this.delivered++;
    this.deliveredKinds.push(m.kind);
    this.addCarrots(10);
    if (!this.little && this.hearts < this.maxHearts) {
      this.hearts++;
      this.hud.setHearts(this.hearts, this.maxHearts, true);
    }
    const wp = p.obj.getWorldPosition(new THREE.Vector3());
    this.fx.confettiBurst(wp.x, wp.y + 3, wp.z, 110, 12);
    this.fx.sparkle(wp.x, wp.y + 3, wp.z, 30);
    this.fx.hearts(wp.x, wp.y + 3, wp.z, 14);
    audio.cheer();
    this.hud.delivered(this.delivered, this.goal, m.kind);
    this.hud.mission(m);
    const P = m.dest.place.name;
    const line = m.type === 'space' ? 'Welcome home, space explorers! Mission complete!' : m.type === 'trip' ? `Mission complete! Have fun at ${P}!` : m.type === 'rescue' ? 'Home sweet home! Mission complete!' : this.r() < 0.5 ? 'Yay! Baby is home with Mommy and Daddy!' : 'Mommy and Daddy give baby a big hug!';
    setTimeout(() => speak(line), 500);
  }

  spawnPassenger(stIdx, { dest, kind = 'bunny', role = 'kid', seed = 1 } = {}) {
    const st = this.stations[stIdx];
    const obj = makeFamilyMember(kind, role, seed);
    const small = role === 'baby' || role === 'kid';
    const balloon = makeBalloon(dest.color);
    balloon.position.set(0.75, 1.3, 0.25);
    obj.add(balloon);
    obj.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    const p = { obj, balloon, kind, dest, from: st, state: 'waiting', seat: -1, role, size: small ? 0.6 : 1 };
    if (role === 'baby') {
      p.baby = true;
      p.size = 0.6;
      /* Mommy and Daddy wait at the station the baby is going to */
      const slot = (dest.parentSlot = ((dest.parentSlot || 0) + 1) % 3);
      const mom = makeFamilyMember(kind, 'mom', seed + 100, 1.15);
      const dad = makeFamilyMember(kind, 'dad', seed + 200, 1.25);
      p.parents = [mom, dad];
      [mom, dad].forEach((o, k) => {
        o.traverse((m) => { if (m.isMesh) m.castShadow = true; });
        o.position.set(8.2, 1.3, 9 + slot * 7 + k * 2.6);
        o.rotation.y = -Math.PI / 2;
        dest.group.add(o);
      });
    }
    st.waiting.push(p);
    this.passengers.push(p);
    st.group.add(obj);
    this.layoutWaiting(st);
    obj.scale.setScalar(0.01);
    p.grow = 0;
    p.mission = this.mission;
    return p;
  }

  /* rain over stranded families; the critters at each place */
  updateMissionFx(dt) {
    const m = this.mission;
    if (m && m.cloud) animateRain(m.cloud, dt);
    for (const o of this.placeCritters) {
      const R = o.userData.rig;
      if (!R) continue;
      if (R.eyes) animateRig(o, dt);
      else animateAnimal(o, dt, false);
    }
  }

  /* Waving parents; a little hop when the baby's train comes near. */
  updateParents(dt) {
    for (const p of this.passengers) {
      if (!p.parents) continue;
      const near = this.locoPos.distanceTo(p.dest.group.position) < 170 && p.state === 'riding';
      for (const o of p.parents) {
        const rig = o.userData.rig;
        if (rig && rig.mood !== 'cheer') rig.mood = near ? 'wave' : 'look';
        animateRig(o, dt);
      }
    }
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
    const L = this.main.L;
    this.carrotField = new CarrotField(this.scene, 700);
    const o = {};
    const r = this.r;
    const rows = this.rows;
    if (false) {
      /* (little engineers now get carrots over each thing they jump: see littleCarrots) some low, some floating up high in
         a rainbow arc (press the button to jump for them) */
      const busy = (s) => this.stations.some((st) => { const k = this.main.wrap(s - st.s + 160); return k < 230; });
      let gi = 0;
      for (let s0 = this.cur.s + 120; s0 < this.cur.s + L - 60; s0 += 85 + r() * 30, gi++) {
        if (busy(s0) || busy(s0 + 30)) continue;
        const high = gi % 3 !== 2;
        for (let k = 0; k < 6; k++) {
          const s = s0 + k * 4.5;
          this.main.at(s, o);
          const lift = high ? 5.2 + Math.sin((k / 5) * Math.PI) * 1.6 : 0;
          this.carrotField.add(o.x, o.y + 3.4 + lift, o.z, { respawn: true, high, group: gi, s: this.main.wrap(s) });
        }
      }
    }
    const busy = (s) => this.stations.some((st) => { const k = this.main.wrap(s - st.s + 120); return k < 200; });
    const put = (s, lat, lift = 0) => {
      this.main.at(s, o);
      this.carrotField.add(o.x + o.tz * lat, o.y + 3.4 + lift, o.z - o.tx * lat, { respawn: true });
    };
    for (let i = 0; i < rows.length; i++) {
      const a = rows[i], b = rows[(i + 1) % rows.length];
      const len = this.main.wrap(b.s - a.s);
      if (len < 60 || len > 400) continue;
      /* lead towards a free track at the next row */
      const free = [0, 1, 2].filter((l) => !b.items.some((h) => h.lane === l));
      const to = free.length ? free[Math.floor(r() * free.length)] : 1;
      const from = [0, 1, 2][Math.floor(r() * 3)];
      const n = Math.min(9, Math.floor((len - 50) / 8));
      const start = a.s + 25;
      const style = r();
      for (let k = 0; k < n; k++) {
        const s = start + k * 8;
        if (busy(s)) continue;
        const f = n > 1 ? k / (n - 1) : 1;
        let lane;
        if (style < 0.45) lane = to;
        else lane = lerp(from, to, smooth(0.3, 0.75, f)); /* weave across */
        const lat = (1 - lane) * LANE_W;
        put(s, lat, style > 0.8 ? Math.sin(f * Math.PI) * 4 : 0);
      }
    }
    /* golden-ish bonus lines on the outside tracks near the start */
    /* balloon bunches beside the line: toot to pop them */
    this.bunches = [];
    const nb = Math.floor(L / 420);
    for (let i = 0; i < nb; i++) {
      const s = (i + 0.25) * (L / nb);
      this.main.at(s, o);
      const side = i % 2 ? 1 : -1;
      const off = 26;
      const x = o.x - o.tz * off * side, z = o.z + o.tx * off * side;
      const g = new THREE.Group();
      for (let k = 0; k < 4; k++) {
        const bl = makeBalloon([0xff4d5e, 0x3f8cff, 0xffc928, 0xa66bff, 0x3fcf6e][(i + k) % 5]);
        bl.position.set((k - 1.5) * 1.4, (k % 2) * 1.2, 0);
        bl.scale.setScalar(1.6);
        g.add(bl);
      }
      g.position.set(x, this.world.groundAt(x, z) + 9, z);
      this.scene.add(g);
      this.bunches.push({ g, s, on: true, back: 0, x, z });
    }
  }

  /* Rows of things on the tracks. Each row blocks one track (two on harder
     places), never all three. When the train has gone by, a row is
     reshuffled, so the next lap is different. */
  /* Obstacles come from a director that keeps something happening every
     second or two just ahead of the train: single blocks, double blocks,
     slaloms, animals that wander, and herds on every track that only the
     whistle can move. Little engineers get one thing at a time in their
     own track, to jump over. Each leg gets busier as the place gets close. */
  setupHazards() {
    this.rows = [];
    this.pool = {};
    this.spawnS = this.main.wrap(this.cur.s + 330);
    this.herdN = 0;
    this.legLen = 1;
    this.tunIn = makeTunnel();
    this.tunOut = makeTunnel(true);
    this.tunIn.visible = this.tunOut.visible = false;
    this.scene.add(this.tunIn, this.tunOut);
    this.shortcut = null;
  }

  /* a rainbow tunnel just ahead that pops out near the station */
  makeShortcut(st) {
    const leg = this.aheadMain(st.stopS);
    const keep = this.little ? KEEP_LITTLE : KEEP_BIG;
    if (leg < LEG_MAX) {
      this.shortcut = null;
      this.tunIn.visible = this.tunOut.visible = false;
      return;
    }
    let s = this.cur.s + 160;
    for (let k = 0; k < 4; k++) {
      if (this.branches.some((b) => this.main.wrap(s - b.sA + 80) < 170)) s += 110;
      else break;
    }
    s = this.main.wrap(s);
    const exitS = this.main.wrap(st.stopS - keep);
    if (this.main.wrap(exitS - s) < 200) return;
    this.shortcut = { s, exitS, st, said: false };
    const put = (g, at) => {
      const o = this.main.at(at, _o);
      g.position.set(o.x, o.y, o.z);
      g.rotation.set(0, Math.atan2(o.tx, o.tz), 0);
      g.visible = true;
    };
    put(this.tunIn, s);
    put(this.tunOut, this.main.wrap(exitS - 4));
  }

  updateShortcut(dt) {
    const sc = this.shortcut;
    this.tunIn.userData.spin && this.tunIn.userData.spin(this.t);
    this.tunOut.userData.spin && this.tunOut.userData.spin(this.t);
    if (!sc || this.state !== 'play') return;
    if (this.cur.branch) return;
    const d = this.aheadMain(sc.s);
    if (!sc.said && d < 140) {
      sc.said = true;
      speak('Rainbow tunnel! Wheee!');
    }
    /* slipped past it on a rainbow path: put it back in front */
    if (d > this.main.L - 30) this.makeShortcut(sc.st);
  }

  /* whoosh through the tunnel */
  warp() {
    const sc = this.shortcut;
    this.shortcut = null;
    const f = document.getElementById('flash');
    f.classList.remove('on');
    void f.offsetWidth;
    f.classList.add('on');
    audio.whoosh();
    audio.boing();
    const s = sc.exitS;
    this.cur = { path: this.main, branch: null, s };
    /* the train's trail behind its new spot, so the cars follow neatly */
    const o = {};
    for (let k = 0; k < TRAIL_N; k++) {
      const d = this.od - k * TRAIL_STEP;
      this.main.at(s - k * TRAIL_STEP, o);
      this.setTrail(d, o.x + o.tz * this.latCur, o.y, o.z - o.tx * this.latCur);
    }
    this.trailMax = this.od;
    this.main.at(s, o);
    this.lastPos.set(o.x + o.tz * this.latCur, o.y, o.z - o.tx * this.latCur);
    for (const row of this.rows) for (const h of row.items) this.dropObj(h);
    this.rows = [];
    this.spawnS = this.main.wrap(s + 150);
    this.camSnap = true;
    this.placeTrain(0);
    const p = this.locoPos;
    this.fx.sparkle(p.x, p.y + 4, p.z, 50, { r: 1, g: 0.6, b: 1 }, 14);
    this.fx.confettiBurst(p.x, p.y + 4, p.z, 60, 10);
    this.addCarrots(3);
    setTimeout(() => { this.tunIn.visible = false; }, 400);
    setTimeout(() => { this.tunOut.visible = false; }, 5000);
  }

  /* a new leg of the journey begins (we just left a station) */
  legStart() {
    const m = this.mission;
    const st = m && !m.done ? (m.boarded < m.members.length ? m.from : m.dest) : null;
    this.legTo = st;
    this.legLen = st ? Math.max(200, this.aheadMain(st.stopS)) : 1;
    this.almostSaid = false;
    if (st) this.makeShortcut(st);
  }

  /* how far through this leg we are, 0..1 */
  legK() {
    if (!this.legTo) return 0;
    return clamp(1 - this.aheadMain(this.legTo.stopS) / this.legLen, 0, 1);
  }

  clearAt(s) {
    if (this.shortcut && this.main.wrap(s - this.shortcut.s + 50) < 90) return false;
    for (const st of this.stations) if (this.main.wrap(s - st.stopS + 210) < 270) return false;
    for (const b of this.branches) if (this.main.wrap(s - b.sA + 60) < 120) return false;
    return true;
  }

  spawnRows() {
    if (this.state !== 'play' || this.cur.branch) return;
    let ahead = this.aheadMain(this.spawnS);
    if (ahead > this.main.L - 150) {
      this.spawnS = this.main.wrap(this.cur.s + 160);
      ahead = 160;
    }
    for (let guard = 0; ahead < 300 && guard < 6; guard++) {
      const used = this.clearAt(this.spawnS) ? this.spawnPattern(this.spawnS) : 30;
      this.spawnS = this.main.wrap(this.spawnS + used);
      ahead = this.aheadMain(this.spawnS);
    }
  }

  /* place one pattern at arc length s; returns the distance it uses */
  spawnPattern(s) {
    const r = this.r;
    const k = this.legK();
    const d = clamp(this.diff + k * 0.35 + Math.max(0, this.missionN - 1) * 0.07, 0, 1.2);
    const vRef = Math.max(this.v, SPEED[2] * this.speedMul);
    if (this.little) {
      /* one thing in the middle track: jump over it! */
      this.addRow(s, [1], { animal: false, kinds: ['log', 'hay', 'rocks', 'cones', 'crates'] });
      this.littleCarrots(s);
      return Math.max(75, vRef * lerp(4.4, 3.4, Math.min(1, d)));
    }
    const sec = lerp(2.4, 1.5, Math.min(1, d)); /* a breather between rows */
    const step = Math.max(36, vRef * sec);
    const x = r();
    /* a herd on every track: toot to shoo them */
    if (x < 0.07 + d * 0.04 && this.missionN >= 1 && this.herdN < this.missionN) {
      this.herdN++;
      const kind = this.level.animals[Math.floor(r() * this.level.animals.length)];
      this.addRow(s, [0, 1, 2], { animal: true, kind, herd: true });
      return step * 1.5;
    }
    /* slalom: the free track moves from row to row */
    if (x < 0.25 + d * 0.12) {
      const seqs = [[0, 2, 0], [2, 0, 2], [1, 0, 2], [1, 2, 0], [0, 1, 2], [2, 1, 0], [1, 0, 1], [1, 2, 1]];
      const seq = seqs[Math.floor(r() * seqs.length)].slice(0, d > 0.85 ? 3 : 2);
      const gap = Math.max(step * 0.85, vRef * 1.3);
      seq.forEach((free, i) => this.addRow(s + i * gap, [0, 1, 2].filter((l) => l !== free), { animal: false, carrots: true }));
      return gap * seq.length + step * 0.4;
    }
    /* two tracks blocked */
    if (x < 0.5 + d * 0.12) {
      const free = Math.floor(r() * 3);
      this.addRow(s, [0, 1, 2].filter((l) => l !== free), { carrots: true });
      return step;
    }
    /* one thing (sometimes an animal that wanders across) */
    const lane = Math.floor(r() * 3);
    this.addRow(s, [lane], { carrots: r() < 0.5, walker: r() < 0.25 + d * 0.3 });
    return step * 0.85;
  }

  addRow(s, lanes, { animal = null, kind: kindIn = null, kinds = STATICS, herd = false, carrots = false, walker = false } = {}) {
    const r = this.r;
    const row = { s: this.main.wrap(s), items: [], passed: false, hit: false, warned: false, seen: true, herd };
    const o = this.main.at(row.s, {});
    const n = lanes.length;
    for (const lane of lanes) {
      const isA = animal === true || (animal === null && r() < 0.3);
      let kind = kindIn;
      if (!kind) {
        if (isA) kind = this.level.animals[Math.floor(r() * this.level.animals.length)];
        else {
          const pick = kinds.filter((k) => k !== 'mud' || n === 1);
          kind = pick[Math.floor(r() * pick.length)];
        }
      }
      const obj = this.takeObj(kind, isA);
      const h = { kind, animal: isA, lane, lat: (1 - lane) * LANE_W, obj, row, state: 'on', t: r() * 6 };
      if (isA && walker && n === 1) {
        h.moving = true;
        h.phase = r() * 6.28;
        h.speed = 0.7 + Math.min(1, this.diff) * 0.5;
      }
      if (isA) {
        if (!h.alert) {
          h.alert = makeAlert();
          this.scene.add(h.alert);
        }
        h.alert.visible = false;
        obj.userData.rig.mood = 'look';
      }
      obj.rotation.set(0, Math.atan2(o.tx, o.tz) + (isA ? Math.PI : 0) + (kind === 'rocks' ? r() * 6 : 0), 0);
      row.items.push(h);
      this.placeHazard(h);
    }
    this.rows.push(row);
    /* a line of carrots leading into a free track: steer for them */
    if (carrots && n < 3 && r() < 0.55) {
      const free = [0, 1, 2].filter((l) => !lanes.includes(l));
      const lane = free[Math.floor(r() * free.length)];
      const lat = (1 - lane) * LANE_W;
      for (let i = 0; i < 3; i++) {
        const cs = this.main.wrap(row.s - 13 + i * 6);
        this.main.at(cs, o);
        this.carrotField.add(o.x + o.tz * lat, o.y + 3.4, o.z - o.tx * lat, { temp: true, s: cs });
      }
    }
    return row;
  }

  /* little engineers: carrots floating over the thing they jump */
  littleCarrots(s) {
    const o = {};
    for (let k = 0; k < 5; k++) {
      const cs = this.main.wrap(s - 9 + k * 4.5);
      this.main.at(cs, o);
      this.carrotField.add(o.x, o.y + 3.4 + 5.2 + Math.sin((k / 4) * Math.PI) * 1.6, o.z, { temp: true, high: true, s: cs, group: -1 });
    }
  }

  takeObj(kind, animal) {
    const list = this.pool[kind] || (this.pool[kind] = []);
    let obj = list.pop();
    if (!obj) {
      obj = animal ? makeAnimal(kind, 7 + Math.floor(this.r() * 50)) : makeHazard(kind, Math.floor(this.r() * 99));
      obj.traverse((m) => { if (m.isMesh && m.castShadow !== false) m.castShadow = true; });
      this.scene.add(obj);
    }
    obj.visible = true;
    obj.userData.hidden = false;
    return obj;
  }

  dropObj(h) {
    h.obj.visible = false;
    h.obj.userData.hidden = true;
    (this.pool[h.kind] || (this.pool[h.kind] = [])).push(h.obj);
    if (h.alert) h.alert.visible = false;
  }

  placeHazard(h) {
    const o = this.main.at(h.row.s, _o);
    const x = o.x + o.tz * h.lat, z = o.z - o.tx * h.lat;
    h.obj.position.set(x, o.y + (h.animal ? 0.75 : 0.28), z);
    if (h.alert && h.alert.visible) h.alert.position.set(x, o.y + 8 + Math.sin(this.t * 5) * 0.4, z);
  }

  /* Which track is the train on (by where it is, mid-change included). */
  laneAt() {
    return clamp(Math.round(1 - this.latCur / LANE_W), 0, 2);
  }

  steer(dir) {
    if (this.dwell || this.state !== 'play') return;
    const to = clamp(this.lane + dir, 0, 2);
    if (to === this.lane) {
      audio.tone(220, { type: 'square', peak: 0.05, rel: 0.08 });
      this.roll += dir * -0.04;
      return;
    }
    this.lane = to;
    this.steerT = this.t;
    audio.tone(dir < 0 ? 660 : 880, { type: 'triangle', peak: 0.09, rel: 0.12 });
    audio.tone(dir < 0 ? 520 : 1040, { type: 'triangle', peak: 0.07, rel: 0.12, t: audio.t + 0.06 });
    this.hud.setLane(this.lane);
  }

  setupDecor() {
    if ((this.level.props || []).includes('rocket')) {
      const L = this.main.L;
      const s = this.main.wrap(this.cur.s + L * 0.33);
      const o = this.main.at(s);
      const g = makeRocket();
      const off = 110; /* to the right of the tracks */
      const x = o.x - o.tz * off, z = o.z + o.tx * off;
      g.position.set(x, this.world.groundAt(x, z) - 0.5, z);
      g.rotation.y = Math.atan2(o.tx, o.tz);
      this.scene.add(g);
      this.rocket = { g, s, state: 'wait', t: 0 };
    }
    /* little engineers: bunny, turtle and giraffe families beside the line (toot or
       jump to say hi) */
    this.families = [];
    if (this.little) {
      const L = this.main.L;
      const o = {};
      const n = 7;
      for (let i = 0; i < n; i++) {
        let s = this.main.wrap(this.cur.s + ((i + 0.6) / n) * L);
        if (this.stations.some((st) => Math.abs(this.main.wrap(s - st.s + L / 2) - L / 2) < 140)) s = this.main.wrap(s + 170);
        this.main.at(s, o);
        const kind = ['bunny', 'turtle', 'giraffe'][i % 3];
        const grp = new THREE.Group();
        const off = 13; /* on the right: stations are on the left */
        const x = o.x - o.tz * off, z = o.z + o.tx * off;
        grp.position.set(x, this.world.groundAt(x, z), z);
        grp.rotation.y = Math.atan2(o.tz, -o.tx); /* facing the track */
        const mk = (role, k, size) => makeFamilyMember(kind, role, 300 + i * 5 + k, size);
        const members = [mk('mom', 0, 1.45), mk('dad', 1, 1.6), mk('baby', 2, 0.75), mk('baby', 3, 0.7)];
        members.forEach((m, k) => {
          m.position.set((k - 1.5) * 3.1, 0, k >= 2 ? 1.8 : 0);
          m.traverse((q) => { if (q.isMesh) q.castShadow = true; });
          grp.add(m);
        });
        this.scene.add(grp);
        this.families.push({ g: grp, members, kind, s, said: false, jumpT: -1 });
      }
    }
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
    if (this.space.active) {
      this.space.onAction(a);
      return;
    }
    if (this.dwell && this.dwell.phase === 'ready' && (a === 'up' || a === 'ok')) {
      this.depart();
      return;
    }
    if (a === 'ok') {
      if (this.little) this.jump();
      this.toot();
    } else if (a === 'turbo') this.tryTurbo();
    else if (a === 'camera') {
      this.camMode = CAM_ORDER[(CAM_ORDER.indexOf(this.camMode) + 1) % CAM_ORDER.length];
      audio.click();
      this.hud.toast(CAM_NAMES[this.camMode], CAM_ICONS[this.camMode]);
      if (this.camMode === 3) {
        audio.satBeeps();
        speak('Satellite view!');
      }
    } else if (a === 'up') {
      if (this.dwell) return;
      this.throttle = Math.min(this.little ? 2 : 3, this.throttle + 1);
      this.hud.setThrottle(this.throttle);
      audio.move();
    } else if (a === 'down') {
      if (this.dwell) return;
      this.throttle = Math.max(1, this.throttle - 1);
      this.hud.setThrottle(this.throttle);
      audio.move();
    } else if (a === 'left' || a === 'right') {
      if (this.little) this.waveHi(a);
      else this.steer(a === 'left' ? -1 : 1);
    }
  }

  /* Little engineers' big button: the whole train hops (the cars follow
     the engine, one after another) and grabs carrots floating up high. */
  jump() {
    if (this.state !== 'play' || this.dwell) return;
    if (this.jumpT !== null && this.jumpT !== undefined && this.jumpT < 0.55) return;
    this.jumpT = 0;
    audio.boing();
    audio.tone(520, { type: 'triangle', peak: 0.1, rel: 0.25, slide: 500 });
    const p = this.locoPos;
    this.fx.sparkle(p.x, p.y + 1, p.z, 10, { r: 1, g: 0.9, b: 0.5 }, 6);
    for (const r of this.riders) if (r.obj.userData.rig) r.obj.userData.rig.mood = 'cheer';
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
    this.skyWatch.toot();
    this.tootT = 1.2;
    const wp = this.train.whistleTip.getWorldPosition(new THREE.Vector3());
    /* animals on the tracks hop off when they hear the whistle */
    for (const row of this.rows) {
      const d = this.aheadMain(row.s);
      if (d > 220) continue;
      for (const h of row.items) if (h.animal && h.state === 'on') this.shoo(h);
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
    for (const f of this.families) {
      if (f.g.position.distanceTo(this.locoPos) < 75 && f.jumpT < 0) {
        f.jumpT = 0;
        this.fx.hearts(f.g.position.x, f.g.position.y + 4, f.g.position.z, 18);
        this.addCarrots(2);
        if (this.t - (this.famSaidT || -99) > 6) {
          this.famSaidT = this.t;
          speak(`Hello baby ${f.kind === 'bunny' ? 'bunnies' : f.kind + 's'}!`);
        }
      }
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

  shoo(h) {
    h.state = 'leaving';
    h.t = 0;
    h.from = h.obj.position.clone();
    h.side = h.lane === 0 ? 1 : h.lane === 2 ? -1 : this.r() < 0.5 ? 1 : -1;
    if (h.alert) h.alert.visible = false;
    audio.animal(h.obj.userData.rig.sound);
    this.addCarrots(3);
    if (!this.shooSaid || this.t - this.shooSaid > 6) {
      this.shooSaid = this.t;
      this.hud.toast(`Bye bye, ${h.kind}! Thank you!`, ANIMAL_EMOJI[h.kind] || '💛');
    }
    this.fx.sparkle(h.obj.position.x, h.obj.position.y + 3, h.obj.position.z, 24);
  }

  /* Distance ahead along the main line to arc length s (null if not on main
     or the train is going the other way). */
  aheadMain(s) {
    return this.main.wrap(s - this.cur.s);
  }

  upcomingJunction() {
    if (this.cur.branch || !this.branches.length) return null;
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
      this.throttle = 2;
      this.hud.setThrottle(this.throttle);
      speak(this.little ? 'Here we go! Press the button to jump!' : 'Here we go! Press left and right to change tracks!');
      this.hud.hint(this.little ? 'jump' : 'steer');
      setTimeout(() => this.hud.hint(null), 6000);
    }
    if (this.state === 'play') this.time += dt;
    this.drive(dt);
    this.updateStations(dt);
    this.spawnRows();
    this.updateHazards(dt);
    this.updateTrip();
    this.updateShortcut(dt);
    this.updateRocket(dt);
    this.updateCarrots(dt);
    this.updateDecor(dt);
    this.satEvent.update(dt);
    this.skyWatch.update(dt);
    this.space.update(dt);
    this.cullFar(dt);
    this.updateCamera(dt);
    this.updateStreaks(dt);
    this.fx.update(dt, this.app.viewH);
    const inSpace = this.space.active && this.space.phase === 'orbit';
    this.world.update(dt, this.t, inSpace ? this.space.focus : this.locoPos);
    if (inSpace && this.world.near) this.world.near.update(dt, this.space.focus.x, this.space.focus.z);
    else if (this.world.near) {
      /* sharp photos where the camera looks: a little ahead of the engine */
      const k = this.camMode === 3 ? 10 : 70;
      this.world.near.update(dt, this.locoPos.x + this.locoFwd.x * k, this.locoPos.z + this.locoFwd.z * k);
    }
    for (const p of this.passengers) {
      if (p.grow !== undefined && p.grow < 1) {
        p.grow = Math.min(1, p.grow + dt * 2.5);
        p.obj.scale.setScalar(Math.max(0.01, easeOutBackLocal(p.grow)) * (p.size || 1));
      }
      animateRig(p.obj, dt);
      if (p.balloon) {
        const bb = p.balloon.userData.ball;
        bb.position.x = Math.sin(this.t * 1.7 + p.obj.id) * 0.15;
        p.balloon.rotation.x = p.state === 'riding' ? -Math.min(0.6, Math.abs(this.v) * 0.025) : Math.sin(this.t + p.obj.id) * 0.06;
      }
    }
    animateRig(this.train.driver, dt);
    if (this.little) this.updateParents(dt);
      this.updateMissionFx(dt);
    this.hud.update(this, dt);
    if (this.state === 'finish') this.updateFinish(dt);
    if (this.tootT > 0) this.tootT -= dt;
  }

  targetSpeed() {
    if (this.state !== 'play') return 0;
    if (this.dwell) return 0;
    let vt = SPEED[Math.max(1, this.throttle)] * this.speedMul;
    if (this.turboT > 0) vt = TURBO;
    if (this.slowT > 0) vt *= 0.45;
    /* on the station track, the brakes bring us in to a station that needs us */
    if (this.laneAt() === 0 && this.lane === 0) {
      const brakeTo = (dist) => Math.sqrt(2 * 3.2 * Math.max(0, dist));
      for (const st of this.stations) {
        if (!this.hasBusiness(st)) continue;
        const d = this.aheadMain(st.stopS);
        if (d < 230) vt = Math.min(vt, brakeTo(d - 2) + 0.6);
      }
    }
    return vt;
  }

  drive(dt) {
    const vt = this.targetSpeed();
    const acc = this.turboT > 0 ? 12 : 7;
    const dec = 9;
    if (this.v < vt) this.v = Math.min(vt, this.v + (this.v < 0 ? dec : acc) * dt);
    else if (this.v > vt) this.v = Math.max(vt, this.v - (this.v > 0 ? dec : acc) * dt);
    if (Math.abs(this.v) < 0.02 && vt === 0) this.v = 0;
    if (this.turboT > 0) {
      this.turboT -= dt;
      if (this.turboT <= 0) this.hud.turbo(false);
    }
    if (this.slowT > 0) this.slowT -= dt;
    if (this.jumpT !== null && this.jumpT !== undefined) {
      this.jumpT += dt;
      if (this.jumpT > 2) this.jumpT = null;
    }
    /* glide sideways onto the chosen track; the cars follow the engine */
    const latT = LANES[this.lane];
    /* Two critically damped springs in a row, not a plain ease-out: the
       sideways speed eases in and eases out (an S-curve, about half a
       second), with no jolt at either end, even when a new lane is picked
       half way. */
    if (this.latMid === undefined) {
      this.latMid = this.latCur;
      this.latMV = this.latV = 0;
    }
    [this.latMid, this.latMV] = smoothDamp(this.latMid, this.latMV, latT, 0.09, dt);
    [this.latCur, this.latV] = smoothDamp(this.latCur, this.latV, this.latMid, 0.09, dt);
    if (Math.abs(this.latCur - latT) < 0.002 && Math.abs(this.latV) < 0.01 && Math.abs(this.latMV) < 0.01) {
      this.latCur = this.latMid = latT;
      this.latV = this.latMV = 0;
    }
    this.roll = damp(this.roll, clamp(this.latV * 0.005, -0.12, 0.12), 10, dt);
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
    if (this.shortcut && !this.cur.branch && ds > 0) {
      const before = this.main.wrap(this.shortcut.s - prevS);
      if (before <= ds) {
        this.od += ds;
        this.warp();
        this.train.animate(dt, this.v, this.t);
        return;
      }
    }
    this.od += ds;
    if (ds > 0 && this.state === 'play') this.checkHazards(prevS, ds);
    if (ds > 0 && this.cur.s < prevS) this.lap = (this.lap || 0) + 1;
    const o = this.cur.path.at(this.cur.s);
    const cx = o.x + o.tz * this.latCur, cy = o.y, cz = o.z - o.tx * this.latCur;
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

    /* chuff sounds (no smoke: it hid the view) */
    const sp = Math.abs(this.v);
    this.chuffAcc += Math.abs(ds);
    if (this.chuffAcc > 2.1) {
      this.chuffAcc = 0;
      audio.chuff(clamp(0.5 + sp / 25, 0.5, 1.4));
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
      let hop = 0;
      if (this.jumpT !== null && this.jumpT !== undefined) {
        const tt = (this.jumpT - i * 0.09) / 0.95;
        if (tt > 0 && tt < 1) hop = Math.sin(tt * Math.PI) * 6.5;
      }
      v.position.y += hop;
      _v4.set(pf.x, pf.y + 0.75 + hop, pf.z);
      if (pf.distanceToSquared(pr) > 0.01) v.lookAt(_v4);
      if (this.roll) v.rotateZ(this.roll * (i === 0 ? 1 : 0.7));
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
      const overshoot = this.main.L - d;
      if (((d < 3 && Math.abs(this.v) < 3.5) || overshoot < 2) && this.laneAt() === 0 && this.lane === 0) {
        this.beginDwell(st);
        continue;
      }
      if (d < 340 && d > 8) {
        if (this.lane !== 0) {
          stopPrompt = 'station';
          if (!st.said) {
            st.said = true;
            speak(`${COLOR_WORDS[st.colorName]} station! Go to the left track!`);
          }
          /* the littlest drivers get a hand */
          if (d < (this.little ? 240 : 170) && this.t - (this.steerT || 0) > 0.25) this.steer(-1);
        }
      }
      if (d > 500 && overshoot > 60) st.said = st.missed = false;
      if (overshoot > 6 && overshoot < 60 && !st.missed) {
        st.missed = true;
        audio.oops();
        this.hud.toast('We missed the station! Next time, the left track!', '🔁');
        speak('Oops! We missed it. We will come around again!');
        if (this.mission && !this.mission.done) setTimeout(() => this.state === 'play' && !this.dwell && this.makeShortcut(st), 2500);
      }
    }
    if (this.dwell) this.updateDwell(dt);
    this.stopPrompt = stopPrompt;
    if (this.little && this.state === 'play' && !this.dwell) {
      const near = this.stations.some((st) => this.hasBusiness(st) && this.aheadMain(st.stopS) < 260);
      if (!near && this.lane !== 1 && this.t - (this.steerT || 0) > 2) this.steer(this.lane < 1 ? 1 : -1);
    }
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
    if (D.busy || this.space.active) return;
    if (D.wait > 0) {
      D.wait -= dt;
      return;
    }
    if (D.t < 0.5) return;
    const job = D.queue.shift();
    if (job) {
      D.busy = true;
      if (job.type === 'off') this.hopOff(job.p, D.st, () => { D.busy = false; D.wait = 0.05; });
      else this.hopOn(job.p, D.st, () => { D.busy = false; D.wait = 0.05; });
      return;
    }
    if (D.phase !== 'ready') {
      if (this.delivered >= this.goal) {
        this.finish();
        this.dwell = null;
        return;
      }
      /* the next mission starts right here: the family hops on now */
      if ((!this.mission || this.mission.done) && !D.started) {
        D.started = true;
        this.startMission(D.st);
        const w = D.st.waiting.filter((p) => p.state === 'waiting');
        if (w.length) {
          for (const p of w) D.queue.push({ type: 'on', p });
          D.wait = 1.2;
          return;
        }
      }
      D.phase = 'ready';
      D.readyT = 0;
      audio.whistle(true);
      this.hud.toast('All aboard! Go go go!', '🚂');
    }
    D.readyT += dt;
    if (D.readyT > (this.little ? 1.0 : 0.9)) this.depart();
  }

  depart() {
    if (!this.dwell) return;
    const st = this.dwell.st;
    st.said = true;
    st.missed = true;
    this.dwell = null;
    this.throttle = 2;
    this.v = Math.max(this.v, 8); /* pull away with a jolt */
    this.legStart(); 
    this.hud.setThrottle(this.throttle);
    this.hud.hint(null);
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
    this.tween(p.obj, seat, 0.5, 5, () => {
      p.state = 'riding';
      p.obj.userData.rig.mood = 'ride';
      p.obj.rotation.set(0, 0, 0);
      p.obj.scale.setScalar(p.size || 1);
      const m = p.mission;
      if (m && ++m.boarded === m.members.length) this.missionBoarded(m);
      p.balloon.position.set(2.3 * (p.seat % 2 ? 1 : -1), 1.4, -0.6);
      this.riders.push(p);
      audio.hop();
      done();
    });
    audio.boing();
  }

  hopOff(p, st, done) {
    const pm = p.mission;
    if (pm && pm.type === 'space' && pm.rocket && st === pm.dest) {
      /* into the rocket's glass bubble */
      this.seatFree[p.seat] = true;
      this.riders = this.riders.filter((x) => x !== p);
      p.state = 'rocket';
      const seat = this.space.seatFor(p, pm);
      if (p.balloon) {
        const b = p.balloon;
        this.scene.attach(b);
        this.floaters = this.floaters || [];
        this.floaters.push({ o: b, t: 0 });
        p.balloon = null;
      }
      p.obj.userData.rig.mood = 'cheer';
      this.tween(p.obj, seat, 0.7, 7, () => {
        p.obj.scale.setScalar(p.spaceScale);
        p.obj.userData.rig.mood = 'wave';
        audio.hop();
        this.addCarrots(1);
        if (++pm.arrived === pm.members.length) this.space.launch(pm, st);
        done();
      });
      audio.boing();
      return;
    }
    this.seatFree[p.seat] = true;
    this.riders = this.riders.filter((x) => x !== p);
    p.state = 'leaving';
    const spot = new THREE.Object3D();
    if (p.parents) {
      /* straight to Mommy and Daddy */
      const a = p.parents[0].position, b = p.parents[1].position;
      spot.position.set((a.x + b.x) / 2 - 1.2, 1.3, (a.z + b.z) / 2);
    } else spot.position.set(7.4 + (this.r() - 0.5) * 2, 1.3, -14 + this.r() * 10);
    st.group.add(spot);
    p.balloon.position.set(0.75, 1.3, 0.25);
    this.tween(p.obj, spot, 0.5, 5, () => {
      p.obj.userData.rig.mood = 'cheer';
      p.obj.rotation.y = -Math.PI / 2;
      p.obj.scale.setScalar(p.size || 1);
      if (p.parents) {
        for (const o of p.parents) {
          o.userData.rig.mood = 'cheer';
          o.rotation.y = Math.PI; /* turn to hug the baby */
        }
        const hp = p.parents[0].getWorldPosition(new THREE.Vector3());
        this.fx.hearts(hp.x, hp.y + 3, hp.z, 24);
        setTimeout(() => this.fx.hearts(hp.x, hp.y + 3, hp.z, 16), 600);
        setTimeout(() => {
          for (const o of p.parents) this.fading.push({ o, t: 0 });
        }, 2600);
      }
      const m = p.mission;
      if (m && ++m.arrived === m.members.length) this.missionDone(m, p);
      else {
        this.addCarrots(2);
        this.fx.sparkle(p.obj.position.x, p.obj.position.y + 3, p.obj.position.z, 12);
        audio.hop();
      }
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
  /* The front of the engine crossed rows between prevS and prevS + ds. */
  checkHazards(prevS, ds) {
    if (this.cur.branch) return;
    const front = 7 - this.offsets[0];
    for (const row of this.rows) {
      if (row.passed) continue;
      const before = this.main.wrap(row.s - (prevS + front));
      if (before > ds) continue;
      row.passed = true;
      let hit = false;
      const air = this.jumpT !== null && this.jumpT !== undefined && this.jumpT < 1.3;
      for (const h of row.items) {
        if (h.state !== 'on') continue;
        if (Math.abs(this.latCur - h.lat) < 3.1) {
          if (this.little && air) {
            /* hopped right over it */
            const p = h.obj.position;
            this.fx.sparkle(p.x, p.y + 4, p.z, 18, { r: 1, g: 0.9, b: 0.4 }, 10);
            this.addCarrots(1);
            audio.tone(1046, { type: 'triangle', peak: 0.08, rel: 0.2 });
            if (this.t - (this.wheeT || -99) > 8) {
              this.wheeT = this.t;
              this.hud.toast('Wheee! Over it!', '🦘');
            }
            continue;
          }
          if (this.t < (this.safeT || 0)) continue; /* just bonked: a moment to recover */
          hit = true;
          this.hitHazard(h);
        }
      }
      if (!hit && row.items.some((h) => h.state === 'on' && !this.little)) {
        this.dodged++;
        this.dodgeRun++;
        if (this.dodgeRun % 5 === 0) {
          this.addCarrots(5);
          audio.fanfare();
          this.hud.toast(`${this.dodgeRun} dodges in a row! +5`, '⭐');
          speak(this.dodgeRun >= 10 ? 'Wow! Super driver!' : 'Great driving!');
        } else if (Math.abs(this.latCur - row.items[0].lat) < 6.5) {
          audio.tone(1320, { type: 'triangle', peak: 0.06, rel: 0.1 });
        }
      }
    }
  }

  hitHazard(h) {
    const p = h.obj.position;
    if (this.turboT > 0) {
      /* super speed smashes right through */
      h.state = 'fly';
      h.t = 0;
      h.vel = new THREE.Vector3((this.r() - 0.5) * 18, 22, 0).addScaledVector(this.locoFwd, 30);
      this.fx.confettiBurst(p.x, p.y + 2, p.z, 50, 10);
      this.fx.sparkle(p.x, p.y + 2, p.z, 30, { r: 1, g: 0.9, b: 0.3 }, 12);
      audio.pop();
      this.addCarrots(2);
      this.hud.toast('SMASH! Super speed!', '💥');
      this.shake = 0.5;
      return;
    }
    if (h.kind === 'mud') {
      this.slowT = 2.2;
      for (let i = 0; i < 10; i++) this.fx.puff(p.x + (this.r() - 0.5) * 4, p.y + 1, p.z + (this.r() - 0.5) * 4, { vy: 6, big: 0.8, color: { r: 0.45, g: 0.3, b: 0.15 } });
      audio.boing();
      this.hud.toast('Splash! Muddy!', '💦');
      speak('Splash! Muddy wheels!');
      this.shake = 0.35;
      return;
    }
    this.bonks++;
    this.dodgeRun = 0;
    this.safeT = this.t + 1.4;
    this.v *= 0.35;
    this.slowT = 1.6;
    this.shake = 1;
    h.state = 'fly';
    h.t = 0;
    h.vel = new THREE.Vector3(0, 16, 0).addScaledVector(this.locoFwd, 14).add(new THREE.Vector3((this.r() - 0.5) * 16, 0, (this.r() - 0.5) * 16));
    if (h.alert) h.alert.visible = false;
    audio.oops();
    audio.boing();
    if (h.animal) audio.animal(h.obj.userData.rig.sound);
    this.fx.sparkle(p.x, p.y + 3, p.z, 30, { r: 1, g: 1, b: 0.6 }, 10);
    for (let i = 0; i < 6; i++) this.fx.puff(p.x, p.y + 1, p.z, { vy: 5, big: 0.9 });
    const dr = this.train.driver.userData.rig;
    dr.mood = 'cheer';
    if (this.little) {
      this.hud.toast('Bonk! Oopsie!', '🙈');
      speak('Bonk! Oopsie!');
      return;
    }
    this.addCarrots(-3);
    this.hearts--;
    this.hud.setHearts(this.hearts, this.maxHearts);
    if (this.hearts <= 0) {
      this.fail();
      return;
    }
    this.hud.toast(this.hearts === 1 ? 'Bonk! Last heart, be careful!' : 'Bonk! Watch out!', '💥');
    speak(this.hearts === 1 ? 'Bonk! Last heart! Be careful!' : 'Bonk! Watch out!');
  }

  updateHazards(dt) {
    let warn = null, tootPrompt = false;
    const look = Math.max(95, Math.abs(this.v) * 4.6);
    /* the satellite scout snaps a new picture every few seconds */
    this.scanT -= dt;
    if (this.scanT <= 0 && this.state === 'play') {
      this.scanT = 3;
      this.hud.scoutSnap();
      for (const row of this.rows) if (this.aheadMain(row.s) < 460) row.seen = true;
    }
    for (const row of this.rows) {
      const d = this.aheadMain(row.s);
      const behind = this.main.L - d;
      /* gone by (or skipped on a rainbow path): tidy it away */
      if (behind < 400 && behind > 0) row.passed = true;
      if (row.passed && behind > 90) {
        for (const h of row.items) this.dropObj(h);
        row.dead = true;
        continue;
      }
      for (const h of row.items) {
        h.t += dt;
        if (h.state === 'on') {
          if (h.animal) {
            const walking = !!h.moving;
            animateAnimal(h.obj, dt, walking);
            if (h.moving && d < 420) {
              /* wander from track to track (pausing on each) */
              const w = Math.sin(h.t * h.speed + h.phase);
              h.lat = clamp(w * 1.25, -1, 1) * LANE_W;
              h.lane = clamp(Math.round(1 - h.lat / LANE_W), 0, 2);
              this.placeHazard(h);
              const o = this.main.at(row.s, _o);
              h.obj.rotation.y = Math.atan2(o.tz, -o.tx) * (Math.cos(h.t * h.speed + h.phase) > 0 ? 1 : -1);
            }
            const show = d < 260 && !row.passed;
            if (h.alert) {
              h.alert.visible = show;
              if (show) h.alert.position.set(h.obj.position.x, h.obj.position.y + 7 + Math.sin(this.t * 5) * 0.4, h.obj.position.z);
            }
            if (show && d < 200) tootPrompt = true;
          }
        } else if (h.state === 'fly') {
          h.vel.y -= 40 * dt;
          h.obj.position.addScaledVector(h.vel, dt);
          h.obj.rotation.x += dt * 6;
          h.obj.rotation.z += dt * 4;
          if (h.t > 1.6) {
            h.state = 'gone';
            h.obj.visible = false;
          }
        } else if (h.state === 'leaving') {
          const k = Math.min(1, h.t / 1.2);
          const o = this.main.at(row.s, _o);
          const off = (2 + 26 * k) * h.side;
          h.obj.position.set(h.from.x + o.tz * off, lerp(h.from.y, this.world.groundAt(h.from.x + o.tz * off, h.from.z - o.tx * off), k) + Math.sin(k * Math.PI) * 5, h.from.z - o.tx * off);
          h.obj.rotation.y = Math.atan2(o.tz * h.side, -o.tx * h.side);
          animateAnimal(h.obj, dt, true);
          if (k >= 1) h.state = 'gone';
        }
      }
      /* warn about the nearest thing in our track */
      if (!row.passed && d < look && d > 12 && !warn) {
        const blocking = row.items.filter((h) => h.state === 'on' && h.lane === this.lane);
        if (blocking.length) warn = { row, h: blocking[0], d };
      }
    }
    if (this.rows.some((r) => r.dead)) this.rows = this.rows.filter((r) => !r.dead);
    /* a herd on every track: only the whistle will do */
    let herd = false;
    for (const row of this.rows) {
      if (!row.herd || row.passed || !row.items.some((h) => h.state === 'on')) continue;
      const d = this.aheadMain(row.s);
      if (d < 230) {
        herd = true;
        if (!row.warned && this.state === 'play') {
          row.warned = true;
          speak('Animals on every track! Toot toot!');
          this.hud.toast('Toot the whistle!', '📯');
          audio.satBeeps();
        }
      }
    }
    /* little engineers: jump when something is just ahead */
    let hj = false;
    if (this.little && this.state === 'play' && !this.dwell) {
      for (const row of this.rows) {
        if (row.passed) continue;
        const d = this.aheadMain(row.s);
        if (d > 8 && d < 50) {
          hj = true;
          if (!row.warned && this.t - (this.jumpSaidT || -99) > 7) {
            row.warned = true;
            this.jumpSaidT = this.t;
            speak('Jump! Press the button!');
          }
        }
      }
    }
    this.hazJump = hj;
    this.tootPrompt = tootPrompt || herd;
    let dodge = null;
    if (warn && this.state === 'play' && !this.dwell) {
      const taken = new Set(warn.row.items.filter((h) => h.state === 'on').map((h) => h.lane));
      const free = [0, 1, 2].filter((l) => !taken.has(l)).sort((a, b) => Math.abs(a - this.lane) - Math.abs(b - this.lane));
      const to = free.length ? free[0] : this.lane;
      dodge = to < this.lane ? 'left' : to > this.lane ? 'right' : null;
      if (!warn.row.warned && dodge) {
        warn.row.warned = true;
        const h = warn.h;
        const what = h.animal ? `A ${h.kind}` : HAZARD_INFO[h.kind].say;
        if (h.animal && h.moving) speak(`${what} is walking on the tracks! Watch out!`);
        else speak(`${what} ahead! Go ${dodge}!`);
        audio.satBeeps();
      }
    }
    this.dodgePrompt = dodge;
  }

  /* the journey bar: how close we are to where we're going */
  updateTrip() {
    const m = this.mission;
    if (!m || m.done || this.dwell || this.state !== 'play') {
      this.hud.trip(null);
      return;
    }
    if (!this.legTo || this.legTo !== (m.boarded < m.members.length ? m.from : m.dest)) this.legStart();
    const left = this.aheadMain(this.legTo.stopS);
    this.hud.trip(this.legK(), this.legTo.place.icon);
    if (!this.almostSaid && left < 420 && this.legLen > 600) {
      this.almostSaid = true;
      speak(m.boarded < m.members.length ? 'Almost there! Hold on, we are coming!' : 'Almost there! Keep going!');
    }
  }

  /* Speed you can feel: thin wind streaks rushing past the edges of the
     view (stronger at full speed, wild in super speed), and dust kicked
     up by the wheels. */
  setupStreaks() {
    const N = 70;
    this.streaks = [];
    const pos = new Float32Array(N * 6), col = new Float32Array(N * 6);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const rr = 0.42 + Math.random() * 0.5;
      this.streaks.push({ ax: Math.cos(a) * rr * 1.6, ay: Math.sin(a) * rr * 0.9, z: -8 - Math.random() * 70, len: 0.6 + Math.random() * 0.8 });
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.streakMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.streakObj = new THREE.LineSegments(g, this.streakMat);
    this.streakObj.frustumCulled = false;
    this.streakObj.renderOrder = 5;
    this.scene.add(this.streakObj);
    this.dustT = 0;
  }

  updateStreaks(dt) {
    const sp = Math.max(0, this.v);
    const turbo = this.turboT > 0;
    const k = this.camMode === 3 ? 0 : clamp((sp - 17) / 14, 0, 1) * 0.5 + (turbo ? 0.5 : 0);
    this.streakMat.opacity = damp(this.streakMat.opacity, k, 4, dt);
    const O = this.streakObj;
    O.visible = this.streakMat.opacity > 0.01;
    if (O.visible) {
      O.position.copy(this.cam.position);
      O.quaternion.copy(this.cam.quaternion);
      const P = O.geometry.attributes.position.array, C = O.geometry.attributes.color.array;
      const run = sp * 2.2 + 25;
      for (let i = 0; i < this.streaks.length; i++) {
        const st = this.streaks[i];
        st.z += run * dt;
        if (st.z > -4) st.z = -60 - Math.random() * 25;
        const z0 = st.z, z1 = st.z - st.len * (4 + sp * 0.35);
        P.set([st.ax * -z0, st.ay * -z0, z0, st.ax * -z1, st.ay * -z1, z1], i * 6);
        const c = turbo ? [1, 0.85 + 0.15 * Math.sin(i), 0.6] : [1, 1, 1];
        C.set([...c, 0, 0, 0], i * 6);
      }
      O.geometry.attributes.position.needsUpdate = true;
      O.geometry.attributes.color.needsUpdate = true;
    }
  }

  /* ---------- Florida: the rocket launch ---------- */
  updateRocket(dt) {
    const R = this.rocket;
    if (!R) return;
    const d = this.aheadMain(R.s);
    const U = R.g.userData;
    R.t += dt;
    if (R.state === 'wait') {
      if (this.state === 'play' && d < 520 && d > 120) {
        R.state = 'count';
        R.t = 0;
        speak('Rocket launch! Five! Four! Three! Two! One! Blast off!');
        this.hud.toast('Rocket launch! Look!', '🚀');
      }
    } else if (R.state === 'count') {
      const n = 5 - Math.floor(R.t * 0.95);
      if (n !== R.shown && n >= 1) {
        R.shown = n;
        this.hud.countdown(String(n));
        audio.tone(660, { type: 'square', peak: 0.08, rel: 0.15 });
      }
      if (R.t > 5.3) {
        R.state = 'fly';
        R.t = 0;
        R.vy = 0;
        U.flame.visible = true;
        this.hud.countdown('BLAST OFF! 🚀');
        audio.whoosh();
        audio.firework();
        this.shake = 0.8;
        this.addCarrots(5);
        for (const p of this.riders) if (p.obj.userData.rig) p.obj.userData.rig.mood = 'cheer';
      }
    } else if (R.state === 'fly') {
      R.vy += dt * (6 + R.t * 6);
      U.rocket.position.y += R.vy * dt;
      U.rocket.rotation.z = Math.min(0.5, R.t * 0.02);
      U.flame.scale.set(1 + Math.sin(this.t * 40) * 0.12, 1 + Math.sin(this.t * 33) * 0.2 + Math.min(1.5, R.t * 0.1), 1);
      U.light.intensity = 300000;
      const wp = U.rocket.getWorldPosition(_v3);
      R.smoke = (R.smoke || 0) - dt;
      if (R.smoke <= 0) {
        R.smoke = 0.05;
        this.fx.puff(wp.x + (this.r() - 0.5) * 6, wp.y - 6, wp.z + (this.r() - 0.5) * 6, { vy: -4, vx: (this.r() - 0.5) * 20, vz: (this.r() - 0.5) * 20, big: 3 + Math.min(3, R.t * 0.4) });
      }
      if (R.t < 3 && this.r() < 0.3) audio.chuff(0.4);
      if (R.t > 26) {
        R.state = 'gone';
        U.rocket.visible = false;
        U.light.intensity = 0;
      }
    } else if (R.state === 'gone') {
      if (d > 900 && this.main.L - d > 700) {
        /* a new rocket for next time round */
        R.state = 'wait';
        R.shown = 0;
        U.rocket.position.y = 3;
        U.rocket.rotation.z = 0;
        U.rocket.visible = true;
        U.flame.visible = false;
      }
    }
  }

  updateCarrots(dt) {
    const F = this.carrotField;
    const fx = this.front;
    for (const c of F.items) {
      if (!c.on) continue;
      const dx = c.x - fx.x, dz = c.z - fx.z, dy = c.y - (fx.y + 2);
      if (dx * dx + dz * dz < 12 && Math.abs(dy) < (this.little ? 3.4 : 8)) {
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
    /* "jump!" when high carrots are just ahead */
    let jp = false;
    if (this.little && this.state === 'play' && !this.dwell) {
      for (const c of F.items) {
        if (!c.on || !c.high) continue;
        const d = this.aheadMain(c.s);
        if (d > 14 && d < 60) {
          jp = true;
          if (this.jumpSaidG !== c.group && this.t - (this.jumpSaidT || -99) > 14) {
            this.jumpSaidG = c.group;
            this.jumpSaidT = this.t;
            speak('Jump! Press the button!');
          }
          break;
        }
      }
    }
    this.jumpPrompt = jp || this.hazJump;
    /* tidy away carrots we have grabbed or gone past */
    this.pruneT = (this.pruneT || 0) - dt;
    if (this.pruneT <= 0) {
      this.pruneT = 1;
      F.items = F.items.filter((c) => !c.temp || (c.on && this.aheadMain(c.s) < this.main.L - 40));
    }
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
    for (const f of this.families) {
      const d = f.g.position.distanceTo(this.locoPos);
      f.g.visible = d < 200;
      if (!f.g.visible) continue;
      const ahead = this.aheadMain(f.s);
      if (!f.said && ahead < 150 && ahead > 40 && this.state === 'play') {
        f.said = true;
        speak(`Look! A ${f.kind} family! Press the button to say hi!`);
      }
      if (ahead > 600 && this.main.L - ahead > 200) f.said = false;
      f.members.forEach((m, k) => {
        const rig = m.userData.rig;
        if (rig) rig.mood = d < 90 ? (f.jumpT >= 0 ? 'cheer' : 'wave') : 'look';
        animateRig(m, dt);
        if (f.jumpT >= 0) {
          const tt = (f.jumpT - k * 0.12) / 0.6;
          m.position.y = tt > 0 && tt < 1 ? Math.sin(tt * Math.PI) * (k >= 2 ? 2.2 : 1.4) : 0;
        }
      });
      if (f.jumpT >= 0) {
        f.jumpT += dt;
        if (f.jumpT > 1.6) f.jumpT = -1;
      }
    }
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
    this.fading = (this.fading || []).filter((f) => {
      f.t += dt;
      const k = f.t / 0.7;
      f.o.position.y += dt * 2;
      f.o.scale.setScalar(Math.max(0.001, (f.s0 || (f.s0 = f.o.scale.x)) * (1 - k)));
      if (k >= 1) {
        f.o.parent && f.o.parent.remove(f.o);
        return false;
      }
      return true;
    });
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
    /* characters are lots of little parts: past ~170 m they're a few pixels */
    const c2 = 170 * 170;
    const visC = (o) => o.getWorldPosition(_v3).distanceToSquared(c) < c2;
    for (const cr of this.critters) cr.obj.visible = visC(cr.obj);
    /* trees, grass and flowers: whole map squares past the fog are skipped */
    if (!this.chunks) {
      this.chunks = [];
      this.scene.traverse((o) => { if (o.userData.chunk) this.chunks.push(o); });
    }
    const cf = (this.camMode === 3 || (this.space && this.space.active) ? 640 : this.app.renderer.userData.quality === 'low' ? 380 : 480);
    for (const ch of this.chunks) {
      const bs = ch.boundingSphere;
      ch.visible = bs.center.distanceTo(c) - bs.radius < cf;
    }
    for (const p of this.passengers) if (p.state !== 'riding' && p.state !== 'rocket') p.obj.visible = (this.space && this.space.active) || visC(p.obj);
    for (const row of this.rows) {
      const d = this.aheadMain(row.s), far2 = d < 600 || this.main.L - d < 120;
      for (const h of row.items) if (h.state === 'on' || h.state === 'leaving') h.obj.visible = far2 && vis(h.obj);
    }
  }

  /* ---------- camera ---------- */
  updateCamera(dt) {
    const SP = this.space.active && this.space.pose;
    if (SP) {
      /* the space trip flies the camera itself */
      this.camPos.copy(SP.pos);
      this.camLook.copy(SP.look);
      this.cam.position.copy(SP.pos);
      if (this.shake > 0) {
        this.shake = Math.max(0, this.shake - dt * 2.2);
        const k = this.shake * this.shake * 0.9;
        this.cam.position.x += (Math.random() - 0.5) * k;
        this.cam.position.y += (Math.random() - 0.5) * k;
      }
      this.cam.up.copy(SP.up);
      this.cam.lookAt(SP.look);
      this.fov = SP.fov;
      if (this.cam.near !== 2) this.cam.near = 2;
      if (Math.abs(this.cam.fov - SP.fov) > 0.01 || this.cam.near !== 2) {
        this.cam.fov = SP.fov;
        this.cam.updateProjectionMatrix();
      }
      return;
    }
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
    } else if (this.camMode === 4) {
      /* the driver's seat: just above the back of the boiler, looking down the line */
      const loco = this.train.vehicles[0];
      /* the driver leans out of the cab window, beside the boiler */
      loco.localToWorld(want.set(-2.2, 7.2, -0.4));
      look.copy(want).addScaledVector(F, 70).addScaledVector(right, 1.6);
      look.y -= 7;
      lam = 30;
    } else if (this.camMode === 2) {
      want.copy(L).addScaledVector(right, -26).addScaledVector(F, 10);
      want.y += 5;
      look.copy(this.midPos);
      look.y += 3;
    } else {
      /* behind and above, looking down the tracks so you can see what's coming */
      const centre = _v4.copy(L).addScaledVector(right, -this.latCur * 0.55);
      /* a phone held upright: higher and steeper, so the tall screen is
         mostly track instead of sky */
      const tall = this.cam.aspect < 1 ? 1 : 0;
      want.copy(centre).addScaledVector(F, -(30 + sp * 0.45) - tall * 4);
      want.y += 17 + sp * 0.16 + tall * (20 + sp * 0.25);
      look.copy(centre).addScaledVector(F, 28 + sp * 1.0 - tall * (6 + sp * 0.3));
      look.y += 1.5;
      const sk = this.skyWatch && this.skyWatch.lookAt();
      if (sk) {
        /* glance up at the satellite going over */
        _v3.copy(sk);
        _v3.y = Math.min(_v3.y, L.y + 60);
        look.lerp(_v3, 0.3);
      }
      const R = this.rocket;
      if (R && (R.state === 'count' || (R.state === 'fly' && R.t < 9))) {
        /* glance at the launch, but keep the tracks in view */
        const rp = R.g.userData.rocket.getWorldPosition(_v3);
        rp.y = Math.min(rp.y + 30, L.y + 70);
        look.lerp(rp, 0.22);
      }
    }
    if (this.state === 'intro') {
      const k = easeInOut(clamp((this.introT - 0.6) / 3.4, 0, 1));
      const top = _v4.copy(L);
      top.y += 1300;
      top.addScaledVector(F, -60);
      this.camPos.lerpVectors(top, want, k);
      this.camLook.copy(look);
    } else if (this.camSnap) {
      this.camSnap = false;
      this.camPos.copy(want);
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
    const nearP = this.camMode === 4 && !this.dwell && this.state === 'play' ? 0.35 : 2;
    if (this.cam.near !== nearP) {
      this.cam.near = nearP;
      this.cam.updateProjectionMatrix();
    }
    this.cam.position.copy(this.camPos);
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2.2);
      const k = this.shake * this.shake * 0.9;
      this.cam.position.x += (Math.random() - 0.5) * k;
      this.cam.position.y += (Math.random() - 0.5) * k;
      this.cam.position.z += (Math.random() - 0.5) * k;
    }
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
    speak('Hooray! Every mission complete! You are a super train driver!');
    this.hud.toast('You did it!', '🏆');
  }

  fail() {
    this.state = 'finish';
    this.failed = true;
    this.finishT = 0;
    this.hud.hint(null);
    audio.oops();
    speak('Oh no! Out of hearts! Let’s try again!');
    this.hud.toast('Out of hearts!', '💔');
  }

  updateFinish(dt) {
    this.finishT += dt;
    if (this.failed) {
      if (this.finishT > 3.2 && this.state === 'finish') {
        this.state = 'results';
        this.app.results(this, { fail: true, stars: 0, carrots: 0, carrotsGot: this.carrotsGot, time: this.time, par: 0, bonks: this.bonks, delivered: this.delivered });
      }
      return;
    }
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
      const par = L.par * 1.35 * (this.hard ? 0.85 : 1) * (this.little ? 1.4 : 1);
      const stars = 1 + (this.carrotsGot >= L.carrotGoal ? 1 : 0) + (this.bonks <= (this.little ? 99 : 3) ? 1 : 0);
      const S = this.save;
      const prev = S.stars[L.id] || 0;
      S.stars[L.id] = Math.max(prev, stars);
      S.carrots += this.carrots;
      if (!S.best[L.id] || this.time < S.best[L.id]) S.best[L.id] = Math.round(this.time);
      if (!S.postcards.includes(L.id)) S.postcards.push(L.id);
      save();
      this.app.results(this, { stars, carrots: this.carrots, carrotsGot: this.carrotsGot, time: this.time, par, newBest: stars > prev, bonks: this.bonks, dodged: this.dodged });
    }
  }

  dispose() {
    this.unsub && this.unsub();
    this.satEvent.dispose();
    this.skyWatch.dispose();
    this.space.dispose();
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

const _o = {};
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3();

const $satAlt = () => document.getElementById('satAlt');
