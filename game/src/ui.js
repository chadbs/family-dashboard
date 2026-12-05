import { input } from './input.js';
import { audio, speak } from './audio.js';
import { hex, clamp } from './util.js';
import { LANE_W } from './track.js';
import { HAZARD_INFO, ANIMAL_EMOJI } from './hazards.js';

export const $ = (id) => document.getElementById(id);

export function show(id) {
  document.querySelectorAll('.screen').forEach((s) => {
    if (s.id === id) s.classList.add('on');
    else if (!(id === 'pause' || id === 'results') || s.id !== 'hud') s.classList.remove('on');
  });
}
export function hide(id) {
  $(id).classList.remove('on');
}

/* Focus navigation for TV remotes: arrows move between buttons by where
   they are on screen; OK presses the focused one. */
export class Nav {
  constructor() {
    this.items = [];
    this.i = 0;
    this.active = false;
    this.custom = null;
    input.on((a) => {
      if (!this.active) return;
      if (this.custom && this.custom(a) === true) return;
      if (a === 'ok') {
        const el = this.items[this.i];
        if (el) {
          audio.click();
          el.click();
        }
      } else if (a === 'back') {
        this.onBack && this.onBack();
      } else if (['up', 'down', 'left', 'right'].includes(a)) this.move(a);
    });
  }
  set(items, start = 0, { custom = null, onBack = null } = {}) {
    this.items = items.filter(Boolean);
    this.custom = custom;
    this.onBack = onBack;
    this.active = true;
    this.focus(clamp(start, 0, this.items.length - 1));
  }
  off() {
    this.active = false;
    this.items.forEach((e) => e.classList.remove('focus'));
  }
  focus(i) {
    this.items.forEach((e) => e.classList.remove('focus'));
    this.i = i;
    const el = this.items[i];
    if (el && input.lastDevice !== 'touch') el.classList.add('focus');
    if (el && el.scrollIntoView && el.closest('.shop')) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  move(dir) {
    const cur = this.items[this.i];
    if (!cur) return;
    const a = cur.getBoundingClientRect();
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best = -1, bs = 1e9;
    this.items.forEach((el, k) => {
      if (k === this.i) return;
      const b = el.getBoundingClientRect();
      const bx = b.left + b.width / 2, by = b.top + b.height / 2;
      const dx = bx - ax, dy = by - ay;
      const ok = dir === 'left' ? dx < -4 : dir === 'right' ? dx > 4 : dir === 'up' ? dy < -4 : dy > 4;
      if (!ok) return;
      const main = dir === 'left' || dir === 'right' ? Math.abs(dx) : Math.abs(dy);
      const cross = dir === 'left' || dir === 'right' ? Math.abs(dy) : Math.abs(dx);
      const s = main + cross * 2.2;
      if (s < bs) { bs = s; best = k; }
    });
    if (best >= 0) {
      audio.move();
      input.lastDevice = input.lastDevice === 'touch' ? 'keys' : input.lastDevice;
      this.focus(best);
    }
  }
}

/* ---------- the in-game HUD ---------- */
export class HUD {
  constructor() {
    this.toastT = 0;
    for (const [id, a] of [['btnUp', 'up'], ['btnDown', 'down'], ['btnToot', 'ok'], ['btnTurbo', 'turbo'], ['btnCam', 'camera'], ['btnPause', 'back'], ['jl', 'left'], ['jr', 'right']]) input.bind($(id), a);
    this.sc = $('scout').getContext('2d');
    /* swipe left / right anywhere on a phone to change tracks */
    let sx = null, sy = 0;
    const hud = $('hud');
    window.addEventListener('pointerdown', (e) => {
      if (!hud.classList.contains('on') || e.target.closest('button,.lever,.jarrow,.panel')) return;
      sx = e.clientX;
      sy = e.clientY;
    });
    window.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) input.emit(dx < 0 ? 'left' : 'right');
    });
  }

  startLevel(g) {
    this.g = g;
    document.body.classList.toggle('little', g.little);
    const goal = $('goal');
    goal.innerHTML = '';
    for (let i = 0; i < g.goal; i++) goal.appendChild(document.createElement('i'));
    this.setCarrots(0, 0);
    this.setThrottle(g.little ? 1 : 2);
    this.turbo(false);
    this.lastPrompt = null;
    this.setHearts(g.hearts, g.maxHearts);
    $('hearts').style.display = g.little ? 'none' : '';
    this.setLane(g.lane);
    /* the big button: TOOT! for big engineers, JUMP! for little ones */
    $('btnToot').innerHTML = g.little ? '🐰<span>JUMP!</span>' : '📯<span>TOOT!</span>';
    this.buildScout(g);
    $('nextStop').classList.remove('on');
    if (g.mission) this.mission(g.mission);
  }

  /* The mission card: who, where from, where to. */
  /* the journey bar: k = 0..1 of the way there, null hides it */
  trip(k, icon) {
    const el = $('trip');
    if (!el) return;
    if (k === null || k === undefined) {
      if (this.tripOn) el.classList.remove('on');
      this.tripOn = false;
      return;
    }
    if (!this.tripOn) el.classList.add('on');
    this.tripOn = true;
    if (icon !== this.tripIcon) {
      this.tripIcon = icon;
      $('tripPlace').textContent = icon;
    }
    const pct = Math.round(k * 1000) / 10;
    if (pct !== this.tripPct) {
      this.tripPct = pct;
      $('tripFill').style.width = pct + '%';
      $('tripLoco').style.left = `calc(${(pct / 100).toFixed(3)} * (100% - var(--u) * 5) + var(--u) * 2)`;
      el.classList.toggle('close', k > 0.8);
    }
  }

  mission(m) {
    const el = $('nextStop');
    if (!m) {
      el.classList.remove('on');
      return;
    }
    const face = { turtle: '🐢', giraffe: '🦒' }[m.kind] || '🐰';
    const who = m.type === 'baby' ? '🍼' + face : face.repeat(Math.min(4, m.members.length));
    const place = (st) => st.place.name.replace(/^the /, '');
    const dot = (st) => `<span class="dot" style="background:${hex(st.color)}">${m.type === 'space' && st === m.dest ? '🚀' : st.place.icon}</span>`;
    let html;
    if (m.done) html = `<span class="mk">⭐</span><span class="mt">Mission complete!</span>`;
    else if (m.boarded < m.members.length)
      html = `<span class="mk">${m.type === 'rescue' ? '🆘' : ''}${who}</span><span class="mt">Pick up at</span>${dot(m.from)}<span class="ar">➜</span>${dot(m.dest)}`;
    else html = `<span class="mk">${who}</span><span class="mt">Going to</span>${dot(m.dest)}<b>${m.type === 'space' ? 'Space!' : place(m.dest)}</b>`;
    el.innerHTML = html;
    el.classList.add('on');
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }

  delivered(n, goal, kind) {
    const el = $('goal').children[n - 1];
    if (el) {
      el.className = 'got';
      el.textContent = { turtle: '🐢', giraffe: '🦒' }[kind] || '🐰';
    }
  }

  setCarrots(n, delta) {
    $('carrotN').textContent = n;
    if (delta) {
      const p = $('carrotPlus');
      p.textContent = (delta > 0 ? '+' : '') + delta;
      p.className = '';
      void p.offsetWidth;
      p.className = 'show' + (delta < 0 ? ' minus' : '');
    }
  }

  setThrottle(t) {
    document.querySelectorAll('#notches div').forEach((d) => d.classList.toggle('on', +d.dataset.n === t));
  }

  setHearts(n, max, gained) {
    const el = $('hearts');
    let h = '';
    for (let i = 0; i < max; i++) h += `<span class="${i < n ? 'on' : 'off'}${gained && i === n - 1 ? ' pop' : ''}">${i < n ? '❤️' : '🤍'}</span>`;
    el.innerHTML = h;
    el.classList.remove('hurt');
    void el.offsetWidth;
    if (!gained) el.classList.add('hurt');
  }

  setLane(l) {
    const el = $('lanes');
    [...el.children].forEach((c, i) => c.classList.toggle('on', i === l));
  }

  countdown(text) {
    const el = $('countdown');
    el.textContent = text;
    el.className = 'countdown';
    void el.offsetWidth;
    el.className = 'countdown on';
  }

  scoutSnap() {
    this.snapT = 0.35;
    if (!this.g || !this.g.little) audio.tone(1760, { type: 'sine', peak: 0.025, rel: 0.05 });
  }

  turbo(on) {
    $('speedlines').classList.toggle('on', on);
  }

  toast(text, emoji = '') {
    const t = $('toast');
    t.textContent = `${emoji} ${text}`;
    t.classList.add('on');
    this.toastT = 2.6;
  }

  combo(n) {
    const el = $('combo');
    el.textContent = `x${n}`;
    el.className = 'combo';
    void el.offsetWidth;
    el.className = 'combo on' + (n >= 10 ? ' party' : n >= 6 ? ' hot' : '');
  }

  hint(kind) {
    this.hintKind = kind;
  }

  prompt(kind) {
    if (kind === this.lastPrompt) return;
    this.lastPrompt = kind;
    const el = $('prompt');
    const tvp = document.body.classList.contains('tv');
    const P = {
      station: ['⬅️', 'Left track for the station!'],
      left: ['⬅️', 'Go LEFT!'],
      right: ['➡️', 'Go RIGHT!'],
      toot: ['📯', 'TOOT TOOT!'],
      jump: ['⬆️', tvp ? 'Press A to JUMP!' : 'Tap JUMP!'],
      steer: ['↔️', tvp ? 'Press ◀ ▶ to change tracks!' : 'Swipe or tap ⬅ ➡ to change tracks!'],
      go: ['🟢', 'Press ▲ to GO!'],
      cheese: ['📸', 'Say cheese! TOOT!'],
    };
    if (!kind) {
      el.classList.remove('on');
      return;
    }
    const tv = document.body.classList.contains('tv');
    let [ic, txt] = P[kind];
    if (this.g && this.g.little) txt = { toot: 'Press the horn!', go: 'Here we go!', station: 'Station!', jump: tvp ? 'Press A to JUMP!' : 'Tap JUMP!', left: 'Go left!', right: 'Go right!', steer: 'Left and right!', cheese: 'Say cheese!' }[kind];
    if (!tv && kind === 'toot') txt = 'Tap TOOT!';
    if (!tv && kind === 'cheese' && !(this.g && this.g.little)) txt = 'Say cheese! Tap TOOT!';
    /* in-play nudges are just a big arrow at the side of the screen (the
       voice says the words); only the first-time hints keep their text */
    el.innerHTML = `<span class="ic">${ic}</span><span class="tx">${txt}</span>`;
    el.className = `prompt on k-${kind}`;
  }

  /* The Satellite Scout: the satellite photo of the tracks just ahead,
     unrolled into a straight strip (forward is up), with whatever is on
     the tracks marked. It is re-"photographed" every few seconds. */
  buildScout(g) {
    const W = g.world, A = W.inner, main = g.main;
    const PXM = 2; /* pixels per metre across */
    const HALF = 16; /* metres either side */
    const STEP = 2; /* metres per strip row */
    const w = HALF * 2 * PXM, rows = Math.ceil(main.L / STEP);
    const strip = document.createElement('canvas');
    strip.width = w;
    strip.height = rows;
    const c = strip.getContext('2d');
    let src = null;
    try {
      src = W.innerCanvas.getContext('2d').getImageData(0, 0, W.innerCanvas.width, W.innerCanvas.height);
    } catch (e) { /* no photo: plain ground */ }
    const img = c.createImageData(w, rows);
    const o = {};
    const cw = W.innerCanvas.width, ch = W.innerCanvas.height;
    for (let j = 0; j < rows; j++) {
      main.at(j * STEP, o);
      for (let i = 0; i < w; i++) {
        const lat = HALF - (i + 0.5) / PXM; /* left of the strip = left of the train */
        const x = o.x + o.tz * lat, z = o.z - o.tx * lat;
        let r = 90, gg = 130, b = 80;
        if (src) {
          const u = Math.floor(((x - A.minX) / A.size) * cw), v = Math.floor(((z - A.minZ) / A.size) * ch);
          if (u >= 0 && v >= 0 && u < cw && v < ch) {
            const k = (v * cw + u) * 4;
            r = src.data[k]; gg = src.data[k + 1]; b = src.data[k + 2];
          }
        }
        const k2 = ((rows - 1 - j) * w + i) * 4; /* forward is up */
        img.data[k2] = r; img.data[k2 + 1] = gg; img.data[k2 + 2] = b; img.data[k2 + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
    /* rails */
    for (const lane of [0, 1, 2]) {
      const cx = (HALF - (1 - lane) * LANE_W) * PXM;
      c.fillStyle = 'rgba(120,90,60,0.85)';
      c.fillRect(cx - 4, 0, 8, rows);
      c.fillStyle = 'rgba(230,230,240,0.95)';
      c.fillRect(cx - 3, 0, 1, rows);
      c.fillRect(cx + 2, 0, 1, rows);
    }
    this.scout = { strip, rows, STEP, PXM, HALF, w };
  }

  drawScout(g) {
    const c = this.sc, Wc = c.canvas.width, Hc = c.canvas.height;
    const S = this.scout;
    if (!S) return;
    const AHEAD = 320, BEHIND = 30;
    const span = AHEAD + BEHIND;
    const k = Hc / span; /* canvas px per metre along */
    const sx = Wc / S.w; /* canvas px per strip px across */
    const s0 = g.cur.s - BEHIND;
    c.save();
    c.fillStyle = '#123';
    c.fillRect(0, 0, Wc, Hc);
    /* the strip rows for [s0, s0+span] (wrapping round the loop) */
    const L = g.main.L;
    const drawPart = (from, len, y) => {
      const r0 = S.rows - (from + len) / S.STEP;
      c.drawImage(S.strip, 0, Math.max(0, r0), S.w, len / S.STEP, 0, y, Wc, len * k);
    };
    let a = ((s0 % L) + L) % L;
    let left = span, y = Hc;
    while (left > 0) {
      const len = Math.min(left, L - a);
      y -= len * k;
      drawPart(a, len, y);
      left -= len;
      a = 0;
    }
    const toY = (s) => Hc - (((s - s0) % L + L) % L) * k;
    const toX = (lat) => (S.HALF - lat) * S.PXM * sx;
    /* carrots */
    c.fillStyle = '#ff9a1f';
    const F = g.carrotField;
    const fwdX = g.locoFwd.x, fwdZ = g.locoFwd.z;
    for (const it of F.items) {
      if (!it.on) continue;
      const dx = it.x - g.locoPos.x, dz = it.z - g.locoPos.z;
      const along = dx * fwdX + dz * fwdZ;
      if (along < -20 || along > AHEAD) continue;
      const lat = dx * fwdZ - dz * fwdX; /* left + */
      if (Math.abs(lat) > 12) continue;
      c.beginPath();
      c.arc(toX(lat + g.latCur), Hc - (along + BEHIND + 7 - g.offsets[0]) * k, 2.6, 0, 7);
      c.fill();
    }
    /* stations */
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const st of g.stations) {
      const d = g.aheadMain(st.stopS);
      if (d > AHEAD) continue;
      const y2 = toY(st.stopS);
      const biz = g.hasBusiness(st);
      c.fillStyle = hex(st.color);
      c.globalAlpha = biz ? 0.9 : 0.5;
      c.fillRect(0, y2 - 14, toX(LANE_W) - 10, 28);
      c.globalAlpha = 1;
      c.font = '20px sans-serif';
      c.fillText('🚉', 14, y2);
    }
    /* things on the tracks (once the satellite has seen them) */
    const tt = g.t;
    for (const row of g.rows) {
      const d = g.aheadMain(row.s);
      if (d > AHEAD || !row.seen) continue;
      for (const h of row.items) {
        if (h.state !== 'on') continue;
        const x = toX(h.lat), y2 = toY(row.s);
        const mine = h.lane === g.lane && d < 200 && !row.passed;
        if (mine) {
          c.fillStyle = `rgba(255,60,80,${0.45 + Math.sin(tt * 10) * 0.25})`;
          c.beginPath();
          c.arc(x, y2, 17, 0, 7);
          c.fill();
        }
        c.font = '22px sans-serif';
        c.fillText(h.animal ? ANIMAL_EMOJI[h.kind] || '❗' : HAZARD_INFO[h.kind].emoji, x, y2);
      }
    }
    /* the satellite photo spot */
    const se = g.satEvent;
    if (se && (se.phase === 'open' || se.phase === 'coming') && g.aheadMain(se.s) < AHEAD) {
      c.fillStyle = `rgba(150,230,255,${0.35 + Math.sin(tt * 5) * 0.15})`;
      c.beginPath();
      c.arc(Wc / 2, toY(se.s), 28, 0, 7);
      c.fill();
    }
    /* our train */
    const ty = Hc - BEHIND * k;
    const tx = toX(g.latCur);
    c.fillStyle = '#ff3d8f';
    c.strokeStyle = '#fff';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(tx, ty - 14);
    c.lineTo(tx - 9, ty + 8);
    c.lineTo(tx + 9, ty + 8);
    c.closePath();
    c.fill();
    c.stroke();
    /* scan line + snap flash */
    const scanY = ((tt * 0.33) % 1) * Hc;
    const gr = c.createLinearGradient(0, scanY - 30, 0, scanY);
    gr.addColorStop(0, 'rgba(120,230,255,0)');
    gr.addColorStop(1, 'rgba(120,230,255,0.35)');
    c.fillStyle = gr;
    c.fillRect(0, scanY - 30, Wc, 30);
    if (this.snapT > 0) {
      c.fillStyle = `rgba(255,255,255,${this.snapT * 1.6})`;
      c.fillRect(0, 0, Wc, Hc);
    }
    c.restore();
  }

  update(g, dt) {
    if (this.toastT > 0) {
      this.toastT -= dt;
      if (this.toastT <= 0) $('toast').classList.remove('on');
    }
    /* power ring */
    const arc = $('powerArc');
    arc.style.strokeDashoffset = String(119.4 * (1 - g.power));
    $('powerRing').classList.toggle('ready', g.power >= 1);
    $('btnTurbo').classList.toggle('ready', g.power >= 1 && g.turboT <= 0);
    /* prompts, most important first */
    let p = null;
    if (g.state === 'play') {
      if (g.cheesePrompt) p = 'cheese';
      else if (g.jumpPrompt) p = 'jump';
      else if (g.dodgePrompt) p = g.dodgePrompt;
      else if (g.stopPrompt) p = g.stopPrompt;
      else if (g.tootPrompt) p = 'toot';
      else if (this.hintKind === 'steer' || this.hintKind === 'jump') p = this.hintKind;
      else if (g.dwell && g.dwell.phase === 'ready' && !g.little) p = 'go';
    }
    this.prompt(p);
    $('btnToot').classList.toggle('call', p === 'toot' || p === 'cheese' || p === 'jump');
    $('jl').classList.toggle('call', p === 'left' || p === 'station');
    $('jr').classList.toggle('call', p === 'right');
    $('junction').classList.toggle('on', !g.little && (g.state === 'play' || g.state === 'intro'));
    if (this.snapT > 0) this.snapT -= dt;
    this.mmT = (this.mmT || 0) - dt;
    if (this.mmT <= 0) {
      this.mmT = 1 / 20;
      this.drawScout(g);
    }
  }
}
