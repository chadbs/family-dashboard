import * as THREE from 'three';
import { preloadModels } from './glb.js';
import { WORLDS, getWorld } from './worlds.js';
import { WorldGame } from './game.js';
import { Spyglass } from './spyglass.js';
import { RocketSequence } from './rocket.js';
import { audio } from './audio.js';
import { input, MenuNav } from './input.js';
import { loadSave, writeSave, markMissionDone } from './save.js';

const $ = (id) => document.getElementById(id);

const MODEL_LIST = [
  'bunny', 'turtle', 'giraffe', 'flamingo',
  'rover', 'rocket', 'moon_rover',
  'lighthouse', 'prize_crate', 'cottage',
  'tree_pine', 'tree_maple', 'tree_cherry', 'tree_palm', 'cactus', 'crystal',
];

class BunnyWorldApp {
  constructor() {
    const q = location.search;
    const isTV = /BunnyWorldTV|BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent) || /[?&]tv\b/.test(q);
    const isTouch = !isTV && (('ontouchstart' in window && navigator.maxTouchPoints > 0) || /[?&]touch\b/.test(q));
    this.isTV = isTV;
    this.isTouch = isTouch;
    if (isTV) {
      document.body.classList.add('tv');
      input.lastDevice = 'remote';
    } else if (isTouch) {
      document.body.classList.add('touch');
    }

    this.save = loadSave();
    audio.setMusic(this.save.music);
    audio.setSfx(this.save.sfx);
    audio.setVoice(this.save.voice);

    /* Direct hardware-MSAA WebGL2 renderer — silky 60 FPS on Shield TV & phones! */
    const canvas = $('c');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    /* Real-lines TV DPI scaling (900p–1080p on 1080p Shield TV, never blocky 540p!) */
    if (isTV) {
      const dpr = window.devicePixelRatio || 1;
      const lines = Math.max(1, window.innerHeight * dpr);
      this.maxDpr = Math.min(dpr, 2) * Math.min(1, 1080 / lines);
    } else {
      this.maxDpr = Math.min(window.devicePixelRatio || 1, 2);
    }
    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.nav = new MenuNav();
    this.mode = 'boot'; // boot | title | worlds | spyglass | play | rocket | win | album
    this.world = WORLDS[0];
    this.missionIdx = 0;
    this.game = null;

    this.spyglass = new Spyglass($('spyOverlay'), $('spyCanvas'), {
      onLock: (mission) => this.startMission3D(this.world, mission),
    });

    this.rocket = new RocketSequence($('rocketOverlay'), {
      onFinish: ({ paintIdx, nextAction }) => {
        this.save.rocketPaint = paintIdx;
        writeSave();
        const m = this.world.missions[this.missionIdx];
        markMissionDone(this.save.profile, m.id);
        this.showWin('🚀 Amazing Space Mission! Welcome back, Space Explorer!', nextAction === 'moon' && this.world.id !== 'space');
      },
    });

    this.bindUI();
    this.bindInput();

    this.lastT = performance.now();
    this.boot();
    requestAnimationFrame((t) => this.loop(t));
  }

  resize() {
    this.renderer.setPixelRatio(this.maxDpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  async boot() {
    this.showScreen('loading');
    try {
      await preloadModels(MODEL_LIST);
    } catch (e) {
      console.error('Model preload failed:', e);
    }
    this.showTitle();
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('on', s.id === id));
  }

  syncToggles() {
    const s = this.save;
    const set = (id, on, lbl) => {
      const el = $(id);
      if (!el) return;
      el.classList.toggle('off', !on);
      el.textContent = lbl;
    };
    set('btnMusic', s.music, s.music ? '🎵 Music' : '🎵 Off');
    set('btnSfx', s.sfx, s.sfx ? '🔊 Sounds' : '🔇 Off');
    set('btnVoice', s.voice, s.voice ? '🗣️ Voice' : '🗣️ Off');
  }

  bindUI() {
    $('pickAddie').onclick = () => this.selectProfile('addie');
    $('pickSophie').onclick = () => this.selectProfile('sophie');
    $('btnMusic').onclick = () => {
      audio.unlock();
      this.save.music = !this.save.music;
      audio.setMusic(this.save.music);
      writeSave();
      this.syncToggles();
    };
    $('btnSfx').onclick = () => {
      audio.unlock();
      this.save.sfx = !this.save.sfx;
      audio.setSfx(this.save.sfx);
      writeSave();
      this.syncToggles();
    };
    $('btnVoice').onclick = () => {
      audio.unlock();
      this.save.voice = !this.save.voice;
      audio.setVoice(this.save.voice);
      writeSave();
      this.syncToggles();
    };

    $('btnBackTitle').onclick = () => this.showTitle();
    $('btnAlbum').onclick = () => this.showAlbum();
    $('btnCloseAlbum').onclick = () => this.showWorlds();

    $('btnSpySnap').onclick = () => this.spyglass.snap();
    $('btnSpySkip').onclick = () => {
      const m = this.spyglass.mission;
      this.spyglass.close();
      this.startMission3D(this.world, m);
    };

    $('btnHudWorlds').onclick = () => this.showWorlds();
    $('btnHudSpy').onclick = () => {
      if (this.mode !== 'play') return;
      this.openSpyglass(this.world, this.world.missions[this.missionIdx]);
    };
    $('btnHudLaunch').onclick = () => {
      if (this.mode !== 'play') return;
      this.startRocket();
    };
    $('btnAct').onclick = () => this.game && this.game.doAction();
    $('btnBoost').onclick = () => this.game && this.game.doBoost();

    /* Touch steering buttons */
    const hold = (el, onDown, onUp) => {
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); audio.unlock(); onDown(); });
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
      el.addEventListener('pointerleave', onUp);
    };
    hold($('tLeft'), () => { input.touchSteer = -1; input.touchThrottle = 0.7; }, () => { input.touchSteer = 0; input.touchThrottle = 0; });
    hold($('tRight'), () => { input.touchSteer = 1; input.touchThrottle = 0.7; }, () => { input.touchSteer = 0; input.touchThrottle = 0; });
    hold($('tGo'), () => { input.touchThrottle = 1; }, () => { input.touchThrottle = 0; });

    $('btnWinNext').onclick = () => this.nextMission();
    $('btnWinWorlds').onclick = () => this.showWorlds();
  }

  bindInput() {
    input.onPress((act) => {
      audio.unlock();
      if (this.mode === 'spyglass') {
        if (act === 'ok') this.spyglass.snap();
        else if (act === 'back') { this.spyglass.close(); this.showWorlds(); }
        return;
      }
      if (this.mode === 'rocket') {
        if (act === 'left') this.rocket.cyclePaint(-1);
        else if (act === 'right') this.rocket.cyclePaint(1);
        else if (act === 'ok') this.rocket.triggerAction();
        else if (act === 'back') { this.rocket.stop(); this.showWorlds(); }
        return;
      }
      if (this.mode === 'play') {
        if (act === 'ok') this.game?.doAction();
        else if (act === 'boost') this.game?.doBoost();
        else if (act === 'map') this.openSpyglass(this.world, this.world.missions[this.missionIdx]);
        else if (act === 'back') this.showWorlds();
        else if (this.save.profile === 'sophie' && (act === 'left' || act === 'right' || act === 'up' || act === 'down')) {
          /* In Sophie (Age 2) mode, ANY button press triggers joyful hop & sparkles! */
          this.game?.doAction();
        }
        return;
      }
      if (this.nav.handle(act)) audio.click();
    });
  }

  selectProfile(id) {
    audio.unlock();
    audio.fanfare();
    this.save.profile = id;
    writeSave();
    const who = id === 'sophie' ? 'Sophie' : 'Addie';
    audio.say(`Hi ${who}! Where should we explore today?`, true);
    this.showWorlds();
  }

  showTitle() {
    this.cleanupPlay();
    this.mode = 'title';
    this.showScreen('title');
    audio.playMusic('menu');
    this.syncToggles();
    $('addieStars').textContent = `⭐ ${this.save.stars.addie || 0}`;
    $('sophieStars').textContent = `⭐ ${this.save.stars.sophie || 0}`;
    const start = this.save.profile === 'sophie' ? 1 : 0;
    this.nav.set(
      [$('pickAddie'), $('pickSophie'), $('btnMusic'), $('btnSfx'), $('btnVoice')],
      start,
      { onBack: () => window.BunnyNative?.exit?.() }
    );
  }

  showWorlds() {
    this.cleanupPlay();
    this.mode = 'worlds';
    this.showScreen('worlds');
    audio.playMusic('menu');

    const p = this.save.profile;
    $('worldWho').textContent = p === 'sophie' ? '🐢 Sophie (Little Explorer)' : '🐰 Addie (Big Explorer)';
    $('worldStars').textContent = `⭐ ${this.save.stars[p] || 0}`;

    const grid = $('worldGrid');
    grid.innerHTML = '';
    const cards = [];
    for (const w of WORLDS) {
      const doneCount = w.missions.filter((m) => this.save.done[p]?.[m.id]).length;
      const btn = document.createElement('button');
      btn.className = 'wcard';
      btn.innerHTML = `
        <div class="wimg">
          <img class="wimg-pic" src="${w.card}" alt="${w.name}">
          <span class="wbadge">${w.emoji} ${doneCount}/${w.missions.length} ⭐</span>
        </div>
        <div class="wbody">
          <div class="wname">${w.name}</div>
          <div class="wsub">${w.subtitle}</div>
        </div>
      `;
      btn.onclick = () => this.enterWorld(w.id);
      grid.appendChild(btn);
      cards.push(btn);
    }
    this.nav.set([...cards, $('btnAlbum'), $('btnBackTitle')], 0, { onBack: () => this.showTitle() });
  }

  showAlbum() {
    this.mode = 'album';
    this.showScreen('album');
    const grid = $('albumGrid');
    grid.innerHTML = '';
    if (!this.save.photos.length) {
      grid.innerHTML = `<div class="empty-album">🛰️ Use the Satellite Spyglass or launch a Rocket to snap photos for your album!</div>`;
    } else {
      for (const ph of this.save.photos) {
        const d = document.createElement('div');
        d.className = 'polaroid-card';
        d.innerHTML = `<img src="${ph.img}" alt=""><div>${ph.label}</div><small>${ph.world}</small>`;
        grid.appendChild(d);
      }
    }
    this.nav.set([$('btnCloseAlbum')], 0, { onBack: () => this.showWorlds() });
  }

  enterWorld(worldId) {
    audio.unlock();
    audio.sparkle(2);
    this.world = getWorld(worldId);
    const p = this.save.profile;
    /* Pick first uncompleted mission (or cycle from 0) */
    const nextIdx = this.world.missions.findIndex((m) => !this.save.done[p]?.[m.id]);
    this.missionIdx = nextIdx >= 0 ? nextIdx : 0;
    const m = this.world.missions[this.missionIdx];
    this.openSpyglass(this.world, m);
  }

  openSpyglass(world, mission) {
    this.cleanupPlay();
    this.mode = 'spyglass';
    this.showScreen('');
    this.nav.clear();
    this.spyglass.open(world, mission, { sophie: this.save.profile === 'sophie' });
  }

  async startMission3D(world, mission) {
    this.cleanupPlay();
    this.mode = 'play';
    this.showScreen('hud');
    this.nav.clear();
    audio.playMusic(world.id);

    const sophie = this.save.profile === 'sophie';
    document.body.classList.toggle('sophie-mode', sophie);
    $('btnHudLaunch').style.display = (world.id === 'florida' || world.id === 'space') ? '' : 'none';
    $('btnAct').textContent = sophie ? '🎉 HOP!' : (world.id === 'space' ? '🌕 JUMP!' : '📯 HOP!');
    $('hudStars').textContent = `⭐ ${this.save.stars[this.save.profile] || 0}`;

    this.game = new WorldGame(world, mission, {
      profile: this.save.profile,
      onStar: (n) => {
        this.save.stars[this.save.profile] = (this.save.stars[this.save.profile] || 0) + n;
        writeSave();
        $('hudStars').textContent = `⭐ ${this.save.stars[this.save.profile]}`;
      },
      onHud: ({ label }) => {
        $('hudMission').textContent = label;
      },
      onLaunchRocket: () => this.startRocket(),
      onMissionDone: (msg) => {
        markMissionDone(this.save.profile, mission.id);
        this.showWin(msg, false);
      },
    });
    await this.game.init();
  }

  startRocket() {
    if (this.game) { this.game.dispose(); this.game = null; }
    this.mode = 'rocket';
    this.showScreen('');
    this.nav.clear();
    audio.playMusic('space');
    this.rocket.start(this.world.name, this.save.rocketPaint || 0);
  }

  showWin(msg, offerMoon = false) {
    this.cleanupPlay();
    this.mode = 'win';
    this.showScreen('win');
    $('winMsg').textContent = msg;
    $('winStars').textContent = `⭐ ${this.save.stars[this.save.profile] || 0} Total Stars`;
    $('btnWinNext').textContent = offerMoon ? '🌕 Visit Moon Base!' : '🛰️ Next Mission!';
    $('btnWinNext').onclick = () => {
      if (offerMoon) this.enterWorld('space');
      else this.nextMission();
    };
    this.nav.set([$('btnWinNext'), $('btnWinWorlds')], 0, { onBack: () => this.showWorlds() });
  }

  nextMission() {
    this.missionIdx = (this.missionIdx + 1) % this.world.missions.length;
    this.openSpyglass(this.world, this.world.missions[this.missionIdx]);
  }

  cleanupPlay() {
    this.spyglass.close();
    this.rocket.stop();
    if (this.game) {
      this.game.dispose();
      this.game = null;
    }
    audio.stopVoice();
  }

  loop(now) {
    requestAnimationFrame((t) => this.loop(t));
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastT) / 1000));
    this.lastT = now;
    input.poll();

    if (this.mode === 'play' && this.game) {
      this.game.update(dt, this.renderer);
    } else if (this.mode === 'rocket' && this.rocket.active) {
      this.rocket.update(dt, this.renderer);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__app = new BunnyWorldApp();
});
