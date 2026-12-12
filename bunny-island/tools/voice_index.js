// Copies the family-voice clips the web game already recorded (game/voice)
// into this project and writes voice/index.json: spoken text -> file.
// Run: node bunny-island/tools/voice_index.js
const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const root = path.resolve(__dirname, '..', '..');
const VOICE = process.env.BX_VOICE || 'cgSgspJ2msm6clMCkdW9', MODEL = 'eleven_multilingual_v2';
const list = cp.execFileSync('node', [path.join(root, 'game', 'voice.js'), '--list'], { encoding: 'utf8' })
  .split('\n').filter(l => l.startsWith('  ')).map(l => l.slice(2).trimEnd());
const out = path.join(__dirname, '..', 'voice');
fs.mkdirSync(out, { recursive: true });
const index = {};
for (const t of list) {
  const id = crypto.createHash('sha1').update(VOICE + '|' + MODEL + '|' + t).digest('hex').slice(0, 12);
  const src = path.join(root, 'game', 'voice', id + '.mp3');
  if (!fs.existsSync(src)) continue;
  fs.copyFileSync(src, path.join(out, id + '.mp3'));
  index[t] = id + '.mp3';
}
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(index, null, 1));
console.log('voice clips:', Object.keys(index).length);
