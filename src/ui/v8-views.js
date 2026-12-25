/**
 * Arara V8.0 — 91 页参考设计语言模块化视图与街机实验室引擎
 * 全部使用纯静态 HTML/CSS/SVG + 本地真实 Web API（零后端 / 零虚假数据）
 */
import { renderCharacter } from './mascots.js';
import { renderErrorReviewCard } from '../engine/error-review.js';
import { renderKineticBar } from './progress-fx.js';
import {
  PRON_GUIDES,
  GRAMMAR_FLIP_CARDS,
  WORD_BREAKDOWN_DICT
} from '../../data/v8/grammar-arcade-data.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const PROP_BY_EMOJI = {
  '☕': './assets/props/prop_cafe.png',
  '🥛': './assets/props/prop_leite.png',
  '💧': './assets/props/prop_agua.png',
  '🧃': './assets/props/prop_suco.png',
  '🍵': './assets/props/prop_cha.png',
  '🍞': './assets/props/prop_pao.png',
  '🥖': './assets/props/prop_pao.png',
  '🥐': './assets/props/prop_croissant.png',
  '🪑': './assets/props/prop_bistro.png',
  '📘': './assets/props/prop_notebook.png',
  '📚': './assets/props/prop_notebook.png',
  '🚗': './assets/props/prop_car_red.png',
  '🚕': './assets/props/prop_car_red.png',
  '🚌': './assets/props/prop_bus.png',
  '🚇': './assets/props/prop_bus.png',
  '🚆': './assets/props/prop_bus.png',
  '🏠': './assets/props/prop_houses.png',
  '🏦': './assets/props/prop_building.png',
  '🧾': './assets/props/prop_bills_receipt.png',
  '💵': './assets/props/prop_bills_receipt.png',
  '🏖️': './assets/props/prop_beach.png',
  '🔑': './assets/props/prop_keys.png',
  '🌴': './assets/props/prop_palm.png',
  '🎸': './assets/props/prop_guitar.png',
  '💊': './assets/props/prop_pills.png',
  '💻': './assets/props/prop_laptop.png',
  '🏆': './assets/props/prop_trophy.png'
};

function getPropImg(word = '', icon = '') {
  const w = String(word).toLowerCase();
  if (/(café|caffè|coffee|kopi|コーヒー|커피|กาแฟ)/.test(w)) return './assets/props/prop_cafe.png';
  if (/(leite|leche|lait|latte|milk|milch|susu|牛乳|우유|นม)/.test(w)) return './assets/props/prop_leite.png';
  if (/(água|agua|eau|acqua|water|wasser|\bair\b|^水$|^물$|^น้ำ$)/.test(w)) return './assets/props/prop_agua.png';
  if (/(suco|zumo|jus|succo|juice|saft|ジュース|주스|น้ำส้ม)/.test(w)) return './assets/props/prop_suco.png';
  if (/(chá|té|thé|tè|\btea\b|\btee\b|\bteh\b|お茶|^차$|^ชา$)/.test(w)) return './assets/props/prop_cha.png';
  if (/(pão|\bpan\b|pain|pane|bread|brot|roti|パン|^빵$|ขนมปัง)/.test(w)) return './assets/props/prop_pao.png';
  if (/(mesa|tisch)/.test(w)) return './assets/props/prop_bistro.png';
  if (/(livro|libro|livre|book|buch|buku|^本$|^책$)/.test(w)) return './assets/props/prop_notebook.png';
  if (/(carro|coche|auto|táxi|kereta|^รถ$)/.test(w)) return './assets/props/prop_car_red.png';
  if (/(ônibus|metrô|treno|train|bahnhof|駅)/.test(w)) return './assets/props/prop_bus.png';
  if (/(casa|maison|^집$|บ้าน)/.test(w)) return './assets/props/prop_houses.png';
  if (/(chave|clé|\bkey\b)/.test(w)) return './assets/props/prop_keys.png';
  if (/(conta)/.test(w)) return './assets/props/prop_bills_receipt.png';
  if (/(praia|playa|plage)/.test(w)) return './assets/props/prop_beach.png';
  if (/(banco)/.test(w)) return './assets/props/prop_building.png';
  return PROP_BY_EMOJI[icon] || '';
}

function renderPropIcon(word, icon, size = 36, cls = '') {
  const src = getPropImg(word, icon);
  if (src) {
    return `<img src="${src}" alt="${esc(word || icon)}" class="${cls}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:contain"/>`;
  }
  return `<span style="font-size:${Math.round(size * 0.72)}px;line-height:1">${icon || '✨'}</span>`;
}

function renderGreenSplash(word, plusText = '+10') {
  return `
    <div class="v11-splash-wrap" aria-label="${esc(word)} 已消除 ${plusText}">
      <svg class="v11-splash-svg" viewBox="0 0 140 132" fill="none" aria-hidden="true">
        <path d="M70 16 C75 28,84 35,95 27 C99 38,108 42,122 39 C114 52,115 62,128 69 C114 75,110 85,117 98 C102 93,93 97,89 112 C80 100,68 100,59 114 C55 98,46 93,31 99 C38 86,34 75,20 70 C34 62,36 52,27 40 C42 43,51 38,54 25 C62 34,67 27,70 16 Z" fill="#9BF063" stroke="#52B70A" stroke-width="3" stroke-linejoin="round"/>
        <path d="M46 53 C52 43,68 38,84 42 C71 45,58 50,51 60 Z" fill="#D9FFC0" opacity="0.85"/>
        <circle cx="24" cy="24" r="6" fill="#9BF063" stroke="#52B70A" stroke-width="2.5"/>
        <ellipse cx="14" cy="86" rx="7" ry="4.5" transform="rotate(-24 14 86)" fill="#9BF063" stroke="#52B70A" stroke-width="2.2"/>
        <circle cx="92" cy="122" r="4.5" fill="#9BF063" stroke="#52B70A" stroke-width="2.2"/>
        <ellipse cx="123" cy="88" rx="6" ry="3.8" transform="rotate(28 123 88)" fill="#9BF063" stroke="#52B70A" stroke-width="2.2"/>
        <circle cx="48" cy="120" r="3.8" fill="#9BF063" stroke="#52B70A" stroke-width="2"/>
      </svg>
      <span class="v11-splash-word">${esc(word)}</span>
      <span class="v11-splash-plus">${esc(plusText)}</span>
    </div>
  `;
}

function renderCompanionBar(parrotFile, text, extraHtml = '') {
  return `
    <div class="v11-companion-bar">
      <img src="./assets/avatars/${parrotFile}" alt="Arara 伙伴" class="v11-companion-bird" width="92" height="92"/>
      <div class="v11-companion-right">
        <div class="v11-speech-bubble">${text}</div>
        ${extraHtml}
      </div>
    </div>
  `;
}

const BUBBLE_STYLES = [
  { cls: '', hi: '#64D2FF', mid: '#21A9F5', lo: '#0284C7', rim: '#7DD3FC', sh: 'rgba(2,132,199,0.42)', ink: '#FFFFFF' },
  { cls: 'dark-ink', hi: '#FFE566', mid: '#FFD016', lo: '#F2A900', rim: '#FDE047', sh: 'rgba(217,119,6,0.38)', ink: '#1E293B' },
  { cls: '', hi: '#FFB74D', mid: '#FF9600', lo: '#E07700', rim: '#FDBA74', sh: 'rgba(234,88,12,0.4)', ink: '#FFFFFF' },
  { cls: '', hi: '#8CE835', mid: '#58CC02', lo: '#42A100', rim: '#A3E635', sh: 'rgba(70,163,2,0.4)', ink: '#FFFFFF' },
  { cls: 'pearl', hi: '#FFFFFF', mid: '#F4F9FD', lo: '#DFECF5', rim: '#C7DBEA', sh: 'rgba(100,116,139,0.28)', ink: '#1E293B' },
  { cls: '', hi: '#5EEAD4', mid: '#14B8A6', lo: '#0F766E', rim: '#99F6E4', sh: 'rgba(13,148,136,0.38)', ink: '#FFFFFF' },
  { cls: 'pearl', hi: '#FFFFFF', mid: '#F4F9FD', lo: '#DFECF5', rim: '#C7DBEA', sh: 'rgba(100,116,139,0.28)', ink: '#1E293B' },
  { cls: '', hi: '#60A5FA', mid: '#3B82F6', lo: '#1D4ED8', rim: '#93C5FD', sh: 'rgba(37,99,235,0.38)', ink: '#FFFFFF' }
];

export function renderClickableWords(text, lang = 'pt-BR') {
  if (!text || lang === 'ja-JP' || lang === 'th-TH') return esc(text);
  return text.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const clean = tok.replace(/[?!.,;:()"]/g, '').toLowerCase();
    return `<span class="dot-word" data-action="v8-word-break" data-word="${esc(clean)}" data-raw="${esc(tok)}" title="点击查看拆解与发音">${esc(tok)}</span>`;
  }).join('');
}

export function renderV8ArcadeHub(course) {
  const items = [
    { id: 'boss', ico: '⚔️', name: 'VS Boss 战', sub: '血条对决不规则动词', bg: '#FFF5E8', bd: '#F7DEC1', lip: '#DFAC69', ink: '#6E3D0F' },
    { id: 'cat_bubble', ico: '🫧', name: '词义泡泡消消乐', sub: '11语言单字分类点泡', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#1B5E86' },
    { id: 'particle_bubble', ico: '💠', name: '虚词/助词泡泡', sub: '带括注区分代词助词', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#0369A1' },
    { id: 'flashcard', ico: '🃏', name: '翻转记忆闪卡', sub: '叠层卡片·没记住入回炉', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#256430' },
    { id: 'spell', ico: '✏️', name: '逐字母缺口拼写', sub: '听音补齐元音与词尾', bg: '#FFF7E3', bd: '#F5DFAA', lip: '#DEC06A', ink: '#7A5408' },
    { id: 'false_friend', ico: '⚡', name: '极速正误判', sub: '小心假朋友词陷阱！', bg: '#FFF0F0', bd: '#F6CECE', lip: '#DF9595', ink: '#7D2C2C' },
    { id: 'pic_quiz', ico: '🖼️', name: '看图选词', sub: '2×2 点卡发声直连语义', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#1B665A' },
    { id: 'price_listen', ico: '💵', name: '听音选金额价格', sub: 'R$ / $ / € / ¥ / ฿ 小票', bg: '#EFF8E8', bd: '#CCE6B8', lip: '#8CC068', ink: '#32631F' },
    { id: 'mini_story', ico: '📖', name: '迷你故事填空', sub: '通话剧本改编阅读流', bg: '#FFF4E6', bd: '#F7DEC1', lip: '#DFB178', ink: '#8C4F16' },
    { id: 'gender_basket', ico: '🧺', name: '冠词双篮子分类', sub: 'o/a · el/la · le/la', bg: '#FDF0F6', bd: '#F3CCE0', lip: '#DC9FBF', ink: '#8E3762' },
    { id: 'timeline', ico: '🕒', name: '时态三色时间轴', sub: '过去 / 现在 / 将来轨道', bg: '#EBF2FC', bd: '#C4D7F5', lip: '#86AEE3', ink: '#1E4687' },
    { id: 'contraction', ico: '🧩', name: '介词缩合公式', sub: 'em + o = no · de + a', bg: '#E8F6FE', bd: '#BCE2FA', lip: '#74BFEA', ink: '#1B5E86' },
    { id: 'balance', ico: '⚖️', name: '性数一致平衡天平', sub: '词尾配平 & 被动 se', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#256430' },
    { id: 'spot_error', ico: '🔎', name: '句子找茬改错', sub: '点出错误变位或搭配', bg: '#FFF0F0', bd: '#F6CECE', lip: '#DF9595', ink: '#7D2C2C' },
    { id: 'maze', ico: '🏆', name: 'SVG 路径迷宫', sub: '找出正确出口连线通关', bg: '#FFF7E3', bd: '#F5DFAA', lip: '#DEC06A', ink: '#92400E' },
    { id: 'hex_conj', ico: '🐝', name: '蜂巢不规则变位', sub: '六边形攻克 ir / ser', bg: '#FFF4E6', bd: '#F7DEC1', lip: '#DFAC69', ink: '#9A3412' },
    { id: 'conj_lab', ico: '🧪', name: '动词变位实验室', sub: '词尾/反转/双胞胎/陷阱', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#0369A1' },
    { id: 'gram_flip', ico: '🗂️', name: '语法规则翻牌表', sub: '2×2 冠词/缩合/词尾卡', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#166534' },
    { id: 'rhythm', ico: '🎵', name: '110 BPM 节拍跟读', sub: 'Web Audio 真合成节拍', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#0F766E' },
    { id: 'verb_matrix', ico: '🔲', name: '3×3 变位矩阵', sub: '一屏紧凑过去时配对', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#1B665A' }
  ];
  return `
    <div class="v8-arcade-section">
      <div class="v8-arcade-head">
        <div>
          <strong style="font-size:17px;display:block">🚀 语法实验室 & 街机新品（20 种玩法）</strong>
          <span style="font-size:12px;color:var(--ink-500);font-weight:700">当前语种：${esc(course.fullLabel)} · 全部纯离线运行、零门槛点击即玩</span>
        </div>
        <button class="f-chip active" data-action="v8-open-pron">📘 ${esc(course.shortLabel)}发音指南</button>
      </div>
      <div class="v8-arcade-grid">
        ${items.map(it => `
          <button class="v8-lab-tile" style="--tile-bg:${it.bg};--tile-bd:${it.bd};--tile-lip:${it.lip};--tile-ink:${it.ink}" data-action="v8-start-lab" data-mode="${it.id}">
            <span class="v8-lab-ico">${it.ico}</span>
            <strong>${it.name}</strong>
            <small>${it.sub}</small>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderV8StreakChainCard({ streak = 0, freezes = 0, gems = 0, weekCheckins = [] }) {
  const days = ['一', '二', '三', '四', '五', '六', '日'];
  const dow = (new Date().getDay() + 6) % 7; // 0=Mon..6=Sun
  const set = new Set(weekCheckins);
  return `
    <div class="w-card" style="margin-bottom:14px;background:linear-gradient(180deg,#FFF8EB 0%,#FFFFFF 65%);border:1.5px solid #F7DFB3">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <strong style="font-size:15.5px;color:#9A4E04">🔥 本周连胜打卡链 · ${streak} 天</strong>
        <button class="f-chip" style="background:#FFFFFF;border-color:#F5D194;color:#8C4F16" data-action="v8-buy-freeze">🛡️ 守护卡 (${freezes}) · 💎200</button>
      </div>
      <div class="streak-chain">
        ${days.map((d, i) => {
          const isLit = set.has(i) || (streak > 0 && i === dow);
          const isToday = i === dow;
          return `<div class="sc-day">
            <span>周${d}</span>
            <div class="sc-orb ${isLit ? 'lit' : ''} ${isToday ? 'today' : ''}">🔥</div>
            <span style="font-size:9.5px;color:${isLit ? '#B45309' : '#94A3B8'}">${isToday ? '今日' : (isLit ? '✓' : '待签')}</span>
          </div>`;
        }).join('')}
      </div>
      <div style="font-size:11.5px;color:#78716C;font-weight:700">守护卡可在漏签 1 天时自动保住连胜 · 当前宝石：💎 ${gems}</div>
    </div>
  `;
}

export function renderV8Modal(modal, ctx) {
  const { type, payload } = modal;

  if (type === 'v8_scene_preview') {
    const { title, kicker, sentences, starsMap, courseLang, launchAttrs, theme, curStars = 0 } = payload;
    const safeStars = Math.max(0, Math.min(3, Number(curStars) || 0));
    const nextPass = safeStars < 3 ? safeStars + 1 : 3;
    const passDefs = [
      { p: 1, star: '★', name: '第1遍·入门', sub: '慢速精听+认读' },
      { p: 2, star: '★★', name: '第2遍·变式', sub: '自然语速+句型变化' },
      { p: 3, star: '★★★', name: '第3遍·实战', sub: '快语盲听+开口输出' }
    ];
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:480px">
      <div style="background:${theme.bg};border:1.5px solid ${theme.bd};border-radius:18px;padding:13px 15px;margin-bottom:10px;color:${theme.ink}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <span style="font-size:11px;font-weight:900;opacity:0.85">${esc(kicker)}</span>
          <span style="font-size:16px;letter-spacing:2px;color:#F59E0B">${'★'.repeat(safeStars)}${'☆'.repeat(3 - safeStars)}</span>
        </div>
        <h3 style="margin:3px 0 2px;font-size:19px">${esc(title)}</h3>
        <div style="font-size:12px;font-weight:700">每节微课 3 遍螺旋升级（略作变化渐进）· 集齐 3 颗星彻底掌握！</div>
      </div>
      <div class="v14-spiral-grid">
        ${passDefs.map(pd => {
          const isDone = safeStars >= pd.p;
          const isNext = !isDone && pd.p === nextPass;
          return `<button class="v14-spiral-btn ${isDone ? 'done' : isNext ? 'next' : ''}" ${launchAttrs} data-pass="${pd.p}">
            <span style="font-size:13px;color:${isDone ? '#16A34A' : '#F59E0B'}">${isDone ? '✓ ' + pd.star : pd.star}</span>
            <strong>${pd.name}</strong>
            <small>${pd.sub}</small>
          </button>`;
        }).join('')}
      </div>
      <div style="margin-bottom:12px">
        ${sentences.map((s, i) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 10px;border-bottom:1.5px solid #F1F5F9">
            <div style="min-width:0;flex:1">
              <div style="font-size:13.5px;font-weight:900">${i + 1}. ${esc(s.pt_br)}</div>
              <div style="font-size:11.5px;color:#64748B;font-weight:700">${esc(s.zh)}</div>
            </div>
            <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(courseLang)}" data-text="${esc(s.pt_br)}" title="朗读">🔊</button>
            <span class="c-tag" style="background:${starsMap[s.id] ? '#DCFCE7' : '#FEF3C7'};color:${starsMap[s.id] ? '#166534' : '#92400E'}">${starsMap[s.id] ? '✓ 已练' : '核心句'}</span>
          </div>
        `).join('')}
      </div>
      <button class="d-btn d-btn-green" style="width:100%" ${launchAttrs} data-pass="${nextPass}">
        ${safeStars >= 3 ? '🏆 重温第 3 遍 · 母语级巩固 🚀' : `开始第 ${nextPass} 遍 · 点亮第 ${nextPass} 颗星 ★ 🚀`}
        <span class="cta-sub">${nextPass === 1 ? '0.88x 清晰听读 + 核心词热身' : nextPass === 2 ? '1.0x 自然语速 + 地道语境变式升级' : '1.08x 快语盲听 + 拼句与开口输出'}</span>
      </button>
      <button class="d-btn d-btn-ghost d-btn-sm" style="width:100%;margin-top:8px" data-action="close-modal">先逛逛</button>
    </div></div>`;
  }

  if (type === 'v8_word_break') {
    const { clean, raw, dictHit, examples, lang } = payload;
    const hit = WORD_BREAKDOWN_DICT[clean] || dictHit;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:440px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <div>
          <span class="c-tag" style="background:#E8F6FE;color:#0369A1">${esc(hit?.pos || '单词拆解')}</span>
          <h2 style="margin:4px 0 0;font-size:24px">${esc(raw || clean)}</h2>
        </div>
        <button class="slow-pill-btn" data-action="speak-text" data-lang="${esc(lang)}" data-text="${esc(clean)}">🔊 朗读</button>
      </div>
      <div class="w-card" style="background:#F4FEF7;border-color:#CBEAD6;margin-bottom:10px">
        <div style="font-size:15px;font-weight:900;color:#166534">${esc(hit?.zh || '点击「词库」查看完整释义')}</div>
        ${hit?.lemma ? `<div style="font-size:12px;color:#475569;margin-top:3px">词根 / 原形：<b>${esc(hit.lemma)}</b></div>` : ''}
        <div style="font-size:12.5px;color:#1F3D2B;margin-top:4px;line-height:1.45">${esc(hit?.note || hit?.usage || '结合例句多跟读两遍即可自然记住用法！')}</div>
      </div>
      ${examples.length ? `<strong style="font-size:13px;display:block;margin-bottom:6px">常用拓展场景句</strong>
        ${examples.map(ex => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px">
          <div><strong>${esc(ex.pt_br)}</strong><div style="color:#64748B">${esc(ex.zh)}</div></div>
          <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(lang)}" data-text="${esc(ex.pt_br)}">🔊</button>
        </div>`).join('')}` : ''}
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <button class="d-btn d-btn-blue d-btn-sm" style="flex:1;min-width:120px" data-action="jump-word-examples" data-word="${esc(clean)}" data-zh="${esc(hit?.zh || '')}">📚 跳看全部例句 →</button>
        <button class="d-btn d-btn-orange d-btn-sm" style="flex:1;min-width:110px" data-action="v8-add-word-furnace" data-word="${esc(clean)}" data-zh="${esc(hit?.zh || '')}">🔥 加入回炉</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="width:100%" data-action="close-modal">关闭</button>
      </div>
    </div></div>`;
  }

  if (type === 'v8_pron_guide') {
    const lang = payload.lang || 'pt-BR';
    const guide = PRON_GUIDES[lang] || PRON_GUIDES['pt-BR'];
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:480px">
      <div style="background:#EDF9E7;border:1.5px solid #C4E8B6;border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:10px;margin-bottom:12px">
        <img src="./assets/avatars/parrot_teacher.png" alt="Arara 发音导师" width="76" height="76" style="width:76px;height:76px;object-fit:contain;flex-shrink:0"/>
        <div>
          <strong style="font-size:17px;color:#166534">${esc(payload.label || lang)} · 发音指南</strong>
          <div style="font-size:12px;color:#4D7C0F;font-weight:700">零基础必看 · 点击每个例词直接听原生发音</div>
        </div>
      </div>
      ${guide.map(g => `
        <div class="pron-card">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <span class="c-tag" style="background:${g.color};color:#FFFFFF">${esc(g.badge)}</span>
            <strong style="font-size:14px">${esc(g.title)}</strong>
          </div>
          <div style="font-size:12px;color:#475569;line-height:1.45">${esc(g.desc)}</div>
          <div class="pron-words">
            ${g.words.map(w => `<button class="pron-word-pill" data-action="speak-text" data-lang="${esc(lang)}" data-text="${esc(w.w)}">
              <span><b>${esc(w.w)}</b> <small style="color:#64748B">${esc(w.ipa)} · ${esc(w.zh)}</small></span> <span>🔊</span>
            </button>`).join('')}
          </div>
        </div>
      `).join('')}
      <button class="d-btn d-btn-green" style="width:100%" data-action="close-modal">学会啦，回去实践 →</button>
    </div></div>`;
  }

  if (type === 'v8_mic_test') {
    const { db = 32, level = 0, running = false, error = '' } = payload;
    const barH = (m) => Math.max(8, Math.round(8 + level * m * 30));
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="text-align:center">
      <h3 style="margin:0 0 6px;font-size:19px">🎙️ 麦克风测试与噪声自检</h3>
      <div class="w-card" style="background:#F8FAFC;padding:10px;margin-bottom:8px">
        <div style="font-size:18px;font-weight:900;color:#166534">"Olá! Tudo bem?"</div>
        <div style="font-size:12px;color:#64748B">对着麦克风读一句，看外圈绿环与声波跳动！</div>
      </div>
      <div class="mic-ring-wrap ${running ? 'active' : ''}" style="--lvl:${level.toFixed(2)}">
        <div class="mic-bars">
          <span style="height:${barH(0.5)}px"></span><span style="height:${barH(0.9)}px"></span>
          <span style="height:${barH(1.1)}px"></span><span style="height:${barH(0.8)}px"></span>
          <span style="height:${barH(0.6)}px"></span>
        </div>
        <div style="font-size:12px;font-weight:900;color:${running ? '#15803D' : '#64748B'}">${error ? '未授权' : (running ? '实时检测中' : '等待启动')}</div>
      </div>
      <div class="c-tag" style="background:${error ? '#FEE2E2' : '#DCFCE7'};color:${error ? '#991B1B' : '#166534'};font-size:12.5px;padding:6px 12px;margin-bottom:12px">
        ${error ? esc(error) : `🟢 环境音量估算：${db} dB · ${level > 0.12 ? '收音清晰充足 ✓' : '轻声测试中…'}`}
      </div>
      <div style="display:flex;gap:8px">
        <button class="d-btn d-btn-blue d-btn-sm" style="flex:1" data-action="v8-mic-restart">🔄 重新检测</button>
        <button class="d-btn d-btn-green d-btn-sm" style="flex:1" data-action="v8-mic-close">测试完成 →</button>
      </div>
    </div></div>`;
  }

  if (type === 'v8_storage_mgr') {
    const { usageMb = 0, quotaMb = 0, cacheKeys = [] } = payload;
    const pct = quotaMb > 0 ? Math.min(100, Math.max(2, Math.round((usageMb / quotaMb) * 100))) : 5;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card">
      <h3 style="margin:0 0 8px;font-size:19px">💾 离线缓存与存储空间</h3>
      <div class="w-card" style="background:#F0F9FF;border-color:#BAE6FD;margin-bottom:10px">
        <div style="font-size:20px;font-weight:900;color:#0369A1">已使用 ${usageMb} MB ${quotaMb ? `/ 约 ${quotaMb} MB` : ''}</div>
        ${renderKineticBar({ id: 'v8-storage', pct, theme: 'sky', size: 'sm', railStyle: 'margin:8px 0 4px' })}
        <div style="font-size:11.5px;color:#475569">当前离线缓存槽位：${cacheKeys.length} 个（IndexedDB 进度独立保存）</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
        <button class="d-btn d-btn-blue d-btn-sm" data-action="v8-clear-audio-cache">🧹 仅清除离线音频缓存（保留全部学习记录）</button>
        <button class="d-btn d-btn-ghost d-btn-sm" data-action="v8-clear-rec-clip">🗑️ 清除本地临时录音回放</button>
      </div>
      <button class="d-btn d-btn-green d-btn-sm" style="width:100%" data-action="close-modal">完成</button>
    </div></div>`;
  }

  if (type === 'v8_share_poster') {
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="text-align:center">
      <h3 style="margin:0 0 6px;font-size:19px">🎉 分享我的学习战报</h3>
      <img id="v8-poster-img" class="poster-preview" src="${payload.dataUrl}" alt="Arara 学习战报" />
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="d-btn d-btn-green d-btn-sm" style="flex:2;white-space:nowrap" data-action="v8-poster-save">保存 / 分享海报 📲</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="flex:1;white-space:nowrap" data-action="close-modal">关闭</button>
      </div>
    </div></div>`;
  }

  if (type === 'v8_voice_prefs') {
    const { rate = 1.0, gender = 'female', ttsLang = 'pt-BR' } = payload;
    const speeds = [0.5, 0.75, 1.0, 1.25, 1.5];
    const lbls = ['极慢', '慢速', '正常', '快速', '原生'];
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card">
      <h3 style="margin:0 0 8px;font-size:19px">🎚️ 发音语速与声音偏好</h3>
      <div class="w-card" style="margin-bottom:10px">
        <strong style="font-size:13.5px;display:block;margin-bottom:8px">5 档语速（当前 ${rate}x）</strong>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">
          ${speeds.map((sp, i) => `<button class="f-chip ${Math.abs(rate - sp) < 0.04 ? 'active' : ''}" style="padding:7px 2px;font-size:11.5px;text-align:center" data-action="v8-set-speed" data-rate="${sp}">${sp}x<br/><small>${lbls[i]}</small></button>`).join('')}
        </div>
        <button class="d-btn d-btn-ghost d-btn-sm" style="width:100%;margin-top:8px" data-action="speak-text" data-lang="${esc(ttsLang)}" data-text="${ttsLang === 'pt-BR' ? 'Oi, tudo bem com você?' : ttsLang === 'ja-JP' ? 'こんにちは、お元気ですか？' : 'Hello, how are you today?'}">🔊 试听当前语速</button>
      </div>
      <div class="w-card" style="margin-bottom:12px">
        <strong style="font-size:13.5px;display:block;margin-bottom:8px">播报声音性别偏好</strong>
        <div class="grid-2">
          <button class="f-chip ${gender === 'female' ? 'active' : ''}" style="padding:9px;text-align:center" data-action="v8-set-gender" data-val="female">👩 女声播报（默认）</button>
          <button class="f-chip ${gender === 'male' ? 'active' : ''}" style="padding:9px;text-align:center" data-action="v8-set-gender" data-val="male">👨 男声播报</button>
        </div>
      </div>
      <button class="d-btn d-btn-green" style="width:100%" data-action="close-modal">保存并返回 ✓</button>
    </div></div>`;
  }

  return '';
}

export function renderV8LabOverlay(lab, course, profile = {}) {
  let pct = lab.total > 0 ? Math.min(100, Math.round(((lab.idx + (lab.done ? 1 : 0)) / lab.total) * 100)) : 100;
  if (!lab.done && lab.mode === 'cat_bubble' && lab.items[lab.idx]) {
    const r = lab.items[lab.idx];
    const subFrac = (lab.popped?.length || 0) / Math.max(1, r.targets.length);
    pct = Math.min(100, Math.round(((lab.idx + subFrac) / Math.max(1, lab.total)) * 100));
  }
  const streak = profile?.streak_days || 0;
  const gems = profile?.gems || 0;
  const hearts = lab.hearts ?? profile?.hearts ?? 5;
  let body = '';

  if (lab.done) {
    body = `
      <div class="v9-victory-card" style="margin:auto 0">
        <div class="v9-sunburst-bg"></div>
        <div class="v9-ribbon-pill" style="margin-bottom:8px">🏆 DESAFIO CONCLUÍDO · 挑战达成</div>
        <div style="position:relative;z-index:2;margin:6px 0">
          <img src="./assets/avatars/parrot_trophy.png" alt="Arara 冠军" width="122" height="122" style="width:122px;height:122px;object-fit:contain"/>
        </div>
        <h2 style="position:relative;z-index:2;margin:4px 0 10px;font-size:24px;color:#0F172A">挑战完成！太棒啦！</h2>
        <div class="profile-kpi-grid" style="position:relative;z-index:2;margin:0 0 12px">
          <div class="kpi-card" style="background:#EFF8FF;border-color:#BAE6FD;justify-content:center"><div><strong style="color:#0284C7">⚡ +${lab.xpEarned} XP</strong><span>获得经验</span></div></div>
          <div class="kpi-card" style="background:#FFFBEB;border-color:#FDE68A;justify-content:center"><div><strong style="color:#D97706">💎 +${lab.gemsEarned}</strong><span>宝石奖励</span></div></div>
        </div>
        <div style="position:relative;z-index:2;font-size:12.5px;font-weight:800;color:#475569;margin-bottom:14px">本次答对 / 完成：<b>${lab.score} 题</b></div>
        <button class="d-btn d-btn-green" style="position:relative;z-index:2;width:100%" data-action="v8-close-lab">收下奖励并返回 →</button>
      </div>`;
  } else if (lab.mode === 'flashcard') {
    const item = lab.items[lab.idx];
    body = `
      <div style="text-align:center;margin-bottom:4px">
        <span class="v12-top-pill" style="--tp-bg:#EDF9E7;--tp-bd:#BBF7D0;--tp-ink:#166534">🃏 翻转记忆闪卡 · 卡片 ${lab.idx + 1}/${lab.total}</span>
      </div>
      <div class="flip-stack" style="margin:12px auto 14px">
        <div class="flip-card ${lab.flipped ? 'back' : ''}" data-action="v8-lab-flip" style="min-height:270px;border-color:${lab.flipped ? '#58CC02' : '#CBD5E1'};border-bottom-color:${lab.flipped ? '#46A302' : '#94A3B8'}">
          <span class="c-tag" style="background:#F1F5F9;color:#475569">${esc(item.pos || course.fullLabel)}</span>
          ${!lab.flipped ? `
            <div style="font-size:32px;font-weight:900;color:#0F172A;line-height:1.2;margin:6px 0">${esc(item.word)}</div>
            <div style="font-size:12.5px;color:#64748B;font-weight:800">点击卡片可翻转查看中文释义</div>
            <div style="width:46px;height:46px;border-radius:50%;background:#EDF9E7;border:2px solid #86EFAC;display:flex;align-items:center;justify-content:center;font-size:22px;margin:4px 0">🔄</div>
            <button class="slow-pill-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.word)}">🔊 点击发音 ${item.ipa_hint ? `· ${esc(item.ipa_hint)}` : ''}</button>
          ` : `
            <div style="font-size:26px;font-weight:900;color:#166534;margin:4px 0">${esc(item.zh)}</div>
            ${item.usage ? `<div style="font-size:13px;color:#334155;font-weight:700;line-height:1.5;max-width:340px">${esc(item.usage)}</div>` : ''}
            ${item.example_pt ? `<div class="w-card" style="background:#FFFFFF;border-color:#BBF7D0;padding:8px 12px;margin-top:4px;font-size:13px;font-weight:800;color:#0369A1">${esc(item.example_pt)}</div>` : ''}
            <span style="font-size:11.5px;color:#64748B;font-weight:800">再次点击翻回正面 🔄</span>
          `}
        </div>
      </div>
      <div style="text-align:center;font-size:13.5px;font-weight:900;color:#475569;margin-bottom:10px">你记住了这个表达的意思吗？</div>
      <div class="grid-2" style="gap:10px">
        <button class="d-btn d-btn-ghost" style="border-color:#FCA5A5;border-bottom-color:#EF4444;color:#DC2626;background:#FFF5F5" data-action="v8-flash-mark" data-ok="0">没记住，再练练 ×</button>
        <button class="d-btn d-btn-green" data-action="v8-flash-mark" data-ok="1">记住了，继续！ ✓</button>
      </div>
      ${renderCompanionBar('parrot_point.png', '加油！没记住的词会自动送进回炉复习，绝不遗漏！')}`;
  } else if (lab.mode === 'gram_flip') {
    const g = GRAMMAR_FLIP_CARDS[lab.idx % GRAMMAR_FLIP_CARDS.length];
    const rows = lab.flipped ? g.backRows : g.rows;
    body = `
      <div style="text-align:center;margin-bottom:8px">
        <span class="v12-top-pill" style="--tp-bg:#EDF9E7;--tp-bd:#BBF7D0;--tp-ink:#166534">🗂️ 语法记忆翻牌 · Cartão de Gramática</span>
        <h2 style="margin:6px 0 2px;font-size:20px;color:#0F172A">翻开卡片，复习并记忆语法规则</h2>
        <div style="font-size:12.5px;color:#64748B;font-weight:700">点击卡片任意处即可翻面对比更多变化规律</div>
      </div>
      <div class="flip-stack" style="margin:10px auto 12px">
        <div class="flip-card ${lab.flipped ? 'back' : ''}" data-action="v8-lab-flip" style="min-height:240px;padding:18px 14px">
          <span class="v12-top-pill" style="--tp-bg:#E8F6FE;--tp-bd:#93D5FB;--tp-ink:#0369A1">${esc(lab.flipped ? g.backTitle : g.frontTitle)}</span>
          <div class="v12-gram-grid">
            ${rows.map(r => `
              <button class="v12-gram-cell" style="cursor:pointer" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(String(r[2] || r[1]).replace(/\(.*?\)/g, '').split('/')[0].trim())}" title="点击发音">
                <small>${esc(r[0])}</small>
                <strong>${esc(r[1])}</strong>
                <small style="color:#334155">🔊 ${esc(r[2])}</small>
              </button>
            `).join('')}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;background:#F8FAFC;border-radius:12px;padding:8px 10px;font-size:12px;color:#475569;font-weight:800">
            <span style="text-align:left">💡 ${esc(lab.flipped ? g.backTip : g.frontTip)}</span>
            <span style="color:#0284C7;white-space:nowrap">🔄 翻面</span>
          </div>
        </div>
      </div>
      ${renderCompanionBar('parrot_point.png', '记住啦！阳性和阴性词尾成对背诵，造句准确率瞬间翻倍！')}
      <div class="v12-cta-row">
        <button class="v12-btn-sec" data-action="v8-lab-prev">← 上一张</button>
        <button class="d-btn d-btn-green" data-action="v8-lab-next">记住了，下一张 →</button>
      </div>`;
  } else if (lab.mode === 'cat_bubble') {
    const r = lab.items[lab.idx];
    const popped = lab.popped || [];
    const totalT = r.targets.length;
    const staggers = [-8, 10, -4, 14, -10, 8, -6, 12];
    const durs = [4.1, 4.7, 3.8, 5.1, 4.4, 3.9, 4.9, 4.3];
    const decos = [
      { l: '8%',  t: '74%', s: 22, d: '6.2s', dl: '0s' },
      { l: '86%', t: '14%', s: 24, d: '7.1s', dl: '-1.5s' },
      { l: '91%', t: '38%', s: 14, d: '5.6s', dl: '-2.2s' },
      { l: '14%', t: '24%', s: 16, d: '6.8s', dl: '-3.1s' },
      { l: '82%', t: '80%', s: 20, d: '7.4s', dl: '-0.8s' },
      { l: '52%', t: '88%', s: 14, d: '5.8s', dl: '-2.6s' }
    ];
    const buddyMsg = lab.bubbleMsg || (popped.length >= totalT
      ? '太厉害啦！全部目标泡泡水花爆破通关！🎉'
      : popped.length > 0
      ? `漂亮！已消除 ${popped.length}/${totalT} 个「${esc(r.cat)}」泡泡，继续找下一个！`
      : `别点错非「${esc(r.cat)}」的干扰泡泡哦！点击泡泡还能听原声发音~`);
    body = `
      <div class="v11-bubble-task-card">
        <span class="v11-bubble-task-pill">🫧 词义泡泡消消乐</span>
        <h3 style="margin:2px 0 4px;font-size:21px;color:#0F172A">点击所有「${esc(r.cat)}」泡泡</h3>
        <div style="font-size:13px;color:#475569;font-weight:800">${esc(r.sub)} · 已消除 ${popped.length} / ${totalT} 个</div>
        <div class="v11-bubble-dots" aria-label="消除进度">
          ${Array.from({ length: totalT }).map((_, di) => `<span class="v11-b-dot ${di < popped.length ? 'hit' : ''}">${di < popped.length ? '✓' : ''}</span>`).join('')}
        </div>
      </div>
      <div class="v11-bubble-pool">
        ${decos.map(d => `<span class="v11-mini-deco" style="left:${d.l};top:${d.t};width:${d.s}px;height:${d.s}px;--mdur:${d.d};--mdelay:${d.dl}"></span>`).join('')}
        ${r.pool.map((b, bi) => {
          const isPopped = popped.includes(b.w);
          const isTarget = r.targets.includes(b.w);
          const sty = isTarget ? BUBBLE_STYLES[bi % 4] : BUBBLE_STYLES[4 + (bi % 4)];
          const isWobble = lab.wrongBubble === b.w;
          const isHinted = lab.hintBubble === b.w && !isPopped;
          if (isPopped) {
            return `<div class="v11-bubble-slot">${renderGreenSplash(b.w, '+10')}</div>`;
          }
          return `
            <div class="v11-bubble-slot">
              ${isHinted ? `<span class="v11-hint-tag">✨ 点这里!</span>` : ''}
              <button class="v11-soap-bubble ${sty.cls} ${isWobble ? 'wobble' : ''} ${isHinted ? 'hinted' : ''}"
                style="--b-hi:${sty.hi};--b-mid:${sty.mid};--b-lo:${sty.lo};--b-rim:${sty.rim};--b-sh:${sty.sh};--b-ink:${sty.ink};--stagger-y:${staggers[bi % staggers.length]}px;--dur:${durs[bi % durs.length]}s;--delay:${-(bi * 0.55).toFixed(2)}s;--amp:${6 + (bi % 3) * 2}px;--drift-x:${bi % 2 === 0 ? 4 : -4}px;--rot:${bi % 2 === 0 ? '2deg' : '-2deg'}"
                data-action="v8-cat-pop" data-word="${esc(b.w)}">
                <span class="v11-soap-word">${esc(b.w)}</span>
                ${renderPropIcon(b.w, b.ico, 34, 'v11-soap-prop')}
              </button>
            </div>
          `;
        }).join('')}
      </div>
      ${renderCompanionBar(
        popped.length >= totalT ? 'parrot_party.png' : 'parrot_bubbles.png',
        buddyMsg,
        `<button class="v11-hint-btn" data-action="v11-bubble-hint">💡 提示 (-10 宝石 · 点亮目标泡泡)</button>`
      )}`;
  } else if (lab.mode === 'particle_bubble') {
    const p = lab.items[0];
    const sentHtml = esc(p.sent).replace(/\[\s*\?\s*\]/, `<span class="inline-blank">${esc(lab.feedback?.ok ? p.ans : '?')}</span>`);
    body = `
      <div style="text-align:center;margin-bottom:8px">
        <span class="v12-top-pill" style="--tp-bg:#E8F6FE;--tp-bd:#93D5FB;--tp-ink:#0369A1">💠 虚词 / 代词消泡 · Partículas</span>
        <h2 style="margin:6px 0 3px;font-size:20px;color:#0F172A">${esc(p.title)}</h2>
        <div style="font-size:12.5px;color:#64748B;font-weight:800">句子：「${esc(p.zh)}」</div>
      </div>
      <div class="w-card" style="text-align:center;padding:14px 12px;border:2px solid #E2E8F0;border-bottom:4px solid #CBD5E1;margin-bottom:10px">
        <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:21px;font-weight:900;color:#0F172A">
          <span>${sentHtml}</span>
          <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(p.sent.replace(/\[\s*\?\s*\]/, p.ans))}">🔊</button>
        </div>
        <div style="font-size:12.5px;color:#64748B;font-weight:700;margin-top:4px">${esc(p.zh)}</div>
      </div>
      <div class="v11-bubble-pool" style="min-height:245px;gap:14px 18px">
        ${p.bubbles.map((b, bi) => {
          const isHit = lab.feedback?.ok && b.w === p.ans;
          const sty = BUBBLE_STYLES[bi % BUBBLE_STYLES.length];
          return `
            <div class="v12-part-bub-wrap">
              ${isHit ? renderGreenSplash(b.w, '+10') : `
                <div class="v11-bubble-slot" style="width:88px;height:88px">
                  <button class="v11-soap-bubble ${sty.cls}"
                    style="--b-hi:${sty.hi};--b-mid:${sty.mid};--b-lo:${sty.lo};--b-rim:${sty.rim};--b-sh:${sty.sh};--b-ink:${sty.ink};--stagger-y:${bi % 2 === 0 ? -5 : 5}px;--dur:${3.8 + (bi % 3) * 0.5}s;--delay:${-(bi * 0.45).toFixed(2)}s"
                    data-action="v8-part-pick" data-word="${esc(b.w)}">
                    <span class="v11-soap-word" style="font-size:22px">${esc(b.w)}</span>
                  </button>
                </div>
              `}
              <span class="v12-part-label" style="--pl-bd:${sty.rim};--pl-ink:${sty.cls === 'pearl' ? '#475569' : '#0369A1'}">(${esc(b.zh)})</span>
            </div>
          `;
        }).join('')}
      </div>
      ${renderCompanionBar(
        lab.feedback?.ok ? 'parrot_victory.png' : 'parrot_bubbles.png',
        lab.feedback ? esc(lab.feedback.msg) : `💡 ${esc(p.tip)}`,
        lab.feedback ? `<button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">确认消泡 ⚡</button>` : ''
      )}`;
  } else if (lab.mode === 'false_friend') {
    const item = lab.items[lab.idx];
    body = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <strong style="font-size:19px;color:#0F172A">⚡ 极速正误判</strong>
        <span class="v12-combo-flame">🔥 连对 × ${lab.score} 题</span>
      </div>
      <div class="flip-stack" style="margin:8px auto 12px">
        <div class="flip-card" style="min-height:240px;border-color:#F59E0B;border-bottom-color:#D97706">
          <span class="v12-top-pill" style="--tp-bg:#FEF3C7;--tp-bd:#FCD34D;--tp-ink:#92400E">⚠️ 小心假朋友词！</span>
          <div style="margin:4px 0">${renderPropIcon(item.word, item.icon, 56)}</div>
          <div style="display:flex;align-items:center;justify-content:center;gap:8px">
            <span style="font-size:30px;font-weight:900;color:#0F172A">${esc(item.word)}</span>
            <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(item.lang || 'pt-BR')}" data-text="${esc(item.word)}">🔊</button>
          </div>
          <div style="font-size:13px;color:#64748B;font-weight:800">意思是</div>
          <div style="font-size:24px;font-weight:900;color:#0284C7">${esc(item.claim)}</div>
          <div style="display:flex;justify-content:space-between;width:100%;margin-top:4px;font-size:11.5px;font-weight:900;color:#94A3B8">
            <span>← 错误陷阱</span><span>正确表达 →</span>
          </div>
        </div>
      </div>
      ${lab.feedback ? `
        ${renderCompanionBar(lab.feedback.ok ? 'parrot_victory.png' : 'parrot_point.png', esc(lab.feedback.msg), `<button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">下一题 →</button>`)}
      ` : `
        <div class="grid-2" style="gap:10px;margin-top:12px">
          <button class="d-btn d-btn-red" data-action="v8-ff-pick" data-val="0">× 错误</button>
          <button class="d-btn d-btn-green" data-action="v8-ff-pick" data-val="1">✓ 正确</button>
        </div>
        ${renderCompanionBar('parrot_point.png', '仔细想想！很多长相像英文的葡语词，其实意思完全相反哦！')}
      `}`;
  } else if (lab.mode === 'pic_quiz') {
    const item = lab.items[lab.idx];
    body = `
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:4px 0 2px">
        <h2 style="margin:0;font-size:22px;color:#0F172A">哪个是「${esc(item.targetZh)}」？</h2>
        <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.ans)}" title="听发音">🔊</button>
      </div>
      <div style="text-align:center;font-size:12.5px;color:#64748B;font-weight:700;margin-bottom:12px">点击插画卡片收听发音并选择</div>
      <div class="grid-2" style="gap:12px">
        ${item.opts.map(o => {
          const isPicked = lab.picked === o.w;
          const isRight = lab.feedback && o.w === item.ans;
          return `<button class="v11-pic-card ${isRight ? 'ok' : isPicked ? 'picked' : ''}" data-action="v8-pic-pick" data-word="${esc(o.w)}">
            ${(isPicked || isRight) ? `<span class="v11-check-dot" style="background:${isRight ? '#58CC02' : '#1CB0F6'}">✓</span>` : ''}
            ${renderPropIcon(o.w, o.icon, 88)}
            <div style="font-size:16px;font-weight:900;color:${isRight ? '#166534' : isPicked ? '#0284C7' : '#0F172A'}">🔊 ${esc(o.w)}</div>
          </button>`;
        }).join('')}
      </div>
      ${renderCompanionBar(
        lab.feedback?.ok ? 'parrot_victory.png' : 'parrot_point.png',
        lab.feedback ? esc(lab.feedback.msg) : `💡 记忆小窍门：${esc(item.mnemonic)}`
      )}
      <div class="v12-cta-row">
        <button class="v12-btn-sec" data-action="v8-lab-next">跳过</button>
        <button class="d-btn d-btn-green" data-action="v8-lab-next">${lab.feedback ? '下一题 →' : '检查 / 下一题 →'}</button>
      </div>`;
  } else if (lab.mode === 'price_listen') {
    const item = lab.items[lab.idx];
    body = `
      <div style="margin-bottom:4px"><span class="v12-top-pill" style="--tp-bg:#EDF9E7;--tp-bd:#BBF7D0;--tp-ink:#166534">💵 数字练习：${lab.idx + 1} / ${lab.total} 组</span></div>
      <h2 style="margin:4px 0 10px;font-size:21px;color:#0F172A">听录音，选出对应的金额价格</h2>
      <div class="v11-price-hero">
        <img src="./assets/props/prop_bills_receipt.png" alt="纸币与小票" class="v11-price-prop" width="92" height="92"/>
        <div style="flex:1;min-width:0">
          <button class="norm-pill-btn" style="width:100%;justify-content:center;margin-bottom:8px" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.spoken)}">🔊 播放录音：“${esc(item.spoken)}”</button>
          <div style="font-size:13.5px;color:#334155;font-weight:800">“${esc(item.zh)}”</div>
          <div style="font-size:12px;color:#64748B;font-weight:700;margin-top:2px">听到的是多少钱？</div>
        </div>
      </div>
      <div class="grid-2" style="margin-top:12px;gap:10px">
        ${item.opts.map(o => {
          const isOk = lab.feedback && o.v === item.ans;
          return `<button class="v11-pic-card ${isOk ? 'picked' : ''}" style="padding:14px 8px;gap:3px" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
            ${isOk ? `<span class="v11-check-dot">✓</span>` : ''}
            <strong style="font-size:22px;color:${isOk ? '#0284C7' : '#0F172A'}">${esc(o.v)}</strong>
            <small style="color:#64748B;font-weight:800;font-size:12px">${esc(o.s)}</small>
          </button>`;
        }).join('')}
      </div>
      <div class="w-card" style="background:#EDF9E7;border-color:#B7E8A0;padding:9px 12px;margin-top:12px;font-size:12.5px;font-weight:800;color:#166534">
        💡 知识点：${esc(item.tip)}
      </div>
      ${renderCompanionBar('parrot_cash.png', lab.feedback ? esc(lab.feedback.msg) : '竖起耳朵听清楚数字，买单找零不吃亏哟！')}
      <div class="v12-cta-row">
        <button class="v12-btn-sec" data-action="v8-lab-next">跳过</button>
        <button class="d-btn d-btn-green" data-action="v8-lab-next">${lab.feedback ? '下一题 →' : '继续下一题 →'}</button>
      </div>`;
  } else if (lab.mode === 'spell') {
    const item = lab.items[lab.idx];
    const nextBlank = item.blanks.find(bi => !lab.spellFilled[bi]);
    body = `
      <h2 style="text-align:center;margin:4px 0 8px;font-size:21px;color:#0F172A">听录音，补全单词拼写</h2>
      <div style="text-align:center">
        <button class="v12-big-blue-spk" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.word)}" title="播放单词">🔊</button>
        <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <button class="norm-pill-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.word)}">🔊 正常速度</button>
          <button class="slow-pill-btn" data-action="v8-play-slow" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.word)}">🐢 慢速播放</button>
        </div>
        <div style="font-size:15px;color:#475569;font-weight:900">“${esc(item.zh)}”</div>
      </div>
      <div class="spell-slots">
        ${item.word.split('').map((ch, i) => {
          const isBlank = item.blanks.includes(i);
          const fillVal = lab.spellFilled[i];
          const isCur = i === nextBlank;
          return `<div class="spell-cell ${isBlank ? (fillVal ? 'filled' : 'blank') : ''}" style="${isCur ? 'box-shadow:0 0 0 3px rgba(28,176,246,0.28);transform:scale(1.06)' : ''}">${isBlank ? (fillVal || '_') : esc(ch)}</div>`;
        }).join('')}
      </div>
      <div class="w-bank" style="margin:12px 0">
        ${item.keys.map((k) => `<button class="w-tile" style="min-width:44px;font-size:18px" data-action="v8-spell-key" data-ch="${esc(k)}">${esc(k)}</button>`).join('')}
      </div>
      ${renderCompanionBar(
        lab.feedback?.ok ? 'parrot_victory.png' : 'parrot_point.png',
        lab.feedback ? esc(lab.feedback.msg) : `听清发音，点击下方字母补全「${esc(item.zh)}」的拼写吧！`
      )}
      <div class="v12-cta-row">
        <button class="v12-btn-sec" data-action="v8-spell-reset">清空重填</button>
        <button class="d-btn d-btn-green" data-action="v8-lab-next">${lab.feedback ? '下一题 →' : '跳过这词 →'}</button>
      </div>`;
  } else if (lab.mode === 'gender_basket') {
    const item = lab.items[lab.idx];
    body = `
      <div style="text-align:center;margin-bottom:4px"><span class="v12-top-pill" style="--tp-bg:#EDF9E7;--tp-bd:#BBF7D0;--tp-ink:#166534">🎮 单词分类大作战</span></div>
      <h2 style="text-align:center;margin:2px 0 6px;font-size:21px;color:#0F172A">将单词投入正确的冠词篮子</h2>
      <div style="text-align:center;margin-bottom:8px">
        <span class="c-tag" style="background:#EDF9E7;color:#166534;padding:5px 12px;font-size:12px">💡 ${esc(lab.tip)}</span>
      </div>
      <div class="v11-basket-float-card">
        ${renderPropIcon(item.w, item.icon, 74)}
        <div style="font-size:24px;font-weight:900;color:#0F172A;display:flex;align-items:center;justify-content:center;gap:6px">
          <span>${esc(item.w)}</span>
          <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.w)}">🔊</button>
        </div>
        <div style="font-size:13px;color:#64748B;font-weight:800">${esc(item.zh)}</div>
      </div>
      <svg viewBox="0 0 280 34" style="width:240px;height:28px;margin:0 auto;display:block" fill="none" aria-hidden="true">
        <path d="M120 4 C92 8, 72 16, 62 30" stroke="#29B6F6" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round" style="animation:v11DashFlow 1.2s linear infinite"/>
        <path d="M160 4 C188 8, 208 16, 218 30" stroke="#EC4899" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round" style="animation:v11DashFlow 1.2s linear infinite"/>
      </svg>
      <div class="basket-row" style="margin-top:2px">
        ${lab.bins.map(b => `<button class="v11-basket-3d" style="--b-col:${b.color};--b-bg:${b.bg}" data-action="v8-bin-pick" data-bin="${b.id}">
          <div class="basket-chips">${(lab.binItems[b.id] || []).slice(-3).map(x => `<span class="basket-chip">${esc(x)}</span>`).join('') || '<span class="basket-chip" style="opacity:0.55">点此投入</span>'}</div>
          <span class="basket-circle">${esc(b.badge)}</span>
          <strong style="color:#0F172A">${esc(b.label)}</strong>
          <span class="c-tag" style="background:#FFFFFF;color:${b.color};border:1px solid ${b.color}44">已放 ${(lab.binItems[b.id] || []).length} 个</span>
        </button>`).join('')}
      </div>
      ${renderCompanionBar(
        lab.feedback?.ok ? 'parrot_victory.png' : 'parrot_point.png',
        lab.feedback ? esc(lab.feedback.msg) : '干得好！直接点击下方对应篮子快速分类~',
        lab.feedback ? `<button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">下一题 →</button>` : ''
      )}`;
  } else if (lab.mode === 'timeline') {
    const item = lab.items[lab.idx];
    const tracks = [
      { id: 'past', ico: '⏮️', title: '过去', sub: 'Passado', desc: '昨天、以前发生的事', eg: '✓ Ontem fui ao mercado.', col: '#3B82F6', bg: '#EFF6FF', bd: '#93C5FD', ink: '#1E40AF' },
      { id: 'present', ico: '▶️', title: '现在', sub: 'Presente', desc: '现在、经常发生的事', eg: '✓ Hoje estudo português.', col: '#58CC02', bg: '#EDF9E7', bd: '#86EFAC', ink: '#166534' },
      { id: 'future', ico: '⏭️', title: '将来', sub: 'Futuro', desc: '明天、未来计划的事', eg: '✓ Amanhã viajarei.', col: '#F59E0B', bg: '#FFFBEB', bd: '#FCD34D', ink: '#92400E' }
    ];
    body = `
      <div style="text-align:center;margin-bottom:4px">
        <span class="v12-top-pill" style="--tp-bg:#FFF7DB;--tp-bd:#FCD34D;--tp-ink:#92400E">🕒 时态时间轴挑战 · Tempo Verbal</span>
        <h2 style="margin:6px 0 2px;font-size:20px;color:#0F172A">判断句子的时态，投入对应时间轴</h2>
        <div style="font-size:12px;color:#64748B;font-weight:700">点击下方 过去 / 现在 / 将来 轨道归类</div>
      </div>
      <div class="v12-tl-card">
        <div style="text-align:center;font-size:10px;color:#94A3B8;letter-spacing:3px;margin-bottom:4px">••••</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <strong style="font-size:17px;color:#0F172A">${esc(item.pt)}</strong>
          <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.pt)}">🔊</button>
        </div>
        <div style="font-size:12.5px;color:#64748B;font-weight:700;margin-top:3px">${esc(item.zh)}</div>
      </div>
      <svg viewBox="0 0 240 24" style="width:180px;height:20px;margin:2px auto;display:block" fill="none" aria-hidden="true">
        <path d="M90 2 C60 6, 48 12, 42 22" stroke="#29B6F6" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
      </svg>
      <div class="timeline-tracks" style="margin-top:2px">
        ${tracks.map(t => {
          const isOk = lab.feedback && t.id === item.ans;
          return `<button class="v12-tl-track-pro" style="--tl-col:${t.col};--tl-bg:${t.bg};--tl-bd:${t.bd};--tl-ink:${t.ink};${isOk ? 'box-shadow:0 0 0 3px ' + t.col + '44' : ''}" data-action="v8-mcq-pick" data-val="${t.id}">
            <div style="display:flex;flex-direction:column;align-items:center;min-width:60px">
              <span class="tl-badge" style="width:36px;height:36px;font-size:17px">${t.ico}</span>
              <strong style="font-size:13.5px;margin-top:2px">${t.title}</strong>
              <small style="font-size:10px;opacity:0.8">${t.sub}</small>
            </div>
            <div class="v12-tl-inner-drop">
              <div style="font-size:12.5px;font-weight:900;color:#1E293B">${t.desc}</div>
              <span class="c-tag" style="margin-top:4px;background:#FFFFFF;color:${t.ink};border:1px solid ${t.bd}">${isOk ? '✓ ' + esc(item.pt) : t.eg}</span>
            </div>
          </button>`;
        }).join('')}
      </div>
      ${renderCompanionBar(
        lab.feedback?.ok ? 'parrot_victory.png' : 'parrot_point.png',
        lab.feedback ? esc(lab.feedback.msg) : `💡 留意句子里的时间线索词（如 ontem / hoje / amanhã）！`,
        lab.feedback ? `<button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">下一题 →</button>` : ''
      )}`;
  } else if (lab.mode === 'boss') {
    const q = lab.items[lab.idx];
    const bossPct = Math.max(0, Math.round((lab.bossHp / 100) * 100));
    const hitCls = lab.lastDmg ? 'boss-hit-shake' : '';
    const lungeCls = lab.lastDmg ? 'boss-hero-lunge' : '';
    const promptHtml = esc(q.prompt).replace(/\[\s*\?\s*\]/, `<span class="inline-blank">${esc(lab.feedback?.ok ? q.ans : '_____')}</span>`);
    body = `
      <div style="text-align:center;margin-bottom:6px">
        <span class="v12-top-pill" style="--tp-bg:#FEF3C7;--tp-bd:#F59E0B;--tp-ink:#92400E">⚔️ 语法 Boss 决战 · 不规则动词终极对决</span>
      </div>
      <div class="v12-boss-arena">
        <div class="v12-boss-col">
          <div style="font-size:11px;font-weight:900;color:#64748B">我的生命值</div>
          <div style="font-size:12px;letter-spacing:1px">${'❤️'.repeat(Math.max(0, lab.playerHp))}</div>
          <img src="./assets/avatars/parrot_fighter.png" alt="战斗绿鹦鹉" class="${lungeCls}" width="92" height="92" style="width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(15,23,42,0.16))"/>
        </div>
        <div style="display:flex;justify-content:center">
          <img src="./assets/props/prop_vs_emblem.png" alt="VS" class="v12-boss-vs-img" width="72" height="84"/>
        </div>
        <div class="v12-boss-col">
          <div style="font-size:11px;font-weight:900;color:#DC2626">BOSS 血量 ${lab.bossHp}/100</div>
          ${renderKineticBar({ id: 'v8-boss-hp', pct: bossPct, theme: 'crimson', size: 'sm', urgent: bossPct > 0 && bossPct <= 35, railStyle: 'max-width:118px;border:1.5px solid #FCA5A5' })}
          <img src="./assets/avatars/parrot_boss_robot.png" alt="机械 Boss" class="${hitCls}" width="92" height="92" style="width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(30,41,59,0.22))"/>
          ${lab.lastDmg ? `<span class="v12-boss-dmg-star">-${lab.lastDmg}!</span>` : ''}
        </div>
      </div>
      <h3 style="text-align:center;margin:4px 0 8px;font-size:18px;color:#0F172A">快速变位，击败不规则动词 Boss！</h3>
      <div class="w-card" style="text-align:center;padding:10px 12px;margin-bottom:8px;border:2px solid #E2E8F0;border-bottom:4px solid #CBD5E1">
        <div style="font-size:16px;font-weight:900;color:#0F172A">“${esc(q.zh)}” ${course.flag}</div>
      </div>
      <div style="text-align:center;font-size:17px;font-weight:900;color:#1E293B;margin:6px 0 12px">${promptHtml}</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${q.opts.map(o => {
          const isOk = lab.feedback && o.v === q.ans;
          return `<button class="opt-card ${isOk ? 'selected' : ''}" style="padding:12px 14px;${isOk ? 'background:#E8F6FE;border-color:#1CB0F6' : ''}" data-action="v8-boss-pick" data-val="${esc(o.v)}">
            <div style="text-align:left"><strong style="font-size:16px;display:block;color:${isOk ? '#0284C7' : '#0F172A'}">${esc(o.v)}</strong><small style="color:#64748B;font-weight:700">${esc(o.s)}</small></div>
            ${isOk ? `<span style="margin-left:auto;width:22px;height:22px;border-radius:50%;background:#1CB0F6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900">✓</span>` : ''}
          </button>`;
        }).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">继续发动攻击！⚡</button>` : ''}`;
  } else if (lab.mode === 'contraction') {
    const item = lab.items[lab.idx];
    body = `
      <div style="text-align:center;margin-bottom:6px">
        <span class="v12-top-pill" style="--tp-bg:#1CB0F6;--tp-bd:#0284C7;--tp-ink:#FFFFFF">🧩 介词缩合挑战 · Contração</span>
        <h2 style="margin:6px 0 4px;font-size:20px;color:#0F172A">介词 + 冠词，合并成哪个缩合词？</h2>
        <span class="c-tag" style="background:#E8F6FE;color:#0369A1">💡 规律：de + o = do | em + a = na</span>
      </div>
      <div class="w-card" style="padding:0;overflow:hidden;border:2.5px solid #29B6F6;border-bottom:5px solid #0284C7;margin:10px 0 12px">
        <div style="background:#E8F6FE;padding:6px 12px;text-align:center;font-size:13px;font-weight:900;color:#0369A1">
          介词缩合公式 · ${item.scope === 'pt-PT' ? '🇵🇹 欧葡/书面高阶' : '🇧🇷 巴西常用缩合'}
        </div>
        <div class="formula-box" style="margin:0;border:none;border-radius:0;background:#FFFFFF;padding:16px 10px">
          <span class="f-chip-block">${esc(item.a)}<small style="display:block;font-size:11px">${esc(item.az)}</small></span>
          <strong style="font-size:26px;color:#475569">+</strong>
          <span class="f-chip-block b">${esc(item.b)}<small style="display:block;font-size:11px">${esc(item.bz)}</small></span>
          <strong style="font-size:26px;color:#475569">=</strong>
          <span class="f-chip-block q" style="${lab.feedback?.ok ? 'background:#EDF9E7;border-style:solid;border-color:#58CC02;color:#166534' : ''}">${esc(lab.feedback ? item.ans : '?')}</span>
        </div>
      </div>
      <div class="grid-2" style="gap:10px">
        ${item.opts.map(o => {
          const isOk = lab.feedback && o.v === item.ans;
          return `<button class="v11-pic-card ${isOk ? 'picked' : ''}" style="padding:14px 8px;gap:3px" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
            ${isOk ? `<span class="v11-check-dot">✓</span>` : ''}
            <strong style="font-size:24px;color:${isOk ? '#0284C7' : '#0F172A'}">${esc(o.v)}</strong>
            <small style="color:#64748B;font-weight:800;font-size:12px">${esc(o.s)}</small>
          </button>`;
        }).join('')}
      </div>
      ${renderCompanionBar(
        'parrot_wand.png',
        lab.feedback ? esc(lab.feedback.msg) : `✨ 施展缩合魔法！把 ${esc(item.a)} 和 ${esc(item.b)} 合成一个词吧！`,
        lab.feedback ? `<button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">确认合并 ⚡</button>` : ''
      )}`;
  } else if (lab.mode === 'balance') {
    const item = lab.items[lab.idx];
    const isBalanced = Boolean(lab.feedback?.ok);
    const leftProp = item.left.toLowerCase().includes('casa') ? './assets/props/prop_houses.png' : './assets/props/prop_girls.png';
    body = `
      <div class="v11-scale-wrap">
        <span class="v12-top-pill" style="--tp-bg:#EDF9E7;--tp-bd:#BBF7D0;--tp-ink:#166534">⚖️ ${esc(item.tag)}</span>
        <h3 style="margin:6px 0 12px;font-size:19.5px;color:#0F172A">选择正确的词形，让天平保持平衡！</h3>
        <div class="v11-scale-arm ${isBalanced ? 'balanced' : ''}">
          <div class="v11-scale-card">
            <div style="font-size:14.5px;color:#0F172A;margin-bottom:4px">${esc(item.left)}</div>
            <img src="${leftProp}" alt="${esc(item.left)}" width="78" height="48" style="width:78px;height:48px;object-fit:contain;margin:0 auto 3px;display:block"/>
            <small style="color:#64748B;font-size:11px">${esc(item.leftSub)}</small>
          </div>
          <div class="v11-scale-card target ${isBalanced ? 'ok' : ''}">
            <div style="font-size:21px;margin:10px 0 4px">${esc(isBalanced ? item.ans : '?')}</div>
            <small style="display:block;font-size:11px;opacity:0.85">${esc(item.rightHint)}</small>
          </div>
          <div class="v11-scale-bar"></div>
        </div>
        <svg viewBox="0 0 160 66" style="width:154px;height:62px;margin:-16px auto 0;display:block" fill="none" aria-hidden="true">
          <path d="M52 58 L68 18 L92 18 L108 58 Z" fill="${isBalanced ? '#FDE047' : '#E2E8F0'}" stroke="${isBalanced ? '#D97706' : '#64748B'}" stroke-width="3" stroke-linejoin="round"/>
          <rect x="28" y="54" width="104" height="10" rx="5" fill="${isBalanced ? '#F59E0B' : '#CBD5E1'}" stroke="${isBalanced ? '#B45309' : '#64748B'}" stroke-width="2.5"/>
          <circle cx="80" cy="24" r="18" fill="${isBalanced ? '#FEF08A' : '#FFFFFF'}" stroke="${isBalanced ? '#D97706' : '#64748B'}" stroke-width="3"/>
          <circle cx="74" cy="21" r="2.3" fill="#334155"/>
          <circle cx="86" cy="21" r="2.3" fill="#334155"/>
          <path d="${isBalanced ? 'M73 28 Q80 35 87 28' : 'M74 29 Q80 32 86 29'}" stroke="#334155" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="80,40 82.5,45 88,45.5 84,49 85,54 80,51.2 75,54 76,49 72,45.5 77.5,45" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
        </svg>
      </div>
      <div class="v12-maze-grid-opts" style="margin-bottom:4px">
        ${item.opts.map(o => `<button class="v12-maze-opt ${isBalanced && o.v === item.ans ? 'picked' : ''}" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
          ${isBalanced && o.v === item.ans ? `<span class="v11-check-dot">✓</span>` : ''}
          <strong>${esc(o.v)}</strong><small>${esc(o.s)}</small>
        </button>`).join('')}
      </div>
      ${renderCompanionBar('parrot_scale.png', lab.feedback ? esc(lab.feedback.msg) : `💡 ${esc(item.left)}（${esc(item.leftSub)}）需要配对完全一致的词尾哦！`)}
      ${lab.feedback ? `<div class="v12-cta-row"><button class="v12-btn-sec" data-action="v8-lab-prev">重置</button><button class="d-btn d-btn-green" data-action="v8-lab-next">确认平衡 →</button></div>` : ''}`;
  } else if (lab.mode === 'spot_error') {
    const item = lab.items[lab.idx];
    body = `
      <h2 style="text-align:center;margin:4px 0 3px;font-size:21px;color:#0F172A">找出并点击句子中错误的一个词</h2>
      <div style="text-align:center;font-size:13.5px;color:#64748B;font-weight:800;margin-bottom:6px">中文原意：「${esc(item.zh)}」</div>
      ${renderCompanionBar('parrot_s8_doctor.png', '火眼金睛！仔细诊断句子的动词变位和介词搭配哦~')}
      <div class="w-bank" style="margin:18px 0 14px;gap:9px">
        ${item.tokens.map((t, i) => {
          const isBadHit = lab.picked === i && i === item.badIdx;
          const isRevealedBad = lab.feedback && i === item.badIdx;
          return `<button class="v12-spot-tile ${(isBadHit || isRevealedBad) ? 'bad-hit' : ''}" data-action="v8-spot-pick" data-idx="${i}">
            ${(isBadHit || isRevealedBad) ? `<span class="v12-spot-x">✕</span>` : ''}
            ${esc(t)}
          </button>`;
        }).join('')}
      </div>
      ${lab.feedback ? `
        <div class="w-card" style="background:#EDF9E7;border:2px solid #86EFAC;padding:12px 14px;margin-bottom:10px">
          <div style="font-size:15px;font-weight:900;color:#166534;margin-bottom:3px">${lab.feedback.ok ? '✅ 找对了！' : '💡 正确诊断：'} 应改为：${esc(item.fix)}</div>
          <div style="font-size:12.5px;color:#1F3D2B;font-weight:700">${esc(item.tip)}</div>
        </div>
        <button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">继续下一题 →</button>
      ` : ''}`;
  } else if (lab.mode === 'maze') {
    const item = lab.items[lab.idx];
    const ys = [36, 98, 160, 222];
    const ansIdx = Math.max(0, item.paths.indexOf(item.ans));
    const solved = Boolean(lab.feedback?.ok);
    const deadEnds = lab.mazeDeadEnds || [];
    const ansY = ys[ansIdx] ?? 36;
    const winPathD = `M 96 129 L 114 129 Q 122 129 122 ${ansY < 129 ? 121 : 137} L 122 ${ansY + (ansY < 129 ? 8 : -8)} Q 122 ${ansY} 132 ${ansY} L 290 ${ansY} Q 302 ${ansY} 302 ${ansY < 129 ? ansY + 12 : ansY - 12} L 302 ${ansY < 129 ? 117 : 141} Q 302 129 314 129 L 328 129`;
    const subjTxt = item.subj || (item.start || '').split('(')[0].trim();
    const subjZhTxt = item.subjZh || ((item.start || '').match(/\(.*?\)/)?.[0] || '主语');
    const objTxt = item.obj || item.goalHint || '宾语';
    const objZhTxt = item.objZh || '';
    const subjFont = subjTxt.length > 10 ? 10.5 : subjTxt.length > 7 ? 11.5 : 13;
    const objFont = objTxt.length > 11 ? 10.5 : objTxt.length > 8 ? 11.5 : 13;
    body = `
      <div style="text-align:center;margin-bottom:6px">
        <span class="v12-top-pill" style="--tp-bg:#E8F6FE;--tp-bd:#93D5FB;--tp-ink:#0369A1">🏆 ${esc(item.tag)}</span>
        <h2 style="margin:6px 0 2px;font-size:20px;color:#0F172A">走通迷宫：连成「${esc(item.goalHint || '完整句子')}」</h2>
        <div style="font-size:12.5px;color:#64748B;font-weight:800">主语 → 谓语 → 宾语 · 动词 ${esc(item.verb)}（点击任意节点或管道听音）</div>
      </div>
      <div class="v12-maze-wrap">
        <svg class="v12-maze-svg" viewBox="0 0 430 264" fill="none" role="img" aria-label="SVG 主谓宾路径迷宫">
          <!-- Symmetric 4-to-1 white double-wall pipe network -->
          <path d="M 96 129 L 122 129" stroke="#CBD5E1" stroke-width="18" stroke-linecap="round"/>
          <path d="M 122 36 L 122 222" stroke="#CBD5E1" stroke-width="18" stroke-linecap="round"/>
          <path d="M 302 36 L 302 222" stroke="#CBD5E1" stroke-width="18" stroke-linecap="round"/>
          <path d="M 302 129 L 330 129" stroke="#CBD5E1" stroke-width="18" stroke-linecap="round"/>
          ${item.paths.map((p, idx) => {
            const cy = ys[idx];
            const isDead = deadEnds.includes(p) || (solved && idx !== ansIdx);
            const endX = isDead ? 272 : 302;
            return `<path d="M 122 ${cy} L ${endX} ${cy}" stroke="${isDead ? '#E2E8F0' : '#CBD5E1'}" stroke-width="18" stroke-linecap="round"/>`;
          }).join('')}
          <!-- Inner white hollow tube fill -->
          <path d="M 96 129 L 122 129" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
          <path d="M 122 36 L 122 222" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
          <path d="M 302 36 L 302 222" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
          <path d="M 302 129 L 330 129" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
          ${item.paths.map((p, idx) => {
            const cy = ys[idx];
            const isDead = deadEnds.includes(p) || (solved && idx !== ansIdx);
            const endX = isDead ? 272 : 302;
            return `<path d="M 122 ${cy} L ${endX} ${cy}" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>`;
          }).join('')}

          <!-- Animated glowing sky-blue dashed trail ONLY after solving! -->
          ${solved ? `
            <path d="${winPathD}" stroke="#BAE6FD" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
            <path d="${winPathD}" stroke="#1CB0F6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="v12-maze-dash-flow"/>
            <polygon points="331,129 320,122 320,136" fill="#1CB0F6"/>
            <text x="310" y="${Math.max(24, ansY - 12)}" fill="#38BDF8" font-size="16" font-weight="900">✦</text>
          ` : ''}

          <!-- Left Subject Card (主语) + Green Parrot -->
          <g style="cursor:pointer" data-action="v8-maze-node-speak" data-word="${esc(subjTxt)}">
            <rect x="4" y="86" width="92" height="88" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
            <image href="./assets/avatars/parrot_s1_daily.png" x="23" y="50" width="54" height="54"/>
            <text x="50" y="112" text-anchor="middle" fill="#64748B" font-size="9.5" font-weight="900">主语 · 起点</text>
            <text x="50" y="135" text-anchor="middle" fill="#0F172A" font-size="${subjFont}" font-weight="900">${esc(subjTxt)}</text>
            <text x="50" y="155" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="800">${esc(subjZhTxt)}</text>
          </g>

          <!-- Right Golden Trophy Object Card (宾语终点) -->
          <g style="cursor:pointer" data-action="v8-maze-node-speak" data-word="${esc(objTxt)}">
            <rect x="330" y="86" width="96" height="88" rx="16" fill="${solved ? '#EDF9E7' : '#FFFDF5'}" stroke="${solved ? '#58CC02' : '#F59E0B'}" stroke-width="2.5"/>
            <image href="./assets/props/prop_trophy.png" x="351" y="48" width="54" height="54"/>
            <text x="378" y="112" text-anchor="middle" fill="${solved ? '#166534' : '#B45309'}" font-size="9.5" font-weight="900">${solved ? '✓ 主谓宾贯通' : '🏆 宾语终点'}</text>
            <text x="378" y="135" text-anchor="middle" fill="#0F172A" font-size="${objFont}" font-weight="900">${esc(objTxt)}</text>
            <text x="378" y="155" text-anchor="middle" fill="${solved ? '#166534' : '#475569'}" font-size="10.5" font-weight="800">${esc(objZhTxt)}</text>
          </g>

          <!-- 4 Interactive Branch Predicate/Verb Pills (谓语) + Dead-End × Stoppers -->
          ${item.paths.map((p, idx) => {
            const cy = ys[idx];
            const isWin = idx === ansIdx;
            const isTriedBad = deadEnds.includes(p);
            const isDead = isTriedBad || (solved && !isWin);
            const strokeC = solved && isWin ? '#1CB0F6' : isTriedBad ? '#EF4444' : '#CBD5E1';
            const fillC = solved && isWin ? '#E8F6FE' : isTriedBad ? '#FFF1F2' : isDead ? '#F8FAFC' : '#FFFFFF';
            const txtC = solved && isWin ? '#0369A1' : isTriedBad ? '#B91C1C' : isDead ? '#94A3B8' : '#0F172A';
            const pFont = p.length > 11 ? 11.5 : 13.5;
            return `
              <g style="cursor:pointer" data-action="v8-maze-pick" data-val="${esc(p)}">
                <rect x="142" y="${cy - 18}" width="130" height="36" rx="11" fill="${fillC}" stroke="${strokeC}" stroke-width="${(solved && isWin) || isTriedBad ? 2.6 : 2}"/>
                <text x="207" y="${cy + 5}" text-anchor="middle" fill="${txtC}" font-size="${pFont}" font-weight="900">🔊 ${esc(p)}</text>
              </g>
              ${isDead ? `
                <rect x="274" y="${cy - 14}" width="24" height="28" rx="7" fill="${isTriedBad ? '#FEE2E2' : '#E2E8F0'}"/>
                <text x="286" y="${cy + 5}" text-anchor="middle" fill="${isTriedBad ? '#DC2626' : '#64748B'}" font-size="14" font-weight="900">×</text>
              ` : ''}
            `;
          }).join('')}
        </svg>
      </div>
      <div class="v12-maze-grid-opts">
        ${(item.opts || item.paths.slice(0, 3).map(v => ({ v, s: '' }))).map(o => {
          const isOk = solved && o.v === item.ans;
          const isBad = deadEnds.includes(o.v);
          return `<button class="v12-maze-opt ${isOk ? 'picked' : ''}" style="${isBad ? 'border-color:#FCA5A5;background:#FFF5F5;opacity:0.62' : ''}" data-action="v8-maze-pick" data-val="${esc(o.v)}">
            ${isOk ? `<span class="v11-check-dot">✓</span>` : isBad ? `<span class="v11-check-dot" style="background:#EF4444">×</span>` : ''}
            <strong>🔊 ${esc(o.v)}</strong>
            <small>${(solved || isBad) ? esc(o.s || '') : '点击试路听音'}</small>
          </button>`;
        }).join('')}
      </div>
      ${renderCompanionBar(
        solved ? 'parrot_trophy.png' : 'parrot_point.png',
        lab.feedback ? esc(lab.feedback.msg) : `💡 连接主语「${esc(subjTxt)}」与宾语「${esc(objTxt)}」，选出正确谓语拼成「${esc(item.goalHint || '')}」！`
      )}
      ${solved ? `<button class="d-btn d-btn-green" style="width:100%;margin-top:10px" data-action="v8-lab-next">冲出迷宫 →</button>` : ''}`;
  } else if (lab.mode === 'hex_conj') {
    const curSet = lab.items[lab.idx];
    const col0 = [], col1 = [], col2 = [];
    lab.tiles.forEach((t, i) => {
      if (i % 3 === 0) col0.push(t);
      else if (i % 3 === 1) col1.push(t);
      else col2.push(t);
    });
    const renderHex = (t) => `
      <button class="v12-hex-outer ${t.side === 'L' ? 'pron' : ''} ${lab.selUid === t.uid ? 'selected' : ''} ${lab.matched.includes(t.uid) ? 'matched' : ''}" data-action="v8-pair-tap" data-uid="${t.uid}">
        <span class="v12-hex-inner">${esc(t.text)}</span>
      </button>`;
    const doneAll = lab.matched.length === lab.tiles.length;
    body = `
      <div style="text-align:center;margin-bottom:4px">
        <span class="v12-top-pill" style="--tp-bg:#FFF7DB;--tp-bd:#FCD34D;--tp-ink:#92400E">🐝 ${esc(curSet.title)}</span>
        <h2 style="margin:6px 0 2px;font-size:20px;color:#0F172A">点击蜂巢，连线人称与不规则变位</h2>
        <div style="font-size:12.5px;color:#64748B;font-weight:700">${esc(curSet.tip)}</div>
      </div>
      <div class="v12-honeycomb">
        <div class="v12-hc-col">${col0.map(renderHex).join('')}</div>
        <div class="v12-hc-col mid">${col1.map(renderHex).join('')}</div>
        <div class="v12-hc-col">${col2.map(renderHex).join('')}</div>
      </div>
      ${renderCompanionBar(
        'parrot_honey.png',
        doneAll ? '🍯 蜂巢全连通！不规则变位彻底拿下！' : `点击一个人称六边形 + 对应变位六边形配对（已完成 ${Math.floor(lab.matched.length / 2)}/${Math.floor(lab.tiles.length / 2)} 组）`
      )}
      <div class="v12-cta-row">
        <button class="v12-btn-sec" data-action="v8-start-lab" data-mode="hex_conj">重新连线</button>
        <button class="d-btn d-btn-green" ${doneAll ? '' : 'disabled'} data-action="v8-lab-next">${doneAll ? '确认连线 →' : `还差 ${Math.floor((lab.tiles.length - lab.matched.length) / 2)} 组`}</button>
      </div>`;
  } else if (lab.mode === 'verb_matrix') {
    const curSet = lab.items[lab.idx];
    const doneAll = lab.matched.length === lab.tiles.length;
    body = `
      <div style="text-align:center;margin-bottom:6px">
        <span class="v12-top-pill" style="--tp-bg:#EDF9E7;--tp-bd:#BBF7D0;--tp-ink:#166534">🔲 ${esc(curSet.title)}</span>
        <h2 style="margin:6px 0 2px;font-size:20px;color:#0F172A">过去时变位配对，完成变位记忆矩阵</h2>
        <div style="font-size:12.5px;color:#64748B;font-weight:700">${esc(curSet.tip)}</div>
      </div>
      <div class="v12-matrix-3x3">
        ${lab.tiles.map(t => `<button class="v12-m3-tile ${lab.selUid === t.uid ? 'selected' : ''} ${lab.matched.includes(t.uid) ? 'matched' : ''}" data-action="v8-pair-tap" data-uid="${t.uid}">
          <span>${esc(t.text)}</span>
          <small>${t.side === 'L' ? '人称主语' : '过去时词形'}</small>
        </button>`).join('')}
      </div>
      ${renderCompanionBar(
        doneAll ? 'parrot_trophy.png' : 'parrot_point.png',
        doneAll ? '🎉 矩阵全配对通关！过去完成时词尾牢牢记住了！' : `点击人称卡片与对应变位卡片配对（已完成 ${Math.floor(lab.matched.length / 2)}/${Math.floor(lab.tiles.length / 2)} 组）`
      )}
      <div class="v12-cta-row">
        <button class="v12-btn-sec" data-action="v8-start-lab" data-mode="verb_matrix">重置记忆</button>
        <button class="d-btn d-btn-green" ${doneAll ? '' : 'disabled'} data-action="v8-lab-next">完成检查 →</button>
      </div>`;
  } else if (lab.mode === 'conj_lab') {
    const q = lab.items[lab.idx];
    const isRoadSign = q.prompt.includes('路牌');
    const promptHtml = esc(q.prompt.replace(/^路牌：\s*/, '')).replace(/\[\s*\?\s*\]/, `<span class="inline-blank">${esc(lab.feedback?.ok ? q.ans : '?')}</span>`);
    body = `
      <div style="text-align:center;margin-bottom:8px">
        <span class="v12-top-pill" style="--tp-bg:#E8F6FE;--tp-bd:#93D5FB;--tp-ink:#0369A1">🧪 ${esc(q.tag)}</span>
      </div>
      ${isRoadSign ? `
        <div class="road-sign">
          <div style="font-size:28px;margin-bottom:4px">🚶‍♂️➡️</div>
          <div>${promptHtml}</div>
        </div>
      ` : `
        <div class="w-card" style="text-align:center;padding:16px 14px;border:2px solid #E2E8F0;border-bottom:4.5px solid #CBD5E1;margin-bottom:10px">
          <div style="font-size:12.5px;color:#B45309;font-weight:900;background:#FFF7DB;display:inline-block;padding:3px 10px;border-radius:999px;margin-bottom:8px">${esc(q.stemHint)}</div>
          <div style="font-size:21px;font-weight:900;color:#0F172A;line-height:1.45">${promptHtml}</div>
        </div>
      `}
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
        ${q.opts.map(o => {
          const isOk = lab.feedback && o.v === q.ans;
          return `<button class="opt-card ${isOk ? 'selected' : ''}" style="${isOk ? 'background:#E8F6FE;border-color:#1CB0F6' : ''}" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
            <strong style="font-size:17.5px;color:${isOk ? '#0284C7' : '#0F172A'}">${esc(o.v)}</strong>
            <span class="opt-sub-tag ${o.wrongForm ? 'is-wrong-form' : ''}">${esc(o.s)}</span>
          </button>`;
        }).join('')}
      </div>
      ${renderCompanionBar(
        lab.feedback?.ok ? 'parrot_victory.png' : 'parrot_point.png',
        lab.feedback ? esc(lab.feedback.msg) : `💡 观察人称和时态标志，避开常见错误词形！`,
        lab.feedback ? `<button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">下一题 →</button>` : ''
      )}`;
  } else if (lab.mode === 'mini_story') {
    const st = lab.items[lab.idx];
    const avas = ['./assets/props/prop_ana.png', './assets/props/prop_lucas.png'];
    body = `
      <div class="v12-story-banner">
        <div style="min-width:0">
          <strong style="font-size:18px;color:#78350F;display:block">迷你故事 · ${esc(st.title)}</strong>
          <div style="font-size:12px;color:#92400E;font-weight:800;margin-top:2px">场景阅读 · 根据上下文对话补全空缺表达</div>
        </div>
        <img src="./assets/props/prop_gold_key.png" alt="故事钥匙" width="54" height="54" style="width:54px;height:54px;object-fit:contain;flex-shrink:0;animation:v11PropFloat 3s ease-in-out infinite"/>
      </div>
      ${st.lines.map((l, li) => `
        <div class="v12-story-row">
          <img src="${l.ava || avas[li % 2]}" alt="${esc(l.who)}" class="v12-story-ava" width="50" height="50"/>
          <div class="v12-story-bubble">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px">
              <span style="font-size:11.5px;font-weight:900;color:#64748B">${esc(l.who)}</span>
              <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(l.blank ? (l.before + st.ans + l.after) : l.pt)}">🔊</button>
            </div>
            <div style="font-size:15.5px;font-weight:900;color:#0F172A;line-height:1.45">${l.blank ? esc(l.before) + `<span class="inline-blank">${esc(lab.feedback?.ok ? st.ans : '_____')}</span>` + esc(l.after) : esc(l.pt)}</div>
            <div style="font-size:12px;color:#64748B;font-weight:700;margin-top:3px">“${esc(l.zh)}”</div>
          </div>
        </div>
      `).join('')}
      <div style="display:flex;align-items:center;gap:8px;margin:10px 0 8px">
        <img src="./assets/avatars/parrot_point.png" alt="Arara" width="54" height="54" style="width:54px;height:54px;object-fit:contain"/>
        <strong style="font-size:16px;color:#0F172A">补全对话空缺：</strong>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${st.opts.map(o => {
          const isOk = lab.feedback && o === st.ans;
          return `<button class="opt-card ${isOk ? 'selected' : ''}" style="justify-content:center;${isOk ? 'background:#E8F6FE;border-color:#1CB0F6' : ''}" data-action="v8-mcq-pick" data-val="${esc(o)}">
            <strong style="font-size:16px;color:${isOk ? '#0284C7' : '#0F172A'}">${esc(o)}</strong>
            ${isOk ? `<span style="margin-left:auto;width:22px;height:22px;border-radius:50%;background:#1CB0F6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px">✓</span>` : ''}
          </button>`;
        }).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">继续故事 →</button>` : ''}`;
  } else if (lab.mode === 'rhythm') {
    const item = lab.items[lab.idx];
    const colors = ['#58CC02', '#1CB0F6', '#F59E0B', '#EC4899'];
    const words = String(item.pt_br || '').split(/\s+/);
    const activeWordIdx = lab.beat >= 0 ? Math.min(words.length - 1, Math.floor((lab.beat / 4) * words.length)) : -1;
    body = `
      <div style="text-align:center;margin-bottom:4px">
        <span class="v12-top-pill" style="--tp-bg:#E8F6FE;--tp-bd:#93D5FB;--tp-ink:#0369A1">⚡ 节拍加速挑战 ×2</span>
        <h2 style="margin:6px 0 2px;font-size:21px;color:#0F172A">跟着节拍，逐级加速朗读！</h2>
        <div style="font-size:12.5px;color:#64748B;font-weight:800">🎵 节拍节奏挑战 · 训练地道语速与连读节奏感</div>
      </div>
      <div class="v12-speed-bar">
        <button class="v12-speed-seg ${lab.bpm <= 90 ? 'active' : 'done'}" data-action="v8-rhythm-bpm" data-bpm="85">0.75x 慢速 ${lab.bpm > 90 ? '✓' : ''}</button>
        <button class="v12-speed-seg ${lab.bpm > 90 && lab.bpm <= 120 ? 'active' : ''}" data-action="v8-rhythm-bpm" data-bpm="110">1.0x 正常</button>
        <button class="v12-speed-seg ${lab.bpm > 120 ? 'active' : ''}" data-action="v8-rhythm-bpm" data-bpm="138">1.25x 快语 ⚡</button>
      </div>
      <div class="w-card" style="text-align:center;padding:18px 14px;border:2px solid #E2E8F0;border-bottom:4.5px solid #CBD5E1">
        <span class="v12-top-pill" style="--tp-bg:#EDF9E7;--tp-bd:#BBF7D0;--tp-ink:#166534;margin-bottom:10px">🎵 节拍器节奏 (${lab.bpm} BPM)</span>
        <div style="font-size:21px;font-weight:900;line-height:1.5;margin:6px 0">
          ${words.map((w, wi) => `<button style="display:inline-block;margin:0 3px;padding:1px 3px;border-radius:6px;font-size:21px;font-weight:900;color:${wi === activeWordIdx ? '#0284C7' : wi < activeWordIdx ? '#58CC02' : '#0F172A'};transform:${wi === activeWordIdx ? 'scale(1.12) translateY(-2px)' : 'none'};transition:all 0.12s ease" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(w.replace(/[?!.,;:()"]/g, ''))}" title="点击单词发音">${esc(w)}</button>`).join('')}
        </div>
        <div style="font-size:13.5px;color:#64748B;font-weight:700;margin-bottom:8px">${esc(item.zh)}</div>
        <div class="v12-rhythm-waves">
          ${[0, 1, 2, 3].map(b => `
            <div class="v12-rw-group ${lab.beat === b ? 'on' : ''}" style="--rw-c:${colors[b]}">
              <div class="v12-rw-bars">
                <span style="height:10px"></span><span style="height:20px"></span><span style="height:28px"></span><span style="height:18px"></span><span style="height:12px"></span>
              </div>
              <span style="font-size:11px;font-weight:900;color:${colors[b]}">● ${b + 1}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:center;gap:22px;margin:14px 0 8px">
        <img src="./assets/avatars/parrot_headphones.png" alt="耳机音乐绿鹦鹉" width="114" height="114" style="width:114px;height:114px;object-fit:contain;animation:v11ParrotBob 1.8s ease-in-out infinite"/>
        <button class="v12-rhythm-play-btn ${lab.running ? 'live' : ''}" data-action="v8-rhythm-toggle">
          <span style="font-size:30px">${lab.running ? '⏸' : '🎙️'}</span>
          <span>${lab.running ? '节拍跟读中…' : '开启节拍'}</span>
        </button>
      </div>
      <div class="v12-cta-row">
        <button class="v12-btn-sec" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.pt_br)}">🔊 示范朗读</button>
        <button class="d-btn d-btn-green" data-action="v8-lab-next">跟读完成，下一句 →</button>
      </div>`;
  }

  const secLeft = typeof lab.timeLeft === 'number' ? lab.timeLeft : null;
  const timerStr = secLeft !== null ? `00:${String(Math.max(0, secLeft)).padStart(2, '0')}` : '';
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="lesson-frame" style="padding:0">
        <div class="v12-top-hud">
          <button class="v10-close-btn" data-action="v8-close-lab" aria-label="退出">✕</button>
          ${renderKineticBar({
            id: `v8-lab-${lab.mode || 'play'}`,
            pct: lab.done ? 100 : pct,
            theme: lab.done ? 'gold' : 'green',
            rewardFull: Boolean(lab.done),
            size: 'md',
            minActivePct: 16,
            urgent: secLeft !== null && secLeft <= 10,
            label: !lab.done && secLeft === null ? `${Math.min(lab.idx + 1, lab.total)}/${lab.total}` : '',
            railStyle: 'flex:1'
          })}
          ${secLeft !== null ? `
            <span class="v11-timer-pill ${secLeft <= 10 ? 'low' : ''}">⏱ ${timerStr}</span>
            <span class="v12-hud-mini"><span class="h">❤️ ${hearts}</span></span>
          ` : `
            <span class="v12-hud-mini">
              <span class="f">🔥 ${streak}</span>
              <span class="g">💎 ${gems}</span>
              <span class="h">❤️ ${hearts}</span>
            </span>
          `}
        </div>
        <div class="lesson-body" style="padding:14px 16px 28px">
          ${body}
          ${(!lab.done && ((lab.feedback && !lab.feedback.ok && lab.feedback.review) || lab.wrongReview))
            ? renderErrorReviewCard(lab.feedback?.review || lab.wrongReview, course.ttsLang)
            : ''}
        </div>
      </div>
    </div>
  `;
}
