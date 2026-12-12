/**
 * Persisted family save state for Bunny & Turtle World.
 * Separate profiles for Addie (4 — Bunny Explorer) and Sophie (2 — Turtle Explorer).
 */

const KEY = 'bunny_turtle_world_v1';

const DEFAULT = () => ({
  profile: 'addie',
  music: true,
  sfx: true,
  voice: true,
  rocketPaint: 0,
  stars: { addie: 0, sophie: 0 },
  done: { addie: {}, sophie: {} },   // missionId -> true
  photos: [],                         // { img, label, world, time }
});

let state = null;

export function loadSave() {
  if (state) return state;
  state = DEFAULT();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        state = {
          ...state,
          ...p,
          stars: { ...state.stars, ...(p.stars || {}) },
          done: {
            addie: { ...(p.done?.addie || {}) },
            sophie: { ...(p.done?.sophie || {}) },
          },
          photos: Array.isArray(p.photos) ? p.photos.slice(0, 12) : [],
        };
      }
    }
  } catch {}
  return state;
}

export function writeSave() {
  if (!state) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* trim oldest photos if quota tight */
    if (state.photos.length > 3) {
      state.photos = state.photos.slice(0, 3);
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
    }
  }
}

export function addPhoto(photo) {
  const s = loadSave();
  s.photos.unshift(photo);
  if (s.photos.length > 10) s.photos.length = 10;
  writeSave();
}

export function markMissionDone(profile, missionKey) {
  const s = loadSave();
  if (!s.done[profile]) s.done[profile] = {};
  const first = !s.done[profile][missionKey];
  s.done[profile][missionKey] = true;
  s.stars[profile] = (s.stars[profile] || 0) + (first ? 3 : 1);
  writeSave();
  return first;
}
