/* Cozy, warm Web Audio soundscape: soft acoustic/marimba/harp procedural
   music, gentle musical SFX (no harsh buzzes or noisy static hi-hats), and
   calm, unhurried voice narration with a toggle and smart cooldown. */

import { rng } from './util.js';

const NOTE = (m) => 440 * Math.pow(2, (m - 69) / 12);
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const MINOR = [0, 2, 3, 5, 7, 8, 10];
const PENTA = [0, 2, 4, 7, 9];

class Audio {
  constructor() {
    this.ctx = null;
    this.musicOn = true;
    this.sfxOn = true;
    this.voiceOn = true;
    this.seq = null;
    this.chime = 0;
    this.chimeT = 0;
  }

  unlock() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      this.ctx = new C();
      const c = this.ctx;
      this.master = c.createGain();
      this.master.gain.value = 0.85;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3.5;
      this.master.connect(comp).connect(c.destination);
      /* Warm low-pass shelf on music so it always feels soft and relaxing */
      this.musicFilter = c.createBiquadFilter();
      this.musicFilter.type = 'lowpass';
      this.musicFilter.frequency.value = 2400;
      this.music = c.createGain();
      this.music.gain.value = this.musicOn ? 0.22 : 0;
      this.music.connect(this.musicFilter).connect(this.master);
      this.sfx = c.createGain();
      this.sfx.gain.value = this.sfxOn ? 0.72 : 0;
      this.sfx.connect(this.master);
      /* Gentle room reverb for warmth */
      this.verb = c.createConvolver();
      this.verb.buffer = this.impulse(1.8);
      const vg = c.createGain();
      vg.gain.value = 0.24;
      this.verb.connect(vg).connect(this.master);
      const len = c.sampleRate;
      this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  impulse(sec) {
    const c = this.ctx, n = Math.floor(c.sampleRate * sec);
    const b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2);
    }
    return b;
  }

  get t() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  setMusic(on) {
    this.musicOn = on;
    if (this.music) this.music.gain.setTargetAtTime(on ? 0.22 : 0, this.t, 0.2);
  }
  setSfx(on) {
    this.sfxOn = on;
    if (this.sfx) this.sfx.gain.setTargetAtTime(on ? 0.72 : 0, this.t, 0.1);
  }
  setVoice(on) {
    this.voiceOn = on;
    if (!on) stopVoice();
  }
  duck(v) {
    if (this.music && this.musicOn) this.music.gain.setTargetAtTime(0.22 * v, this.t, 0.18);
  }

  env(g, t, a, peak, hold, rel) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.setValueAtTime(Math.max(0.0002, peak), t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
  }

  tone(freq, { type = 'sine', t = this.t, a = 0.008, peak = 0.22, hold = 0.02, rel = 0.3, out = this.sfx, verb = 0.28, detune = 0, slide = 0 } = {}) {
    if (!this.ctx) return;
    const c = this.ctx;
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + a + hold + rel);
    o.detune.value = detune;
    const g = c.createGain();
    this.env(g, t, a, peak, hold, rel);
    o.connect(g).connect(out);
    if (verb) {
      const v = c.createGain();
      v.gain.value = verb;
      g.connect(v).connect(this.verb);
    }
    o.start(t);
    o.stop(t + a + hold + rel + 0.05);
  }

  noise({ t = this.t, dur = 0.2, peak = 0.2, filter = 'bandpass', freq = 1000, q = 1, freqEnd = 0, out = this.sfx, a = 0.008 } = {}) {
    if (!this.ctx) return;
    const c = this.ctx;
    const s = c.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter();
    f.type = filter;
    f.frequency.setValueAtTime(freq, t);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    f.Q.value = q;
    const g = c.createGain();
    this.env(g, t, a, peak, 0, dur);
    s.connect(f).connect(g).connect(out);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + a + 0.05);
  }

  /* ---------- warm musical effects ---------- */

  whistle(long = false) {
    if (!this.ctx) return;
    const c = this.ctx;
    const blasts = long ? [[0, 0.85]] : [[0, 0.24], [0.34, 0.48]];
    for (const [off, dur] of blasts) {
      const t = this.t + off;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.06);
      g.gain.setValueAtTime(0.11, t + dur);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1550;
      g.connect(lp).connect(this.sfx);
      const v = c.createGain();
      v.gain.value = 0.4;
      lp.connect(v).connect(this.verb);
      const lfo = c.createOscillator();
      lfo.frequency.value = 5.0;
      const lg = c.createGain();
      lg.gain.value = 5;
      lfo.connect(lg);
      /* Warm wooden toy train triad (triangle + sine, no harsh sawtooth) */
      for (const f of [440, 554.37, 659.25]) {
        const o = c.createOscillator();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f * 0.96, t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.07);
        lg.connect(o.detune);
        o.connect(g);
        o.start(t);
        o.stop(t + dur + 0.32);
      }
      lfo.start(t);
      lfo.stop(t + dur + 0.32);
      this.noise({ t, dur: dur * 0.8, peak: 0.018, freq: 1800, q: 1.0, a: 0.05 });
    }
  }

  /* Subtle cozy chuff — soft low-passed breath, only audible at low speeds */
  chuff(strength = 1) {
    if (!this.ctx) return;
    this.noise({ dur: 0.14, peak: 0.025 * strength, filter: 'lowpass', freq: 440, freqEnd: 200, q: 0.7 });
  }

  /* Soft wooden marimba pluck when changing lanes */
  lane(dir) {
    const base = dir < 0 ? 523.25 : 587.33;
    this.tone(base, { type: 'sine', peak: 0.065, rel: 0.14, verb: 0.15 });
    this.tone(base * 1.5, { type: 'sine', peak: 0.025, rel: 0.09, verb: 0.1, t: this.t + 0.02 });
  }

  carrot() {
    const now = performance.now();
    if (now - this.chimeT > 1800) this.chime = 0;
    this.chimeT = now;
    const steps = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
    const m = 74 + steps[Math.min(this.chime++, steps.length - 1)];
    this.tone(NOTE(m), { type: 'sine', peak: 0.13, rel: 0.38, verb: 0.35 });
    this.tone(NOTE(m + 12), { type: 'sine', peak: 0.05, rel: 0.24, verb: 0.25, t: this.t + 0.025 });
  }

  pop() {
    this.noise({ dur: 0.05, peak: 0.16, filter: 'bandpass', freq: 1400, q: 1.2 });
    this.tone(720, { type: 'sine', peak: 0.12, rel: 0.11, slide: 0.45, verb: 0.2 });
  }

  bell() {
    for (const [d, f] of [[0, 1174.66], [0.28, 987.77]]) {
      const t = this.t + d;
      this.tone(f, { t, type: 'sine', peak: 0.12, rel: 0.9, verb: 0.45 });
      this.tone(f * 2.0, { t, type: 'sine', peak: 0.04, rel: 0.5, verb: 0.35 });
    }
  }

  boing() {
    this.tone(240, { type: 'sine', peak: 0.18, hold: 0.03, rel: 0.22, slide: 2.1, verb: 0.2 });
  }

  hop() {
    this.tone(360, { type: 'sine', peak: 0.1, rel: 0.14, slide: 1.6, verb: 0.18 });
  }

  cheer() {
    const t = this.t;
    [72, 76, 79, 84].forEach((m, i) => this.tone(NOTE(m), { type: 'sine', t: t + i * 0.07, peak: 0.13, rel: 0.45, verb: 0.35 }));
  }

  click() {
    this.tone(880, { type: 'sine', peak: 0.07, rel: 0.05, verb: 0.08 });
  }
  move() {
    this.tone(620, { type: 'sine', peak: 0.055, rel: 0.055, verb: 0.08 });
  }

  moo() {
    const t = this.t;
    this.tone(145, { type: 'triangle', t, a: 0.12, peak: 0.1, hold: 0.35, rel: 0.35, slide: 0.78, verb: 0.2 });
  }
  baa() {
    const t = this.t;
    this.tone(360, { type: 'triangle', t, a: 0.05, peak: 0.08, hold: 0.28, rel: 0.22, slide: 0.92, verb: 0.2 });
  }
  neigh() {
    this.tone(620, { type: 'triangle', a: 0.05, peak: 0.07, hold: 0.22, rel: 0.25, slide: 0.58, verb: 0.2 });
  }
  animal(sound) {
    ({ moo: () => this.moo(), baa: () => this.baa(), neigh: () => this.neigh() }[sound] || (() => this.hop()))();
  }

  whoosh() {
    this.noise({ dur: 0.85, peak: 0.12, filter: 'bandpass', freq: 280, freqEnd: 1800, q: 1.1, a: 0.2 });
    [60, 64, 67, 72, 76, 84].forEach((m, i) => this.tone(NOTE(m), { type: 'sine', t: this.t + i * 0.055, peak: 0.06, rel: 0.25, verb: 0.35 }));
  }

  /* Dreamy gentle space chime (only for satellites & space missions, never obstacles!) */
  satBeeps() {
    if (!this.ctx) return;
    [880, 1174.66, 1318.51].forEach((f, i) => this.tone(f, { t: this.t + i * 0.11, type: 'sine', peak: 0.065, hold: 0.03, rel: 0.35, verb: 0.5 }));
  }

  shutter() {
    if (!this.ctx) return;
    this.noise({ dur: 0.035, peak: 0.22, filter: 'bandpass', freq: 1800, q: 1.2 });
    this.tone(1800, { t: this.t + 0.02, type: 'sine', peak: 0.06, rel: 0.06, verb: 0.1 });
  }

  /* Gentle comical muted bump — never loud or harsh */
  oops() {
    this.tone(NOTE(62), { type: 'sine', peak: 0.11, rel: 0.18, slide: 0.85, verb: 0.15 });
    this.tone(NOTE(58), { type: 'sine', peak: 0.10, rel: 0.28, slide: 0.82, t: this.t + 0.14, verb: 0.15 });
  }

  fanfare() {
    const t = this.t;
    const seq = [[67, 0], [72, 0.15], [76, 0.3], [79, 0.45], [76, 0.75], [79, 0.9], [84, 1.05]];
    for (const [m, d] of seq) {
      this.tone(NOTE(m), { type: 'triangle', t: t + d, peak: 0.12, hold: 0.1, rel: 0.4, verb: 0.38 });
      this.tone(NOTE(m + 12), { type: 'sine', t: t + d, peak: 0.045, hold: 0.08, rel: 0.35, verb: 0.35 });
    }
    this.tone(NOTE(48), { type: 'sine', t: t + 1.05, peak: 0.15, hold: 0.4, rel: 0.8, verb: 0.25 });
  }

  star(i) {
    this.tone(NOTE(76 + i * 5), { type: 'sine', peak: 0.15, rel: 0.6, verb: 0.4 });
    this.tone(NOTE(88 + i * 5), { type: 'sine', peak: 0.06, rel: 0.5, t: this.t + 0.035, verb: 0.4 });
  }

  firework() {
    this.noise({ dur: 0.4, peak: 0.07, filter: 'lowpass', freq: 520, q: 0.6 });
    this.tone(520, { type: 'sine', t: this.t + 0.04, peak: 0.05, rel: 0.35, slide: 1.5, verb: 0.45 });
  }

  /* Warm ascending musical chime for rocket countdown (5 -> 1 -> BLAST OFF!) */
  countdownNote(step) {
    if (!this.ctx) return;
    const t = this.t;
    const notes = { 5: 72, 4: 74, 3: 76, 2: 79, 1: 81 }; /* C5 D5 E5 G5 A5 */
    if (step === 0) {
      /* Joyful triumphant C6 launch chord */
      [72, 76, 79, 84].forEach((m, i) => {
        this.tone(NOTE(m), { t: t + i * 0.035, type: 'triangle', peak: 0.12, hold: 0.08, rel: 0.55, verb: 0.45 });
        this.tone(NOTE(m + 12), { t: t + i * 0.035, type: 'sine', peak: 0.045, rel: 0.4, verb: 0.4 });
      });
      return;
    }
    const m = notes[step] || 76;
    this.tone(NOTE(m), { t, type: 'sine', peak: 0.14, hold: 0.04, rel: 0.38, verb: 0.38 });
    this.tone(NOTE(m + 12), { t: t + 0.015, type: 'sine', peak: 0.045, rel: 0.25, verb: 0.3 });
  }

  /* Sparkly ascending harp glissando for Rainbow Celebration Arches */
  magicArch() {
    if (!this.ctx) return;
    const t = this.t;
    [72, 74, 76, 79, 81, 84, 88].forEach((m, i) => {
      this.tone(NOTE(m), { t: t + i * 0.055, type: 'sine', peak: 0.11, rel: 0.48, verb: 0.45 });
    });
  }

  /* Cute joyful party jingle for mission celebrations (Ice Cream, Zoo, Beach) */
  partyHorn() {
    if (!this.ctx) return;
    const t = this.t;
    [[72, 0], [76, 0.09], [79, 0.18], [84, 0.28], [88, 0.40]].forEach(([m, off]) => {
      this.tone(NOTE(m), { t: t + off, type: 'triangle', peak: 0.11, hold: 0.05, rel: 0.38, verb: 0.38 });
      this.tone(NOTE(m + 12), { t: t + off, type: 'sine', peak: 0.04, rel: 0.28, verb: 0.32 });
    });
  }

  /* ---------- lush relaxing procedural music ---------- */

  play(song) {
    this.stopMusic();
    if (!this.ctx) return;
    const s = { key: 0, tempo: 104, voice: 'marimba', minor: false, pentatonic: false, ...song };
    /* Keep tempos relaxed and cheerful */
    const tempo = Math.min(112, Math.max(92, s.tempo * 0.92));
    const r = rng(s.key * 31 + s.tempo);
    const scale = s.pentatonic ? PENTA : s.minor ? MINOR : MAJOR;
    const root = 60 + s.key - (s.key > 6 ? 12 : 0);
    const prog = s.minor ? [0, 5, 3, 4] : [0, 4, 5, 3];
    const beat = 60 / tempo / 2;
    const deg = (d) => {
      const n = scale.length;
      const o = Math.floor(d / n);
      return scale[((d % n) + n) % n] + o * 12;
    };
    const motif = [];
    let d = 4;
    for (let i = 0; i < 16; i++) {
      if (r() < 0.32) motif.push(null);
      else {
        d += Math.round((r() - 0.5) * 2.5);
        d = Math.max(0, Math.min(9, d));
        motif.push(d);
      }
    }
    const rhythm = [1, 0, 1, 0, 1, 0, 1, 0];
    const seq = { step: 0, next: this.t + 0.1, timer: 0, s };
    const voice = (m, t, dur, peak) => {
      const f = NOTE(m);
      const out = this.music;
      switch (s.voice) {
        case 'steel':
          this.tone(f, { t, type: 'sine', peak, rel: dur * 2.4, out, verb: 0.45 });
          this.tone(f * 2.0, { t, type: 'sine', peak: peak * 0.28, rel: dur * 1.1, out, verb: 0.25 });
          break;
        case 'koto':
          this.tone(f, { t, type: 'triangle', peak: peak * 0.85, rel: dur * 2.6, out, verb: 0.5, slide: 0.996 });
          this.tone(f * 2, { t, type: 'sine', peak: peak * 0.16, rel: dur * 0.8, out });
          break;
        case 'accordion':
          /* Soft warm flute/clarinet tone instead of buzzy sawtooth/square */
          this.tone(f, { t, type: 'triangle', peak: peak * 0.72, a: 0.04, hold: dur * 0.65, rel: 0.18, out, detune: 4, verb: 0.35 });
          this.tone(f, { t, type: 'sine', peak: peak * 0.55, a: 0.04, hold: dur * 0.65, rel: 0.18, out, detune: -4, verb: 0.3 });
          break;
        case 'guitar':
          this.tone(f, { t, type: 'triangle', peak: peak * 0.85, rel: dur * 3.0, out, verb: 0.42 });
          this.tone(f * 2, { t, type: 'sine', peak: peak * 0.14, rel: dur * 1.2, out });
          break;
        case 'bell':
          this.tone(f, { t, type: 'sine', peak: peak * 0.85, rel: dur * 4.0, out, verb: 0.65 });
          this.tone(f * 2.76, { t, type: 'sine', peak: peak * 0.1, rel: dur * 1.8, out, verb: 0.55 });
          break;
        case 'pluck':
          this.tone(f, { t, type: 'triangle', peak: peak * 0.75, rel: dur * 1.9, out, verb: 0.45 });
          this.tone(f * 2, { t, type: 'sine', peak: peak * 0.18, rel: dur * 0.9, out });
          break;
        default: /* warm marimba */
          this.tone(f, { t, type: 'sine', peak, rel: dur * 1.8, out, verb: 0.38 });
          this.tone(f * 4, { t, type: 'sine', peak: peak * 0.07, rel: dur * 0.25, out });
      }
    };
    const tick = () => {
      while (seq.next < this.t + 0.25) {
        const st = seq.step;
        const t = seq.next;
        const bar = Math.floor(st / 8) % 4;
        const chordDeg = prog[bar];
        const e = st % 8;
        const section = Math.floor(st / 32) % 4;
        /* Warm soft bass */
        if (e === 0 || e === 4) {
          const bm = root - 24 + deg(chordDeg + (e === 4 ? 4 : 0));
          this.tone(NOTE(bm), { t, type: 'sine', peak: 0.22, hold: beat * 1.1, rel: 0.22, out: this.music, verb: 0.08 });
        }
        /* Gentle warm chord pad on beat 2 & 4 */
        if (e === 2 || e === 6) {
          for (const k of [0, 2, 4]) {
            const cm = root - 12 + deg(chordDeg + k);
            this.tone(NOTE(cm), { t, type: 'sine', peak: 0.032, a: 0.02, hold: 0.06, rel: 0.26, out: this.music, verb: 0.22 });
          }
        }
        /* Airy unhurried melody */
        if (section !== 1 || e % 4 === 0) {
          const mi = (bar * 8 + e) % 16;
          const n = motif[mi];
          if (n !== null && rhythm[e] && !(section === 2 && bar === 3 && e > 3)) {
            const m = root + deg(n + (section === 2 ? 2 : 0));
            voice(m, t, beat * 1.4, 0.12);
          }
        }
        /* Very soft warm heartbeat kick on beat 1 only — zero hissy hi-hats! */
        if (e === 0) this.tone(95, { t, type: 'sine', peak: 0.12, rel: 0.14, slide: 0.45, out: this.music, verb: 0 });
        seq.step++;
        seq.next += beat;
      }
    };
    seq.timer = setInterval(tick, 70);
    tick();
    this.seq = seq;
  }

  stopMusic() {
    if (this.seq) clearInterval(this.seq.timer);
    this.seq = null;
  }
}

export const audio = new Audio();

/* Spoken words for little ones — calm, warm, and unhurried.
   Respects audio.voiceOn and a cooldown for non-essential chatter so the
   game never talks nonstop or interrupts itself. */
let clips = null, clipsP = null, cur = null, voiceGain = null, speakSeq = 0, lastSpokeAt = 0;
const vbuf = new Map();
function vnorm(t) {
  return t.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function loadClips() {
  if (!clipsP) clipsP = fetch('voice/index.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((j) => (clips = j));
  return clipsP;
}
loadClips();
function clipBuffer(id) {
  if (!vbuf.has(id)) {
    vbuf.set(id, fetch(`voice/${id}.mp3`).then((r) => r.arrayBuffer()).then((b) => new Promise((res, rej) => audio.ctx.decodeAudioData(b, res, rej))).catch(() => null));
  }
  return vbuf.get(id);
}
export function preloadSpeech(texts) {
  loadClips().then(() => {
    if (!audio.ctx) return;
    for (const t of texts) {
      const id = clips[vnorm(t)];
      if (id) clipBuffer(id);
    }
  });
}
export function stopVoice() {
  speakSeq++;
  if (cur) {
    try { cur.stop(); } catch (e) { /* */ }
    cur = null;
  }
  try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* */ }
}
export function speak(text, opts = {}) {
  if (!audio.voiceOn || !text) return;
  const now = performance.now();
  /* Optional ambient lines wait for a generous breather so the game stays calm */
  if (opts.ambient && (cur || now - lastSpokeAt < (opts.cooldown || 14000))) return;
  lastSpokeAt = now;
  const seq = ++speakSeq;
  if (!clips) {
    loadClips().then(() => { if (seq === speakSeq) speak(text, opts); });
    return;
  }
  const id = clips[vnorm(text)];
  if (id && audio.ctx) {
    if (cur) {
      try { cur.stop(); } catch (e) { /* */ }
      cur = null;
    }
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* */ }
    clipBuffer(id).then((buf) => {
      if (seq !== speakSeq || !audio.voiceOn) return;
      if (!buf) return ttsSpeak(text, opts);
      const c = audio.ctx;
      if (!voiceGain) {
        voiceGain = c.createGain();
        voiceGain.gain.value = 1.0;
        voiceGain.connect(audio.master);
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      src.connect(voiceGain);
      src.start();
      cur = src;
      audio.duck(0.45);
      src.onended = () => {
        if (cur === src) {
          cur = null;
          audio.duck(1);
        }
      };
    });
    return;
  }
  ttsSpeak(text, opts);
}

/* Plays an exact [offset, offset + dur] slice of a pre-recorded voice clip
   with a tiny click-free envelope so timed sequences like the rocket
   countdown align 1:1 with the on-screen numbers and chimes. */
export function speakClipSlice(text, offset, dur, fallbackText = '') {
  if (!audio.voiceOn || !text) return;
  lastSpokeAt = performance.now();
  const seq = ++speakSeq;
  if (!clips) {
    loadClips().then(() => { if (seq === speakSeq) speakClipSlice(text, offset, dur, fallbackText); });
    return;
  }
  const id = clips[vnorm(text)];
  if (id && audio.ctx) {
    if (cur) {
      try { cur.stop(); } catch (e) { /* */ }
      cur = null;
    }
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* */ }
    clipBuffer(id).then((buf) => {
      if (seq !== speakSeq || !audio.voiceOn) return;
      if (!buf) {
        if (fallbackText) ttsSpeak(fallbackText);
        return;
      }
      const c = audio.ctx;
      if (!voiceGain) {
        voiceGain = c.createGain();
        voiceGain.gain.value = 1.0;
        voiceGain.connect(audio.master);
      }
      const start = Math.max(0, Math.min(buf.duration - 0.02, offset));
      const len = Math.max(0.04, Math.min(dur, buf.duration - start));
      const now = c.currentTime;
      const env = c.createGain();
      const fin = Math.min(0.012, len * 0.2);
      const fout = Math.min(0.024, len * 0.25);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(1.0, now + fin);
      env.gain.setValueAtTime(1.0, now + Math.max(fin, len - fout));
      env.gain.linearRampToValueAtTime(0.0001, now + len);
      const src = c.createBufferSource();
      src.buffer = buf;
      src.connect(env).connect(voiceGain);
      src.start(now, start, len);
      cur = src;
      audio.duck(0.45);
      src.onended = () => {
        if (cur === src) {
          cur = null;
          audio.duck(1);
        }
      };
    });
    return;
  }
  if (fallbackText) ttsSpeak(fallbackText);
}

let voice = null;
function ttsSpeak(text, { pitch = 1.2, rate = 0.95 } = {}) {
  if (!audio.voiceOn) return;
  try {
    if (window.BunnyNative && window.BunnyNative.speak) {
      window.BunnyNative.speak(text);
      return;
    }
    const ss = window.speechSynthesis;
    if (!ss) return;
    if (!voice) {
      const vs = ss.getVoices();
      voice = vs.find((v) => /en[-_]US/i.test(v.lang) && /female|samantha|google us/i.test(v.name)) || vs.find((v) => /^en/i.test(v.lang)) || null;
    }
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.pitch = pitch;
    u.rate = rate;
    ss.speak(u);
  } catch (e) {
    /* no voice: fine */
  }
}
