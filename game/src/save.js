/* Progress lives in localStorage, one record per young engineer. */
import { defaultLook } from './train.js';

const KEY = 'bunnyExpress.v1';

export const PROFILES = [
  { id: 'addison', name: 'Addison', mode: 'big', fur: 'white', bow: true, blurb: 'Big Engineer' },
  { id: 'sophie', name: 'Sophie', mode: 'little', fur: 'cream', bow: true, blurb: 'Little Engineer' },
  { id: 'grownup', name: 'Grown-up', mode: 'big', fur: 'brown', bow: false, blurb: 'Expert Engineer', hard: true },
];

function blank() {
  return { carrots: 0, stars: {}, best: {}, owned: ['engine:red', 'cars:blue', 'chimney:classic', 'count:2', 'face:on', 'steam:white', 'driver:white'], look: defaultLook(), postcards: [] };
}

let data;
function load() {
  if (data) return data;
  try {
    data = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {
    data = {};
  }
  data.profiles = data.profiles || {};
  data.settings = { music: true, sfx: true, voice: true, ...(data.settings || {}) };
  return data;
}

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    /* private mode etc. */
  }
}

export function profile(id) {
  const d = load();
  if (!d.profiles[id]) d.profiles[id] = blank();
  const p = d.profiles[id];
  p.look = { ...defaultLook(), ...p.look };
  return p;
}

export function settings() {
  return load().settings;
}

export function lastProfile() {
  return load().last || null;
}
export function setLastProfile(id) {
  load().last = id;
  save();
}

export function totalStars(p) {
  return Object.values(p.stars).reduce((a, b) => a + b, 0);
}
