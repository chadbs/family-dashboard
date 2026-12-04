import { input } from './input.js';
import { audio, speak } from './audio.js';
import { hex, clamp } from './util.js';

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
    this.mm = $('minimap').getContext('2d');
  }

  startLevel(g) {
    this.g = g;
    document.body.classList.toggle('little', g.little);
    const goal = $('goal');
    goal.innerHTML = '';
    for (let i = 0; i < g.goal; i++) goal.appendChild(document.createElement('i'));
    this.setCarrots(0, 0);
    this.setThrottle(0);
    this.turbo(false);
    this.lastPrompt = null;
    this.buildMinimap(g);
    $('nextStop').classList.remove('on');
  }

  delivered(n, goal, kind) {
    const el = $('goal').children[n - 1];
    if (el) {
      el.className = 'got';
      el.textContent = kind === 'turtle' ? '🐢' : '🐰';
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
    const P = {
      stop: ['🛑', 'Press ▼ to STOP!'],
      backup: ['↩️', 'Too far! Press ▼ to back up'],
      toot: ['📯', 'TOOT TOOT!'],
      red: ['🚦', 'Red light! Press ▼ to stop'],
      go: ['🟢', 'Press ▲ to GO!'],
      cheese: ['📸', 'Say cheese! TOOT!'],
    };
    if (!kind) {
      el.classList.remove('on');
      return;
    }
    const tv = document.body.classList.contains('tv');
    let [ic, txt] = P[kind];
    if (this.g && this.g.little) txt = { toot: 'Press the horn!', go: 'Here we go!', stop: '', backup: '', red: 'Red light!', cheese: 'Say cheese!' }[kind];
    if (!tv && kind === 'toot') txt = 'Tap TOOT!';
    if (!tv && kind === 'cheese' && !(this.g && this.g.little)) txt = 'Say cheese! Tap TOOT!';
    el.innerHTML = `<span class="ic">${ic}</span>${txt}`;
    el.classList.add('on');
  }

  buildMinimap(g) {
    const W = g.world, A = W.inner;
    const pts = [g.main, ...g.branches.map((b) => b.path)];
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (const p of pts)
      for (let i = 0; i < p.n; i++) {
        minX = Math.min(minX, p.x[i]); maxX = Math.max(maxX, p.x[i]);
        minZ = Math.min(minZ, p.z[i]); maxZ = Math.max(maxZ, p.z[i]);
      }
    const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
    const half = Math.max(maxX - minX, maxZ - minZ) / 2 + 160;
    const S = 220;
    this.mmMap = (x, z) => [((x - cx) / half) * (S / 2) + S / 2, ((z - cz) / half) * (S / 2) + S / 2];
    const bg = document.createElement('canvas');
    bg.width = bg.height = S;
    const c = bg.getContext('2d');
    /* the satellite photo under the map */
    const sx = ((cx - half - A.minX) / A.size) * W.innerCanvas.width;
    const sz = ((cz - half - A.minZ) / A.size) * W.innerCanvas.height;
    const sw = ((2 * half) / A.size) * W.innerCanvas.width;
    c.fillStyle = '#335';
    c.fillRect(0, 0, S, S);
    try {
      c.drawImage(W.innerCanvas, sx, sz, sw, sw, 0, 0, S, S);
    } catch (e) { /* */ }
    c.fillStyle = 'rgba(20,10,60,0.15)';
    c.fillRect(0, 0, S, S);
    c.lineCap = c.lineJoin = 'round';
    for (const [w, col] of [[9, 'rgba(255,255,255,0.95)'], [4, '#7a4a2a']]) {
      c.lineWidth = w;
      c.strokeStyle = col;
      for (const p of pts) {
        c.beginPath();
        for (let i = 0; i < p.n; i += 3) {
          const [x, y] = this.mmMap(p.x[i], p.z[i]);
          i ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        if (p.closed) c.closePath();
        c.stroke();
      }
    }
    this.mmBg = bg;
  }

  drawMinimap(g) {
    const c = this.mm, S = 220;
    c.clearRect(0, 0, S, S);
    c.save();
    c.beginPath();
    c.arc(S / 2, S / 2, S / 2, 0, 7);
    c.clip();
    c.drawImage(this.mmBg, 0, 0);
    const t = g.t;
    for (const st of g.stations) {
      const [x, y] = this.mmMap(st.px, st.pz);
      const biz = g.hasBusiness(st);
      const r = biz ? 11 + Math.sin(t * 6) * 2 : 8;
      c.fillStyle = '#fff';
      c.beginPath();
      c.arc(x, y, r + 3, 0, 7);
      c.fill();
      c.fillStyle = hex(st.color);
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    }
    for (const ob of g.obstacles) {
      if (ob.state !== 'blocking' && ob.state !== 'crossing') continue;
      const [x, y] = this.mmMap(ob.a.position.x, ob.a.position.z);
      c.font = '20px sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('❗', x, y);
    }
    const se = g.satEvent;
    if (se && (se.phase === 'open' || se.phase === 'coming')) {
      const [sx, sy] = this.mmMap(se.center.x, se.center.z);
      c.fillStyle = `rgba(150,230,255,${0.35 + Math.sin(t * 5) * 0.15})`;
      c.beginPath();
      c.arc(sx, sy, 16, 0, 7);
      c.fill();
      c.font = '22px sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('🛰️', sx, sy);
    }
    const [x, y] = this.mmMap(g.locoPos.x, g.locoPos.z);
    const a = Math.atan2(g.locoFwd.z, g.locoFwd.x);
    c.translate(x, y);
    c.rotate(a);
    c.fillStyle = '#ff3d8f';
    c.strokeStyle = '#fff';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(13, 0);
    c.lineTo(-8, -9);
    c.lineTo(-4, 0);
    c.lineTo(-8, 9);
    c.closePath();
    c.fill();
    c.stroke();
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
    /* next stop */
    const ns = $('nextStop');
    const r = g.riders[0];
    if (r) {
      ns.classList.add('on');
      const key = r.dest.i + ':' + g.riders.length;
      if (ns.dataset.k !== key) {
        ns.dataset.k = key;
        ns.innerHTML = `<span class="dot" style="background:${hex(r.dest.color)}">${['🍓', '🫐', '🌻', '🍀', '🍇'][r.dest.i % 5]}</span>Next stop` + g.riders.slice(1).map((p) => `<span class="dot" style="background:${hex(p.dest.color)};width:2.2em;height:2.2em"></span>`).join('');
      }
    } else ns.classList.remove('on');
    /* prompts, most important first */
    let p = null;
    if (g.state === 'play') {
      if (g.cheesePrompt) p = 'cheese';
      else if (g.tootPrompt) p = 'toot';
      else if (g.redPrompt && g.throttle > 0) p = 'red';
      else if (g.stopPrompt) p = g.stopPrompt;
      else if (this.hintKind === 'go' && (g.throttle <= 0 || g.dwell) && !g.little) p = 'go';
      if (this.hintKind === 'go' && g.throttle > 0 && !g.dwell) this.hintKind = null;
    }
    this.prompt(p);
    $('btnToot').classList.toggle('call', p === 'toot' || p === 'cheese');
    /* junction */
    const j = g.state === 'play' ? g.upcomingJunction() : null;
    const jel = $('junction');
    jel.classList.toggle('on', !!j);
    if (j) {
      const branchLeft = j.b.side < 0;
      const take = j.b.choice === 1;
      const leftSel = take === branchLeft;
      $('jl').classList.toggle('sel', leftSel);
      $('jr').classList.toggle('sel', !leftSel);
      const icon = '<small>🥕🌈</small>';
      $('jl').innerHTML = '⬅' + (branchLeft ? icon : '');
      $('jr').innerHTML = '➡' + (!branchLeft ? icon : '');
      if (!this.jSaid || this.jSaid !== j.b) {
        this.jSaid = j.b;
        speak('Which way? Left or right?');
      }
    }
    this.mmT = (this.mmT || 0) - dt;
    if (this.mmT <= 0) {
      this.mmT = 1 / 15;
      this.drawMinimap(g);
    }
  }
}
