import * as THREE from 'three';
import { LEVELS } from './levels.js';
import { buildWorld } from './world.js';
import { Game } from './game.js';
import { Globe } from './globe.js';
import { Garage, SHOP } from './garage.js';
import { HUD, Nav, $, show, hide } from './ui.js';
import { input } from './input.js';
import { audio, speak, stopVoice } from './audio.js';
import { loadEarth, postcardUrl } from './geo.js';
import { PROFILES, profile as getProfile, save, settings, totalStars, lastProfile, setLastProfile } from './save.js';
import { hex, wait, GFX } from './util.js';
import { refreshTLEs, SATS } from './orbits.js';
import { Album } from './album.js';
import { Post } from './post.js';
import { ADVENTURES, adventureById } from './missions.js';

const TIPS = [
  'Tip: pick any mission on the map — Space Rocket, Ice Cream, Zoo, Beach or Rescue!',
  'Tip: steer onto the left track for glowing stations — the train brakes in by itself!',
  'Tip: toot the horn to wave at animals and pop party balloons!',
  'Tip: drive under Rainbow Arches for confetti and bonus carrots! 🌈',
  'Tip: collect golden carrots to charge up SUPER SPEED ⚡',
  'Tip: watch for the bubble rocket behind the station on Space Missions 🚀',
  'Every place is built from real satellite photos and real hills on Earth!',
];

const isTV = /BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent) || /[?&]tv\b/.test(location.search);
const isTouch = !isTV && (!!(window.matchMedia && matchMedia('(pointer: coarse)').matches) || /[?&]touch\b/.test(location.search));

class App {
  constructor() {
    const canvas = $('gl');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    const R = this.renderer;
    R.outputColorSpace = THREE.SRGBColorSpace;
    R.toneMapping = THREE.ACESFilmicToneMapping;
    R.toneMappingExposure = 1.02;
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFSoftShadowMap;
    /* Direct hardware-MSAA rendering on Shield TV & phones eliminates the heavy
       multi-pass half-float FBO tax so the game holds crisp native 1080p at 60 FPS!
       Pass ?post in a desktop browser to opt into the extra bloom pass. */
    const lowGPU = /Mali-[GT][0-7]\d\b|Adreno \(TM\) [1-5]\d\d\b/i.test(this.gpuName()) || /[?&]lite/.test(location.search);
    R.userData = { quality: lowGPU ? 'low' : 'high', tv: isTV, mobile: isTouch };
    GFX.lite = lowGPU;
    this.isTV = isTV;
    this.goodRuns = 0;
    if (isTV) {
      /* Android TV WebViews report 540 CSS lines at dpr=2 on a 1080p TV.
         Measure in real screen lines so Shield TV renders crisp 900p–1080p
         (never dropping below 720p) without the old 540p upscaled blockiness. */
      const dpr = window.devicePixelRatio || 1;
      const lines = Math.max(1, window.innerHeight * dpr);
      this.maxDpr = Math.min(dpr, 2) * Math.min(1, 1080 / lines);
      const top = Math.max(1, window.innerHeight * this.maxDpr);
      this.minScale = Math.min(1, 720 / top);
      this.scale = Math.min(1, 900 / top);
    } else {
      this.maxDpr = Math.min(window.devicePixelRatio || 1, 2);
      this.minScale = isTouch ? 0.75 : 0.7;
      this.scale = 1;
    }
    this.camera = new THREE.PerspectiveCamera(56, 1, 2, 60000);
    this.post = /[?&]post/.test(location.search) ? new Post(R, { samples: lowGPU || isTV ? 2 : 4 }) : null;
    if (this.post) this.post.on = !/[?&]nopost/.test(location.search);
    this.hud = new HUD();
    this.nav = new Nav();
    this.globe = new Globe(R);
    this.garage = null;
    this.album = new Album(this);
    refreshTLEs();
    this.mode = 'boot';
    this.level = -1;
    this.sel = 0;
    this.adventure = 'mix';
    this.who = null;
    this.frames = [];
    this.sDt = 0;
    if (/[?&]fps/.test(location.search)) {
      const pb = document.createElement('div');
      pb.id = 'perfbox';
      pb.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99;font:11px monospace;color:#fff;background:#0009;padding:3px 6px;max-width:96vw;pointer-events:none;border-radius:6px';
      document.body.appendChild(pb);
    }
    if (isTV) {
      document.body.classList.add('tv');
      /* Show TV remote focus ring immediately on the Title screen */
      input.lastDevice = 'remote';
    } else if (isTouch) {
      document.body.classList.add('touch');
    }
    const st = settings();
    audio.musicOn = st.music;
    audio.sfxOn = st.sfx;
    audio.voiceOn = st.voice !== false;
    window.addEventListener('resize', () => this.resize());
    this.resize();
    input.on(() => audio.unlock());
    window.addEventListener('pointerdown', () => audio.unlock(), { once: false, passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.game && !this.game.paused && this.game.state === 'play') this.pause(this.game);
      if (audio.ctx) document.hidden ? audio.ctx.suspend() : audio.ctx.resume();
    });
    window.onHidden = () => {
      if (this.game && this.game.state === 'play' && !this.game.paused) this.pause(this.game);
      if (audio.ctx && audio.ctx.state === 'running') audio.ctx.suspend();
    };
    window.onShown = () => {
      this.last = performance.now();
      if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume();
    };
    this.last = performance.now();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
    this.boot();
    window.BX = this;
  }

  gpuName() {
    try {
      const gl = this.renderer.getContext();
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
    } catch (e) {
      return '';
    }
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setPixelRatio(this.maxDpr * this.scale);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.globe.setSize(w, h);
    if (this.garage) this.garage.setSize(w, h);
    this.viewH = h * this.maxDpr * this.scale;
  }

  async boot() {
    show('loading');
    $('loadTip').textContent = 'Every place in this game is a real place on Earth, seen from space!';
    $('loadPlace').textContent = 'Getting the train ready…';
    let n = 0;
    await Promise.race([loadEarth(() => this.progress(++n / 64)), wait(9000)]);
    this.progress(1);
    await wait(200);
    this.title();
  }

  progress(f) {
    $('loadFill').style.width = `${Math.round(f * 100)}%`;
    $('loadTrain').style.left = `calc(${Math.round(f * 100)}% - 2.5em)`;
  }

  /* ---------- title: who is playing ---------- */
  title() {
    this.mode = 'title';
    this.globe.idleSpin();
    this.globe.setPins(LEVELS, LEVELS.map(() => ({})));
    show('title');
    const wrap = $('profileCards');
    wrap.innerHTML = '';
    const faces = { addison: '🐰', sophie: '🐢', grownup: '🚂' };
    const cards = PROFILES.map((p) => {
      const s = getProfile(p.id);
      const c = document.createElement('button');
      c.className = 'card';
      c.innerHTML = `<div class="face">${faces[p.id] || '🐰'}</div><div class="nm">${p.name}</div><div class="bl">${p.blurb}</div><div class="st">⭐ ${totalStars(s)} &nbsp; 🥕 ${s.carrots}</div>`;
      c.onclick = () => {
        audio.unlock();
        audio.cheer();
        this.who = p;
        setLastProfile(p.id);
        speak(`Hi ${p.name}! Where should we go?`);
        this.map();
      };
      wrap.appendChild(c);
      return c;
    });
    const tm = (on) => $('btnMusic').classList.toggle('off', !on);
    const ts = (on) => $('btnSfx').classList.toggle('off', !on);
    const tv = (on) => $('btnVoice') && $('btnVoice').classList.toggle('off', !on);
    tm(audio.musicOn);
    ts(audio.sfxOn);
    tv(audio.voiceOn);
    $('btnMusic').onclick = () => {
      audio.unlock();
      audio.setMusic(!audio.musicOn);
      settings().music = audio.musicOn;
      save();
      tm(audio.musicOn);
      if (audio.musicOn) this.menuMusic(true);
    };
    $('btnSfx').onclick = () => {
      audio.setSfx(!audio.sfxOn);
      settings().sfx = audio.sfxOn;
      save();
      ts(audio.sfxOn);
    };
    if ($('btnVoice')) {
      $('btnVoice').onclick = () => {
        audio.setVoice(!audio.voiceOn);
        settings().voice = audio.voiceOn;
        save();
        tv(audio.voiceOn);
      };
    }
    const lp = lastProfile();
    const start = Math.max(0, PROFILES.findIndex((p) => p.id === lp));
    this.nav.set([...cards, $('btnMusic'), $('btnSfx'), $('btnVoice')], start, { onBack: () => window.BunnyNative && window.BunnyNative.exit && window.BunnyNative.exit() });
    this.menuMusic();
  }

  menuMusic(force) {
    if (!audio.ctx) return;
    if (this.musicFor === 'menu' && !force) return;
    this.musicFor = 'menu';
    audio.play({ key: 0, tempo: 108, voice: 'marimba' });
  }

  /* ---------- the globe ---------- */
  levelState() {
    const S = getProfile(this.who.id);
    return LEVELS.map((L) => ({
      stars: S.stars[L.id] || 0,
      locked: false,
    }));
  }

  map() {
    this.mode = 'map';
    this.disposeLevel();
    show('map');
    const S = getProfile(this.who.id);
    this.globe.setLook(S.look);
    const st = this.levelState();
    this.globe.setPins(LEVELS, st);
    $('mapWho').textContent = `${{ addison: '🐰', sophie: '🐢', grownup: '🚂' }[this.who.id] || '🐰'} ${this.who.name}`;
    $('mapCarrots').textContent = S.carrots;
    $('mapStars').textContent = totalStars(S);
    if (this.sel < 0 || this.sel >= LEVELS.length || st[this.sel].locked) {
      let i = st.findIndex((x) => !x.locked && !x.stars);
      if (i < 0) i = st.map((x) => !x.locked).lastIndexOf(true);
      this.sel = Math.max(0, i);
    }
    this.select(this.sel, true);
    /* Build selectable Mission Adventure pills */
    const pillsEl = $('missionPills');
    pillsEl.innerHTML = '';
    const mBtns = ADVENTURES.map((a) => {
      const b = document.createElement('button');
      b.className = 'mpill';
      b.dataset.id = a.id;
      b.style.setProperty('--ac', a.accent);
      b.innerHTML = `<span class="mi">${a.icon}</span><span class="ml">${a.short}</span>`;
      b.onclick = () => {
        this.selectAdventure(a.id, false);
        audio.click();
        if (input.lastDevice !== 'touch') this.nav.focus(0);
      };
      pillsEl.appendChild(b);
      return b;
    });
    this.mBtns = mBtns;
    this.selectAdventure(this.adventure, true);
    $('mapPrev').onclick = () => this.select(this.sel - 1);
    $('mapNext').onclick = () => this.select(this.sel + 1);
    $('mapGo').onclick = () => this.go();
    $('mapBack').onclick = () => this.title();
    $('mapGarage').onclick = () => this.openGarage();
    $('mapSat').onclick = () => this.nextSat();
    $('mapAlbum').onclick = () => this.album.open(this.who, () => this.map());
    this.satOff();
    const TOP = [6, 3, 4, 5];
    const M0 = 7;
    this.mapTop = this.mapTop ?? 1;
    const advIdx = () => Math.max(0, ADVENTURES.findIndex((a) => a.id === this.adventure));
    this.nav.set([$('mapGo'), $('mapPrev'), $('mapNext'), $('mapSat'), $('mapAlbum'), $('mapGarage'), $('mapBack'), ...mBtns], 0, {
      custom: (a) => {
        const nav = this.nav;
        const inTop = nav.i >= 3 && nav.i <= 6;
        const inMid = nav.i >= M0;
        if (!['up', 'down', 'left', 'right'].includes(a)) return false;
        if (!inTop && !inMid) {
          /* Bottom tier (GO!): left/right switches places on globe; up goes to Mission Picker */
          if (a === 'left' || a === 'right') {
            this.select(this.sel + (a === 'left' ? -1 : 1));
            nav.focus(0);
          } else if (a === 'up') {
            audio.move();
            nav.focus(M0 + advIdx());
          }
          return true;
        }
        if (inMid) {
          /* Middle tier (Mission Picker): left/right switches mission live! */
          const curM = nav.i - M0;
          if (a === 'left' || a === 'right') {
            const nxt = (curM + (a === 'left' ? -1 : 1) + mBtns.length) % mBtns.length;
            this.selectAdventure(ADVENTURES[nxt].id, false);
            nav.focus(M0 + nxt);
          } else if (a === 'down') {
            audio.move();
            nav.focus(0);
          } else if (a === 'up') {
            audio.move();
            nav.focus(TOP[this.mapTop]);
          }
          return true;
        }
        /* Top tier (Back, Satellites, Photos, Train Shed) */
        if (a === 'down') {
          audio.move();
          nav.focus(M0 + advIdx());
        } else if (a === 'left' || a === 'right') {
          const k = TOP.indexOf(nav.i);
          const n = Math.max(0, Math.min(TOP.length - 1, k + (a === 'left' ? -1 : 1)));
          if (n !== k) {
            audio.move();
            this.mapTop = n;
            nav.focus(TOP[n]);
          }
        }
        return true;
      },
      onBack: () => this.title(),
    });
    this.menuMusic();
  }

  selectAdventure(id, quiet) {
    const adv = adventureById(id);
    this.adventure = adv.id;
    if (this.mBtns) {
      this.mBtns.forEach((b) => b.classList.toggle('on', b.dataset.id === adv.id));
    }
    const desc = $('missionDesc');
    if (desc) desc.textContent = `${adv.icon} ${adv.label} — ${adv.desc}`;
    const go = $('mapGo');
    if (go) go.textContent = adv.go;
    if (!quiet) audio.move();
  }

  /* ---------- real satellites ---------- */
  nextSat() {
    const g = this.globe;
    const i = (g.follow + 1) % SATS.length;
    g.follow = i;
    g.realTime(true);
    const portrait = window.innerHeight > window.innerWidth;
    g.followOffset = portrait ? 0 : -60;
    const info = g.satInfo(i);
    $('map').classList.add('sat');
    const card = $('satCard');
    card.classList.remove('on');
    void card.offsetWidth;
    card.classList.add('on');
    $('scEmoji').textContent = info.emoji;
    $('scName').textContent = info.name;
    $('scWhere').textContent = `Right now it's over ${info.place}!`;
    $('scFact').textContent = info.fact;
    const mph = Math.round((2 * Math.PI * (6371 + info.alt)) / (info.period / 60) * 0.621);
    $('scMeta').textContent = `${Math.round(info.alt * 0.621)} miles up · ${mph.toLocaleString()} mph · once around the Earth every ${Math.round(info.period)} minutes`;
    audio.satBeeps();
    speak(`This is ${info.name === 'WorldView-3' ? 'World View 3' : info.name}! Right now it's over ${info.place}!`);
  }

  satOff() {
    this.globe.follow = -1;
    this.globe.realTime(false);
    $('map').classList.remove('sat');
    $('satCard').classList.remove('on');
  }

  select(i, quiet) {
    if (this.globe.follow >= 0) this.satOff();
    const n = LEVELS.length;
    this.sel = ((i % n) + n) % n;
    const L = LEVELS[this.sel];
    const st = this.levelState()[this.sel];
    const portrait = window.innerHeight > window.innerWidth;
    this.globe.focus(L.lat, L.lon, { offsetX: portrait ? 0 : -75, dist: portrait ? 420 : 300 });
    const card = $('placeCard');
    card.classList.remove('pop');
    void card.offsetWidth;
    card.classList.add('pop');
    card.classList.toggle('locked', st.locked);
    $('pcImg').src = postcardUrl(L.lat, L.lon, 15);
    $('pcFlag').textContent = L.flag;
    $('pcName').textContent = L.name;
    $('pcPlace').textContent = L.place;
    $('pcStars').innerHTML = [0, 1, 2].map((k) => `<span class="${k < st.stars ? '' : 'no'}">⭐</span>`).join('');
    const best = getProfile(this.who.id).best[L.id];
    $('pcMeta').textContent = `${Math.min(5, Math.max(3, Math.round(L.goal / 2)))} family missions · ${L.stations} stations${best ? ` · best ${fmt(best)}` : ''}`;
    $('mapGo').disabled = st.locked;
    /* Calm browsing: gentle marimba click instead of speaking every scrolled place */
    if (!quiet) audio.move();
  }

  async go() {
    const st = this.levelState()[this.sel];
    if (st.locked) {
      audio.oops();
      return;
    }
    this.nav.off();
    this.satOff();
    audio.whistle(true);
    this.globe.camWant = 150;
    this.globe.offsetXWant = 0;
    await wait(650);
    $('fade').classList.add('on');
    await wait(550);
    await this.startLevel(this.sel);
  }

  async startLevel(i) {
    this.nav.off();
    this.disposeLevel();
    const L = LEVELS[i];
    const adv = adventureById(this.adventure);
    this.level = i;
    this.mode = 'loading';
    show('loading');
    $('fade').classList.remove('on');
    $('loadPlace').textContent = `${adv.icon} ${adv.label} in ${L.name}… ${L.flag}`;
    $('loadTip').textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    this.progress(0);
    audio.stopMusic();
    this.musicFor = null;
    speak(`Let's go to ${L.name}!`);
    const t0 = performance.now();
    const world = await buildWorld(L, this.renderer, (f) => this.progress(f * 0.9));
    this.world = world;
    this.renderer.toneMappingExposure = world.T.exposure;
    this.game = new Game(this, L, this.who, world, this.adventure);
    this.progress(0.95);
    await this.precompile(world.scene);
    this.progress(1);
    const minShow = 1100 - (performance.now() - t0);
    if (minShow > 0) await wait(minShow);
    this.mode = 'level';
    show('hud');
    audio.play(L.music);
    this.musicFor = L.id;
    this.game.after(800, () => speak(L.intro));
    if (!world.online) this.hud.toast('No internet: using a pretend map', '📡');
  }

  async precompile(scene) {
    const hidden = [];
    scene.traverse((o) => {
      if (!o.visible) {
        hidden.push(o);
        o.visible = true;
      }
    });
    try {
      if (this.renderer.compileAsync) await this.renderer.compileAsync(scene, this.camera);
      else this.renderer.compile(scene, this.camera);
      this.renderFrame(scene, this.camera);
    } catch (e) { /* */ }
    for (const o of hidden) o.visible = false;
  }

  disposeLevel() {
    stopVoice();
    if (this.game) {
      this.game.dispose();
      this.game = null;
    }
    if (this.world) {
      this.world.dispose();
      this.world = null;
    }
    this.renderer.toneMappingExposure = 1.02;
  }

  /* ---------- pause and results ---------- */
  pause(game) {
    game.paused = true;
    audio.duck(0.3);
    show('pause');
    const upd = () => {
      $('pMusic').classList.toggle('off', !audio.musicOn);
      $('pSfx').classList.toggle('off', !audio.sfxOn);
      $('pVoice') && $('pVoice').classList.toggle('off', !audio.voiceOn);
    };
    upd();
    const resume = () => {
      hide('pause');
      this.nav.off();
      setTimeout(() => {
        game.paused = false;
        this.last = performance.now();
      }, 0);
      audio.duck(1);
    };
    $('pResume').onclick = resume;
    $('pRestart').onclick = () => {
      hide('pause');
      this.nav.off();
      this.startLevel(this.level);
    };
    $('pMap').onclick = () => {
      hide('pause');
      this.map();
    };
    $('pMusic').onclick = () => {
      audio.setMusic(!audio.musicOn);
      settings().music = audio.musicOn;
      save();
      upd();
    };
    $('pSfx').onclick = () => {
      audio.setSfx(!audio.sfxOn);
      settings().sfx = audio.sfxOn;
      save();
      upd();
    };
    if ($('pVoice')) {
      $('pVoice').onclick = () => {
        audio.setVoice(!audio.voiceOn);
        settings().voice = audio.voiceOn;
        save();
        upd();
      };
    }
    this.nav.set([$('pResume'), $('pRestart'), $('pMap'), $('pMusic'), $('pSfx'), $('pVoice')], 0, { onBack: resume });
  }

  results(game, r) {
    show('results');
    const L = game.level;
    $('rTitle').textContent = r.fail ? 'Oh no! Out of hearts' : ['Hooray!', 'Amazing!', 'Super Star Engineer!'][r.stars - 1];
    const spans = $('rStars').children;
    for (let k = 0; k < 3; k++) {
      spans[k].className = '';
      setTimeout(() => {
        spans[k].className = 'in' + (k < r.stars ? ' got' : '');
        if (k < r.stars) audio.star(k);
      }, 500 + k * 450);
    }
    const bumpsOk = game.little || r.bonks <= 3;
    $('rGoals').innerHTML = r.fail
      ? `<div>⭐ ${r.delivered}/${game.goal} missions</div><div>💥 ${r.bonks} bumps</div><div class="ok">🥕 Follow the carrots to the safe track!</div>`
      : `<div class="ok">✅ Every mission complete</div><div class="${r.carrotsGot >= L.carrotGoal ? 'ok' : ''}">🥕 ${r.carrotsGot}/${L.carrotGoal} carrots</div><div class="${bumpsOk ? 'ok' : ''}">💥 ${game.little ? 'Bumps are OK!' : `${r.bonks} bump${r.bonks === 1 ? '' : 's'} (3 or less)`}</div>`;
    $('rStats').textContent = r.fail ? 'Try again: steer with ◀ ▶' : `+${r.carrots} carrots for the Train Shed!${r.dodged ? `  ·  ${r.dodged} dodges` : ''}`;
    $('rPostcard').style.backgroundImage = `url(${postcardUrl(L.lat, L.lon, 14)})`;
    $('rPostcard').textContent = `${L.flag} Postcard from ${L.name}`;
    const next = this.level + 1 < LEVELS.length && !r.fail;
    $('rNext').style.display = next ? '' : 'none';
    $('rNext').onclick = () => {
      hide('results');
      this.sel = this.level + 1;
      this.startLevel(this.level + 1);
    };
    $('rAgain').onclick = () => {
      hide('results');
      this.startLevel(this.level);
    };
    $('rMap').onclick = () => {
      hide('results');
      if (!next && !r.fail) this.sel = 0;
      this.map();
    };
    this.nav.set(next ? [$('rNext'), $('rAgain'), $('rMap')] : [$('rAgain'), $('rMap')], 0, { onBack: () => $('rMap').click() });
    if (r.fail) return;
    setTimeout(() => speak(r.stars === 3 ? 'Three stars! You are a super star engineer!' : `You got ${r.stars} star${r.stars > 1 ? 's' : ''}! Great driving!`), 1800);
  }

  /* ---------- the train shed ---------- */
  openGarage() {
    this.mode = 'garage';
    if (!this.garage) {
      this.garage = new Garage();
      this.garage.setSize(window.innerWidth, window.innerHeight);
    }
    const S = getProfile(this.who.id);
    this.garage.setLook(S.look);
    show('garage');
    speak('The train shed! Make your train fancy!');
    const render = () => {
      $('garCarrots').textContent = S.carrots;
      const shop = $('shop');
      shop.innerHTML = '';
      const all = [];
      for (const row of SHOP) {
        const r = document.createElement('div');
        r.className = 'shoprow';
        r.innerHTML = `<h3>${row.label}</h3>`;
        const items = document.createElement('div');
        items.className = 'items';
        for (const it of row.items) {
          const key = `${row.cat}:${it.v}`;
          const owned = it.cost === 0 || S.owned.includes(key);
          const on = S.look[row.cat] === it.v;
          const b = document.createElement('button');
          b.className = 'item' + (on ? ' on' : '') + (!owned && S.carrots < it.cost ? ' cant' : '');
          b.innerHTML = (it.swatch !== undefined ? `<div class="sw" style="background:${hex(it.swatch)}"></div>` : it.icon) + (owned ? '' : `<span class="price">🥕${it.cost}</span>`);
          b.onclick = () => {
            if (!owned) {
              if (S.carrots < it.cost) {
                audio.oops();
                return;
              }
              S.carrots -= it.cost;
              S.owned.push(key);
              audio.cheer();
            } else audio.click();
            S.look[row.cat] = it.v;
            save();
            this.garage.setLook(S.look);
            const idx = all.indexOf(b);
            render();
            this.nav.set(this.shopItems, idx, navOpts);
          };
          items.appendChild(b);
          all.push(b);
        }
        r.appendChild(items);
        shop.appendChild(r);
      }
      this.shopItems = [...all, $('garBack')];
    };
    const back = () => {
      this.globe.setLook(S.look);
      this.map();
    };
    const navOpts = { onBack: back };
    render();
    $('garBack').onclick = back;
    this.nav.set(this.shopItems, 0, navOpts);
  }

  /* ---------- silky frame loop ---------- */
  loop(now) {
    requestAnimationFrame(this.loop);
    let raw = (now - this.last) / 1000;
    this.last = now;
    if (raw <= 0) return;
    if (raw > 0.05) raw = 0.05;
    /* Smooth exponential delta filtering eliminates rAF timestamp jitter so
       camera & train motion glide cleanly at 60 FPS on Shield TV. */
    this.sDt = this.sDt ? this.sDt * 0.72 + raw * 0.28 : raw;
    const dt = this.sDt * (this.timeScale || 1);
    const t0 = performance.now();
    input.poll();
    if (this.mode === 'level' && this.game) {
      this.game.update(dt);
      const t1 = performance.now();
      this.looks(this.world.T.night ? 'night' : 'day');
      this.renderFrame(this.world.scene, this.camera);
      this.perf(raw, t1 - t0, performance.now() - t1);
    } else if (this.mode === 'garage') {
      this.garage.update(dt);
      this.looks('menu');
      this.renderFrame(this.garage.scene, this.garage.camera);
    } else if (this.mode === 'title' || this.mode === 'map' || this.mode === 'boot' || this.mode === 'album') {
      this.globe.update(dt, this.mode === 'map' ? this.sel : -1);
      this.looks('globe');
      this.renderFrame(this.globe.scene, this.globe.camera);
    }
    this.adapt(raw);
  }

  perf(raw, upd, ren) {
    const P = this.perfS || (this.perfS = { f: [], u: 0, r: 0, t: 0 });
    P.f.push(raw * 1000);
    P.u += upd;
    P.r += ren;
    P.t += raw;
    if (P.t < 10) return;
    const f = P.f.slice().sort((a, b) => a - b), n = f.length;
    const R = this.renderer, I = R.info.render;
    const line = `[perf] fps ${(n / P.t).toFixed(1)} p95 ${f[Math.floor(n * 0.95)].toFixed(1)}ms worst ${f[n - 1].toFixed(0)}ms slow ${f.filter((x) => x > 25).length}/${n} js ${(P.u / n).toFixed(1)}ms gpu ${(P.r / n).toFixed(1)}ms scale ${this.scale.toFixed(2)} lines ${Math.round(this.viewH || 0)} post ${this.post?.on ? 1 : 0} calls ${I.calls} tris ${I.triangles} css ${innerWidth}x${innerHeight} dpr ${devicePixelRatio} q ${R.userData.quality}`;
    console.log(line);
    const el = document.getElementById('perfbox');
    if (el) el.textContent = line;
    this.perfS = null;
  }

  looks(kind) {
    if (!this.post || this.lookKind === kind) return;
    this.lookKind = kind;
    const P = this.post;
    const L = { globe: [0.5, 0.9, 0.3], menu: [0.35, 1.2, 0.2], day: [0.35, 1.7, 0.2], night: [0.7, 1.25, 0.3] }[kind];
    [P.strength, P.threshold, P.vignette] = L;
  }

  renderFrame(scene, camera) {
    if (this.post && this.post.on) this.post.render(scene, camera);
    else this.renderer.render(scene, camera);
  }

  /* Gentle resolution safety net: keeps Shield TV crisp (900p–1080p, never below 720p)
     unless sustained frames drop below 48 fps, without see-sawing. */
  adapt(dt) {
    this.frames.push(dt);
    if (this.frames.length < 60) return;
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.frames.length = 0;
    const P = this.post;
    let s = this.scale;
    if (avg > 1 / 48 && this.mode === 'level') {
      if (P && P.on && P.bloom) {
        P.bloom = false;
        return;
      }
      if (s > this.minScale) s = Math.max(this.minScale, s - 0.06);
      else if (P && P.on && P.samples > 0) {
        P.setSamples(0);
        return;
      } else if (P && P.on && avg > 1 / 36) {
        P.on = false;
        return;
      }
    } else if (avg < 1 / 58 && s < 1 && ++this.goodRuns > (this.isTV ? 8 : 4)) {
      /* only creep back up after a good while, so it doesn't see-saw */
      s = Math.min(1, s + 0.04);
      this.goodRuns = 0;
    }
    if (avg > 1 / 57) this.goodRuns = 0;
    if (Math.abs(s - this.scale) > 0.001) {
      this.scale = s;
      this.resize();
    }
  }
}

function fmt(sec) {
  sec = Math.round(sec);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

new App();
