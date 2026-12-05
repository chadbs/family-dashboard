/* Space Photos: the pictures satellites took of the train. Kept apart from
   the progress save (they're bigger), newest first, a few dozen at most. */
import { $, show, hide } from './ui.js';
import { audio, speak } from './audio.js';

const KEY = 'bunnyExpress.photos';
const MAX = 30;

export function photos() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {
    return [];
  }
}

/* Saving is done a moment later, when the game is idle, and in one go:
   parsing and re-writing a few megabytes of pictures used to happen right
   on the shutter press, and on a full storage it was retried photo by photo,
   which froze the Shield for seconds. */
const BUDGET = 1_600_000; /* characters, well inside any browser's quota */
export function addPhoto(rec) {
  const save = () => {
    let list = photos();
    list.unshift(rec);
    list = list.slice(0, MAX);
    let n = 0, keep = 0;
    for (const p of list) {
      n += (p.data ? p.data.length : 0) + 200;
      if (n > BUDGET) break;
      keep++;
    }
    list = list.slice(0, Math.max(1, keep));
    for (let tries = 0; tries < 4 && list.length; tries++) {
      try {
        localStorage.setItem(KEY, JSON.stringify(list));
        return;
      } catch (e) {
        list = list.slice(0, Math.floor(list.length / 2));
      }
    }
  };
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1));
  setTimeout(() => idle(save, { timeout: 4000 }), 1500);
  return true;
}

export class Album {
  constructor(app) {
    this.app = app;
  }

  open(who, onClose) {
    this.app.mode = 'album';
    show('album');
    const grid = $('albumGrid');
    const mine = photos().filter((p) => p.who === who.id);
    $('albumCount').textContent = mine.length ? `${mine.length} photo${mine.length > 1 ? 's' : ''} from space` : '';
    grid.innerHTML = '';
    if (!mine.length) {
      grid.innerHTML = `<div class="album-empty"><div>🛰️</div>No space photos yet!<br><small>In a level, watch for the satellite's glowing light on the track. Drive into it and TOOT to say cheese!</small></div>`;
    }
    const items = mine.map((p, i) => {
      const b = document.createElement('button');
      b.className = 'snap';
      b.style.setProperty('--tilt', `${((i * 37) % 9) - 4}deg`);
      const d = new Date(p.at);
      b.innerHTML = `<img src="${p.data}" alt=""><span>${p.flag || ''} ${p.name || ''}<small>${p.icon || '🛰️'} ${p.sat || ''} · ${d.toLocaleDateString()}</small></span>`;
      b.onclick = () => {
        const on = !b.classList.contains('big');
        grid.querySelectorAll('.snap.big').forEach((x) => x.classList.remove('big'));
        b.classList.toggle('big', on);
        audio.pop();
        if (on) speak(`${who.name}'s train in ${p.name}, from space!`);
      };
      grid.appendChild(b);
      return b;
    });
    const close = () => {
      hide('album');
      onClose();
    };
    $('albumBack').onclick = close;
    this.app.nav.set([...items, $('albumBack')], 0, {
      onBack: () => {
        const big = grid.querySelector('.snap.big');
        if (big) big.classList.remove('big');
        else close();
      },
    });
    audio.whoosh();
  }
}
