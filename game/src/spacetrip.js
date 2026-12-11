import * as THREE from 'three';
import { audio, speak, speakClipSlice, preloadSpeech } from './audio.js';
import { addPhoto } from './album.js';
import { $ } from './ui.js';
import { toy, mesh, canvas, canvasTexture, easeInOut, clamp, damp, lerp } from './util.js';
import { makeFamilyMember, animateRig } from './characters.js';

/* Space missions. A family rides the train to a little bubble rocket
   waiting behind the station, climbs into its glass dome and blasts off.
   Up in space the screen becomes the rocket's round window looking down at
   the real satellite photo of the place, and the family takes pictures of
   their friends far below (and of the train!): steer the circle over them
   and press the button. Then a parachute brings everyone home.

   The game keeps the train parked at the station (its dwell waits for us)
   and asks pose() for the camera while a trip is on. */

const KINDS = ['bunny', 'turtle', 'giraffe'];
const FACE = { bunny: '🐰', turtle: '🐢', giraffe: '🦒' };
const ALT = 380; /* metres above the ground in "space" */
const PAD = new THREE.Vector3(30, 0, -3); /* rocket pad, station space */

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _o = {};

export const ROCKET_CLIP = 'Rocket launch! Five! Four! Three! Two! One! Blast off!';

/* Exact word slice boundaries inside the recorded ElevenLabs clip so every
   spoken number lands on the exact same frame as the on-screen number, chime,
   and pre-ignition buildup. */
export const ROCKET_COUNTDOWN = [
  { at: 0.00, label: null, off: 0.04, dur: 0.80, note: null, fallback: 'Rocket launch!' },
  { at: 1.00, label: '5', off: 0.88, dur: 0.44, note: 5, fallback: 'Five!' },
  { at: 1.80, label: '4', off: 1.34, dur: 0.36, note: 4, fallback: 'Four!' },
  { at: 2.60, label: '3', off: 1.71, dur: 0.30, note: 3, fallback: 'Three!' },
  { at: 3.40, label: '2', off: 2.01, dur: 0.295, note: 2, fallback: 'Two!' },
  { at: 4.20, label: '1', off: 2.305, dur: 0.30, note: 1, fallback: 'One!' },
  { at: 5.00, label: 'BLAST OFF! 🚀', off: 2.605, dur: 0.72, note: 0, fallback: 'Blast off!' },
];

export const SPACE_LINES = [
  'All aboard! Next stop, the rocket!',
  'Rocket launch! Five! Four! Three! Two! One! Blast off!',
  'We are in space! Put our friends in the circle and press the button!',
  'We are in space! Press the button to take a picture!',
  'Look! Our friends are waving at us!',
  'Look! There is our train!',
  'Click! Got it!',
  "Whoops! Let's go around again!",
  'Time to go home! Here comes the parachute!',
  'Welcome home, space explorers! Mission complete!',
  ...KINDS.map((k) => `Space mission! The ${k} family wants to go to space!`),
];

export class SpaceTrip {
  constructor(game) {
    this.g = game;
    this.active = false;
    this.pose = null;
    this.focus = new THREE.Vector3();
    this.el = $('space');
    const tap = (id, a) => {
      const b = $(id);
      if (b) b.onpointerdown = (e) => { e.preventDefault(); game.onAction(a); };
    };
    tap('spSnap', 'ok');
    tap('spL', 'left');
    tap('spR', 'right');
  }

  /* a new space mission: put a rocket behind the destination station */
  prepare(m) {
    const st = m.dest;
    if (!st.rocket) {
      st.rocket = makeBubbleRocket();
      st.rocket.position.copy(PAD);
      st.group.add(st.rocket);
    }
    m.rocket = st.rocket;
    const U = m.rocket.userData;
    U.ship.position.set(0, 0, 0);
    U.ship.rotation.set(0, 0, 0);
    U.ship.visible = true;
    U.flame.visible = false;
    U.chute.visible = false;
    m.rocket.visible = true;
    preloadSpeech([ROCKET_CLIP]);
  }

  /* where a passenger sits inside the glass dome */
  seatFor(p, m) {
    const U = m.rocket.userData;
    const n = m.members.length;
    const k = m.members.indexOf(p);
    const s = new THREE.Object3D();
    const a = (k / n) * Math.PI * 2 + 0.6;
    s.position.set(Math.cos(a) * 0.85, U.seatY, Math.sin(a) * 0.85);
    s.rotation.y = Math.PI / 2 - a + Math.PI; /* face outwards */
    U.ship.add(s);
    p.spaceScale = (p.kind === 'giraffe' ? 0.36 : 0.5) * (p.size || 1);
    return s;
  }

  /* everyone is in the dome: count down and go */
  launch(m, st) {
    const g = this.g;
    this.active = true;
    this.m = m;
    this.st = st;
    this.phase = 'count';
    this.t = 0;
    this.cueIdx = 0;
    this.snaps = 0;
    this.camFrom = { pos: g.camPos.clone(), look: g.camLook.clone() };
    this.pose = { pos: g.camPos.clone(), look: g.camLook.clone(), up: new THREE.Vector3(0, 1, 0), fov: g.fov || 56 };
    g.hud.toast('Rocket launch! Count along!', '🚀');
    document.body.classList.add('inspace');
    for (const p of m.members) if (p.obj.userData.rig) p.obj.userData.rig.mood = 'wave';
    this.targets = [];
    setTimeout(() => { if (this.active && this.phase !== 'orbit') this.buildTargets(); }, 400);
  }

  /* The friends' picnics are made during the countdown and their shaders
     and pictures prepared then, so the jump into orbit doesn't stall. */
  buildTargets() {
    const g = this.g;
    const m = this.m;
    const st = this.st;
    const main = g.main;
    const others = KINDS.filter((k) => k !== m.kind);
    this.targets = [];
    const add = (ds, lat, kind) => {
      const s = main.wrap(st.stopS + ds);
      const t = this.frame(s, lat, new THREE.Vector3());
      this.targets.push(makeTarget(g, t, kind, this.dirAt(s, new THREE.Vector3()), 3 + this.targets.length * 7));
      this.targets[this.targets.length - 1].s = ds;
      this.targets[this.targets.length - 1].lat = lat;
    };
    add(470, 46, others[0]);
    add(250, -46, others[1]);
    /* and our own train, parked at the station */
    const tr = makeTarget(g, g.midPos.clone(), 'train', this.dirAt(st.stopS, new THREE.Vector3()));
    tr.s = 0;
    tr.lat = 0;
    this.targets.push(tr);
    const R = g.app.renderer;
    for (const T of this.targets) {
      T.group.traverse((o) => {
        const mt = o.material;
        if (mt && mt.map && R.initTexture) R.initTexture(mt.map);
      });
      try {
        if (R.compileAsync) R.compileAsync(T.group, g.cam, g.scene).catch(() => {});
      } catch (e) { /* */ }
    }
  }

  rocketWorld(out) {
    return this.m.rocket.userData.ship.getWorldPosition(out);
  }

  update(dt) {
    if (!this.active) return;
    const g = this.g;
    this.t += dt;
    const m = this.m;
    const U = m.rocket.userData;
    for (const p of m.members) animateRig(p.obj, dt);
    const P = this.pose;
    if (this.phase === 'count') {
      const r = this.rocketWorld(_a);
      /* turn to look at the rocket */
      const k = easeInOut(clamp(this.t / 1.8, 0, 1));
      _b.copy(r).y += 7;
      P.look.lerpVectors(this.camFrom.look, _b, k);
      /* step back so the whole rocket fits */
      _b.copy(this.camFrom.pos).sub(r).setY(0).normalize().multiplyScalar(42).add(r);
      _b.y = r.y + 16;
      P.pos.lerpVectors(this.camFrom.pos, _b, k);

      /* Excited pre-ignition rumble & steam buildup during 3-2-1 */
      if (this.t > 2.6) {
        const excit = clamp((this.t - 2.6) / 2.4, 0, 1);
        U.ship.position.x = Math.sin(this.t * 48) * 0.12 * excit;
        U.ship.position.z = Math.cos(this.t * 43) * 0.12 * excit;
        this.puffT = (this.puffT || 0) - dt;
        if (this.puffT <= 0) {
          this.puffT = lerp(0.18, 0.06, excit);
          g.fx.puff(r.x + (Math.random() - 0.5) * 3, r.y + 0.6, r.z + (Math.random() - 0.5) * 3, { vy: 1, vx: (Math.random() - 0.5) * 10, vz: (Math.random() - 0.5) * 10, big: 0.9 + excit * 0.7 });
        }
        if (Math.random() < excit * 0.45) g.fx.sparkle(r.x, r.y + 1.2, r.z, 2, { r: 1, g: 0.85, b: 0.35 }, 4);
      }

      /* Fire each synchronized voice + visual + musical chime cue on time */
      while (this.cueIdx < ROCKET_COUNTDOWN.length && this.t >= ROCKET_COUNTDOWN[this.cueIdx].at) {
        const cue = ROCKET_COUNTDOWN[this.cueIdx++];
        speakClipSlice(ROCKET_CLIP, cue.off, cue.dur, cue.fallback);
        if (cue.note !== null) audio.countdownNote(cue.note);
        if (cue.label) g.hud.countdown(cue.label, cue.note === 0);
        if (cue.note === 0) {
          U.ship.position.x = 0;
          U.ship.position.z = 0;
          this.phase = 'launch';
          this.t = 0;
          this.vy = 0;
          U.flame.visible = true;
          audio.whoosh();
          audio.firework();
          g.fx.confettiBurst(r.x, r.y + 3, r.z, 70, 14);
          g.shake = 0.7;
          this.launchCam = P.pos.clone();
          break;
        }
      }
      return;
    }
    if (this.phase === 'launch') {
      this.vy += dt * (8 + this.t * 14);
      U.ship.position.y += this.vy * dt;
      U.ship.rotation.y += dt * 0.8;
      U.flame.scale.set(1 + Math.sin(g.t * 40) * 0.15, 1 + Math.sin(g.t * 33) * 0.25 + Math.min(1.2, this.t * 0.4), 1);
      const r = this.rocketWorld(_a);
      this.puffT = (this.puffT || 0) - dt;
      if (this.puffT <= 0 && this.t < 2.2) {
        this.puffT = 0.07;
        g.fx.puff(r.x + (Math.random() - 0.5) * 3, r.y - 2, r.z + (Math.random() - 0.5) * 3, { vy: -2, vx: (Math.random() - 0.5) * 14, vz: (Math.random() - 0.5) * 14, big: 1.6 });
      }
      if (Math.random() < 0.5) g.fx.sparkle(r.x, r.y - 3, r.z, 2, { r: 1, g: 0.75, b: 0.3 }, 4);
      P.look.copy(r).y += 4;
      P.pos.copy(this.launchCam);
      P.pos.y += Math.max(0, r.y - this.launchCam.y - 10) * 0.75;
      if (this.t > 4.2) this.toSpace();
      return;
    }
    if (this.phase === 'orbit') return this.updateOrbit(dt);
    if (this.phase === 'down') {
      /* floating down under a striped parachute */
      const k = clamp(this.t / 7, 0, 1);
      const h = lerp(140, 0, 1 - Math.pow(1 - k, 1.6));
      U.ship.position.y = h;
      U.ship.rotation.z = Math.sin(this.t * 1.6) * 0.08 * (1 - k);
      U.chute.rotation.y += dt * 0.4;
      const r = this.rocketWorld(_a);
      P.look.copy(r).y += 8;
      _b.copy(this.landCam);
      P.pos.lerp(_b, 1 - Math.exp(-3 * dt));
      if (k >= 1) {
        this.phase = 'out';
        this.t = 0;
        U.chute.visible = false;
        audio.boing();
        g.fx.confettiBurst(r.x, r.y + 6, r.z, 120, 14);
        g.fx.sparkle(r.x, r.y + 4, r.z, 40);
        this.hopOut();
      }
      return;
    }
    if (this.phase === 'out') {
      const r = this.rocketWorld(_a);
      _b.copy(r);
      _b.y += 4;
      P.look.lerp(_b, 1 - Math.exp(-2 * dt));
      if (this.t > 1.2 && this.outDone) this.end();
    }
  }

  /* ---------- in space ---------- */
  toSpace() {
    const g = this.g;
    const m = this.m;
    this.flash();
    m.rocket.userData.ship.visible = false;
    m.rocket.userData.flame.visible = false;
    this.phase = 'orbit';
    this.t = 0;
    /* fly back along the line towards the train, friends on the way */
    if (!this.targets || !this.targets.length) this.buildTargets();
    for (const T of this.targets) g.scene.add(T.group);
    this.ti = 0;
    this.ds = 640; /* camera position along the line, relative to the station */
    this.lat = 0;
    this.latWant = 0;
    this.inT = 0;
    this.saidLook = -1;
    this.introT = 0;
    const fog = g.scene.fog;
    if (fog) {
      this.fogWas = fog.density;
      fog.density *= 0.3;
    }
    this.el.classList.add('on');
    this.el.classList.toggle('little', g.little);
    this.renderChecklist();
    audio.satBeeps();
    speak(g.little ? 'We are in space! Press the button to take a picture!' : 'We are in space! Put our friends in the circle and press the button!');
    $('spFaces').textContent = m.members.map((p) => FACE[p.kind] || '🐰').join('');
  }

  /* point on the ground: along the line at s, lat metres to the side */
  frame(s, lat, out) {
    const o = this.g.main.at(s, _o);
    const d = this.dirAt(s, _b);
    const right = _a.set(-d.z, 0, d.x);
    out.set(o.x, 0, o.z).addScaledVector(right, lat);
    out.y = this.g.world.groundAt(out.x, out.z);
    return out;
  }

  /* the way the camera travels at s: backwards along the line */
  dirAt(s, out) {
    const o = this.g.main.at(s, {});
    return out.set(-o.tx, 0, -o.tz).normalize();
  }

  updateOrbit(dt) {
    const g = this.g;
    const P = this.pose;
    const T = this.targets[this.ti];
    for (const t of this.targets) animateTarget(t, g.t, dt);
    /* glide, slower while a friend is near the circle */
    const near = T ? Math.abs(this.ds - T.s) : 999;
    const speed = near < 70 ? (g.little ? 9 : 16) : 34;
    this.introT += dt;
    if (this.introT > 2.2) this.ds -= speed * dt;
    if (g.little && T) this.latWant = T.lat !== undefined ? T.lat : T.latP;
    this.lat = damp(this.lat, this.latWant, 4, dt);
    const s = g.main.wrap(this.st.stopS + this.ds);
    const F = this.frame(s, this.lat, this.focus);
    const D = this.dirAt(s, _b);
    /* come down from very high, then hover */
    const alt = lerp(1300, ALT, easeInOut(clamp(this.introT / 2.2, 0, 1)));
    _a.copy(F).addScaledVector(D, -alt * 0.28);
    _a.y += alt;
    P.pos.lerp(_a, this.introT < 0.1 ? 1 : 1 - Math.exp(-5 * dt));
    P.look.lerp(F, this.introT < 0.1 ? 1 : 1 - Math.exp(-6 * dt));
    P.up.set(0, 1, 0);
    P.fov = 42;
    if (!T) return;
    /* is the friend inside the circle? */
    const d = Math.hypot(T.pos.x - F.x, T.pos.z - F.z);
    const R = g.little ? 46 : 30;
    const inside = d < R;
    this.inside = inside;
    this.el.classList.toggle('lock', inside);
    if (this.saidLook !== this.ti && near < 190) {
      this.saidLook = this.ti;
      speak(T.kind === 'train' ? 'Look! There is our train!' : 'Look! Our friends are waving at us!');
    }
    if (inside) {
      this.inT += dt;
      if (g.little && this.inT > 1.6) this.snap();
    } else this.inT = 0;
    /* flew past without a picture: round the Earth and try again */
    if (this.ds < T.s - 80) {
      speak("Whoops! Let's go around again!");
      this.flash();
      this.ds = T.s + 230;
      this.introT = 2.2;
    }
  }

  onAction(a) {
    if (this.phase !== 'orbit') return;
    if (a === 'ok') {
      if (this.inside) this.snap();
      else {
        audio.shutter();
        this.flash();
        this.g.hud.toast('Put them in the circle!', '🎯');
      }
    } else if ((a === 'left' || a === 'right') && !this.g.little) {
      this.latWant = clamp(this.latWant + (a === 'left' ? -22 : 22), -90, 90);
      audio.move();
    }
  }

  snap() {
    const g = this.g;
    const T = this.targets[this.ti];
    if (!T || T.snapped) return;
    T.snapped = true;
    this.inside = false;
    this.el.classList.remove('lock');
    audio.shutter();
    this.flash();
    const pic = this.capture(T);
    this.snaps++;
    g.addCarrots(8, 'Click!');
    for (const mm of T.members) if (mm.userData.rig) mm.userData.rig.mood = 'cheer';
    T.ring.material.color.set(0x5dff8a);
    T.sprite.material.opacity = 0.5;
    setTimeout(() => { audio.cheer(); speak('Click! Got it!'); }, 300);
    if (pic) {
      const L = g.level;
      const who = T.kind === 'train' ? 'Our train' : `The ${T.kind} family`;
      /* the picture is shown as the canvas itself: no JPEG to make first */
      const img = $('polImg');
      const old = img.parentNode.querySelector('canvas');
      if (old) old.remove();
      pic.big.className = 'polCv';
      img.style.display = 'none';
      img.after(pic.big);
      $('polText').innerHTML = `📸 ${who}<small>taken from space by the ${FACE[this.m.kind]} ${this.m.kind} family</small>`;
      const pol = $('polaroid');
      pol.classList.remove('in');
      void pol.offsetWidth;
      pol.classList.add('in');
      const rec = { who: g.prof.id, level: L.id, name: `${who} · ${L.name}`, flag: L.flag, sat: `${this.m.kind} family's rocket`, icon: '🚀', at: Date.now() };
      setTimeout(() => {
        const small = canvas(320);
        small.getContext('2d').drawImage(pic.big, 0, 0, 320, 320);
        small.toBlob((b) => {
          if (!b) return;
          const fr = new FileReader();
          fr.onload = () => { rec.data = fr.result; addPhoto(rec); };
          fr.readAsDataURL(b);
        }, 'image/jpeg', 0.8);
      }, 900);
    }
    this.ti++;
    this.renderChecklist();
    if (this.ti >= this.targets.length) setTimeout(() => this.goHome(), 3200);
  }

  renderChecklist() {
    $('spList').innerHTML = this.targets.map((t, i) => `<span class="${t.snapped ? 'got' : i === this.ti ? 'now' : ''}">${t.kind === 'train' ? '🚂' : FACE[t.kind]}</span>`).join('');
  }

  goHome() {
    if (this.phase !== 'orbit') return;
    const g = this.g;
    const m = this.m;
    this.flash();
    this.el.classList.remove('on', 'lock');
    for (const t of this.targets) t.group.parent && t.group.parent.remove(t.group);
    this.targets = [];
    if (g.scene.fog && this.fogWas) g.scene.fog.density = this.fogWas;
    const U = m.rocket.userData;
    U.ship.visible = true;
    U.ship.rotation.set(0, 0, 0);
    U.ship.position.y = 140;
    U.chute.visible = true;
    U.flame.visible = false;
    this.phase = 'down';
    this.t = 0;
    /* watch from beside the station */
    const r = m.rocket.getWorldPosition(new THREE.Vector3());
    this.landCam = this.camFrom.pos.clone().sub(r).setY(0).normalize().multiplyScalar(46).add(r);
    this.landCam.y = r.y + 14;
    this.pose.pos.copy(this.landCam);
    this.pose.pos.y += 60;
    this.pose.look.copy(r).y += 140;
    this.pose.fov = 56;
    speak('Time to go home! Here comes the parachute!');
  }

  hopOut() {
    const g = this.g;
    const m = this.m;
    let left = m.members.length;
    m.members.forEach((p, k) => {
      setTimeout(() => {
        const spot = new THREE.Object3D();
        spot.position.set(PAD.x - 6 + (k % 2) * 1.6, 1.3, PAD.z - 4 - k * 2.4);
        spot.rotation.y = -Math.PI / 2;
        this.st.group.add(spot);
        audio.boing();
        g.tween(p.obj, spot, 0.55, 4, () => {
          p.obj.scale.setScalar(p.size || 1);
          p.obj.userData.rig.mood = 'cheer';
          p.state = 'arrived';
          if (--left === 0) {
            m.arrived = m.members.length;
            g.missionDone(m, p);
            this.outDone = true;
            setTimeout(() => m.members.forEach((q) => { q.leaveT = 0; }), 2600);
          } else {
            g.addCarrots(2);
            audio.hop();
          }
        });
      }, k * 380);
    });
  }

  end() {
    this.active = false;
    this.pose = null;
    this.phase = 'idle';
    document.body.classList.remove('inspace');
    /* the camera eases back to the station view from where it is */
  }

  flash() {
    const f = $('flash');
    f.classList.remove('on');
    void f.offsetWidth;
    f.classList.add('on');
  }

  /* A close-up picture of the friends from the rocket's zoom lens. */
  capture(T) {
    const g = this.g;
    const R0 = g.app.renderer;
    const el = R0.domElement;
    const W = el.width, H = el.height;
    const cam = new THREE.PerspectiveCamera(38, W / H, 1, 3000);
    const C = T.pos, D = T.dir;
    const far = T.kind === 'train' ? 46 : 21;
    cam.position.copy(C).addScaledVector(D, -far);
    cam.position.y += far * (T.kind === 'train' ? 0.8 : 0.75);
    cam.lookAt(C.x, C.y + (T.kind === 'train' ? 2 : 3), C.z);
    const hide = [T.ring, T.sprite];
    hide.forEach((o) => { o.visible = false; });
    const fog = g.scene.fog;
    const fd = fog && fog.density;
    if (fog) fog.density = fd * 0.2;
    let out = null;
    try {
      R0.render(g.scene, cam);
      const side = Math.min(W, H) * 0.92;
      const big = canvas(560);
      const x = big.getContext('2d');
      x.drawImage(el, (W - side) / 2, (H - side) / 2, side, side, 0, 0, 560, 560);
      frameIt(x, 560, g, T, this.m.kind);
      out = { big };
    } catch (e) {
      out = null;
    }
    if (fog) fog.density = fd;
    hide.forEach((o) => { o.visible = true; });
    return out;
  }

  dispose() {
    if (this.targets) for (const t of this.targets) t.group.parent && t.group.parent.remove(t.group);
    if (this.active && this.g.scene.fog && this.fogWas) this.g.scene.fog.density = this.fogWas;
    this.el.classList.remove('on', 'lock');
    document.body.classList.remove('inspace');
    this.active = false;
  }
}

/* ---------- friends waiting to be photographed ---------- */
function makeTarget(g, pos, kind, dir, seed = 1) {
  const group = new THREE.Group();
  group.position.copy(pos);
  const members = [];
  if (kind !== 'train') {
    /* a picnic blanket you can spot from space, and the family on it waving up */
    const blanket = mesh(new THREE.CylinderGeometry(8, 8, 0.25, 40), new THREE.MeshStandardMaterial({ map: checker(), roughness: 0.9 }), { cast: false, receive: true });
    blanket.position.y = 0.15;
    group.add(blanket);
    const roles = ['mom', 'dad', 'kid', 'baby'];
    const sizes = [1.6, 1.75, 1.0, 0.85];
    roles.forEach((role, k) => {
      const o = makeFamilyMember(kind, role, 400 + seed * 5 + k, sizes[k]);
      o.position.set((k - 1.5) * 3.4, 0.3, k >= 2 ? 1.6 : 0);
      o.traverse((q) => { if (q.isMesh) q.castShadow = true; });
      if (o.userData.rig) o.userData.rig.mood = 'wave';
      group.add(o);
      members.push(o);
    });
    /* face the rocket coming along the line */
    group.rotation.y = Math.atan2(-dir.x, -dir.z);
  }
  /* a glowing ring and a big face floating above, so you can find them */
  const ring = new THREE.Mesh(new THREE.RingGeometry(kind === 'train' ? 26 : 15, kind === 'train' ? 30 : 18.5, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 0.8, depthWrite: false, fog: false }));
  ring.position.y = 1;
  ring.renderOrder = 3;
  group.add(ring);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTex(kind === 'train' ? '🚂' : FACE[kind]), depthWrite: false, fog: false }));
  sprite.scale.setScalar(26);
  sprite.position.y = 30;
  group.add(sprite);
  return { group, members, ring, sprite, kind, pos: pos.clone(), dir: dir.clone(), latP: 0 };
}

function animateTarget(T, t, dt) {
  for (const m of T.members) animateRig(m, dt);
  const k = 1 + Math.sin(t * 4) * 0.06;
  T.ring.scale.set(k, 1, k);
  T.ring.material.opacity = 0.55 + Math.sin(t * 5) * 0.3;
  T.sprite.position.y = 30 + Math.sin(t * 2.5) * 3;
}

function checker() {
  const c = canvas(64);
  const x = c.getContext('2d');
  const cols = ['#ff5f7e', '#ffffff'];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    x.fillStyle = cols[(i + j) % 2];
    x.fillRect(i * 8, j * 8, 8, 8);
  }
  return canvasTexture(c);
}

function emojiTex(e) {
  const c = canvas(128);
  const x = c.getContext('2d');
  x.fillStyle = 'rgba(255,255,255,0.92)';
  x.beginPath();
  x.arc(64, 64, 60, 0, 7);
  x.fill();
  x.lineWidth = 6;
  x.strokeStyle = '#ffd23f';
  x.stroke();
  x.font = '80px sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(e, 64, 70);
  return canvasTexture(c);
}

/* Postcard frame: stars, a little rocket and who took it. */
function frameIt(x, S, g, T, kind) {
  const L = g.level;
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
  x.fillText(`🚀 Hello from space!`, 30, S - 46);
  x.font = '500 17px Fredoka, sans-serif';
  x.fillText(`${L.flag || ''} ${L.name} · by the ${kind} family`, 30, S - 22);
  x.font = '30px sans-serif';
  x.fillText('⭐', S - 62, 58);
}

/* ---------- the bubble rocket ---------- */
export function makeBubbleRocket() {
  const g = new THREE.Group();
  const ship = new THREE.Group();
  const white = toy(0xfbfbf6, { rough: 0.3 });
  const red = toy(0xff4d5e, { rough: 0.32 });
  const blue = toy(0x3f8cff, { rough: 0.35 });
  const dark = toy(0x2a2d3a, { rough: 0.5, metal: 0.3 });
  /* launch pad */
  const pad = mesh(new THREE.CylinderGeometry(5.2, 5.6, 0.7, 32), toy(0xc9c6bf, { rough: 0.9 }), { receive: true });
  pad.position.y = 0.35;
  g.add(pad);
  const stripe = mesh(new THREE.TorusGeometry(4.4, 0.18, 6, 40).rotateX(Math.PI / 2), toy(0xffd23f, { rough: 0.6 }), { cast: false });
  stripe.position.y = 0.72;
  g.add(stripe);
  /* a chubby body */
  const prof = [];
  for (let i = 0; i <= 14; i++) {
    const y = (i / 14) * 7.2;
    const r = 1.35 + Math.sin((i / 14) * Math.PI * 0.95 + 0.15) * 1.0;
    prof.push(new THREE.Vector2(r, y));
  }
  const body = mesh(new THREE.LatheGeometry(prof, 28), white);
  body.position.y = 1.6;
  ship.add(body);
  for (const [y, m] of [[3.2, red], [5.6, blue]]) {
    const band = mesh(new THREE.TorusGeometry(2.33, 0.22, 8, 32).rotateX(Math.PI / 2), m);
    band.position.y = y + 1.6;
    ship.add(band);
  }
  /* nozzle and fins */
  const noz = mesh(new THREE.CylinderGeometry(1.0, 1.4, 1.2, 20), dark);
  noz.position.y = 1.2;
  ship.add(noz);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const fin = mesh(new THREE.BoxGeometry(0.4, 3.4, 2.0), red);
    fin.position.set(Math.cos(a) * 2.2, 2.2, Math.sin(a) * 2.2);
    fin.rotation.y = -a;
    fin.rotation.z = 0;
    ship.add(fin);
    const foot = mesh(new THREE.SphereGeometry(0.45, 12, 8), red);
    foot.position.set(Math.cos(a) * 2.6, 0.7, Math.sin(a) * 2.6);
    ship.add(foot);
  }
  /* the glass bubble the family rides in */
  const seatY = 8.8;
  const floor = mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.3, 28), blue);
  floor.position.y = seatY - 0.15;
  ship.add(floor);
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(2.05, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.62),
    new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, depthWrite: false }),
  );
  glass.position.y = seatY - 0.6;
  glass.scale.y = 1.25;
  glass.renderOrder = 2;
  ship.add(glass);
  const rim = mesh(new THREE.TorusGeometry(1.98, 0.2, 8, 32).rotateX(Math.PI / 2), red);
  rim.position.y = seatY - 0.1;
  ship.add(rim);
  const ant = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 6), dark);
  ant.position.y = seatY + 2.7;
  ship.add(ant);
  const bulb = mesh(new THREE.SphereGeometry(0.28, 12, 8), toy(0xffd23f, { emissive: 0xffb300 }));
  bulb.position.y = seatY + 3.45;
  ship.add(bulb);
  /* fire */
  const flame = new THREE.Group();
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(1.2, 6, 16), new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  f1.rotation.x = Math.PI;
  f1.position.y = -3;
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.7, 3.6, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
  f2.rotation.x = Math.PI;
  f2.position.y = -1.8;
  flame.add(f1, f2);
  flame.position.y = 0.6;
  flame.visible = false;
  ship.add(flame);
  /* parachute for the way home */
  const chute = new THREE.Group();
  const cc = canvas(256, 64);
  const cx = cc.getContext('2d');
  const cols = ['#ff4d5e', '#ffffff', '#ffd23f', '#ffffff', '#3f8cff', '#ffffff'];
  for (let i = 0; i < 12; i++) {
    cx.fillStyle = cols[i % cols.length];
    cx.fillRect((i * 256) / 12, 0, 256 / 12 + 1, 64);
  }
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(6, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2.4), new THREE.MeshStandardMaterial({ map: canvasTexture(cc), side: THREE.DoubleSide, roughness: 0.7 }));
  canopy.position.y = 16;
  canopy.scale.y = 0.75;
  chute.add(canopy);
  const lineM = new THREE.LineBasicMaterial({ color: 0x444444 });
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * 1.5, seatY + 3.3, Math.sin(a) * 1.5), new THREE.Vector3(Math.cos(a) * 5.3, 18.2, Math.sin(a) * 5.3));
  }
  chute.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineM));
  chute.visible = false;
  ship.add(chute);
  g.add(ship);
  g.traverse((o) => { if (o.isMesh && o !== glass) o.castShadow = true; });
  g.userData = { ship, flame, chute, seatY };
  return g;
}
