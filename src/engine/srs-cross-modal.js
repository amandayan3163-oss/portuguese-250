/**
 * Cross-Modal SRS 跨维抗遗忘调度引擎（纯巴西葡语 pt-BR · V2）
 * - 四维轮转：listen(听) -> read(读) -> write(写/词块拼句) -> speak(说/跟读评测)
 * - 连续 3 维达标 -> 熟词 (familiar)；4 维全过 -> 大师 (master)
 * - 巴西语速/口音听辨：对比 0.78x 慢速清晰 / 1.0x 自然语速 / 1.12x 街头快语连读
 * - 支持句子与高频词双轨关联训练（从词卡直跳例句）
 */

export const MODALS = ['listen', 'read', 'write', 'speak'];

export const MODAL_LABELS = {
  listen: { name: '听音选义', short: '听', icon: '🎧', color: '#0EA5E9' },
  read: { name: '语境速配', short: '读', icon: '📖', color: '#07C160' },
  write: { name: '词块拼句', short: '写', icon: '🧩', color: '#05964A' },
  speak: { name: '跟读评测', short: '说', icon: '🎙️', color: '#F59E0B' }
};

export const SPEED_PROFILES = [
  { rate: 0.78, label: '慢速跟读', short: '0.78x', desc: '清晰拆分音节' },
  { rate: 1.0, label: '自然语速', short: '1.0x', desc: '圣保罗/里约日常' },
  { rate: 1.12, label: '街头快语', short: '1.12x', desc: '连读吞音挑战' }
];

export const SCENE_LABELS = {
  cafe: '咖啡馆',
  greetings: '破冰问候',
  emergency: '应急求助',
  shopping: '购物砍价',
  time: '时间约定',
  numbers: '数字金额',
  transport: '打车出行',
  weather: '天气寒暄',
  dining: '餐厅点单',
  supermarket: '超市采买',
  hotel: '酒店住宿',
  health: '医疗药店',
  daily: '日常琐事',
  social: '社交聊天',
  work: '职场沟通',
  home: '租房维修',
  delivery: '外卖快递',
  appointment: '预约办事',
  bank: '银行账单'
};

export function createEmptyMeta(id) {
  return {
    id,
    modals: {
      listen: { attempts: 0, best: 0, passed: false, last_at: 0 },
      read: { attempts: 0, best: 0, passed: false, last_at: 0 },
      write: { attempts: 0, best: 0, passed: false, last_at: 0 },
      speak: { attempts: 0, best: 0, passed: false, last_at: 0 }
    },
    consecutive_pass: 0,
    stage: 'new',
    weak_tags: [],
    in_furnace: false,
    ease_factor: 2.5,
    interval_days: 0,
    reps: 0,
    lapses: 0,
    last_modal: null,
    last_review_at: 0,
    next_review_at: 0
  };
}

export function getPassedModalCount(meta) {
  if (!meta) return 0;
  return MODALS.filter(m => meta.modals?.[m]?.passed).length;
}

export function isOverdueIceBreak(meta, now = Date.now()) {
  if (!meta || !meta.next_review_at) return false;
  return now - meta.next_review_at > 2 * 24 * 60 * 60 * 1000;
}

export function pickNextModal(meta) {
  if (!meta) return 'listen';
  const last = meta.last_modal;
  const unpassed = MODALS.filter(m => !meta.modals[m].passed);
  if (unpassed.length > 0) {
    const diff = unpassed.filter(m => m !== last);
    const pool = diff.length ? diff : unpassed;
    if (last) {
      const idx = MODALS.indexOf(last);
      for (let i = 1; i <= 4; i++) {
        const cand = MODALS[(idx + i) % 4];
        if (pool.includes(cand)) return cand;
      }
    }
    return pool[0];
  }
  const sorted = [...MODALS].sort((a, b) => (meta.modals[a].last_at || 0) - (meta.modals[b].last_at || 0));
  return sorted.find(m => m !== last) || sorted[0];
}

export function applyReviewResult(metaInput, { modal, score, now = Date.now(), streakBrokenBonus = false }) {
  const meta = JSON.parse(JSON.stringify(metaInput));
  const prevStage = meta.stage;
  const mState = meta.modals[modal];
  const passThreshold = modal === 'speak' ? 70 : 80;
  const passed = score >= passThreshold;
  const iceBreak = isOverdueIceBreak(meta, now) || streakBrokenBonus;

  mState.attempts = (mState.attempts || 0) + 1;
  mState.best = Math.max(mState.best || 0, score);
  mState.last_at = now;
  if (passed) mState.passed = true;

  meta.last_modal = modal;
  meta.last_review_at = now;

  let enteredFurnace = false;
  let smeltedOut = false;

  if (passed) {
    meta.consecutive_pass = (meta.consecutive_pass || 0) + 1;
    meta.reps = (meta.reps || 0) + 1;
    const q = score >= 95 ? 5 : score >= 85 ? 4 : 3;
    meta.ease_factor = Math.max(1.3, +(meta.ease_factor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2));
    if (meta.reps === 1) meta.interval_days = 1;
    else if (meta.reps === 2) meta.interval_days = 3;
    else meta.interval_days = Math.min(90, Math.round(meta.interval_days * meta.ease_factor));

    if (meta.in_furnace) {
      smeltedOut = true;
      meta.in_furnace = false;
      meta.weak_tags = (meta.weak_tags || []).filter(t => t !== (modal === 'speak' ? 'pron_weak' : 'choice_miss'));
    }
  } else {
    meta.consecutive_pass = 0;
    meta.lapses = (meta.lapses || 0) + 1;
    meta.interval_days = 0.25;
    meta.in_furnace = true;
    enteredFurnace = true;
    const tag = modal === 'speak' ? 'pron_weak' : modal === 'write' ? 'order_weak' : 'choice_miss';
    meta.weak_tags = Array.from(new Set([...(meta.weak_tags || []), tag]));
  }

  meta.next_review_at = now + meta.interval_days * 24 * 60 * 60 * 1000;

  const passedCount = getPassedModalCount(meta);
  if (passedCount === 4) meta.stage = 'master';
  else if (meta.consecutive_pass >= 3 || passedCount >= 3) meta.stage = 'familiar';
  else if (passed || mState.attempts > 0) meta.stage = 'learning';

  let xpBase = passed ? (modal === 'speak' ? 18 : modal === 'write' ? 16 : 12) : (modal === 'speak' ? 8 : 4);
  if (iceBreak && passed) xpBase = Math.round(xpBase * 1.5);

  return {
    updatedMeta: meta,
    passed,
    stageChanged: prevStage !== meta.stage,
    prevStage,
    newStage: meta.stage,
    xpBase,
    iceBreak,
    enteredFurnace,
    smeltedOut
  };
}

/**
 * 构建一局训练队列
 * mode: 'quick' | 'slice' | 'furnace' | 'speed_listen' | 'speak_drill' | 'vocab_jump'
 */
export function buildSessionQueue({
  sentences,
  metaMap,
  mode = 'quick',
  subset = null,
  size = 6,
  speedChallenge = true,
  defaultRate = 1.0
}) {
  const now = Date.now();
  let pool = [];

  if (mode === 'furnace') {
    pool = sentences.filter(s => metaMap.get(s.id)?.in_furnace);
    if (!pool.length) pool = sentences.slice(0, 10);
  } else if ((mode === 'slice' || mode === 'vocab_jump') && subset?.length) {
    pool = [...subset];
  } else {
    const due = [];
    const learning = [];
    const fresh = [];
    const rest = [];
    for (const s of (subset?.length ? subset : sentences)) {
      const m = metaMap.get(s.id);
      if (!m || m.stage === 'new') fresh.push(s);
      else if (m.in_furnace || (m.next_review_at && m.next_review_at <= now)) due.push(s);
      else if (m.stage !== 'master') learning.push(s);
      else rest.push(s);
    }
    pool = [...shuffle(due), ...shuffle(learning), ...fresh.slice(0, 18), ...shuffle(rest)];
  }

  if (mode === 'slice') {
    pool.sort((a, b) => {
      const sa = metaMap.get(a.id);
      const sb = metaMap.get(b.id);
      return (sa ? (sa.in_furnace ? -1 : getPassedModalCount(sa)) : 0) - (sb ? (sb.in_furnace ? -1 : getPassedModalCount(sb)) : 0);
    });
  }

  const targetSize = mode === 'vocab_jump' ? Math.min(size, pool.length) : Math.min(size, sentences.length);
  const chosen = pool.slice(0, targetSize);
  while (mode !== 'vocab_jump' && chosen.length < targetSize) {
    const extra = sentences[Math.floor(Math.random() * sentences.length)];
    if (!chosen.find(x => x.id === extra.id)) chosen.push(extra);
  }

  const guaranteedPattern = ['listen', 'read', 'write', 'speak', 'listen', 'write'];
  return chosen.map((sentence, idx) => {
    const meta = metaMap.get(sentence.id) || createEmptyMeta(sentence.id);
    let modal;
    if (mode === 'speed_listen') modal = 'listen';
    else if (mode === 'speak_drill') modal = 'speak';
    else if (mode === 'furnace') {
      modal = meta.weak_tags?.includes('pron_weak') ? 'speak'
        : meta.weak_tags?.includes('order_weak') ? 'write' : pickNextModal(meta);
    } else if (idx < 4) {
      modal = idx === 0 && !meta.last_modal ? 'listen' : (guaranteedPattern[idx] || pickNextModal(meta));
      if (meta.last_modal === modal) modal = pickNextModal(meta);
    } else {
      modal = pickNextModal(meta);
    }

    // 巴西语速/口音听辨（纯 pt-BR：慢速 / 自然 / 街头快语连读）
    let rate = defaultRate;
    let speedBadge = null;
    if (mode === 'speed_listen') {
      const cycle = [
        { rate: 1.0, badge: '自然语速 1.0x' },
        { rate: 1.12, badge: '街头快语 1.12x' },
        { rate: 0.78, badge: '清晰慢速 0.78x' }
      ];
      const pick = cycle[idx % cycle.length];
      rate = pick.rate;
      speedBadge = pick.badge;
    } else if (speedChallenge && modal === 'listen' && idx % 2 === 1) {
      rate = 1.12;
      speedBadge = '连读快语 1.12x';
    }

    return {
      sentence,
      meta,
      modal,
      rate,
      speedBadge,
      options: buildOptions(sentence, sentences),
      wordBank: buildWordBank(sentence.pt_br, sentences),
      iceBreak: isOverdueIceBreak(meta, now)
    };
  });
}

function buildOptions(target, allSentences) {
  const sameScene = allSentences.filter(s => s.id !== target.id && s.scene === target.scene);
  const others = allSentences.filter(s => s.id !== target.id && s.scene !== target.scene);
  const distractors = [];
  const used = new Set([target.zh]);
  for (const s of [...shuffle(sameScene), ...shuffle(others)]) {
    if (distractors.length >= 3) break;
    if (used.has(s.zh)) continue;
    used.add(s.zh);
    distractors.push({ id: s.id, text: s.zh, correct: false });
  }
  return shuffle([{ id: target.id, text: target.zh, correct: true }, ...distractors]);
}

export function tokenizePt(sentence) {
  return sentence
    .replace(/[.,!?;:"“”()]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function buildWordBank(targetText, allSentences) {
  const correctTokens = tokenizePt(targetText);
  const usedLower = new Set(correctTokens.map(t => t.toLowerCase()));
  const extra = [];
  for (const s of shuffle(allSentences).slice(0, 14)) {
    for (const w of tokenizePt(s.pt_br)) {
      if (extra.length >= 3) break;
      if (!usedLower.has(w.toLowerCase()) && w.length >= 2 && w.length <= 12) {
        usedLower.add(w.toLowerCase());
        extra.push(w);
      }
    }
    if (extra.length >= 3) break;
  }
  return shuffle([
    ...correctTokens.map((text, i) => ({ uid: `c_${i}_${text}`, text })),
    ...extra.map((text, i) => ({ uid: `d_${i}_${text}`, text }))
  ]);
}

export function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?;:"“”'’()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
