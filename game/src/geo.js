/* The real world: satellite photos (Esri World Imagery) and elevation
   (Terrarium tiles on AWS Open Data). Both are plain web-mercator tiles with
   open CORS, fetched straight from the device and kept by its HTTP cache.
   If the network is not there, every loader falls back to a painted
   stand-in so the game still plays. */

import { canvas, noise2, fbm, rng } from './util.js';

const SAT = (z, x, y) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
const DEM = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;

export const EARTH_C = 40075016.686;

export function lonLatToPx(lon, lat, z) {
  const n = 256 * 2 ** z;
  const r = (lat * Math.PI) / 180;
  return {
    x: ((lon + 180) / 360) * n,
    y: ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n,
  };
}

export function metersPerPx(lat, z) {
  return (EARTH_C * Math.cos((lat * Math.PI) / 180)) / (256 * 2 ** z);
}

const imgCache = new Map();
function loadImage(url, timeout = 15000) {
  if (imgCache.has(url)) return imgCache.get(url);
  const p = new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    let done = false;
    const t = setTimeout(() => {
      if (!done) { done = true; resolve(null); }
    }, timeout);
    im.onload = () => { if (!done) { done = true; clearTimeout(t); resolve(im); } };
    im.onerror = () => { if (!done) { done = true; clearTimeout(t); resolve(null); } };
    im.src = url;
  });
  imgCache.set(url, p);
  p.then((v) => { if (!v) imgCache.delete(url); });
  return p;
}

/* Run jobs with a little concurrency. */
async function pool(jobs, n, onEach) {
  let i = 0;
  const run = async () => {
    while (i < jobs.length) {
      const k = i++;
      await jobs[k]();
      onEach && onEach();
    }
  };
  await Promise.all(Array.from({ length: n }, run));
}

/* An area: N x N satellite tiles at zoom z around a point. Everything else
   (world metres, height lookups) is expressed relative to that point. */
export class Area {
  constructor(lat, lon, z, N) {
    this.lat = lat; this.lon = lon; this.z = z; this.N = N;
    const c = lonLatToPx(lon, lat, z);
    this.cx = c.x; this.cy = c.y;
    this.mpp = metersPerPx(lat, z);
    this.tx0 = Math.floor(c.x / 256 - N / 2 + 0.5);
    this.ty0 = Math.floor(c.y / 256 - N / 2 + 0.5);
    /* World rectangle covered by the mosaic. x = east, z = south (metres). */
    this.minX = (this.tx0 * 256 - c.x) * this.mpp;
    this.minZ = (this.ty0 * 256 - c.y) * this.mpp;
    this.size = N * 256 * this.mpp;
  }
  /* World metres of a lat/lon (on this area's frame, any distance). */
  world(lat, lon) {
    const p = lonLatToPx(lon, lat, this.z);
    return { x: (p.x - this.cx) * this.mpp, z: (p.y - this.cy) * this.mpp };
  }
}

export async function loadMosaic(area, onProgress, fallback) {
  const { N, z, tx0, ty0 } = area;
  const c = canvas(N * 256);
  const g = c.getContext('2d');
  let ok = 0;
  const jobs = [];
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++)
      jobs.push(async () => {
        const im = await loadImage(SAT(z, tx0 + i, ty0 + j));
        if (im) {
          g.drawImage(im, i * 256, j * 256);
          ok++;
        } else {
          paintFallback(g, i * 256, j * 256, 256, fallback, tx0 + i, ty0 + j);
        }
      });
  await pool(jobs, 10, onProgress);
  area.online = ok > N * N * 0.5;
  return c;
}

function paintFallback(g, x, y, s, fb = {}, tx, ty) {
  const n = noise2(7);
  const base = fb.base || [92, 140, 70];
  const img = g.createImageData(s, s);
  for (let j = 0; j < s; j++)
    for (let i = 0; i < s; i++) {
      const v = fbm(n, (tx * s + i) / 90, (ty * s + j) / 90, 4);
      const k = (j * s + i) * 4;
      img.data[k] = base[0] * (0.8 + v * 0.6);
      img.data[k + 1] = base[1] * (0.8 + v * 0.6);
      img.data[k + 2] = base[2] * (0.8 + v * 0.6);
      img.data[k + 3] = 255;
    }
  g.putImageData(img, x, y);
}

/* Elevation for an area, at zoom tz (lower than the photo). Returns a
   sampler h(x, z) in metres above sea level. */
export async function loadHeights(area, tz, onProgress) {
  tz = Math.min(15, tz);
  const k = 2 ** (area.z - tz);
  const px0 = (area.tx0 * 256) / k, py0 = (area.ty0 * 256) / k;
  const span = (area.N * 256) / k;
  const t0x = Math.floor(px0 / 256) - 1, t0y = Math.floor(py0 / 256) - 1;
  const t1x = Math.floor((px0 + span) / 256) + 1, t1y = Math.floor((py0 + span) / 256) + 1;
  const W = (t1x - t0x + 1) * 256, H = (t1y - t0y + 1) * 256;
  const c = canvas(W, H);
  const g = c.getContext('2d', { willReadFrequently: true });
  let ok = 0, total = 0;
  const jobs = [];
  for (let ty = t0y; ty <= t1y; ty++)
    for (let tx = t0x; tx <= t1x; tx++) {
      total++;
      jobs.push(async () => {
        const im = await loadImage(DEM(tz, tx, ty));
        if (im) {
          g.drawImage(im, (tx - t0x) * 256, (ty - t0y) * 256);
          ok++;
        } else {
          g.fillStyle = 'rgb(128,0,0)';
          g.fillRect((tx - t0x) * 256, (ty - t0y) * 256, 256, 256);
        }
      });
    }
  await pool(jobs, 6, onProgress);
  let data;
  try {
    data = g.getImageData(0, 0, W, H).data;
  } catch (e) {
    data = null;
  }
  const hs = new Float32Array(W * H);
  if (data && ok > 0) {
    for (let i = 0; i < W * H; i++) {
      hs[i] = data[i * 4] * 256 + data[i * 4 + 1] + data[i * 4 + 2] / 256 - 32768;
    }
  }
  const real = !!(data && ok > total * 0.5);
  const mppT = area.mpp * k;
  const n = noise2(area.z * 13 + 5);
  const sampler = (x, z) => {
    if (!real) return 20 + fbm(n, x / 700, z / 700, 4) * 40;
    const gx = (area.cx + x / area.mpp) / k - t0x * 256;
    const gy = (area.cy + z / area.mpp) / k - t0y * 256;
    const x0 = Math.max(0, Math.min(W - 2, Math.floor(gx)));
    const y0 = Math.max(0, Math.min(H - 2, Math.floor(gy)));
    const fx = Math.max(0, Math.min(1, gx - x0)), fy = Math.max(0, Math.min(1, gy - y0));
    const i = y0 * W + x0;
    const a = hs[i], b = hs[i + 1], cc = hs[i + W], d = hs[i + W + 1];
    return (a * (1 - fx) + b * fx) * (1 - fy) + (cc * (1 - fx) + d * fx) * fy;
  };
  sampler.real = real;
  sampler.mpp = mppT;
  return sampler;
}

/* The whole Earth for the globe: zoom-3 mosaic (2048 px, mercator). */
let earthPromise = null;
export function loadEarth(onProgress) {
  if (earthPromise) return earthPromise;
  earthPromise = (async () => {
    const z = 3, N = 8;
    const c = canvas(N * 256);
    const g = c.getContext('2d');
    g.fillStyle = '#1d4f86';
    g.fillRect(0, 0, c.width, c.height);
    let ok = 0;
    const jobs = [];
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++)
        jobs.push(async () => {
          const im = await loadImage(SAT(z, x, y), 12000);
          if (im) {
            g.drawImage(im, x * 256, y * 256);
            ok++;
          }
        });
    await pool(jobs, 10, onProgress);
    if (!ok) paintEarthFallback(c);
    return c;
  })();
  return earthPromise;
}

function paintEarthFallback(c) {
  const g = c.getContext('2d');
  const n = noise2(99);
  const img = g.getImageData(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y += 1)
    for (let x = 0; x < c.width; x += 1) {
      const v = fbm(n, x / 180, y / 180, 5);
      const k = (y * c.width + x) * 4;
      if (v > 0.08) {
        img.data[k] = 70 + v * 200;
        img.data[k + 1] = 120 + v * 120;
        img.data[k + 2] = 60;
      }
    }
  g.putImageData(img, 0, 0);
}

/* A single small satellite picture of a place, for postcards and cards. */
export function postcardUrl(lat, lon, z = 13) {
  const p = lonLatToPx(lon, lat, z);
  return SAT(z, Math.floor(p.x / 256), Math.floor(p.y / 256));
}

/* Downsampled colour grid of a mosaic, for placing trees where real trees are. */
export function colorGrid(c, size = 256) {
  const s = canvas(size);
  const g = s.getContext('2d', { willReadFrequently: true });
  g.drawImage(c, 0, 0, size, size);
  try {
    return g.getImageData(0, 0, size, size).data;
  } catch (e) {
    return null;
  }
}

export { rng };
