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
// Files are overwritten in place, never wiped first: a failed bundle then
// leaves the checked-in dist intact, and files this script doesn't make
// (BunnyExpress.apk) survive.
fs.mkdirSync(path.join(DIST, 'fonts'), { recursive: true });

const esbuild = process.env.ESBUILD || 'npx';
const args = [
  path.join(G, 'src/main.js'),
  '--bundle', '--minify', '--format=iife', '--target=es2020', '--legal-comments=none',
  `--alias:three=${path.join(G, 'vendor/three.module.js')}`,
  `--outfile=${path.join(DIST, 'game.js')}`,
];
const [cmd, cmdArgs] = esbuild === 'npx' ? ['npx', ['--yes', 'esbuild@0.25', ...args]] : [esbuild, args];
// On Windows npx is npx.cmd, which Node only runs through a shell; the shell
// then needs the arguments quoted (the repo path has spaces). The command
// itself stays bare: a quoted "npx" makes npx.cmd look for npm in the wrong place.
const win = process.platform === 'win32';
const r = win
  ? spawnSync([cmd, ...cmdArgs.map(a => `"${a}"`)].join(' '), { stdio: 'inherit', shell: true })
  : spawnSync(cmd, cmdArgs, { stdio: 'inherit' });
if (r.error) console.error(`build: could not run ${cmd}: ${r.error.message}`);
if (r.status !== 0) { console.error('build: bundling failed; dist left unchanged'); process.exit(r.status || 1); }

let html = fs.readFileSync(path.join(G, 'index.html'), 'utf8');
html = html.replace(/<!--DEV-->[\s\S]*?<!--\/DEV-->\r?\n?/, '');
html = html.replace('href="style.css"', 'href="style.css?v=3.1"');
html = html.replace('<script type="module" src="./src/main.js"></script>', '<script src="./game.js?v=3.1" defer></script>');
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
