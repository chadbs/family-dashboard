#!/usr/bin/env node
/* Draws the home-screen icons for the family app: a white house with a
   Dutch gable on the app's Delft blue, full-bleed so it also works as a
   maskable icon. Zero dependencies: shapes are filled with 4x4
   supersampling and written as PNG with Node's own zlib.

     node scripts/make-icons.js      -> cloud/icons/icon-{180,192,512}.png
*/
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const BLUE = [0x2b, 0x5b, 0x87];
const WHITE = [0xfb, 0xfc, 0xfa];
const RED = [0xae, 0x3a, 0x32];

/* Shapes in a 0..1 square, painted in order; the last hit wins. The house
   sits inside the central 60% so a circular mask never clips it. */
const poly = (pts) => (x, y) => {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const rect = (x0, y0, x1, y1) => (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;

const SHAPES = [
  /* a stepped Dutch gable house */
  [WHITE, poly([
    [0.27, 0.78], [0.27, 0.46], [0.33, 0.46], [0.33, 0.40], [0.39, 0.40], [0.39, 0.34],
    [0.45, 0.34], [0.45, 0.27], [0.55, 0.27], [0.55, 0.34], [0.61, 0.34], [0.61, 0.40],
    [0.67, 0.40], [0.67, 0.46], [0.73, 0.46], [0.73, 0.78],
  ])],
  [BLUE, rect(0.46, 0.61, 0.54, 0.78)], // door
  [RED, rect(0.47, 0.40, 0.53, 0.48)], // a tulip-red window in the gable
  [BLUE, rect(0.32, 0.53, 0.39, 0.60)], // windows
  [BLUE, rect(0.61, 0.53, 0.68, 0.60)],
];

function draw(size) {
  const px = Buffer.alloc(size * size * 3);
  const S = 4;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const acc = [0, 0, 0];
      for (let sy = 0; sy < S; sy++) {
        for (let sx = 0; sx < S; sx++) {
          const x = (i + (sx + 0.5) / S) / size;
          const y = (j + (sy + 0.5) / S) / size;
          let c = BLUE;
          for (const [col, hit] of SHAPES) if (hit(x, y)) c = col;
          acc[0] += c[0]; acc[1] += c[1]; acc[2] += c[2];
        }
      }
      const o = (j * size + i) * 3;
      px[o] = Math.round(acc[0] / (S * S));
      px[o + 1] = Math.round(acc[1] / (S * S));
      px[o + 2] = Math.round(acc[2] / (S * S));
    }
  }
  return px;
}

const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return (buf) => {
    let c = 0xffffffff;
    for (const b of buf) c = t[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
})();

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(CRC(td));
  return Buffer.concat([len, td, crc]);
}

function png(size) {
  const rgb = draw(size);
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0; // filter: none
    rgb.copy(raw, y * (size * 3 + 1) + 1, y * size * 3, (y + 1) * size * 3);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // truecolour
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const out = path.join(__dirname, "..", "cloud", "icons");
fs.mkdirSync(out, { recursive: true });
for (const s of [180, 192, 512]) {
  fs.writeFileSync(path.join(out, "icon-" + s + ".png"), png(s));
  console.log("wrote cloud/icons/icon-" + s + ".png");
}
