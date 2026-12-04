#!/usr/bin/env node
/* Builds game/dist: one minified script (three.js included) plus the page,
   styles, font and icons. dist is checked in, so nothing needs building to
   play; run this after changing anything in game/src.

     node game/build.js

   Bundling uses esbuild through npx (a build-time tool only: the game itself
   has no runtime dependencies). */

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const G = __dirname;
const DIST = path.join(G, 'dist');
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'fonts'), { recursive: true });

const esbuild = process.env.ESBUILD || 'npx';
const args = [
  path.join(G, 'src/main.js'),
  '--bundle', '--minify', '--format=iife', '--target=es2020', '--legal-comments=none',
  `--alias:three=${path.join(G, 'vendor/three.module.js')}`,
  `--outfile=${path.join(DIST, 'game.js')}`,
];
const r = esbuild === 'npx'
  ? spawnSync('npx', ['--yes', 'esbuild@0.25', ...args], { stdio: 'inherit' })
  : spawnSync(esbuild, args, { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status || 1);

let html = fs.readFileSync(path.join(G, 'index.html'), 'utf8');
html = html.replace(/<!--DEV-->[\s\S]*?<!--\/DEV-->\n?/, '');
html = html.replace('<script type="module" src="./src/main.js"></script>', '<script src="./game.js" defer></script>');
fs.writeFileSync(path.join(DIST, 'index.html'), html);
for (const f of ['style.css', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'fonts/Fredoka.woff2', 'fonts/OFL.txt']) {
  const src = path.join(G, f);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIST, f));
}
fs.copyFileSync(path.join(G, 'vendor/three-LICENSE'), path.join(DIST, 'three-LICENSE.txt'));
/* recorded voice lines (made by voice.js) */
const VO = path.join(G, 'voice');
if (fs.existsSync(VO)) {
  fs.mkdirSync(path.join(DIST, 'voice'), { recursive: true });
  for (const f of fs.readdirSync(VO)) fs.copyFileSync(path.join(VO, f), path.join(DIST, 'voice', f));
}
const kb = Math.round(fs.statSync(path.join(DIST, 'game.js')).size / 1024);
console.log(`dist ready: game.js ${kb} KB`);
