#!/usr/bin/env node
/* Records every line the game says with an ElevenLabs voice, once, at
   build time. The clips ship inside the game (game/voice/*.mp3 plus
   index.json), so phones and the Shield never need a key or a network.

     node game/voice.js          record any lines that are missing
     node game/voice.js --list   just print the lines and the character count

   The key is read from ELEVENLABS_API_KEY, or from the .env file at the top
   of the repository (never committed). Clips that already exist are kept, so
   re-running only spends characters on new or changed lines. Anything the
   game says that has no clip (a satellite's live position, say) falls back
   to the device's own voice. */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const G = __dirname;
const OUT = path.join(G, 'voice');
const VOICE = process.env.BX_VOICE || 'cgSgspJ2msm6clMCkdW9'; /* Jessica: playful, bright, warm */
const MODEL = 'eleven_multilingual_v2';
const SETTINGS = { stability: 0.38, similarity_boost: 0.8, style: 0.4, use_speaker_boost: true };

/* The same key the game looks clips up by. */
function norm(t) {
  return t.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function src(f) {
  return fs.readFileSync(path.join(G, 'src', f), 'utf8');
}

function lines() {
  const out = new Set();
  /* every plain string literal spoken anywhere */
  for (const f of fs.readdirSync(path.join(G, 'src'))) {
    if (!f.endsWith('.js')) continue;
    const s = src(f);
    for (const m of s.matchAll(/speak\(\s*(?:[^'"`()]*\?\s*)?(['"`])((?:(?!\1)[^\\$]|\\.)*?)\1/g)) out.add(m[2].replace(/\\'/g, "'"));
    for (const m of s.matchAll(/(?:this\.miss|toastSay)\(\s*'([^'$]+)'/g)) out.add(m[1]);
    for (const m of s.matchAll(/\?\s*(['"`])([^'"`$]{3,}?)\1\s*:\s*(['"`])([^'"`$]{3,}?)\3\)/g)) {
      if (/speak\(/.test(s.slice(Math.max(0, m.index - 120), m.index))) {
        out.add(m[2]);
        out.add(m[4]);
      }
    }
  }
  /* the templated ones */
  const lv = src('levels.js');
  const names = [...lv.matchAll(/\n    name: '([^']+)'/g)].map((m) => m[1]);
  const intros = [...lv.matchAll(/intro: '([^']+)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
  const goals = [...lv.matchAll(/goal: (\d+)/g)].map((m) => +m[1]);
  const animals = new Set();
  for (const m of lv.matchAll(/animals: \[([^\]]+)\]/g)) for (const a of m[1].matchAll(/'(\w+)'/g)) animals.add(a[1]);
  for (const n of names) {
    out.add(n);
    out.add(`Let's go to ${n}!`);
  }
  for (const i of intros) out.add(i);
  for (const p of ['Addison', 'Sophie', 'Grown-up']) out.add(`Hi ${p}! Where should we go?`);
  const COLORS = ['Red', 'Blue', 'Yellow', 'Green', 'Purple'];
  for (const c of COLORS) {
    out.add(`${c} station! Go to the left track!`);
    out.add(`${c} station! Everybody off!`);
    out.add(`${c} station! All aboard!`);
    out.add(`Next stop: ${c} station!`);
  }
  /* missions (see src/missions.js) */
  const ms = src('missions.js');
  const places = [...ms.matchAll(/name: (?:'([^']+)'|"([^"]+)"), icon/g)].map((m) => m[1] || m[2]).filter((n) => n !== 'Home');
  for (const P of places) {
    out.add(`All aboard! Next stop, ${P}!`);
    out.add(`Mission complete! Have fun at ${P}!`);
    for (const k of ['bunny', 'turtle', 'giraffe']) out.add(`New mission! The ${k} family wants to go to ${P}!`);
  }
  out.add('All aboard! Next stop, Home!');
  out.add('Mission complete! Have fun at Home!');
  for (const k of ['bunny', 'turtle', 'giraffe']) {
    out.add(`New mission! The ${k} family wants to go to Home!`);
    out.add(`Rescue mission! The ${k} family is stuck in the rain! Go save them!`);
    out.add(`Mission! Baby ${k} is lost! Let's take baby home to Mommy and Daddy!`);
  }
  for (const c of COLORS) out.add(`Pick them up at the ${c} station!`);
  /* Sky Watch (src/skywatch.js) */
  const sw = src('skywatch.js');
  const sayBlock = sw.slice(sw.indexOf('const SAY = {'), sw.indexOf('};', sw.indexOf('const SAY = {')));
  for (const m of sayBlock.matchAll(/:\s*(?:'([^']+)'|"([^"]+)"),/g)) {
    const t = m[1] || m[2];
    out.add(`Look up! ${t[0].toUpperCase() + t.slice(1)} is flying over us! Toot to wave hello!`);
  }
  for (const m of sw.slice(sw.indexOf('WAVE_LINES = [')).split('\n')[0].matchAll(/'([^']+)'/g)) out.add(m[1]);
  const ps = sw.slice(sw.indexOf('PLACES_SAID = ['), sw.indexOf('];', sw.indexOf('PLACES_SAID = [')));
  for (const m of ps.matchAll(/'([^']+)'/g)) out.add(`Right now it is really over ${m[1]}!`);
  out.add("You saved them! Now let's take them home!");
  out.add('Home sweet home! Mission complete!');
  out.add("Let's take baby home to Mommy and Daddy!");
  out.add('Yay! Baby is home with Mommy and Daddy!');
  out.add('Mommy and Daddy give baby a big hug!');
  for (const k of ['bunny', 'turtle', 'giraffe']) out.add(`Look! A ${k} family! Press the button to say hi!`);
  for (const k of ['bunnies', 'turtles', 'giraffes']) out.add(`Hello baby ${k}!`);
  /* space missions (src/spacetrip.js) */
  const sp = src('spacetrip.js');
  const spBlock = sp.slice(sp.indexOf('SPACE_LINES = ['), sp.indexOf('];', sp.indexOf('SPACE_LINES = [')));
  for (const m of spBlock.matchAll(/^\s*(?:'([^']+)'|"([^"]+)"),/gm)) out.add(m[1] || m[2]);
  for (const k of ['bunny', 'turtle', 'giraffe']) out.add(`Space mission! The ${k} family wants to go to space!`);
  const NUM = ['zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  for (const goal of new Set(goals)) {
    for (let d = 1; d < goal; d++) {
      const left = goal - d;
      out.add(`${NUM[d]} home! ${left === 1 ? 'Just one more!' : `${NUM[left].toLowerCase()} to go!`}`);
    }
  }
  const hz = src('hazards.js');
  const says = [...hz.matchAll(/say: '([^']+)'/g)].map((m) => m[1]);
  for (const a of animals) says.push(`A ${a}`);
  for (const w of says) for (const dir of ['left', 'right']) out.add(`${w} ahead! Go ${dir}!`);
  for (const a of animals) out.add(`A ${a} is walking on the tracks! Watch out!`);
  for (const n of [1, 2]) out.add(`You got ${n} star${n > 1 ? 's' : ''}! Great driving!`);
  const orb = src('orbits.js');
  for (const m of orb.matchAll(/name: '([^']+)'/g)) {
    const name = m[1] === 'WorldView-3' ? 'World View 3' : m[1];
    out.add(`${name} is coming to take our picture! Drive into the light and toot!`);
  }
  /* drop template fragments the literal scan picked up */
  return [...out].filter((t) => t.length > 2 && !/\$\{/.test(t)).sort();
}

function loadKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY;
  const env = path.join(G, '..', '.env');
  if (!fs.existsSync(env)) return null;
  const m = fs.readFileSync(env, 'utf8').match(/^ELEVENLABS_API_KEY=(.+)$/m);
  return m ? m[1].trim() : null;
}

async function main() {
  const all = lines();
  const chars = all.reduce((a, t) => a + t.length, 0);
  fs.mkdirSync(OUT, { recursive: true });
  const idxFile = path.join(OUT, 'index.json');
  const idx = fs.existsSync(idxFile) ? JSON.parse(fs.readFileSync(idxFile, 'utf8')) : {};
  const id = (t) => crypto.createHash('sha1').update(VOICE + '|' + MODEL + '|' + t).digest('hex').slice(0, 12);
  const todo = all.filter((t) => !fs.existsSync(path.join(OUT, id(t) + '.mp3')));
  if (process.argv.includes('--list')) {
    for (const t of all) console.log((todo.includes(t) ? '+ ' : '  ') + t);
    console.log(`${all.length} lines, ${chars} characters; ${todo.length} to record (${todo.reduce((a, t) => a + t.length, 0)} characters)`);
    return;
  }
  const key = loadKey();
  if (todo.length && !key) throw new Error('No ELEVENLABS_API_KEY (environment or .env)');
  let done = 0;
  const work = todo.slice();
  const worker = async () => {
    while (work.length) {
      const t = work.shift();
      for (let attempt = 0; attempt < 4; attempt++) {
        const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_64`, {
          method: 'POST',
          headers: { 'xi-api-key': key, 'content-type': 'application/json', accept: 'audio/mpeg' },
          body: JSON.stringify({ text: t, model_id: MODEL, voice_settings: SETTINGS }),
        });
        if (r.ok) {
          fs.writeFileSync(path.join(OUT, id(t) + '.mp3'), Buffer.from(await r.arrayBuffer()));
          done++;
          process.stdout.write(`\r${done}/${todo.length} recorded`);
          break;
        }
        const body = await r.text();
        if (r.status === 429 || r.status >= 500) {
          await new Promise((res) => setTimeout(res, 1500 * (attempt + 1)));
          continue;
        }
        throw new Error(`ElevenLabs ${r.status}: ${body.slice(0, 300)} (line: ${t})`);
      }
    }
  };
  await Promise.all([worker(), worker()]);
  if (todo.length) process.stdout.write('\n');
  /* the index: normalised text -> clip; only lines still in the game */
  const out = {};
  for (const t of all) if (fs.existsSync(path.join(OUT, id(t) + '.mp3'))) out[norm(t)] = id(t);
  const keep = new Set(Object.values(out));
  for (const f of fs.readdirSync(OUT)) if (f.endsWith('.mp3') && !keep.has(f.slice(0, -4))) fs.unlinkSync(path.join(OUT, f));
  fs.writeFileSync(idxFile, JSON.stringify(out));
  console.log(`voice ready: ${Object.keys(out).length} clips`);
  void idx;
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
