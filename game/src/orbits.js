/* Real satellites, where they really are.

   Each satellite's orbit comes from its two-line element set (TLE), the
   standard published orbit description. The game fetches today's from a
   public TLE service (and remembers them for a day), and falls back to the
   ones below, captured on 2026-12-03. Positions are worked out with Kepler's
   equation plus the two slow drifts that matter most over days (the Earth's
   bulge turning the orbit, and air drag speeding up low satellites). That
   lands within some tens of kilometres for a few days: plenty to say
   "the Space Station is over the Pacific right now". */

const MU = 398600.4418; /* km^3/s^2 */
const RE = 6378.137;
const J2 = 1.08263e-3;
const DEG = Math.PI / 180;

export const SATS = [
  { id: 25544, name: 'Space Station', emoji: '🧑‍🚀', kind: 'station', color: 0xffd23f, fact: 'Astronauts live inside it!',
    tle: ['1 25544U 98067A   26337.58623248  .00006631  00000+0  12531-3 0  9999', '2 25544  51.6308 181.7467 0007407  91.4631 268.7206 15.49700788598014'] },
  { id: 40115, name: 'WorldView-3', emoji: '📸', kind: 'camera', color: 0xff5fa8, fact: 'A Vantor camera satellite, like the ones that took the pictures of our train tracks!',
    tle: ['1 40115U 14048A   26337.55169951  .00000545  00000+0  70313-4 0  9991', '2 40115  97.8606  49.9398 0001697  84.9169 275.2239 14.84941900667044'] },
  { id: 20580, name: 'Hubble Telescope', emoji: '🔭', kind: 'telescope', color: 0x9ad7ff, fact: 'It takes pictures of faraway stars!',
    tle: ['1 20580U 90037B   26337.23081484  .00005512  00000+0  16335-3 0  9998', '2 20580  28.4752   3.7080 0001959 218.0980 141.9478 15.32486539814514'] },
  { id: 49260, name: 'Landsat 9', emoji: '🌳', kind: 'camera', color: 0x7ee06a, fact: 'It takes pictures of forests and farms!',
    tle: ['1 49260U 21088A   26337.46747871  .00000250  00000+0  65512-4 0  9994', '2 49260  98.2109  45.4229 0001073  96.7656 263.3665 14.57104522275655'] },
  { id: 43013, name: 'NOAA-20', emoji: '⛅', kind: 'weather', color: 0x8ad0ff, fact: 'It watches clouds, rain and snow!',
    tle: ['1 43013U 17073A   26337.58978000  .00000046  00000+0  42614-4 0  9997', '2 43013  98.7373 275.5924 0001696 109.3368 250.7992 14.19552601468507'] },
  { id: 48274, name: 'Tiangong Station', emoji: '🏠', kind: 'station', color: 0xff8a5c, fact: 'Another space house for astronauts!',
    tle: ['1 48274U 21035A   26336.16761173  .00014622  00000+0  17984-3 0  9994', '2 48274  41.4710  21.1219 0008952 336.0403  24.0018 15.59913831319400'] },
  { id: 40697, name: 'Sentinel-2A', emoji: '🗺️', kind: 'camera', color: 0xc08bff, fact: 'It makes colorful maps of the whole world!',
    tle: ['1 40697U 15028A   26337.58517751  .00000307  00000+0  13369-3 0  9996', '2 40697  98.5652  49.9492 0001243  92.5867 267.5458 14.30822347597953'] },
];

/* TLE text → mean elements. */
export function parseTLE(l1, l2) {
  const yy = +l1.slice(18, 20);
  const doy = parseFloat(l1.slice(20, 32));
  const year = yy < 57 ? 2000 + yy : 1900 + yy;
  const epoch = Date.UTC(year, 0, 1) + (doy - 1) * 86400000;
  const ndot2 = parseFloat(l1.slice(33, 43)); /* rev/day^2 (already halved) */
  return {
    epoch,
    i: parseFloat(l2.slice(8, 16)) * DEG,
    raan: parseFloat(l2.slice(17, 25)) * DEG,
    e: parseFloat('0.' + l2.slice(26, 33).trim()),
    argp: parseFloat(l2.slice(34, 42)) * DEG,
    M: parseFloat(l2.slice(43, 51)) * DEG,
    n: parseFloat(l2.slice(52, 63)), /* rev/day */
    ndot2: isFinite(ndot2) ? ndot2 : 0,
  };
}

function gmst(ms) {
  const jd = ms / 86400000 + 2440587.5;
  const d = jd - 2451545.0;
  return ((280.46061837 + 360.98564736629 * d) % 360) * DEG;
}

/* Where a satellite is at time ms: latitude/longitude (degrees) under it,
   and its height above the ground (km). */
export function satAt(el, ms, out = {}) {
  const dtDay = (ms - el.epoch) / 86400000;
  const nRev = el.n + 2 * el.ndot2 * dtDay;
  const n = (nRev * 2 * Math.PI) / 86400; /* rad/s */
  const a = Math.cbrt(MU / (n * n));
  const e = el.e;
  const p = a * (1 - e * e);
  const k = 1.5 * J2 * (RE / p) * (RE / p) * n;
  const dt = dtDay * 86400;
  const raan = el.raan - k * Math.cos(el.i) * dt;
  const argp = el.argp + 0.5 * k * (5 * Math.cos(el.i) ** 2 - 1) * dt;
  const revs = el.n * dtDay + el.ndot2 * dtDay * dtDay;
  let M = (el.M + revs * 2 * Math.PI) % (2 * Math.PI);
  let E = M;
  for (let j = 0; j < 8; j++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
  const r = a * (1 - e * Math.cos(E));
  const u = argp + nu;
  const cO = Math.cos(raan), sO = Math.sin(raan), ci = Math.cos(el.i), si = Math.sin(el.i);
  const cu = Math.cos(u), su = Math.sin(u);
  const x = r * (cO * cu - sO * su * ci);
  const y = r * (sO * cu + cO * su * ci);
  const z = r * (su * si);
  const th = gmst(ms);
  const xe = x * Math.cos(th) + y * Math.sin(th);
  const ye = -x * Math.sin(th) + y * Math.cos(th);
  out.lat = Math.atan2(z, Math.hypot(xe, ye)) / DEG;
  out.lon = Math.atan2(ye, xe) / DEG;
  out.alt = r - RE;
  out.period = 1440 / nRev; /* minutes */
  return out;
}

/* Get fresh orbits if we can; keep whatever we had if we can't. */
const CACHE = 'bunnyExpress.tle';
export async function refreshTLEs() {
  for (const s of SATS) s.el = s.el || parseTLE(s.tle[0], s.tle[1]);
  let cache = {};
  try {
    cache = JSON.parse(localStorage.getItem(CACHE)) || {};
  } catch (e) { /* */ }
  for (const s of SATS) if (cache[s.id]) s.el = parseTLE(cache[s.id][0], cache[s.id][1]);
  if (cache.at && Date.now() - cache.at < 12 * 3600000) return true;
  const got = await Promise.all(SATS.map(async (s) => {
    try {
      const ctl = new AbortController();
      setTimeout(() => ctl.abort(), 8000);
      const r = await fetch(`https://tle.ivanstanojevic.me/api/tle/${s.id}`, { signal: ctl.signal });
      if (!r.ok) return false;
      const d = await r.json();
      if (!d.line1 || !d.line2) return false;
      s.el = parseTLE(d.line1, d.line2);
      cache[s.id] = [d.line1, d.line2];
      return true;
    } catch (e) {
      return false;
    }
  }));
  if (got.some(Boolean)) {
    cache.at = Date.now();
    try {
      localStorage.setItem(CACHE, JSON.stringify(cache));
    } catch (e) { /* */ }
  }
  return got.some(Boolean);
}
for (const s of SATS) s.el = parseTLE(s.tle[0], s.tle[1]);

/* A kid-sized answer to "where is it?". isWater(lat, lon) comes from the
   satellite picture of the Earth when we have it. */
export function placeName(lat, lon, isWater) {
  if (lat > 66) return 'the North Pole';
  if (lat < -62) return 'Antarctica';
  const water = isWater ? isWater(lat, lon) : null;
  const land = () => {
    if (lat > 7 && lat < 18.5 && lon > -92.5 && lon < -77) return 'Central America';
    if (lat > 12 && lon > -170 && lon < -52) return 'North America';
    if (lat <= 12 && lat > -57 && lon > -82 && lon < -34) return 'South America';
    if (lat > 35 && lon > -25 && lon < 45) return 'Europe';
    if (lat > -36 && lat <= 37 && lon > -18 && lon < 52) return 'Africa';
    if (lat < -10 && lat > -45 && lon > 112 && lon < 155) return 'Australia';
    if (lat > -10 && lon >= 45) return 'Asia';
    return null;
  };
  const sea = () => {
    if (lat < -50) return 'the Southern Ocean';
    if (lat > 18 && lat < 31 && lon > -98 && lon < -80) return 'the Gulf of Mexico';
    if (lat > 9 && lat < 22 && lon >= -90 && lon < -60 && !(lat < 15 && lon < -84)) return 'the Caribbean Sea';
    if (lat > 50 && lon > -95 && lon < -75) return 'Hudson Bay';
    if (lon > -70 && lon < 20 && lat > -50) return 'the Atlantic Ocean';
    if (lon >= 20 && lon < 120 && lat < 25) return 'the Indian Ocean';
    if (lat > 0 && lon >= 20 && lon < 45 && lat < 45) return 'the Mediterranean Sea';
    return 'the Pacific Ocean';
  };
  if (water === true) return sea();
  const l = land();
  if (water === false) return l || 'an island';
  return l || sea();
}
