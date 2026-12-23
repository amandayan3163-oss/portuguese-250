// 批量音频清单生成脚手架：扫描 audio/pt-br/T{1..6}/*.mp3 并回填 data/audio_manifest.json
// 用法：node scripts/generate-audio-manifest.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const audioRoot = path.join(root, 'audio/pt-br');
const manifestPath = path.join(root, 'data/audio_manifest.json');
const audioManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

let foundTotal = 0;
for (const tier of ['T1', 'T2', 'T3', 'T4', 'T5', 'T6']) {
  const dir = path.join(audioRoot, tier);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter(f => f.toLowerCase().endsWith('.mp3')).sort();
  if (!files.length) continue;
  if (!audioManifest.tiers[tier]) audioManifest.tiers[tier] = { count: 0, format: 'mp3', files: {} };
  const map = {};
  for (const f of files) {
    const id = path.basename(f, path.extname(f));
    map[id] = `${tier}/${f}`;
    foundTotal++;
  }
  audioManifest.tiers[tier].files = map;
  audioManifest.tiers[tier].count = files.length;
}

audioManifest.updated_at = new Date().toISOString().slice(0, 10);
audioManifest.enabled = foundTotal > 0;
fs.writeFileSync(manifestPath, JSON.stringify(audioManifest, null, 2) + '\n', 'utf8');

console.log(`[audio-manifest] 已扫描 ${foundTotal} 个 pt-BR mp3 文件，enabled=${audioManifest.enabled}`);
