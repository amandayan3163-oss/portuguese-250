/**
 * 两个积累互动制小游戏引擎：
 * 1) 速配连连看（Match Madness）— 5对5葡中实时补位消消乐，90 秒冲刺连击倍率！
 * 2) 泡泡词序冲刺（Bubble Sprint）— 彩色卡通泡泡飘动接龙，按顺序点泡泡拼出完整巴葡句！
 * 均记录累计积分、历史最高分、关卡段位并持久存入 IndexedDB！
 */

import { shuffle, tokenizePt } from './srs-cross-modal.js';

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
    const toks = tokenizePt(s.pt_br);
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
  const targetTokens = tokenizePt(sentence.pt_br);
  const colors = ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF', '#FF4B4B', '#00CD9C'];
  const distractors = [];
  const used = new Set(targetTokens.map(t => t.toLowerCase()));
  for (const s of shuffle(pool).slice(0, 10)) {
    for (const w of tokenizePt(s.pt_br)) {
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
