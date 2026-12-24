// Sets how Godot stores the big textures: compressed for the graphics chip
// (a quarter of the memory or less) with mipmaps. Run after adding one, then --import.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const vram = ['baked/colorado_map.png', 'baked/strands.png', 'textures/real/plants.png', 'textures/real/detail.png', 'textures/real/ripple.png', 'baked/ground_map.png'];
const plain = ['baked/depth_map.png'];
const arrays = { 'textures/real/surfaces.png': 9 };
for (const f of [...vram, ...plain, ...Object.keys(arrays)]) {
  if (!fs.existsSync(path.join(root, f))) continue;
  const p = path.join(root, f + '.import');
  const arr = arrays[f];
  const mode = plain.includes(f) ? 0 : 2;
  const want = `[remap]\n\nimporter="${arr ? '2d_array_texture' : 'texture'}"\ntype="${arr ? 'CompressedTexture2DArray' : 'CompressedTexture2D'}"\n\n[deps]\n\nsource_file="res://${f}"\n\n[params]\n\ncompress/mode=${mode}\ncompress/high_quality=false\ncompress/normal_map=2\ncompress/channel_pack=${/detail/.test(f) ? 1 : 0}\nmipmaps/generate=${mode === 2}\nmipmaps/limit=-1\n${arr ? `slices/horizontal=1\nslices/vertical=${arr}\n` : 'process/fix_alpha_border=false\ndetect_3d/compress_to=0\n'}`;
  const have = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  const ok = have.includes(`compress/mode=${mode}\n`) && have.includes(`importer="${arr ? '2d_array_texture' : 'texture'}"`) && (!arr || have.includes(`slices/vertical=${arr}\n`)) && (arr || have.includes('compress/normal_map=2'));
  if (!ok) { fs.writeFileSync(p, want); console.log('set', f); }
}
