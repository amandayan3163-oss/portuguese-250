// V2 严格校验脚本（Node.js / GitHub Actions）：纯巴葡 pt-BR 锁定 + 句库/词库双轨校验
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'data/manifest.json'), 'utf8'));
const vocabManifest = JSON.parse(fs.readFileSync(path.join(root, 'data/vocab/manifest.json'), 'utf8'));

const errors = [];
const warnings = [];
const validRegisters = new Set(['口语', '日常', '礼貌', '商务']);

// 1. Vocab
const vocabSet = new Set();
let totalVocab = 0;
for (const vs of vocabManifest.shards) {
  const mod = await import(pathToFileURL(path.join(root, vs.file)).href);
  const rows = mod.default || [];
  if (rows.length !== vs.count) errors.push(`Vocab ${vs.id} mismatch: ${rows.length} != ${vs.count}`);
  for (const r of rows) {
    totalVocab++;
    if (vocabSet.has(r.id)) errors.push(`Duplicate vocab id: ${r.id}`);
    vocabSet.add(r.id);
    for (const k of ['word', 'pos', 'zh', 'ipa_hint', 'tier', 'root']) {
      if (!r[k]) errors.push(`Missing vocab.${k} in ${r.id}`);
    }
  }
}

// 2. Sentences
const seenIds = new Set();
const seenPt = new Map();
let totalSentences = 0;
for (const shard of manifest.shards) {
  const mod = await import(pathToFileURL(path.join(root, shard.file)).href);
  const rows = mod.default || [];
  if (rows.length !== shard.count) errors.push(`Shard ${shard.id} mismatch: ${rows.length} != ${shard.count}`);
  for (const row of rows) {
    totalSentences++;
    if (!/^t[1-6]_\d{4}$/.test(row.id)) errors.push(`Invalid id: ${row.id}`);
    if (seenIds.has(row.id)) errors.push(`Duplicate id: ${row.id}`);
    seenIds.add(row.id);
    if (row.tier !== shard.tier) errors.push(`Tier mismatch in ${row.id}`);
    if (!validRegisters.has(row.register)) errors.push(`Invalid register in ${row.id}: ${row.register}`);
    if (row.audio_id !== row.id) errors.push(`audio_id mismatch in ${row.id}`);
    if (seenPt.has(row.pt_br)) warnings.push(`Duplicate pt_br "${row.pt_br}" (${seenPt.get(row.pt_br)} & ${row.id})`);
    seenPt.set(row.pt_br, row.id);
    for (const k of ['scene', 'pt_br', 'zh', 'ipa_hint']) {
      if (!row[k] || !String(row[k]).trim()) errors.push(`Missing ${k} in ${row.id}`);
    }
    for (const vid of (row.vocab_ids || [])) {
      if (!vocabSet.has(vid)) errors.push(`Unresolved vocab_id "${vid}" in ${row.id}`);
    }
  }
}
if (totalSentences !== manifest.ready_total) {
  errors.push(`ready_total mismatch: ${totalSentences} != ${manifest.ready_total}`);
}

// 2b. Citizenship Zone JSON validation
const citSpecs = [
  { file: 'data/citizenship/oral_qa.json', expected: 20, fields: ['id','category','question_pt','question_zh','answer_basic_pt','answer_pro_pt','answer_zh','key_chunks','follow_up_pt'] },
  { file: 'data/citizenship/topic_cards.json', expected: 10, fields: ['id','theme','title_zh','prompt_pt','prompt_zh','questions_pt','framework','connectors'] },
  { file: 'data/citizenship/writing_templates.json', expected: 4, fields: ['id','genre','title_zh','scenario_zh','structure','model_essay_pt','model_essay_zh'] },
  { file: 'data/citizenship/listening_briefs.json', expected: 5, fields: ['id','title_zh','transcript_pt','summary_zh','key_facts','speaker_stance_zh'] }
];
const citIds = new Set();
let citTotal = 0;
for (const spec of citSpecs) {
  const full = path.join(root, spec.file);
  if (!fs.existsSync(full)) { errors.push(`Missing citizenship file: ${spec.file}`); continue; }
  const rows = JSON.parse(fs.readFileSync(full, 'utf8'));
  if (!Array.isArray(rows) || rows.length !== spec.expected) {
    errors.push(`Citizenship count mismatch in ${spec.file}: expected ${spec.expected}, got ${rows?.length}`);
    continue;
  }
  for (const r of rows) {
    citTotal++;
    if (citIds.has(r.id)) errors.push(`Duplicate citizenship id: ${r.id}`);
    citIds.add(r.id);
    for (const f of spec.fields) {
      if (r[f] === undefined || r[f] === null || (typeof r[f] === 'string' && !r[f].trim())) {
        errors.push(`Missing citizenship field "${f}" in ${spec.file} (${r.id})`);
      }
    }
  }
}

// 2c. Fine-scene slot matrix capacity >= 10,000
const engineMod = await import(pathToFileURL(path.join(root, 'data/curriculum/three-year-engine.js')).href);
const matrixTotal = engineMod.getMatrixTotalCount();
if (matrixTotal < 10000) errors.push(`Slot matrix total too low: ${matrixTotal}`);
if (manifest.slot_matrix_total !== matrixTotal) {
  errors.push(`slot_matrix_total mismatch: manifest=${manifest.slot_matrix_total}, computed=${matrixTotal}`);
}

// 3. Hard language lock scan
const forbidden = [
  'pt' + '_pt',
  'pt' + '-PT',
  '\u6b27\u8461',
  '\u83ab\u6851\u6bd4\u514b',
  'Mo\u00e7ambique',
  'autocarro',
  'casa de banho',
  'telem\u00f3vel',
  'pequeno-almo\u00e7o'
];
const exts = new Set(['.js', '.mjs', '.css', '.html', '.json', '.webmanifest', '.md']);
const skipNames = new Set(['validate-data.mjs', 'validate-data.ps1', 'AGENTS.md']);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (exts.has(path.extname(entry.name)) && !skipNames.has(entry.name)) {
      const txt = fs.readFileSync(full, 'utf8');
      for (const term of forbidden) {
        const hit = /^pt[_-](pt|PT)$/.test(term)
          ? new RegExp(`\\b${term}\\b`).test(txt)
          : txt.includes(term);
        if (hit) {
          errors.push(`Forbidden residue "${term}" in ${path.relative(root, full)}`);
        }
      }
    }
  }
}
walk(root);

console.log(`V3.2 pt-BR Check: ${manifest.shards.length} shards, ${totalSentences} core + ${matrixTotal} matrix = ${totalSentences + matrixTotal} sentences, ${totalVocab} vocab, ${citTotal} citizenship items, ${warnings.length} warnings, ${errors.length} errors.`);
warnings.forEach(w => console.warn('[WARN]', w));
errors.forEach(e => console.error('[ERR]', e));
if (warnings.length || errors.length) process.exit(1);
console.log('RESULT: PASS');
