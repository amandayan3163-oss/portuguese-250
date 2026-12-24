/**
 * 游戏化循环引擎（纯巴葡 pt-BR · V2）：连击、护盾、盲盒 Gacha、巴西文化图鉴与熔炼炉
 */

import { todayStr } from '../db/indexeddb.js';

export const RARITY_CONFIG = {
  common: { label: '普通', color: '#07C160', bg: '#E8F7EE', weight: 55 },
  rare: { label: '稀有', color: '#0EA5E9', bg: '#E0F2FE', weight: 28 },
  epic: { label: '史诗', color: '#8B5CF6', bg: '#F3E8FF', weight: 12 },
  legendary: { label: '传说', color: '#F59E0B', bg: '#FEF3C7', weight: 5 }
};

export const COLLECTIBLE_CARDS = [
  { id: 'c_cafezinho', rarity: 'common', icon: '☕', name: '里约街角冰咖', pt: 'Me vê um cafezinho!', desc: '巴西人破冰聊天的开场魔法，三分钟交到新朋友。' },
  { id: 'c_pao', rarity: 'common', icon: '🧀', name: '米纳斯芝士面包', pt: 'Pão de queijo', desc: '外脆内糯，早餐店必配一杯拿铁（média）。' },
  { id: 'c_pix', rarity: 'common', icon: '⚡', name: '全民即时 Pix', pt: 'Aceita Pix?', desc: '从菜市场到咖啡摊，一句 Pix 搞定巴西支付日常。' },
  { id: 'c_pastel', rarity: 'common', icon: '🥟', name: '集市炸饺甘蔗汁', pt: 'Pastel de feira', desc: '周末逛露天菜市 feira 不可错过的地道组合。' },
  { id: 'c_acai', rarity: 'common', icon: '🫐', name: '能量巴西莓碗', pt: 'Açaí gelado!', desc: '运动后一口紫色冰沙，满血复活继续刷句。' },
  { id: 'c_paulista', rarity: 'rare', icon: '🏙️', name: '保利斯塔大道', pt: 'Vamos de metrô!', desc: '圣保罗的城市脉搏，周末变身骑行与音乐大道。' },
  { id: 'c_samba', rarity: 'rare', icon: '🥁', name: '桑巴节奏耳', pt: 'Que legal, bora!', desc: '掌握巴西口语连读与 1.12x 街头快语节奏。' },
  { id: 'c_churrasco', rarity: 'rare', icon: '🥩', name: '巴西烤肉聚会', pt: 'Picanha ao ponto', desc: '朋友周末聚会灵魂，别忘了问要带点啥。' },
  { id: 'c_saudade', rarity: 'epic', icon: '🎸', name: 'Bossa Nova 之夜', pt: 'Saudade', desc: '带着温柔笑意的思念，葡语里最动人的情感词汇。' },
  { id: 'c_rio', rarity: 'epic', icon: '🌅', name: '伊帕内玛日落', pt: 'Que vista incrível!', desc: '海滩上一起为金色日落鼓掌，巴西独有的浪漫。' },
  { id: 'c_phoenix', rarity: 'epic', icon: '🔥', name: '熔炉炼金徽章', pt: 'Mandou muito bem!', desc: '每一次低分回炉，都炼成了稳稳的开口自信。' },
  { id: 'c_toucan', rarity: 'legendary', icon: '🪶', name: 'Arara 金刚羽徽章', pt: 'Falo português!', desc: '传说级图鉴！T1–T2 进阶精通的荣耀象征。', unlockBack: 'back_gold' }
];

export const CARD_BACKS = [
  { id: 'back_wechat', name: '微信翠绿', preview: 'linear-gradient(135deg, #07C160, #05964A)', cost: 0 },
  { id: 'back_sky', name: '科帕卡巴纳蓝', preview: 'linear-gradient(135deg, #0EA5E9, #0284C7)', cost: 40 },
  { id: 'back_amber', name: '圣保罗晚霞', preview: 'linear-gradient(135deg, #F59E0B, #EA580C)', cost: 60 },
  { id: 'back_violet', name: '巴西莓紫', preview: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', cost: 80 },
  { id: 'back_gold', name: '传说金羽', preview: 'linear-gradient(135deg, #FBBF24, #D97706)', cost: 150 }
];

export const FURNACE_SHOP = [
  { id: 'buy_box', title: '兑换街头盲盒', desc: '消耗 25 词魂抽 1 个盲盒', cost: 25, reward: 'blind_box', icon: '🎁' },
  { id: 'buy_shield', title: '铸造连击护盾', desc: '消耗 30 词魂保护断签', cost: 30, reward: 'shield', icon: '🛡️' },
  { id: 'buy_gems', title: '提炼宝石包', desc: '消耗 15 词魂换 25 宝石', cost: 15, reward: 'gems', icon: '💎' }
];

function diffDays(dateStrA, dateStrB) {
  if (!dateStrA || !dateStrB) return 999;
  const a = new Date(dateStrA + 'T00:00:00');
  const b = new Date(dateStrB + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

export function updateStreakOnStudy(profile, items) {
  const t = todayStr();
  let shieldUsed = false;
  let streakBroken = false;

  if (profile.last_study_date === t) return { profile, items, shieldUsed, streakBroken };
  const gap = diffDays(profile.last_study_date, t);

  if (!profile.last_study_date) profile.streak_days = 1;
  else if (gap === 1) profile.streak_days = (profile.streak_days || 0) + 1;
  else if (gap === 2 && items.streak_shields > 0) {
    items.streak_shields -= 1;
    shieldUsed = true;
    profile.streak_days = (profile.streak_days || 0) + 1;
  } else {
    streakBroken = true;
    profile.streak_days = 1;
  }

  profile.best_streak = Math.max(profile.best_streak || 0, profile.streak_days);
  profile.last_study_date = t;
  return { profile, items, shieldUsed, streakBroken };
}

export function isIceBreakStreak(profile) {
  if (!profile.last_study_date) return false;
  return diffDays(profile.last_study_date, todayStr()) >= 2;
}

export function openBlindBox(items, cards) {
  if ((items.blind_boxes || 0) < 1) return { ok: false, reason: 'no_box' };
  items.blind_boxes -= 1;
  items.pity_counter = (items.pity_counter || 0) + 1;

  const rarity = rollRarity(items.pity_counter >= 5);
  if (rarity !== 'common') items.pity_counter = 0;

  const pool = COLLECTIBLE_CARDS.filter(c => c.rarity === rarity);
  const picked = pool[Math.floor(Math.random() * pool.length)] || COLLECTIBLE_CARDS[0];

  const existing = cards.collected.find(x => x.id === picked.id);
  let isNew = false;
  let bonusShards = 0;
  if (existing) {
    existing.count += 1;
    bonusShards = rarity === 'legendary' ? 20 : rarity === 'epic' ? 12 : rarity === 'rare' ? 8 : 5;
    items.soul_shards = (items.soul_shards || 0) + bonusShards;
  } else {
    isNew = true;
    cards.collected.push({ id: picked.id, ts: Date.now(), count: 1 });
  }

  let unlockedBack = null;
  if (picked.unlockBack && !cards.card_backs.includes(picked.unlockBack)) {
    cards.card_backs.push(picked.unlockBack);
    unlockedBack = picked.unlockBack;
  }

  const bonusGems = rarity === 'legendary' ? 30 : rarity === 'epic' ? 15 : rarity === 'rare' ? 10 : 5;
  return {
    ok: true,
    card: picked,
    rarityMeta: RARITY_CONFIG[picked.rarity],
    isNew,
    bonusShards,
    bonusGems,
    unlockedBack,
    pityRemaining: Math.max(0, 5 - items.pity_counter)
  };
}

function rollRarity(forceRarePlus = false) {
  const weights = forceRarePlus
    ? [['rare', 65], ['epic', 25], ['legendary', 10]]
    : Object.entries(RARITY_CONFIG).map(([k, v]) => [k, v.weight]);
  const total = weights.reduce((s, [, w]) => s + w, 0);
  let r = Math.random() * total;
  for (const [k, w] of weights) {
    r -= w;
    if (r <= 0) return k;
  }
  return 'common';
}
