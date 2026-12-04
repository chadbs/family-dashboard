/* All sound is synthesised live with Web Audio: no files to download.
   Music is a little procedural band in the level's key; effects are the
   steam whistle, chuffs, bells, chimes, pops and animal noises. */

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
      this.master.gain.value = 0.9;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      this.master.connect(comp).connect(c.destination);
      this.music = c.createGain();
      this.music.gain.value = this.musicOn ? 0.32 : 0;
      this.sfx = c.createGain();
      this.sfx.gain.value = this.sfxOn ? 0.9 : 0;
      this.music.connect(this.master);
      this.sfx.connect(this.master);
      /* a short room reverb for warmth */
      this.verb = c.createConvolver();
      this.verb.buffer = this.impulse(1.6);
      const vg = c.createGain();
      vg.gain.value = 0.22;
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
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    }
    return b;
  }

  get t() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  setMusic(on) {
    this.musicOn = on;
    if (this.music) this.music.gain.setTargetAtTime(on ? 0.32 : 0, this.t, 0.2);
  }
  setSfx(on) {
    this.sfxOn = on;
    if (this.sfx) this.sfx.gain.setTargetAtTime(on ? 0.9 : 0, this.t, 0.1);
  }
  duck(v) {
    if (this.music && this.musicOn) this.music.gain.setTargetAtTime(0.32 * v, this.t, 0.15);
  }

  env(g, t, a, peak, hold, rel) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.setValueAtTime(peak, t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
  }

  tone(freq, { type = 'sine', t = this.t, a = 0.005, peak = 0.3, hold = 0.02, rel = 0.3, out = this.sfx, verb = 0.3, detune = 0, slide = 0 } = {}) {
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

  noise({ t = this.t, dur = 0.2, peak = 0.3, filter = 'bandpass', freq = 1200, q = 1, freqEnd = 0, out = this.sfx, a = 0.005 } = {}) {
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

  /* ---------- effects ---------- */

  whistle(long = false) {
    if (!this.ctx) return;
    const c = this.ctx;
    const blasts = long ? [[0, 1.1]] : [[0, 0.32], [0.45, 0.7]];
    for (const [off, dur] of blasts) {
      const t = this.t + off;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.06);
      g.gain.setValueAtTime(0.16, t + dur);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
      g.connect(this.sfx);
      const v = c.createGain();
      v.gain.value = 0.5;
      g.connect(v).connect(this.verb);
      const lfo = c.createOscillator();
      lfo.frequency.value = 5.5;
      const lg = c.createGain();
      lg.gain.value = 6;
      lfo.connect(lg);
      for (const f of [523.25, 659.25, 783.99]) {
        const o = c.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f * 0.94, t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.08);
        lg.connect(o.detune);
        const bp = c.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = f * 2;
        bp.Q.value = 2;
        o.connect(bp).connect(g);
        o.start(t);
        o.stop(t + dur + 0.35);
      }
      lfo.start(t);
      lfo.stop(t + dur + 0.35);
      this.noise({ t, dur: dur + 0.1, peak: 0.05, freq: 3000, q: 0.7, a: 0.05 });
    }
  }

  chuff(strength = 1) {
    if (!this.ctx) return;
    this.noise({ dur: 0.16, peak: 0.08 * strength, filter: 'bandpass', freq: 700, freqEnd: 260, q: 0.8 });
    this.noise({ dur: 0.06, peak: 0.03 * strength, filter: 'highpass', freq: 3500, q: 0.5 });
  }

  carrot() {
    const now = performance.now();
    if (now - this.chimeT > 1600) this.chime = 0;
    this.chimeT = now;
    const steps = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
    const m = 76 + steps[Math.min(this.chime++, steps.length - 1)];
    this.tone(NOTE(m), { type: 'triangle', peak: 0.22, rel: 0.35 });
    this.tone(NOTE(m + 12), { type: 'sine', peak: 0.1, rel: 0.25, t: this.t + 0.03 });
  }

  pop() {
    this.noise({ dur: 0.08, peak: 0.35, filter: 'highpass', freq: 1500 });
    this.tone(900, { type: 'sine', peak: 0.2, rel: 0.12, slide: 0.4 });
  }

  bell() {
    for (const [d, f] of [[0, 1568], [0.32, 1318.5]]) {
      const t = this.t + d;
      for (const [k, a] of [[1, 0.2], [2.76, 0.07], [5.4, 0.04]]) this.tone(f * k, { t, peak: a, rel: 1.2, verb: 0.5 });
    }
  }

  boing() {
    this.tone(220, { type: 'sine', peak: 0.3, hold: 0.05, rel: 0.25, slide: 2.4 });
  }

  hop() {
    this.tone(330, { type: 'triangle', peak: 0.15, rel: 0.15, slide: 1.8 });
  }

  cheer() {
    const t = this.t;
    [72, 76, 79, 84].forEach((m, i) => this.tone(NOTE(m), { type: 'triangle', t: t + i * 0.07, peak: 0.18, rel: 0.4 }));
    this.noise({ t, dur: 0.6, peak: 0.06, freq: 2500, q: 0.4, a: 0.05 });
  }

  click() {
    this.tone(1200, { type: 'sine', peak: 0.12, rel: 0.05, verb: 0 });
  }
  move() {
    this.tone(700, { type: 'triangle', peak: 0.08, rel: 0.06, verb: 0 });
  }

  moo() {
    const t = this.t;
    this.tone(130, { type: 'sawtooth', t, a: 0.15, peak: 0.12, hold: 0.5, rel: 0.4, slide: 0.75, verb: 0.2 });
    this.tone(196, { type: 'sine', t, a: 0.15, peak: 0.08, hold: 0.5, rel: 0.4, slide: 0.75 });
  }
  baa() {
    if (!this.ctx) return;
    const c = this.ctx, t = this.t;
    const o = c.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = 380;
    const l = c.createOscillator();
    l.frequency.value = 22;
    const lg = c.createGain();
    lg.gain.value = 40;
    l.connect(lg).connect(o.frequency);
    const g = c.createGain();
    this.env(g, t, 0.05, 0.1, 0.4, 0.2);
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1200;
    o.connect(f).connect(g).connect(this.sfx);
    o.start(t); l.start(t);
    o.stop(t + 0.8); l.stop(t + 0.8);
  }
  neigh() {
    this.tone(700, { type: 'sawtooth', a: 0.05, peak: 0.08, hold: 0.3, rel: 0.3, slide: 0.5 });
  }
  animal(sound) {
    ({ moo: () => this.moo(), baa: () => this.baa(), neigh: () => this.neigh() }[sound] || (() => this.boing()))();
  }

  whoosh() {
    this.noise({ dur: 1.0, peak: 0.25, filter: 'bandpass', freq: 300, freqEnd: 3000, q: 1.2, a: 0.2 });
    [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => this.tone(NOTE(m), { type: 'square', t: this.t + i * 0.05, peak: 0.05, rel: 0.2 }));
  }

  /* a satellite calling down: bleep-bloop-bleep */
  satBeeps() {
    if (!this.ctx) return;
    [1320, 1760, 1480, 2093, 1760].forEach((f, i) => this.tone(f, { t: this.t + i * 0.11, type: 'square', peak: 0.05, hold: 0.04, rel: 0.06, verb: 0.4 }));
    this.tone(220, { type: 'sine', peak: 0.12, a: 0.3, hold: 0.4, rel: 0.6, slide: 2.5, verb: 0.5 });
  }

  shutter() {
    if (!this.ctx) return;
    this.noise({ dur: 0.04, peak: 0.5, filter: 'highpass', freq: 2500 });
    this.noise({ t: this.t + 0.09, dur: 0.06, peak: 0.4, filter: 'bandpass', freq: 1800, q: 2 });
    this.tone(2600, { t: this.t + 0.02, type: 'triangle', peak: 0.08, rel: 0.05, verb: 0 });
    /* camera-flash whine */
    this.tone(3000, { t: this.t + 0.15, peak: 0.04, a: 0.02, hold: 0.1, rel: 0.5, slide: 1.6, verb: 0.2 });
  }

  oops() {
    this.tone(NOTE(67), { type: 'triangle', peak: 0.15, rel: 0.2 });
    this.tone(NOTE(63), { type: 'triangle', peak: 0.15, rel: 0.4, t: this.t + 0.18 });
  }

  fanfare() {
    const t = this.t;
    const seq = [[67, 0], [72, 0.15], [76, 0.3], [79, 0.45], [76, 0.75], [79, 0.9], [84, 1.05]];
    for (const [m, d] of seq) {
      this.tone(NOTE(m), { type: 'square', t: t + d, peak: 0.06, hold: 0.1, rel: 0.25 });
      this.tone(NOTE(m), { type: 'triangle', t: t + d, peak: 0.15, hold: 0.1, rel: 0.35 });
    }
    this.tone(NOTE(48), { type: 'triangle', t: t + 1.05, peak: 0.2, hold: 0.4, rel: 0.8 });
  }

  star(i) {
    this.tone(NOTE(79 + i * 5), { type: 'triangle', peak: 0.2, rel: 0.6 });
    this.tone(NOTE(91 + i * 5), { type: 'sine', peak: 0.08, rel: 0.6, t: this.t + 0.04 });
  }

  firework() {
    this.noise({ dur: 0.5, peak: 0.12, filter: 'lowpass', freq: 600, q: 0.5 });
    this.noise({ t: this.t + 0.05, dur: 1.0, peak: 0.05, filter: 'highpass', freq: 5000, q: 0.5 });
  }

  /* ---------- music ---------- */

  play(song) {
    this.stopMusic();
    if (!this.ctx) return;
    const s = { key: 0, tempo: 110, voice: 'marimba', minor: false, pentatonic: false, ...song };
    const r = rng(s.key * 31 + s.tempo);
    const scale = s.pentatonic ? PENTA : s.minor ? MINOR : MAJOR;
    const root = 60 + s.key - (s.key > 6 ? 12 : 0);
    const prog = s.minor ? [0, 5, 3, 4] : [0, 4, 5, 3];
    const beat = 60 / s.tempo / 2; /* eighth notes */
    /* compose 4 bars of melody, then vary */
    const deg = (d) => {
      const n = scale.length;
      const o = Math.floor(d / n);
      return scale[((d % n) + n) % n] + o * 12;
    };
    const motif = [];
    let d = 4;
    for (let i = 0; i < 16; i++) {
      if (r() < 0.25) motif.push(null);
      else {
        d += Math.round((r() - 0.5) * 3);
        d = Math.max(0, Math.min(10, d));
        motif.push(d);
      }
    }
    const rhythm = [1, 0, 1, 1, 1, 0, 1, 0];
    const seq = { step: 0, next: this.t + 0.1, timer: 0, s };
    const voice = (m, t, dur, peak) => {
      const f = NOTE(m);
      const out = this.music;
      switch (s.voice) {
        case 'steel':
          this.tone(f, { t, type: 'sine', peak, rel: dur * 2.2, out, verb: 0.4 });
          this.tone(f * 2.01, { t, type: 'sine', peak: peak * 0.4, rel: dur, out, verb: 0.2 });
          break;
        case 'koto':
          this.tone(f, { t, type: 'triangle', peak, rel: dur * 2.5, out, verb: 0.5, slide: 0.995 });
          this.tone(f * 3, { t, type: 'sine', peak: peak * 0.2, rel: dur * 0.6, out });
          break;
        case 'accordion':
          this.tone(f, { t, type: 'sawtooth', peak: peak * 0.3, a: 0.03, hold: dur * 0.6, rel: 0.12, out, detune: 6, verb: 0.2 });
          this.tone(f, { t, type: 'square', peak: peak * 0.18, a: 0.03, hold: dur * 0.6, rel: 0.12, out, detune: -6 });
          break;
        case 'guitar':
          this.tone(f, { t, type: 'triangle', peak, rel: dur * 3, out, verb: 0.4 });
          this.tone(f * 2, { t, type: 'sawtooth', peak: peak * 0.07, rel: dur * 1.2, out });
          break;
        case 'bell':
          this.tone(f, { t, type: 'sine', peak: peak * 0.9, rel: dur * 4, out, verb: 0.8 });
          this.tone(f * 2.76, { t, type: 'sine', peak: peak * 0.15, rel: dur * 2, out, verb: 0.8 });
          break;
        case 'pluck':
          this.tone(f, { t, type: 'sawtooth', peak: peak * 0.25, rel: dur * 1.4, out, verb: 0.5 });
          this.tone(f, { t, type: 'sine', peak: peak * 0.7, rel: dur * 1.8, out });
          break;
        default: /* marimba */
          this.tone(f, { t, type: 'sine', peak, rel: dur * 1.6, out, verb: 0.35 });
          this.tone(f * 4, { t, type: 'sine', peak: peak * 0.12, rel: dur * 0.3, out });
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
        /* bass */
        if (e === 0 || e === 4 || (e === 6 && r() < 0.5)) {
          const bm = root - 24 + deg(chordDeg + (e === 4 ? 4 : 0));
          this.tone(NOTE(bm), { t, type: 'triangle', peak: 0.28, hold: beat * 0.8, rel: 0.12, out: this.music, verb: 0 });
        }
        /* chords: off-beat chops */
        if (e % 2 === 1 && section !== 3) {
          for (const k of [0, 2, 4]) {
            const cm = root - 12 + deg(chordDeg + k);
            this.tone(NOTE(cm), { t, type: 'triangle', peak: 0.035, hold: 0.04, rel: 0.12, out: this.music, verb: 0.1 });
          }
        }
        /* melody */
        if (section !== 1 || e % 2 === 0) {
          const mi = (bar * 8 + e) % 16 + (bar >= 2 ? 0 : 0);
          const n = motif[mi];
          if (n !== null && rhythm[e] && !(section === 2 && bar === 3 && e > 3)) {
            const m = root + deg(n + (section === 2 ? 2 : 0));
            voice(m, t, beat, 0.13);
          }
        }
        /* drums */
        if (e === 0 || e === 4) this.tone(110, { t, type: 'sine', peak: 0.25, rel: 0.12, slide: 0.4, out: this.music, verb: 0 });
        if (e === 2 || e === 6) this.noise({ t, dur: 0.1, peak: 0.07, filter: 'bandpass', freq: 1800, q: 0.7, out: this.music });
        this.noise({ t, dur: 0.03, peak: e % 2 ? 0.02 : 0.035, filter: 'highpass', freq: 7000, q: 0.5, out: this.music });
        seq.step++;
        seq.next += beat;
      }
    };
    seq.timer = setInterval(tick, 60);
    tick();
    this.seq = seq;
  }

  stopMusic() {
    if (this.seq) clearInterval(this.seq.timer);
    this.seq = null;
  }
}

export const audio = new Audio();

/* Spoken words for little ones who can't read yet. Every line the game
   says was recorded with a real voice (game/voice, see voice.js); those
   play through Web Audio, with the music dipped underneath. Anything
   without a recording falls back to Android TTS through the app's bridge,
   or the browser's own voice. */
let clips = null, clipsP = null, cur = null, voiceGain = null, speakSeq = 0;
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
/* Warm the cache for lines that are about to be needed. */
export function preloadSpeech(texts) {
  loadClips().then(() => {
    if (!audio.ctx) return;
    for (const t of texts) {
      const id = clips[vnorm(t)];
      if (id) clipBuffer(id);
    }
  });
}
function stopVoice() {
  if (cur) {
    try { cur.stop(); } catch (e) { /* */ }
    cur = null;
  }
  try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* */ }
}
export function speak(text, opts) {
  const seq = ++speakSeq;
  if (!clips) {
    loadClips().then(() => { if (seq === speakSeq) speak(text, opts); });
    return;
  }
  const id = clips[vnorm(text)];
  if (id && audio.ctx) {
    stopVoice();
    clipBuffer(id).then((buf) => {
      if (seq !== speakSeq) return;
      if (!buf) return ttsSpeak(text, opts);
      const c = audio.ctx;
      if (!voiceGain) {
        voiceGain = c.createGain();
        voiceGain.gain.value = 1.15;
        voiceGain.connect(audio.master);
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      src.connect(voiceGain);
      src.start();
      cur = src;
      audio.duck(0.4);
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

let voice = null;
function ttsSpeak(text, { pitch = 1.25, rate = 0.95 } = {}) {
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
