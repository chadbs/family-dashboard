#!/usr/bin/env node
/* Bundles bunny-world/src/main.js + Three.js into bunny-world/dist/ along with Blender .glb models and art. */
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, 'dist');
const THREE_MOD = join(ROOT, '..', 'game', 'vendor', 'three.module.js');

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

execFileSync(
  'npx',
  [
    'esbuild',
    join(ROOT, 'src', 'main.js'),
    '--bundle',
    '--minify',
    '--format=iife',
    '--target=es2020',
    '--legal-comments=none',
    `--alias:three=${THREE_MOD}`,
    `--outfile=${join(DIST, 'world.js')}`,
  ],
  { stdio: 'inherit' }
);

const VER = '1.0';
const html = readFileSync(join(ROOT, 'index.html'), 'utf8')
  .replace(/<script type="importmap">[\s\S]*?<\/script>\s*/, '')
  .replace('href="./style.css"', `href="./style.css?v=${VER}"`)
  .replace('<script type="module" src="./src/main.js"></script>', `<script src="./world.js?v=${VER}"></script>`);

writeFileSync(join(DIST, 'index.html'), html);
cpSync(join(ROOT, 'style.css'), join(DIST, 'style.css'));
cpSync(join(ROOT, 'manifest.json'), join(DIST, 'manifest.json'));
cpSync(join(ROOT, 'assets'), join(DIST, 'assets'), { recursive: true });

const kb = Math.round(statSync(join(DIST, 'world.js')).size / 1024);
console.log(`bunny-world/dist ready: world.js ${kb} KB`);
