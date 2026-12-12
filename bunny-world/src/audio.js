/**
 * Cozy Nintendo/Pixar-inspired procedural Web Audio engine + calm voice helper.
 * Warm low-passed melodies tailored per world (Michigan, Florida, Arizona, Space),
 * playful tactile SFX, zero harsh buzz, and independent Music / SFX / Voice controls.
 */

const WORLD_SONGS = {
  menu:     { tempo: 102, notes: [60, 64, 67, 72, 67, 64, 62, 67, 65, 69, 72, 69, 67, 64, 62, 60], bass: [48, 48, 43, 43, 45, 45, 43, 43], wave: 'triangle' },
  michigan: { tempo: 108, notes: [62, 66, 69, 74, 71, 69, 66, 69, 67, 71, 74, 71, 69, 66, 64, 62], bass: [50, 50, 45, 45, 47, 47, 45, 45], wave: 'triangle' },
  florida:  { tempo: 112, notes: [60, 64, 67, 69, 72, 69, 67, 64, 65, 69, 72, 74, 72, 69, 67, 64], bass: [48, 52, 55, 52, 53, 57, 55, 50], wave: 'sine' },
  arizona:  { tempo: 100, notes: [64, 67, 71, 74, 71, 67, 69, 71, 67, 64, 62, 67, 69, 67, 64, 62], bass: [52, 47, 45, 47, 50, 45, 43, 47], wave: 'triangle' },
  space:    { tempo: 92,  notes: [72, 76, 79, 84, 79, 76, 74, 79, 76, 81, 84, 81, 79, 76, 74, 72], bass: [48, 55, 52, 55, 53, 57, 55, 48], wave: 'sine' },
};

const m2f = (m) => 440 * Math.pow(2, (m - 69) / 12);

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.musicOn = true;
    this.sfxOn = true;
    this.voiceOn = true;
    this.song = null;
    this.step = 0;
    this.timer = null;
    this.lastLine = '';
    this.lastLineT = 0;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.82;
      this.master.connect(this.ctx.destination);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2400;
      lp.connect(this.master);

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = this.musicOn ? 0.22 : 0;
      this.musicBus.connect(lp);

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = this.sfxOn ? 0.55 : 0;
      this.sfxBus.connect(this.master);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMusic(on) {
    this.musicOn = !!on;
    if (this.musicBus && this.ctx) {
      this.musicBus.gain.setTargetAtTime(on ? 0.22 : 0, this.ctx.currentTime, 0.08);
    }
  }

  setSfx(on) {
    this.sfxOn = !!on;
    if (this.sfxBus && this.ctx) {
      this.sfxBus.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.05);
    }
  }

  setVoice(on) {
    this.voiceOn = !!on;
    if (!on) this.stopVoice();
  }

  playMusic(worldId = 'menu') {
    this.unlock();
    const spec = WORLD_SONGS[worldId] || WORLD_SONGS.menu;
    if (this.song === worldId && this.timer) return;
    this.song = worldId;
    this.step = 0;
    if (this.timer) clearInterval(this.timer);
    const ms = Math.round((60 / spec.tempo) * 500);
    this.timer = setInterval(() => this._tick(spec), ms);
  }

  stopMusic() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.song = null;
  }

  _tick(spec) {
    if (!this.ctx || !this.musicOn || document.hidden) return;
    const t = this.ctx.currentTime;
    const n = spec.notes[this.step % spec.notes.length];
    this._tone(m2f(n), t, 0.24, 0.32, spec.wave, this.musicBus);
    if (this.step % 2 === 0) {
      const b = spec.bass[Math.floor(this.step / 2) % spec.bass.length];
      this._tone(m2f(b), t, 0.42, 0.24, 'sine', this.musicBus);
    }
    this.step++;
  }

  _tone(freq, t, dur, vol, type = 'sine', bus = this.sfxBus, slideTo = null) {
    if (!this.ctx || !bus) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  click() {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    this._tone(580, this.ctx.currentTime, 0.06, 0.25, 'triangle', this.sfxBus, 740);
  }

  hop() {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone(260, t, 0.16, 0.35, 'sine', this.sfxBus, 580);
    this._tone(520, t + 0.05, 0.12, 0.18, 'triangle', this.sfxBus, 760);
  }

  toot() {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    const t = this.ctx.currentTime;
    /* Warm playful two-chord train/rover brass toot */
    for (const dt of [0, 0.20]) {
      this._tone(392, t + dt, 0.18, 0.26, 'triangle', this.sfxBus);
      this._tone(494, t + dt, 0.18, 0.22, 'triangle', this.sfxBus);
      this._tone(587, t + dt, 0.18, 0.18, 'sine', this.sfxBus);
    }
  }

  sparkle(pitch = 0) {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    const t = this.ctx.currentTime;
    const base = 72 + (pitch % 7);
    this._tone(m2f(base), t, 0.14, 0.26, 'sine', this.sfxBus);
    this._tone(m2f(base + 4), t + 0.05, 0.16, 0.22, 'sine', this.sfxBus);
    this._tone(m2f(base + 7), t + 0.10, 0.22, 0.20, 'triangle', this.sfxBus);
  }

  shutter() {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone(920, t, 0.05, 0.28, 'triangle', this.sfxBus, 420);
    this._tone(1320, t + 0.06, 0.16, 0.24, 'sine', this.sfxBus, 1580);
  }

  countdown(n) {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    const t = this.ctx.currentTime;
    const f = n === 0 ? 784 : 440 + (5 - n) * 45;
    this._tone(f, t, n === 0 ? 0.45 : 0.18, 0.34, 'triangle', this.sfxBus);
  }

  rocketRoar() {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    const ctx = this.ctx;
    const dur = 2.6;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(160, ctx.currentTime);
    flt.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 1.4);
    flt.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.01, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 0.4);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.sfxBus);
    src.start();
  }

  fanfare() {
    this.unlock();
    if (!this.sfxOn || !this.ctx) return;
    const t = this.ctx.currentTime;
    [60, 64, 67, 72, 76].forEach((n, i) => {
      this._tone(m2f(n), t + i * 0.09, i === 4 ? 0.55 : 0.22, 0.28, 'triangle', this.sfxBus);
      this._tone(m2f(n + 12), t + i * 0.09, i === 4 ? 0.50 : 0.18, 0.12, 'sine', this.sfxBus);
    });
  }

  say(text, force = false) {
    if (!this.voiceOn || !text) return;
    const now = performance.now();
    if (!force && text === this.lastLine && now - this.lastLineT < 5000) return;
    this.lastLine = text;
    this.lastLineT = now;
    if (window.BunnyNative && window.BunnyNative.speak) {
      try { window.BunnyNative.speak(text); return; } catch {}
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 1.02;
        u.pitch = 1.12;
        window.speechSynthesis.speak(u);
      } catch {}
    }
  }

  stopVoice() {
    if (window.BunnyNative && window.BunnyNative.stopSpeak) {
      try { window.BunnyNative.stopSpeak(); } catch {}
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }
}

export const audio = new SoundEngine();
