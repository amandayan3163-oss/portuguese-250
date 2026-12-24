/**
 * 两个积累互动制小游戏引擎：
 * 1) 速配连连看（Match Madness）— 5对5葡中实时补位消消乐，90 秒冲刺连击倍率！
 * 2) 泡泡词序冲刺（Bubble Sprint）— 彩色卡通泡泡飘动接龙，按顺序点泡泡拼出完整巴葡句！
 * 均记录累计积分、历史最高分、关卡段位并持久存入 IndexedDB！
 */

import { shuffle, tokenizePt } from './srs-cross-modal.js';

function smartTokens(text = '') {
  const spaced = tokenizePt(text);
  if (spaced.length >= 3) return spaced;
  const raw = String(text || '').replace(/[。？！?!.,、\s]+/g, '');
  if (raw.length < 4) return spaced;
  const chunks = [];
  const step = raw.length >= 10 ? 3 : 2;
  for (let i = 0; i < raw.length; i += step) {
    chunks.push(raw.slice(i, i + step));
  }
  return chunks.slice(0, 6);
}

export const GAME_RANKS = [
  { min: 0, label: '🌱 新芽学徒', color: '#58CC02' },
  { min: 150, label: '🥉 青铜速手', color: '#CD7F32' },
  { min: 450, label: '🥈 白银耳神', color: '#94A3B8' },
  { min: 900, label: '🥇 黄金达人', color: '#FFC800' },
  { min: 1800, label: '💎 翡翠大师', color: '#1CB0F6' },
  { min: 3200, label: '👑 传奇王者', color: '#CE82FF' }
];

export function getGameRank(totalPts = 0) {
  let rank = GAME_RANKS[0];
  for (const r of GAME_RANKS) {
    if (totalPts >= r.min) rank = r;
  }
  const next = GAME_RANKS.find(r => r.min > totalPts) || null;
  return { ...rank, next };
}

/**
 * 构建速配连连看初始棋盘（5 对葡语词 ↔ 中文释义）
 */
export function initMatchBoard(vocabList, boardSize = 5) {
  const pool = shuffle(vocabList.filter(v => v.word && v.zh));
  const initialPairs = pool.slice(0, boardSize);
  const reserve = pool.slice(boardSize);
  const leftSlots = initialPairs.map(v => ({ id: v.id, text: v.word, matched: false }));
  const rightSlots = shuffle(initialPairs.map(v => ({ id: v.id, text: v.zh.split('；')[0], matched: false })));
  return {
    leftSlots,
    rightSlots,
    reserve,
    reserveIdx: 0,
    score: 0,
    matches: 0,
    combo: 0,
    maxCombo: 0,
    selectedLeft: null,
    selectedRight: null,
    timeLeft: 75,
    finished: false,
    lastFlash: null // { ok: boolean, idxL, idxR }
  };
}

/**
 * 尝试匹配一对连连看槽位；匹配成功立刻补入新词保持 5v5 节奏感！
 */
export function attemptMatch(board, side, idx) {
  if (board.finished) return { result: 'ignored' };
  const slot = side === 'L' ? board.leftSlots[idx] : board.rightSlots[idx];
  if (!slot) return { result: 'ignored' };

  if (side === 'L') board.selectedLeft = idx;
  else board.selectedRight = idx;

  if (board.selectedLeft === null || board.selectedRight === null) {
    return { result: 'selected' };
  }

  const L = board.leftSlots[board.selectedLeft];
  const R = board.rightSlots[board.selectedRight];
  const iL = board.selectedLeft;
  const iR = board.selectedRight;
  board.selectedLeft = null;
  board.selectedRight = null;

  if (L.id === R.id) {
    board.combo += 1;
    board.maxCombo = Math.max(board.maxCombo, board.combo);
    board.matches += 1;
    const mult = Math.min(4, 1 + Math.floor(board.combo / 3));
    const gained = 10 * mult;
    board.score += gained;
    board.timeLeft = Math.min(90, board.timeLeft + 1.5); // 连击奖励加时！

    // 立刻补充新词对
    const nextVocab = board.reserve[board.reserveIdx % board.reserve.length];
    board.reserveIdx += 1;
    if (nextVocab) {
      board.leftSlots[iL] = { id: nextVocab.id, text: nextVocab.word, matched: false, fresh: true };
      board.rightSlots[iR] = { id: nextVocab.id, text: nextVocab.zh.split('；')[0], matched: false, fresh: true };
      // 轻度洗牌右列制造趣味
      if (board.matches % 2 === 0) board.rightSlots = shuffle(board.rightSlots);
    }
    return { result: 'match', gained, mult, word: L.text };
  } else {
    board.combo = 0;
    return { result: 'miss', iL, iR };
  }
}

/**
 * 构建泡泡词序冲刺游戏局（挑出短小精悍的 3–6 词地道句子）
 */
export function initBubbleGame(sentences, roundCount = 6) {
  const candidates = shuffle(sentences.filter(s => {
    const toks = smartTokens(s.pt_br);
    return toks.length >= 3 && toks.length <= 7;
  }));
  const rounds = candidates.slice(0, roundCount).map(s => makeBubbleRound(s, candidates));
  return {
    rounds,
    roundIdx: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    stars: 0,
    timeLeft: 90,
    finished: false
  };
}

function makeBubbleRound(sentence, pool) {
  const targetTokens = smartTokens(sentence.pt_br);
  const colors = ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF', '#FF4B4B', '#00CD9C'];
  const distractors = [];
  const used = new Set(targetTokens.map(t => t.toLowerCase()));
  for (const s of shuffle(pool).slice(0, 10)) {
    for (const w of smartTokens(s.pt_br)) {
      if (distractors.length >= 2) break;
      if (!used.has(w.toLowerCase()) && w.length >= 2) {
        used.add(w.toLowerCase());
        distractors.push(w);
      }
    }
    if (distractors.length >= 2) break;
  }

  const bubbles = shuffle([
    ...targetTokens.map((text, i) => ({ uid: `t_${i}`, text, popped: false, color: colors[i % colors.length] })),
    ...distractors.map((text, i) => ({ uid: `d_${i}`, text, popped: false, color: colors[(i + 3) % colors.length] }))
  ]);

  return {
    sentence,
    targetTokens,
    cursor: 0,
    bubbles,
    wrongFlashUid: null
  };
}

export function tapBubble(game, uid) {
  if (game.finished) return { result: 'ignored' };
  const round = game.rounds[game.roundIdx];
  if (!round) return { result: 'ignored' };
  const bubble = round.bubbles.find(b => b.uid === uid && !b.popped);
  if (!bubble) return { result: 'ignored' };

  const expected = round.targetTokens[round.cursor];
  if (bubble.text.toLowerCase() === expected.toLowerCase()) {
    bubble.popped = true;
    round.cursor += 1;
    round.wrongFlashUid = null;
    game.combo += 1;
    game.maxCombo = Math.max(game.maxCombo, game.combo);
    const gained = 12 + Math.min(18, game.combo * 2);
    game.score += gained;

    if (round.cursor >= round.targetTokens.length) {
      game.stars += 1;
      game.timeLeft = Math.min(100, game.timeLeft + 5);
      return { result: 'round_clear', gained, sentence: round.sentence };
    }
    return { result: 'pop', gained, text: bubble.text };
  } else {
    game.combo = 0;
    round.wrongFlashUid = uid;
    return { result: 'wrong', expected };
  }
}

/**
 * 3) 听音秒杀（Audio Flash）— 听到巴葡音频快速 4 选 1 抢答，越快分越高！
 */
export function initFlashGame(sentences, roundCount = 10) {
  const pool = shuffle(sentences.filter(s => s.pt_br && s.zh && s.pt_br.length <= 68));
  const picked = pool.slice(0, roundCount);
  const rounds = picked.map((s) => {
    const distractors = shuffle(pool.filter(x => x.id !== s.id)).slice(0, 3);
    const options = shuffle([
      { text: s.zh, correct: true },
      ...distractors.map(d => ({ text: d.zh, correct: false }))
    ]);
    return { sentence: s, options, answered: false, pickedIdx: null, correct: false, gained: 0 };
  });
  return {
    rounds,
    roundIdx: 0,
    score: 0,
    hits: 0,
    combo: 0,
    maxCombo: 0,
    roundTimeLeft: 10,
    finished: false
  };
}

export function answerFlash(game, optIdx) {
  if (game.finished) return { result: 'ignored' };
  const r = game.rounds[game.roundIdx];
  if (!r || r.answered) return { result: 'ignored' };
  r.answered = true;
  r.pickedIdx = optIdx;
  const opt = r.options[optIdx];
  if (opt?.correct) {
    r.correct = true;
    game.hits += 1;
    game.combo += 1;
    game.maxCombo = Math.max(game.maxCombo, game.combo);
    const speedBonus = Math.max(0, Math.round(game.roundTimeLeft * 1.5));
    const gained = 10 + speedBonus + Math.min(12, game.combo * 2);
    r.gained = gained;
    game.score += gained;
    return { result: 'correct', gained };
  }
  game.combo = 0;
  return { result: 'wrong', gained: 0 };
}

/**
 * 4) 翻牌配对（Memory Flip）— 4×3 葡中记忆翻翻乐（6 对高频词）
 */
export function initMemoryGame(vocabList, pairCount = 6) {
  const picked = shuffle(vocabList.filter(v => v.word && v.zh)).slice(0, pairCount);
  const cards = shuffle(picked.flatMap(v => [
    { uid: `${v.id}_pt`, pairId: v.id, lang: 'pt', text: v.word, flipped: false, matched: false },
    { uid: `${v.id}_zh`, pairId: v.id, lang: 'zh', text: v.zh.split('；')[0], flipped: false, matched: false }
  ]));
  return {
    cards,
    openUids: [],
    pairsTotal: picked.length,
    pairsFound: 0,
    moves: 0,
    seconds: 0,
    score: 0,
    locked: false,
    finished: false
  };
}

export function flipMemoryCard(game, uid) {
  if (game.finished || game.locked) return { result: 'ignored' };
  const card = game.cards.find(c => c.uid === uid);
  if (!card || card.matched || card.flipped) return { result: 'ignored' };

  card.flipped = true;
  game.openUids.push(uid);
  if (game.openUids.length < 2) {
    return { result: 'open', card };
  }

  game.moves += 1;
  const [c1, c2] = game.openUids.map(id => game.cards.find(c => c.uid === id));
  if (c1 && c2 && c1.pairId === c2.pairId) {
    c1.matched = true;
    c2.matched = true;
    game.openUids = [];
    game.pairsFound += 1;
    const gained = 22;
    game.score += gained;
    if (game.pairsFound >= game.pairsTotal) {
      const efficiencyBonus = Math.max(0, (game.pairsTotal * 3 - game.moves) * 6);
      game.score += efficiencyBonus;
      return { result: 'complete', card, gained: gained + efficiencyBonus };
    }
    return { result: 'match', card, gained };
  }

  game.locked = true;
  return { result: 'mismatch', card, pair: [c1?.uid, c2?.uid] };
}

/**
 * 5) 填空狙击（Cloze Sniper）— 抠出巴葡核心词，4 选 1 闪电狙击填空！
 */
export function initClozeGame(sentences, roundCount = 10) {
  const candidates = shuffle(sentences.filter(s => {
    const toks = smartTokens(s.pt_br);
    return toks.length >= 3 && toks.some(t => t.length >= 2);
  }));
  const wordPool = Array.from(new Set(
    sentences.flatMap(s => smartTokens(s.pt_br)).filter(w => w.length >= 2)
  ));
  const picked = candidates.slice(0, roundCount);
  const rounds = picked.map((s) => {
    const toks = smartTokens(s.pt_br);
    const eligible = toks.filter(w => w.length >= 4);
    const pickFrom = eligible.length ? eligible : toks.filter(w => w.length >= 2);
    const answer = pickFrom[Math.floor(Math.random() * pickFrom.length)] || toks[0];
    const promptPt = s.pt_br.includes(answer)
      ? s.pt_br.replace(answer, '_____')
      : s.pt_br.replace(new RegExp(answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____');
    const distractors = shuffle(wordPool.filter(w => w.toLowerCase() !== answer.toLowerCase())).slice(0, 3);
    const options = shuffle([
      { text: answer, correct: true },
      ...distractors.map(d => ({ text: d, correct: false }))
    ]);
    return { sentence: s, promptPt, answer, options, answered: false, pickedIdx: null, correct: false, gained: 0 };
  });
  return {
    rounds,
    roundIdx: 0,
    score: 0,
    hits: 0,
    combo: 0,
    maxCombo: 0,
    finished: false
  };
}

export function answerCloze(game, optIdx) {
  if (game.finished) return { result: 'ignored' };
  const r = game.rounds[game.roundIdx];
  if (!r || r.answered) return { result: 'ignored' };
  r.answered = true;
  r.pickedIdx = optIdx;
  if (r.options[optIdx]?.correct) {
    r.correct = true;
    game.hits += 1;
    game.combo += 1;
    game.maxCombo = Math.max(game.maxCombo, game.combo);
    const gained = 14 + Math.min(16, game.combo * 2);
    r.gained = gained;
    game.score += gained;
    return { result: 'correct', gained };
  }
  game.combo = 0;
  return { result: 'wrong', gained: 0 };
}
