import * as THREE from 'three';
import { makeSatellite, animateSatellite } from './satellites.js';
import { SATS, satAt, placeName } from './orbits.js';
import { audio, speak } from './audio.js';
import { $ } from './ui.js';
import { easeInOut, softDot } from './util.js';

/* Sky Watch: every minute or so a real satellite sails over the train (the
   Space Station first, then Vantor's WorldView-3 camera satellite and the
   others). A card says where it REALLY is right now, worked out from its
   real orbit: "over the Pacific Ocean, 420 km up, 27,600 km/h". Toot (or
   jump) while it's overhead to wave hello. */

const SAY = {
  'Space Station': 'the Space Station',
  'WorldView-3': "Vantor's WorldView 3 satellite",
  'Hubble Telescope': 'the Hubble Telescope',
  'Landsat 9': 'Landsat 9',
  'NOAA-20': 'the NOAA weather satellite',
  'Tiangong Station': 'the Tiangong space station',
  'Sentinel-2A': 'Sentinel 2',
};
export const SKY_LINES = Object.values(SAY).map((s) => `Look up! ${s[0].toUpperCase() + s.slice(1)} is flying over us! Toot to wave hello!`);
/* every answer placeName() can give, spoken */
export const PLACES_SAID = ['the North Pole', 'Antarctica', 'Central America', 'North America', 'South America', 'Europe', 'Africa', 'Australia', 'Asia', 'an island',
  'the Southern Ocean', 'the Gulf of Mexico', 'the Caribbean Sea', 'Hudson Bay', 'the Atlantic Ocean', 'the Indian Ocean', 'the Mediterranean Sea', 'the Pacific Ocean'];
export const whereLine = (p) => `Right now it is really over ${p}!`;
export const WHERE_LINES = PLACES_SAID.map(whereLine);
export const WAVE_LINES = ['The astronauts wave back! Hello!', 'Hello up there! The satellite saw you wave!'];
/* the order they come over: the two the kids love most come first */
const ORDER = ['Space Station', 'WorldView-3', 'Tiangong Station', 'Hubble Telescope', 'Landsat 9', 'Sentinel-2A', 'NOAA-20'];
const DUR = 16;
const _s = new THREE.Vector3(); /* seconds horizon to horizon */
const ALT = 34; /* metres above the train: a toy-scale sky */

export function skyLine(S) {
  const s = SAY[S.name] || S.name;
  return `Look up! ${s[0].toUpperCase() + s.slice(1)} is flying over us! Toot to wave hello!`;
}

export class SkyWatch {
  constructor(game) {
    this.g = game;
    this.list = ORDER.map((n) => SATS.find((s) => s.name === n)).filter(Boolean);
    this.k = 0;
    this.next = game.little ? 150 : 120;
    this.cur = null;
    this.from = new THREE.Vector3();
    this.to = new THREE.Vector3();
  }

  info(S) {
    const now = satAt(S.el, Date.now());
    const kmh = (2 * Math.PI * (6378 + now.alt)) / (now.period / 60);
    return { lat: now.lat, lon: now.lon, alt: now.alt, kmh, place: placeName(now.lat, now.lon, null) };
  }

  start() {
    const g = this.g;
    const S = this.list[this.k++ % this.list.length];
    const obj = makeSatellite(S.kind, S.color);
    obj.scale.setScalar(S.kind === 'station' ? 11 : 13);
    g.scene.add(obj);
    /* crisp against the sky: no distance haze on it */
    obj.traverse((o) => {
      if (o.isMesh) {
        o.material = o.material.clone();
        o.material.fog = false;
      }
    });
    /* a soft glow so it pops against the sky */
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: S.color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.35 }));
    halo.scale.setScalar(3);
    obj.add(halo);
    obj.position.copy(g.locoPos).addScaledVector(g.locoFwd, 260);
    obj.position.y += ALT;
    this.cur = { S, obj, t: 0, waved: false, info: this.info(S) };
    const I = this.cur.info;
    const card = $('skyCard');
    if (card) {
      /* pictures, not words: a big satellite, and the real Earth with a
         blinking dot where it really is and a train where we are */
      card.innerHTML = `<div class="se">${S.emoji}</div><canvas width="240" height="150"></canvas><div class="live">● LIVE</div>`;
      this.map = card.querySelector('canvas');
      this.drawMap();
      card.classList.add('on');
    }
    audio.satBeeps && audio.satBeeps();
    speak(skyLine(S));
    setTimeout(() => {
      if (this.cur && this.cur.S === S) speak(whereLine(I.place));
    }, 5200);
  }

  drawMap() {
    const cv = this.map, c = this.cur;
    if (!cv || !c) return;
    const x = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    /* the world photo is Web Mercator; show 70N..60S */
    const my = (lat) => {
      const la = (Math.max(-80, Math.min(80, lat)) * Math.PI) / 180;
      return 0.5 - Math.log(Math.tan(Math.PI / 4 + la / 2)) / (2 * Math.PI);
    };
    const y0 = my(70), y1 = my(-60);
    const px = (lon) => ((lon + 180) / 360) * W, py = (lat) => ((my(lat) - y0) / (y1 - y0)) * H;
    x.fillStyle = '#123a6b';
    x.fillRect(0, 0, W, H);
    if (WORLD.img) x.drawImage(WORLD.img, 0, y0 * 256, 256, (y1 - y0) * 256, 0, 0, W, H);
    else WORLD.load(() => this.drawMap());
    const L = this.g.level;
    x.font = '22px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('🚂', px(L.lon), py(L.lat));
    const I = c.info, on = Math.floor(this.g.t * 3) % 2 === 0;
    x.beginPath();
    x.arc(px(I.lon), py(I.lat), on ? 9 : 6, 0, 7);
    x.fillStyle = '#ffd23f';
    x.fill();
    x.lineWidth = 3;
    x.strokeStyle = '#ff3b6b';
    x.stroke();
  }

  toot() {
    const c = this.cur;
    if (!c || c.waved || c.t > DUR - 2) return;
    c.waved = true;
    const g = this.g;
    const p = c.obj.position;
    g.fx.sparkle(p.x, p.y, p.z, 30, { r: 1, g: 0.9, b: 0.4 }, 30);
    g.fx.hearts(p.x, p.y - 10, p.z, 12);
    g.addCarrots(5);
    audio.cheer();
    g.hud.toast(c.S.kind === 'station' ? 'The astronauts waved back!' : 'The satellite saw you wave!', c.S.emoji);
    speak(c.S.kind === 'station' ? WAVE_LINES[0] : WAVE_LINES[1]);
  }

  update(dt) {
    const g = this.g;
    if (g.state !== 'play') return;
    const c = this.cur;
    if (!c) {
      this.next -= dt;
      const busy = g.dwell || (g.space && g.space.active) || (g.satEvent && g.satEvent.phase !== 'idle') || (g.rocket && (g.rocket.state === 'count' || g.rocket.state === 'fly'));
      if (this.next <= 0 && !busy) {
        this.start();
        this.next = 170 + Math.random() * 60;
      }
      return;
    }
    c.t += dt;
    c.mapT = (c.mapT || 0) - dt;
    if (c.mapT <= 0) {
      c.mapT = 0.33;
      c.info = this.info(c.S);
      this.drawMap();
    }
    const k = Math.min(1, c.t / DUR);
    /* right across the view ahead of the train, left to right, keeping
       pace with us so it stays in sight */
    const L = g.locoPos, F = g.locoFwd;
    const side = _s.set(F.z, 0, -F.x);
    const u = easeInOut(k) * 0.3 + k * 0.7;
    this.from.copy(c.obj.position);
    c.obj.position.copy(L).addScaledVector(F, 330 - 30 * u).addScaledVector(side, -300 + 430 * u);
    c.obj.position.y = L.y + ALT + Math.sin(u * Math.PI) * 12;
    this.to.copy(c.obj.position).multiplyScalar(2).sub(this.from);
    c.obj.lookAt(this.to);
    animateSatellite(c.obj, g.t);
    if (k >= 1) {
      c.obj.parent && c.obj.parent.remove(c.obj);
      this.cur = null;
      const card = $('skyCard');
      if (card) card.classList.remove('on');
    }
  }

  /* where the camera should glance (or null) */
  lookAt() {
    return null; /* it flies through the view; the camera stays on the track */
  }

  dispose() {
    if (this.cur) this.cur.obj.parent && this.cur.obj.parent.remove(this.cur.obj);
    const card = $('skyCard');
    if (card) card.classList.remove('on');
  }
}

/* the whole Earth as one satellite photo (zoom 0) */
const WORLD = {
  img: null,
  loading: false,
  load(cb) {
    if (this.loading) return;
    this.loading = true;
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => { this.img = im; cb(); };
    im.onerror = () => { this.loading = false; };
    im.src = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/0/0/0';
  },
};
