/**
 * Arara V9.0 — 91 页参考 1:1 复刻级主屏幕视图层
 * 全面重塑顶栏、10 阶段主题蛇形地图（11 语言全覆盖）、去重分组游戏大厅、
 * 错题本 2.0 回炉、白底双气泡角色通话与 iOS 分组个人中心，零内容丢失。
 */
import { renderCharacter } from './mascots.js';
import { POLYGLOT_SCENES } from '../../data/courses/registry.js';
import { getGroqConfig, GROQ_MODELS, canUseMediaRecorder, toIso6391 } from '../engine/groq-whisper.js';
import { renderClickableWords, renderV8StreakChainCard } from './v8-views.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const V9_TEN_STAGES = [
  { n: 1, tier: 'T1', short: '日常', title: '第 1 阶段：日常对话与高频表达', sub: '日常入门', cta: '开始测验 ⚡', col: '#58CC02', deep: '#46A302', ring: 'rgba(88,204,2,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #ECFDF5 0%, #FFFFFF 68%)', xp: 15, propL: '🌴', propR: '☀️', chest: '限时宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '日常终点测试', mascotImg: './assets/avatars/parrot_s1_daily.png', mascotName: '活力 Arara', buddy: 'speaker', cheer: 'Bora lá! 每天 5 句轻松开口！', sceneIdxs: [0, 1, 2, 3], enSubs: ['Greetings', 'Intro', 'Café', 'Dining'] },
  { n: 2, tier: 'T1', short: '美食', title: '第 2 阶段：美食点餐与集市采买', sub: '美食文化', cta: '开始点单 🍽️', col: '#FF9600', deep: '#DB7E00', ring: 'rgba(255,150,0,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #FFF7ED 0%, #FFFFFF 68%)', xp: 18, propL: '🥐', propR: '☕', chest: '美食宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '美食终点测验', mascotImg: './assets/avatars/parrot_s2_chef.png', mascotName: '主厨 Arara', buddy: 'megaphone', cheer: 'Que delícia! 点杯拿铁配牛角包吧！', sceneIdxs: [4, 5, 6, 7], enSubs: ['Delivery', 'Market', 'Shopping', 'Time'] },
  { n: 3, tier: 'T2', short: '出行', title: '第 3 阶段：城市出行与交通路线', sub: '出行指南', cta: '去乘车 🚇', col: '#1CB0F6', deep: '#1899D6', ring: 'rgba(28,176,246,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #F0F9FF 0%, #FFFFFF 68%)', xp: 20, propL: '🚏', propR: '✈️', chest: '交通宝箱', chestImg: './assets/avatars/parrot_chest_blue.png', end: '出行终点测验', mascotImg: './assets/avatars/parrot_s3_travel.png', mascotName: '领航 Arara', buddy: 'speaker', cheer: 'Boa viagem! 戴上护目镜出发探索！', sceneIdxs: [8, 9, 10, 11], enSubs: ['Weather', 'Directions', 'Transit', 'Airport'] },
  { n: 4, tier: 'T2', short: '度假', title: '第 4 阶段：酒店入住与海滩度假', sub: '度假休闲', cta: '去冲浪 🏄', col: '#10B981', deep: '#059669', ring: 'rgba(16,185,129,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #ECFDF5 0%, #FFFFFF 68%)', xp: 22, propL: '🌴', propR: '🏄', chest: '海滩宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '度假终点测验', mascotImg: './assets/avatars/parrot_s4_surf.png', mascotName: '冲浪 Arara', buddy: 'party', cheer: 'Tudo joia! 戴上墨镜去里约海滩！', sceneIdxs: [12, 30, 31, 38], enSubs: ['Hotel', 'Beach', 'Cooking', 'Photos'] },
  { n: 5, tier: 'T2', short: '居家', title: '第 5 阶段：购物集市与居家生活', sub: '日常生活', cta: '去购物 🛍️', col: '#EC4899', deep: '#DB2777', ring: 'rgba(236,72,153,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #FDF2F8 0%, #FFFFFF 68%)', xp: 25, propL: '🛒', propR: '🏡', chest: '购物宝箱', chestImg: './assets/avatars/parrot_chest_purple.png', end: '居家终点测验', mascotImg: './assets/avatars/parrot_s5_shop.png', mascotName: '逛街 Arara', buddy: 'megaphone', cheer: 'Mãos à obra! 采购居家全搞定！', sceneIdxs: [13, 14, 27, 28], enSubs: ['Home', 'Repair', 'Laundry', 'Moving'] },
  { n: 6, tier: 'T3', short: '娱乐', title: '第 6 阶段：社交聚会与桑巴音乐', sub: '文化艺术', cta: '去跳舞 💃', col: '#0284C7', deep: '#0369A1', ring: 'rgba(2,132,199,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #F0F9FF 0%, #FFFFFF 68%)', xp: 28, propL: '🎸', propR: '🎵', chest: '音乐宝箱', chestImg: './assets/avatars/parrot_chest_blue.png', end: '音乐终点测验', mascotImg: './assets/avatars/parrot_s6_samba.png', mascotName: '桑巴 Arara', buddy: 'party', cheer: 'Viva o samba! 跟着节拍嗨起来！', sceneIdxs: [21, 22, 23, 37], enSubs: ['Emotion', 'Social', 'Music', 'Party'] },
  { n: 7, tier: 'T3', short: '职场', title: '第 7 阶段：工作职场与商务交流', sub: '职场商务', cta: '入职场 💼', col: '#2563EB', deep: '#1D4ED8', ring: 'rgba(37,99,235,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #EFF6FF 0%, #FFFFFF 68%)', xp: 30, propL: '💻', propR: '📋', chest: '职场宝箱', chestImg: './assets/avatars/parrot_chest_blue.png', end: '职场终点测验', mascotImg: './assets/avatars/parrot_s7_biz.png', mascotName: '精英 Arara', buddy: 'teacher', cheer: 'Sucesso total! 职场会议自信发言！', sceneIdxs: [19, 20, 32, 33], enSubs: ['Phone', 'Work', 'Tech', 'Study'] },
  { n: 8, tier: 'T3', short: '健康', title: '第 8 阶段：医疗健康与应急求助', sub: '健康生活', cta: '看医生 🏥', col: '#059669', deep: '#047857', ring: 'rgba(5,150,105,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #ECFDF5 0%, #FFFFFF 68%)', xp: 32, propL: '🩺', propR: '💊', chest: '健康宝箱', chestImg: './assets/avatars/parrot_chest_med.png', end: '健康终点测验', mascotImg: './assets/avatars/parrot_s8_doctor.png', mascotName: '医师 Arara', buddy: 'speaker', cheer: 'Saúde em primeiro lugar! 应急不慌张！', sceneIdxs: [16, 24, 25, 35], enSubs: ['Health', 'Gym', 'Pets', 'Emergency'] },
  { n: 9, tier: 'T4', short: '定居', title: '第 9 阶段：租房定居与银行开户', sub: '定居生活', cta: '看房子 🔑', col: '#65A30D', deep: '#4D7C0F', ring: 'rgba(101,163,13,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #F7FEE7 0%, #FFFFFF 68%)', xp: 35, propL: '🔑', propR: '🏦', chest: '定居宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '定居终点测验', mascotImg: './assets/avatars/parrot_s9_home.png', mascotName: '定居 Arara', buddy: 'megaphone', cheer: 'Tudo certo! 租房开户一把罩！', sceneIdxs: [15, 17, 29, 36], enSubs: ['Bank', 'Booking', 'Driving', 'Rights'] },
  { n: 10, tier: 'T4', short: '毕业', title: '第 10 阶段：文化深度游与终极通关', sub: '终极通关', cta: '毕业测试 🎓', col: '#F59E0B', deep: '#D97706', ring: 'rgba(245,158,11,0.38)', ambient: 'radial-gradient(circle at 50% 0%, #FFFBEB 0%, #FFFFFF 68%)', xp: 40, propL: '🏆', propR: '🎓', chest: '毕业宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '终极毕业测试', mascotImg: './assets/avatars/parrot_s10_grad.png', mascotName: '学士 Arara', buddy: 'trophy', cheer: 'Parabéns! 距离流利毕业一步之遥！', sceneIdxs: [18, 26, 34, 39], enSubs: ['Family', 'Beauty', 'Kids', 'Culture'] }
];

export function getLevelAraraImg(lv = 1) {
  if (lv >= 10) return './assets/avatars/parrot_s10_grad.png';
  if (lv >= 8) return './assets/avatars/parrot_s9_home.png';
  if (lv >= 6) return './assets/avatars/parrot_trophy.png';
  if (lv >= 4) return './assets/avatars/parrot_s6_samba.png';
  if (lv >= 2) return './assets/avatars/parrot_s3_travel.png';
  return './assets/avatars/parrot_s1_daily.png';
}

export function renderAraraPose(src, size = 96, alt = 'Arara') {
  return `<img src="${src || './assets/avatars/parrot_s1_daily.png'}" onerror="this.onerror=null;this.src='./assets/avatars/parrot_s1_daily.png'" alt="${esc(alt)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:contain"/>`;
}

export function renderV9TopBar({ course, profile, isStandalone }) {
  const lv = Math.floor((profile.xp || 0) / 100) + 1;
  return `
    <header class="v9-topbar">
      <div class="v9-topbar-inner">
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <button class="v9-lang-trigger" data-action="open-add-course" title="切换 11 门全球语言（228,133 句）">
            ${course.flag}
            <span>${esc(course.shortLabel)}</span>
            <span style="color:#94A3B8;font-size:11px">▾</span>
          </button>
          <div class="v9-brand-mini">
            <strong>Arara</strong>
            <small>11 门语言 · ${course.ttsLang}</small>
          </div>
        </div>
        <div class="v9-hud-pills">
          <span class="v9-stat-num fire" title="连续打卡天数">🔥 ${profile.streak_days || 0}</span>
          <span class="v9-stat-num gem" title="宝石">💎 ${profile.gems || 0}</span>
          <span class="v9-stat-num heart" title="护心">❤️ ${profile.hearts ?? 5}</span>
          <span class="v9-stat-num lv" title="探索等级">🏆 ${lv}级</span>
          ${isStandalone ? '' : `<button class="mob-pwa-btn" data-action="pwa-install" title="安装到桌面">📲 装桌面</button>`}
        </div>
      </div>
    </header>
  `;
}

export function renderV9StageMap({ course, stageIdx, allSentences, metaMap, profile, courseStars, courseChests, citDone, citTotal }) {
  const idx = Math.max(0, Math.min(V9_TEN_STAGES.length - 1, stageIdx || 0));
  const st = V9_TEN_STAGES[idx];
  const isBr = course.id === 'pt-BR';
  const starsMap = isBr ? (profile.node_stars || {}) : (courseStars[course.id] || {});
  const chestsMap = isBr ? (profile.unit_chests || {}) : (courseChests[course.id] || {});

  // 4 scenes for this stage (works for ALL 11 languages — 10 stages × 4 scenes = 40 fine scenes!)
  const nodes = st.sceneIdxs.map((scIdx, pos) => {
    const sc = POLYGLOT_SCENES[scIdx] || POLYGLOT_SCENES[0];
    const brStart = ((idx * 4 + pos) * 15) % Math.max(1, allSentences.length - 5);
    const nodeKey = isBr ? `S${st.n}_N${pos}` : `${course.id}_S${st.n}_N${pos}`;
    const stars = starsMap[nodeKey] || 0;
    const isDone = stars >= 2;
    const isFirstUndone = !isDone;
    return { scIdx, pos, sc, enSub: st.enSubs[pos] || sc.id, brStart, nodeKey, stars, isDone, isFirstUndone };
  });

  let curMarked = false;
  const enriched = nodes.map(n => {
    let stateKind = 'pending';
    if (n.isDone) stateKind = 'done';
    else if (!curMarked) { stateKind = 'current'; curMarked = true; }
    return { ...n, stateKind };
  });

  const doneCnt = enriched.filter(n => n.stars >= 1).length;
  const chestKey = `v9_chest_${course.id}_S${st.n}`;
  const chestOpened = Boolean(chestsMap[chestKey]);
  const chestUnlocked = doneCnt >= 2;
  const chestState = chestOpened ? 'opened' : chestUnlocked ? 'unopened' : 'locked';

  const makeLaunchAttrs = (n) => isBr
    ? `data-action="v9-open-node" data-lang="pt-BR" data-stage="${idx}" data-pos="${n.pos}" data-start="${n.brStart}" data-key="${n.nodeKey}" data-scidx="${n.scIdx}"`
    : `data-action="v9-open-node" data-lang="${course.id}" data-stage="${idx}" data-pos="${n.pos}" data-tier="${st.tier}" data-lesson="${(n.scIdx % 10) * 4}" data-key="${n.nodeKey}" data-scidx="${n.scIdx}"`;

  const connectorSvg = (flip, lit = false) => {
    const d = flip ? 'M134 4 C122 26, 46 14, 34 36' : 'M34 4 C46 26, 122 14, 134 36';
    return `
      <svg class="v9-road-connector" viewBox="0 0 168 40" fill="none" aria-hidden="true">
        <path d="${d}" stroke="rgba(15,23,42,0.06)" stroke-width="10" stroke-linecap="round"/>
        <path d="${d}" class="${lit ? 'v9-road-dash-anim' : ''}" stroke="${lit ? st.col : '#D5DEE8'}" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
      </svg>`;
  };

  const renderNode = (n, rowCls, extraLeft = '', extraRight = '') => {
    const isCur = n.stateKind === 'current';
    const isDone = n.stateKind === 'done';
    const isPend = n.stateKind === 'pending';
    const pill = isDone
      ? `<div class="v9-status-pill done">✓ 已完成 ${'⭐'.repeat(Math.min(3, n.stars))}</div>`
      : isCur
      ? `<div class="v9-status-pill">正在闯关 · 5句微课<span class="v9-xp-float">+${st.xp} XP</span></div>`
      : '';
    return `
      <div class="v9-map-row ${rowCls}">
        ${extraLeft}
        <div class="v9-node-wrap">
          ${pill}
          <button class="v9-circle-node ${isCur ? 'pulse' : ''} ${isPend ? 'pending' : ''}" style="--st-col:${st.col};--st-deep:${st.deep};--st-ring:${st.ring}" ${makeLaunchAttrs(n)}>
            <span>${isCur ? '★' : n.sc.icon}</span>
            ${isDone ? `<span class="v9-node-corner top-r ok">✓</span>` : ''}
            ${isCur ? `<span class="v9-node-corner bot-r">${n.sc.icon}</span>` : ''}
            ${isPend ? `<span class="v9-node-corner top-r">🔒</span>` : ''}
          </button>
          <div class="v9-node-zh">${esc(n.sc.label)}</div>
          <div class="v9-node-sub">${esc(n.enSub)} · ${isBr ? '精练+矩阵' : '512 句'}</div>
        </div>
        ${extraRight}
      </div>`;
  };

  return `
    <!-- 10-Stage Color Switcher Strip -->
    <div class="v9-stage-strip" role="tablist" aria-label="10 大主题阶段">
      ${V9_TEN_STAGES.map((s, i) => `
        <button class="v9-stage-pill ${i === idx ? 'active' : ''}" style="--st-col:${s.col};--st-deep:${s.deep}" data-action="v9-switch-stage" data-stage="${i}">
          S${s.n} ${s.short}
        </button>
      `).join('')}
    </div>

    <!-- High-Impact Stage Hero Banner -->
    <div class="v9-stage-hero" style="--st-col:${st.col};--st-deep:${st.deep}">
      <div style="min-width:0;flex:1">
        <div class="v9-stage-hero-kicker">${course.flag} ${esc(course.fullLabel)} · ${st.sub} · ${course.totalCount.toLocaleString()} 句</div>
        <h1>${esc(st.title)}</h1>
        <div class="v9-stage-hero-sub">⭐ 本阶已完成 ${doneCnt}/4 场景 · 奖励 +${st.xp} XP · 160+ 微课三年路径</div>
      </div>
      <button class="v9-hero-cta" ${makeLaunchAttrs(enriched.find(n => n.stateKind === 'current') || enriched[0])}>${st.cta}</button>
    </div>

    <!-- Citizenship Quick Card (pt-BR flagship only, zero loss!) -->
    ${isBr ? `
      <button class="cit-entry-card" style="margin-bottom:10px" data-action="tab" data-val="citizenship">
        <div style="display:flex;align-items:center;gap:11px;min-width:0">
          <img src="./assets/avatars/parrot_s10_grad.png" alt="Celpe-Bras" width="48" height="48" style="width:48px;height:48px;object-fit:contain;flex-shrink:0"/>
          <div style="min-width:0">
            <div class="cit-entry-badge">${course.flag}<span>巴西入籍 · Celpe-Bras</span></div>
            <div style="font-size:14.5px;font-weight:900;color:#1F3D2B">口试 / 议题 / 写作模板 / 盲听（${citDone}/${citTotal}）</div>
          </div>
        </div>
        <span class="cit-go-btn">进入 →</span>
      </button>
    ` : ''}

    <!-- Illustrated Winding Road Map (Scenic Ambient World + Living Interactive Mascots + 3D Chest & Castle) -->
    <div class="v9-map-stage" style="--st-ambient:${st.ambient}">
      <span class="v9-ambient-sparkle s1">✨</span>
      <span class="v9-ambient-sparkle s2">⭐</span>
      <span class="v9-ambient-sparkle s3">✨</span>
      <div class="v9-map-road">
        ${renderNode(enriched[0], '', '', `<span class="v9-map-prop" style="right:6%;top:22px">${st.propR}</span>`)}
        ${connectorSvg(false, true)}
        ${renderNode(
          enriched[1],
          'shift-r',
          `<button class="v9-map-mascot" data-action="v9-pet-arara" data-cheer="${esc(st.cheer)}" data-lang="${course.id}" title="点我互动加油！">
            ${renderAraraPose(st.mascotImg, 116, st.mascotName)}
            <span class="v9-mascot-tap-pill">✨ ${esc(st.mascotName)} · 点我加油</span>
          </button>`,
          ''
        )}
        ${connectorSvg(true, doneCnt >= 1)}

        <!-- 4 Color-Coded Reference Treasure Chests (Gold / Blue / Purple / Medical) -->
        <div class="v9-map-row shift-l" style="min-height:106px">
          <button class="chest-node-btn ${chestState}" data-action="v9-claim-chest" data-lang="${course.id}" data-key="${chestKey}" data-stage="${st.n}" data-done="${doneCnt}">
            ${chestState === 'unopened' ? `<span class="chest-aura"></span><span class="chest-sp sp1">✨</span><span class="chest-sp sp2">🌟</span><span class="chest-sp sp3">💎</span>` : ''}
            ${chestState === 'locked' ? `<span class="chest-lock-badge">🔒</span>` : ''}
            <img src="${st.chestImg || './assets/avatars/parrot_chest_gold.png'}" alt="${esc(st.chest)}" class="v9-chest-img" width="96" height="96"/>
            <span class="chest-label">${chestState === 'opened' ? '✓ 已开启' : chestState === 'unopened' ? `🎁 ${st.chest} +50💎` : `🔒 ${doneCnt}/2 场景解锁`}</span>
          </button>
          <div class="v9-map-buddy" title="绿鹦鹉伙伴助威">${renderCharacter(st.buddy || 'speaker', 'cheer', 78)}</div>
        </div>

        ${connectorSvg(false, doneCnt >= 2)}
        ${renderNode(enriched[2], '', `<span class="v9-map-prop" style="left:7%;bottom:18px">${st.propL}</span>`, '')}
        ${connectorSvg(true, doneCnt >= 3)}

        <!-- Scene 4 + Golden Laurel Fortress Castle Endpoint (Boss Battle!) -->
        <div class="v9-map-row" style="justify-content:space-around">
          <div class="v9-node-wrap">
            <button class="v9-circle-node ${enriched[3].stateKind === 'pending' ? 'pending' : ''}" style="--st-col:${st.col};--st-deep:${st.deep}" ${makeLaunchAttrs(enriched[3])}>
              <span>${enriched[3].sc.icon}</span>
              ${enriched[3].stateKind === 'done' ? `<span class="v9-node-corner top-r ok">✓</span>` : `<span class="v9-node-corner top-r">🔒</span>`}
            </button>
            <div class="v9-node-zh">${esc(enriched[3].sc.label)}</div>
            <div class="v9-node-sub">${esc(enriched[3].enSub)}</div>
          </div>

          <button class="v9-castle-btn" data-action="v8-start-lab" data-mode="boss" title="开启本阶段 Boss 终极战">
            <span class="v9-castle-flag">${course.flag}</span>
            <img src="./assets/avatars/parrot_castle_gold.png" alt="${esc(st.end)}" class="v9-castle-img" width="96" height="96"/>
            <span class="v9-node-zh" style="margin-top:2px">${esc(st.end)}</span>
            <span class="c-tag" style="background:#FEF3C7;color:#92400E">⚔️ Boss 终极战</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Quick Utility Strip (No Duplication, Preserves 50-Q Blitz, 44-Scene Matrix, Pronunciation Guide, 11 Languages) -->
    <div class="grid-2" style="margin:6px 0 18px;gap:8px">
      <button class="d-btn d-btn-ghost d-btn-sm" data-action="${isBr ? 'start-blitz' : 'v8-start-lab'}" data-tier="${st.tier}" data-unit="${(idx % 5) + 1}" data-mode="boss">🔥 50题/Boss 战</button>
      ${isBr
        ? `<button class="d-btn d-btn-ghost d-btn-sm" data-action="start-matrix">🚀 44场景万句特训</button>`
        : `<button class="d-btn d-btn-ghost d-btn-sm" data-action="open-dict">📖 ${esc(course.dictLabel)} (${course.dict.length})</button>`}
      <button class="d-btn d-btn-ghost d-btn-sm" data-action="v8-open-pron">📘 ${esc(course.shortLabel)}发音指南</button>
      <button class="d-btn d-btn-ghost d-btn-sm" data-action="open-add-course">🌐 切换 11 门语言</button>
    </div>
  `;
}

export function renderV9GamesHub({ course, profile, gameGroup, totalPts, rank }) {
  const grp = gameGroup || 'hot';
  const tabs = [
    { id: 'hot', label: '🔥 热门精选' },
    { id: 'listen', label: '🎮 听说速刷' },
    { id: 'grammar', label: '🧪 语法实验室' },
    { id: 'verbs', label: '🐝 动词变位' }
  ];

  const cardsByGroup = {
    hot: [
      { act: 'v8-start-lab', val: 'boss', ico: '⚔️', badge: '血条对决', name: 'VS 单元 Boss 战', desc: 'Arara 5 红心对抗机器人 Boss，答对暴击 -25 血！', bg: '#FFF5E8', bd: '#F7DEC1', lip: '#DFAC69', ink: '#6E3D0F' },
      { act: 'start-match', val: '', ico: '⚡', badge: `最高 ${profile.match_best || 0}`, name: '闪电速配连连看', desc: '5 对 5 实时补位消消乐，连击倍率 ×4！', bg: '#FFF7E3', bd: '#F5DFAA', lip: '#DEC06A', ink: '#7A5408' },
      { act: 'v8-start-lab', val: 'cat_bubble', ico: '🫧', badge: '11语言通玩', name: '词义泡泡消消乐', desc: '按分类戳破彩色泡泡，日语/泰语也能畅玩！', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#1B5E86' },
      { act: 'v8-start-lab', val: 'flashcard', ico: '🃏', badge: '主动回忆', name: '翻转记忆闪卡', desc: '叠层卡片翻面，没记住一键直通错题回炉！', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#256430' }
    ],
    listen: [
      { act: 'start-flash', val: '', ico: '🎧', badge: `最高 ${profile.flash_best || 0}`, name: '听音秒杀抢答', desc: '10 秒倒计时 4 选 1 磨耳极速抢答！', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#1B665A' },
      { act: 'v8-start-lab', val: 'price_listen', ico: '💵', badge: '货币小票', name: '听音选金额价格', desc: 'R$ / $ / € / ¥ / ฿ 生活高频数字听辨！', bg: '#EFF8E8', bd: '#CCE6B8', lip: '#8CC068', ink: '#32631F' },
      { act: 'v8-start-lab', val: 'pic_quiz', ico: '🖼️', badge: '点卡播音', name: '看图选词', desc: '2×2 图像直连词义，绕过翻译弯路！', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#1B5E86' },
      { act: 'v8-start-lab', val: 'spell', ico: '✏️', badge: '字母缺口', name: '逐字母缺口拼写', desc: '听音补全易错元音与阴阳性词尾！', bg: '#FFF7E3', bd: '#F5DFAA', lip: '#DEC06A', ink: '#7A5408' },
      { act: 'v8-start-lab', val: 'rhythm', ico: '🎵', badge: '110 BPM', name: '节拍节奏跟读', desc: 'Web Audio 实时节拍器练出自然流利语速！', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#0F766E' },
      { act: 'v8-start-lab', val: 'mini_story', ico: '📖', badge: '对话改编', name: '迷你故事阅读填空', desc: '由 40 套真实通话剧本生成的上下文填空！', bg: '#FFF4E6', bd: '#F7DEC1', lip: '#DFB178', ink: '#8C4F16' },
      { act: 'start-bubble', val: '', ico: '🫧', badge: `最高 ${profile.bubble_best || 0}`, name: '泡泡词序冲刺', desc: '按正确语序戳破飘浮泡泡拼完整句！', bg: '#E8F6FE', bd: '#BCE2FA', lip: '#74BFEA', ink: '#1B5E86' },
      { act: 'start-cloze', val: '', ico: '🎯', badge: `最高 ${profile.cloze_best || 0}`, name: '地道填空狙击', desc: '抠出核心实词，4 选 1 精准狙击补位！', bg: '#FFF0F0', bd: '#F6CECE', lip: '#DF9595', ink: '#7D2C2C' }
    ],
    grammar: [
      { act: 'v8-start-lab', val: 'gender_basket', ico: '🧺', badge: '点击投放', name: '冠词双篮子分类', desc: 'o/a · el/la · le/la · il/la · der/die', bg: '#FDF0F6', bd: '#F3CCE0', lip: '#DC9FBF', ink: '#8E3762' },
      { act: 'v8-start-lab', val: 'balance', ico: '⚖️', badge: '动态天平', name: '性数一致平衡天平', desc: '选对词尾或被动 se 让微笑天平回正！', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#256430' },
      { act: 'v8-start-lab', val: 'timeline', ico: '🕒', badge: '三色轨道', name: '时态三色时间轴', desc: '过去 / 现在 / 将来，空间轨道秒懂时态！', bg: '#EBF2FC', bd: '#C4D7F5', lip: '#86AEE3', ink: '#1E4687' },
      { act: 'v8-start-lab', val: 'contraction', ico: '🧩', badge: '公式拼图', name: '介词缩合公式', desc: 'em+o=no / de+a=da / por+o=pelo！', bg: '#E8F6FE', bd: '#BCE2FA', lip: '#74BFEA', ink: '#1B5E86' },
      { act: 'v8-start-lab', val: 'spot_error', ico: '🔎', badge: '火眼金睛', name: '句子找茬改错', desc: '点出句子中错误变位或搭配并秒懂原因！', bg: '#FFF0F0', bd: '#F6CECE', lip: '#DF9595', ink: '#7D2C2C' },
      { act: 'v8-start-lab', val: 'false_friend', ico: '⚡', badge: '防陷阱', name: '极速正误判', desc: '专治假朋友词（Puxar=拉≠推 / Parentes=亲戚）！', bg: '#FFF4E6', bd: '#F7DEC1', lip: '#DFAC69', ink: '#6E3D0F' },
      { act: 'v8-start-lab', val: 'particle_bubble', ico: '💠', badge: '带括注泡', name: '虚词/助词泡泡', desc: '葡语间接宾语 lhe / 日语助词 を / 韩语 를！', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#0369A1' },
      { act: 'v8-start-lab', val: 'gram_flip', ico: '🗂️', badge: '2×2速查', name: '语法规则翻牌表', desc: '翻面速记定/不定冠词、缩合与变位词尾！', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#166534' }
    ],
    verbs: [
      { act: 'v8-start-lab', val: 'maze', ico: '🏆', badge: 'SVG 迷宫', name: '路径迷宫连线', desc: '条件式 falaríamos & 否定强引力词闯迷宫！', bg: '#FFF7E3', bd: '#F5DFAA', lip: '#DEC06A', ink: '#92400E' },
      { act: 'v8-start-lab', val: 'hex_conj', ico: '🐝', badge: '六边形', name: '蜂巢不规则变位', desc: '六边形蜂巢棋盘专门攻克 ir / ser！', bg: '#FFF4E6', bd: '#F7DEC1', lip: '#DFAC69', ink: '#9A3412' },
      { act: 'v8-start-lab', val: 'verb_matrix', ico: '🔲', badge: '一屏矩阵', name: '3×3 变位矩阵配对', desc: '紧凑九宫格攻克过去完成时词尾！', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#0F766E' },
      { act: 'v8-start-lab', val: 'conj_lab', ico: '🧪', badge: '14项全套', name: '动词变位实验室', desc: '词根拼尾/元音反转/双胞胎 ver·vir/错词免疫！', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#0369A1' }
    ]
  };

  const list = cardsByGroup[grp] || cardsByGroup.hot;
  return `
    <div class="v9-stage-hero" style="--st-col:#FF9600;--st-deep:#DB7E00">
      <div style="min-width:0;flex:1">
        <div class="v9-stage-hero-kicker">${course.flag} ${esc(course.fullLabel)} · 互动语法街机</div>
        <h1>小游戏 & 语法竞技场</h1>
        <div class="v9-stage-hero-sub">${rank.label} · 总积分 ${totalPts} · 24 种不重复玩法</div>
      </div>
      <button style="padding:0;flex-shrink:0" data-action="v9-pet-arara" data-cheer="24 种语法街机与 Boss 战，快来刷新最高纪录！" data-lang="${course.id}">
        ${renderAraraPose('./assets/avatars/parrot_party.png', 82, 'Arara 派对')}
      </button>
    </div>

    <div class="v9-stage-strip">
      ${tabs.map(t => `<button class="v9-stage-pill ${grp === t.id ? 'active' : ''}" style="--st-col:#1CB0F6;--st-deep:#1899D6" data-action="v9-game-group" data-val="${t.id}">${t.label}</button>`).join('')}
      <button class="v9-stage-pill" data-action="v8-open-pron">📘 ${esc(course.shortLabel)}发音指南</button>
    </div>

    <div class="grid-2" style="margin-bottom:16px">
      ${list.map(c => `
        <button class="v8-lab-tile" style="--tile-bg:${c.bg};--tile-bd:${c.bd};--tile-lip:${c.lip};--tile-ink:${c.ink};padding:14px" data-action="${c.act}" ${c.val ? `data-mode="${c.val}"` : ''}>
          <div style="display:flex;justify-content:space-between;align-items:center;width:100%;margin-bottom:4px">
            <span style="font-size:28px;line-height:1">${c.ico}</span>
            <span class="c-tag" style="background:rgba(255,255,255,0.8);color:${c.ink}">${esc(c.badge)}</span>
          </div>
          <strong style="font-size:15px">${esc(c.name)}</strong>
          <small style="font-size:11.5px;margin-top:2px">${esc(c.desc)}</small>
        </button>
      `).join('')}
    </div>
  `;
}

export function renderV9FurnaceHub({ course, isBr, subTab, wrongLog, errFilterScene, dfList, furnaceList, starredList, items, profile, shop, sceneLabels, speakerSvg }) {
  const langErrs = wrongLog.filter(x => (x.lang || 'pt-BR') === course.id);
  const sub = subTab || 'errors';
  const scenes = Array.from(new Set(langErrs.map(x => x.scene).filter(Boolean)));
  const shownErrs = errFilterScene === 'all' ? langErrs : langErrs.filter(x => x.scene === errFilterScene);

  let inner = '';
  if (sub === 'errors') {
    inner = `
      ${scenes.length ? `<div class="chip-row" style="margin-bottom:10px">
        <button class="f-chip ${errFilterScene === 'all' ? 'active' : ''}" data-action="v8-err-scene" data-val="all">全部 (${langErrs.length})</button>
        ${scenes.map(sc => `<button class="f-chip ${errFilterScene === sc ? 'active' : ''}" data-action="v8-err-scene" data-val="${esc(sc)}">${esc(sceneLabels[sc] || sc)} (${langErrs.filter(x => x.scene === sc).length})</button>`).join('')}
      </div>` : ''}
      ${shownErrs.length ? `<div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px">${shownErrs.map(e => `
        <div class="w-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px">
          <div style="min-width:0;flex:1">
            <div style="font-size:15px;font-weight:900;color:#0F172A">${esc(e.pt_br)}</div>
            <div style="font-size:12.5px;font-weight:700;color:#64748B;margin-top:2px">${esc(e.zh)}</div>
            <span class="err-note">⚠️ ${esc(e.reason || '待巩固')} · 上次得分 ${e.score ?? 55}分</span>
          </div>
          <button class="d-btn d-btn-orange d-btn-sm" style="white-space:nowrap" data-action="v8-retry-wrong" data-id="${esc(e.id)}">练习 🎤</button>
        </div>
      `).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:24px;color:#64748B;font-weight:800">✨ 错题本很干净！练习中失误或跟读低分的句子会自动归档到这里。</div>`}
      ${isBr ? `<button class="d-btn d-btn-red" style="width:100%" data-action="start-furnace" ${furnaceList.length ? '' : 'disabled'}>开启错题专项强化练习 ⚡<span class="cta-sub">复习完毕可得双倍 XP 奖励</span></button>` : ''}
    `;
  } else if (sub === 'dict') {
    inner = dfList.length ? `<div class="grid-2 dict-grid">${dfList.map(d => `
      <div class="v9-bank-card">
        <div class="v9-bank-strip" style="--stripe-col:#FF9600">📖</div>
        <div class="v9-bank-body">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <strong style="font-size:15.5px">${esc(d.word)}</strong>
            <span class="c-tag" style="background:#FFF4E3;color:#9A4E04">查 ${d.count || 1} 次</span>
          </div>
          <div style="font-size:12.5px;color:#475569;font-weight:700;margin-top:2px">${esc(d.zh)}</div>
          <button class="f-chip" style="margin-top:7px;padding:3px 9px;font-size:11px" data-action="dict-furnace-remove" data-id="${esc(d.id)}">✓ 记牢移出</button>
        </div>
        <div class="v9-bank-spk-wrap">
          <button class="v9-gold-spk" data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(d.word)}" title="朗读">${speakerSvg}</button>
        </div>
      </div>
    `).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:24px;color:#64748B;font-weight:800">在「词库 → ${esc(course.dictLabel)}」查过的词会自动收进这里！<div style="margin-top:10px"><button class="d-btn d-btn-blue d-btn-sm" data-action="open-dict">去查词 →</button></div></div>`;
  } else if (sub === 'smelt') {
    inner = `
      ${isBr ? `<div class="grid-2" style="margin-bottom:12px">
        <button class="d-btn d-btn-orange" data-action="start-furnace" ${furnaceList.length ? '' : 'disabled'}>🔥 熔炼回炉 (${furnaceList.length})</button>
        <button class="d-btn d-btn-gold" data-action="start-star-review" ${starredList.length ? '' : 'disabled'}>⭐ 星标复习 (${starredList.length})</button>
      </div>` : ''}
      ${furnaceList.length ? `<div class="grid-2">${furnaceList.map(s => `
        <div class="w-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <span class="c-tag" style="background:#FFF4E3;color:#9A4E04">${esc(sceneLabels[s.scene] || s.scene)}</span>
            <button class="spk-flat-btn" data-action="speak-text" data-text="${esc(s.pt_br)}">${speakerSvg}</button>
          </div>
          <div style="font-size:14.5px;font-weight:900">${esc(s.pt_br)}</div>
          <div style="font-size:12.5px;color:#64748B;font-weight:700">${esc(s.zh)}</div>
        </div>
      `).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:22px;color:#64748B;font-weight:800">🎉 待熔炼池空空如也！</div>`}
    `;
  } else {
    inner = `
      <div class="w-card">
        <strong style="font-size:15px;display:block;margin-bottom:8px">🏪 词魂保底兑换铺（当前 ✨ ${items.soul_shards || 0}）</strong>
        ${shop.map(item => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1.5px solid #F1F5F9">
            <div><strong>${item.icon} ${esc(item.title)}</strong><div style="font-size:11.5px;color:#64748B;font-weight:700">${esc(item.desc)}</div></div>
            <button class="d-btn d-btn-gold d-btn-sm" data-action="buy-furnace" data-id="${item.id}" ${(items.soul_shards || 0) >= item.cost ? '' : 'disabled'}>✨ ${item.cost}</button>
          </div>
        `).join('')}
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:9px">
          <div><strong>❤️ 补满护心血量</strong><div style="font-size:11.5px;color:#64748B;font-weight:700">消耗 10 词魂恢复到 5 颗心</div></div>
          <button class="d-btn d-btn-red d-btn-sm" data-action="refill-hearts" ${(items.soul_shards || 0) >= 10 && (profile.hearts ?? 5) < 5 ? '' : 'disabled'}>✨ 10</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="v9-error-hero">
      <button style="padding:0;flex-shrink:0" data-action="v9-pet-arara" data-cheer="医师 Arara 专治易错盲区，复诊一遍记得超牢！" data-lang="${course.id}">
        ${renderAraraPose('./assets/avatars/parrot_s8_doctor.png', 86, '医师 Arara')}
      </button>
      <div style="flex:1;min-width:0">
        <h1>错题急救诊所 · Caderno de Erros</h1>
        <p>${esc(course.fullLabel)} · 累计 ${langErrs.length} 错题 · ${dfList.length} 查词 · 巩固享双倍 XP！</p>
      </div>
    </div>

    <div class="v9-stage-strip">
      <button class="v9-stage-pill ${sub === 'errors' ? 'active' : ''}" style="--st-col:#FF4B4B;--st-deep:#D93636" data-action="v9-furnace-sub" data-val="errors">📕 错题本 (${langErrs.length})</button>
      <button class="v9-stage-pill ${sub === 'dict' ? 'active' : ''}" style="--st-col:#FF9600;--st-deep:#DB7E00" data-action="v9-furnace-sub" data-val="dict">📖 查词复习 (${dfList.length})</button>
      ${isBr ? `<button class="v9-stage-pill ${sub === 'smelt' ? 'active' : ''}" style="--st-col:#58CC02;--st-deep:#46A302" data-action="v9-furnace-sub" data-val="smelt">🔥 熔炼/星标 (${furnaceList.length})</button>` : ''}
      <button class="v9-stage-pill ${sub === 'shop' ? 'active' : ''}" style="--st-col:#F59E0B;--st-deep:#D97706" data-action="v9-furnace-sub" data-val="shop">🏪 词魂铺 (✨${items.soul_shards || 0})</button>
    </div>

    ${inner}
  `;
}

export function renderV9CallOverlay(ac, hasRec, formatClockFn, profile = {}) {
  const turn = ac.call.turns[ac.turnIdx];
  const gq = getGroqConfig();
  const pct = Math.min(100, Math.round(((ac.turnIdx + (ac.finished ? 1 : 0)) / Math.max(1, ac.call.turns.length)) * 100));
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="v9-call-sheet">
        <div class="v10-overlay-top" style="padding:0 0 10px;margin-bottom:10px">
          <button class="v10-close-btn" data-action="end-call" aria-label="结束通话">✕</button>
          <div class="v10-prog-wrap">
            <div class="p-rail" style="flex:1"><div class="p-fill" style="width:${pct}%;background:#58CC02"></div></div>
            <span class="v10-prog-pill">${Math.min(ac.turnIdx + 1, ac.call.turns.length)}/${ac.call.turns.length}</span>
          </div>
          <div class="v10-mini-hud">
            <span style="color:#F97316">🔥 ${profile.streak_days || 0}</span>
            <span style="color:#0EA5E9">💎 ${profile.gems || 0}</span>
            <span id="call-clock" style="color:#64748B;font-size:11.5px">${formatClockFn(ac.seconds)}</span>
          </div>
        </div>

        <div class="v9-ctx-strip">
          <div style="min-width:0">
            <div style="font-size:13.5px;font-weight:900;color:#0F172A">${ac.call.icon} ${esc(ac.call.title)}</div>
            <div style="font-size:11.5px;font-weight:700;color:#475569">🤖 ${esc(ac.call.partner)} &nbsp;|&nbsp; 🧑 你 · 第 ${Math.min(ac.turnIdx + 1, ac.call.turns.length)}/${ac.call.turns.length} 轮</div>
          </div>
          <span class="c-tag" style="background:#FEF3C7;color:#92400E">${gq.enabled ? '⚡ Whisper' : '语音模式'}</span>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:4px 0 10px" id="call-scroll">
          ${ac.history.map(m => m.who === 'partner' ? `
            <div style="display:flex;align-items:flex-start;gap:8px">
              ${renderCharacter(ac.call.mascot, 'talk', 42)}
              <div class="v9-chat-partner">
                <div style="font-size:15px;font-weight:900;color:#0F172A">${esc(m.pt)}</div>
                <div style="font-size:12px;color:#64748B;font-weight:700;margin-top:3px">${esc(m.zh)}</div>
              </div>
            </div>
          ` : `
            <div style="display:flex;align-items:flex-start;gap:8px;justify-content:flex-end">
              <div class="v9-chat-me">
                <div class="v9-chat-me-top">${renderClickableWords(m.pt, ac.lang)}</div>
                <div class="v9-chat-me-bot"><span class="rp-zh-hl">${esc(m.zh)}</span></div>
              </div>
              ${renderAraraPose('./assets/avatars/parrot_megaphone.png', 42, '你')}
            </div>
          `).join('')}
        </div>

        ${ac.finished ? `
          <div class="w-card" style="text-align:center;background:#EDF9E7;border-color:#A7F3D0">
            <div style="font-size:18px;font-weight:900;color:#15803D;margin-bottom:8px">🎉 角色对话通关！+35 XP · +12 💎</div>
            <button class="d-btn d-btn-green" style="width:100%" data-action="end-call">收下奖励并返回</button>
          </div>
        ` : `
          <div style="border-top:2px solid #F1F5F9;padding-top:10px;display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:12px;font-weight:900;color:#475569">轮到你了！点选回答或直接开口说：</span>
              <button class="slow-pill-btn" style="padding:4px 10px;font-size:11.5px" data-action="replay-partner">🔊 重听对方</button>
            </div>
            ${turn.replies.map((r, i) => `
              <button class="reply-chip" data-action="call-reply" data-idx="${i}">
                ${esc(r.pt)}
                <small>${esc(r.zh)} · 💡 ${esc(r.hint)}</small>
              </button>
            `).join('')}
            ${(gq.enabled && canUseMediaRecorder()) || hasRec ? `
              <button class="d-btn ${ac.recording ? 'd-btn-red' : 'd-btn-green'} d-btn-sm" style="width:100%" data-action="call-mic">
                ${ac.transcribing ? '⏳ Whisper 转写中…' : ac.recording ? '⏹ 说完点这里结束（+500ms 防吞字）' : (gq.enabled ? `⚡ Groq Whisper 自由说（${toIso6391(ac.lang)}）` : '🎙️ 麦克风自由说')}
              </button>
            ` : ''}
          </div>
        `}
      </div>
    </div>
  `;
}

export function renderV9ProfileView({ course, profile, items, cards, stats, achievements, voices, audioStatus, threeYearPlan, collectibleCards, rarityConfig, modals, modalLabels, isStandalone, weekCheckins, freezes, groqShowKey }) {
  const lv = Math.floor((profile.xp || 0) / 100) + 1;
  const rankTitle = lv >= 10 ? '👑 动词大师' : lv >= 5 ? '🌟 进阶达人' : '⭐ A1 萌新';
  const todayPct = Math.min(100, Math.round(((profile.today_xp || 0) / Math.max(1, profile.daily_goal_xp || 60)) * 100));
  const gq = getGroqConfig();

  const tieredBadges = [
    { ico: '🔥', name: '野火连胜 (III)', cur: profile.best_streak || 0, target: 30, unit: '天', bg: '#FFF7E3', bd: '#F5DFAA' },
    { ico: '📚', name: '词汇达人 (II)', cur: stats.vocabMastered, target: 50, unit: '词', bg: '#EDF9E7', bd: '#C4E8B6' },
    { ico: '📞', name: '对话能手 (II)', cur: profile.calls_completed || 0, target: 10, unit: '次', bg: '#E8F6FE', bd: '#BCE2FA' },
    { ico: '⭐', name: '摘星达人 (II)', cur: stats.totalNodeStars, target: 30, unit: '星', bg: '#F4EFFD', bd: '#DDD0F6' }
  ];

  return `
    <!-- Sky Header Profile Card -->
    <div class="v9-profile-card">
      <div class="v9-profile-banner"></div>
      <div class="v9-profile-inner">
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:10px">
          <button class="v9-avatar-circle" style="padding:0" data-action="v9-pet-arara" data-cheer="继续加油，冲向 Lv.10 毕业学士态！" data-lang="${course.id}">${renderAraraPose(getLevelAraraImg(lv), 70, 'Arara')}</button>
          <div style="display:flex;gap:6px">
            <button class="d-btn d-btn-ghost d-btn-sm" style="min-height:36px;padding:5px 11px" data-action="v8-open-poster">📸 战报海报</button>
            <button class="d-btn d-btn-blue d-btn-sm" style="min-height:36px;padding:5px 11px" data-action="open-add-course">🌐 11语言</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px">
          <strong style="font-size:20px;font-weight:900">${esc(course.fullLabel)}探险家 · Lv.${lv}</strong>
          <span class="c-tag" style="background:#FEF3C7;color:#92400E">${rankTitle}</span>
        </div>
        <div style="font-size:12px;font-weight:700;color:#64748B;margin-top:3px">累计 ${profile.xp || 0} XP · 最高连胜 ${profile.best_streak || 0} 天 · 通话 ${profile.calls_completed || 0} 次</div>
      </div>
    </div>

    <!-- 10-Costume Arara Showcase Wardrobe (Tap to Jump to Any Stage!) -->
    <div class="w-card" style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px">
        <strong style="font-size:15px">🦜 Arara 10 大阶段主题装扮图鉴</strong>
        <span class="c-tag" style="background:#FEF3C7;color:#92400E">点任一装扮直达关卡</span>
      </div>
      <div class="v9-wardrobe-strip">
        ${V9_TEN_STAGES.map((s, i) => `
          <button class="v9-wardrobe-item" style="--w-bg:#FFFFFF;--w-bd:${s.col}55" data-action="v9-jump-stage" data-stage="${i}" title="${esc(s.title)}">
            ${renderAraraPose(s.mascotImg, 48, s.mascotName)}
            <span>S${s.n} ${s.short}</span>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- 2x2 Tactile KPIs -->
    <div class="profile-kpi-grid">
      <div class="kpi-card"><span style="font-size:26px">🔥</span><div><strong>${profile.streak_days || 0} 天</strong><span>连胜天数</span></div></div>
      <div class="kpi-card"><span style="font-size:26px">⚡</span><div><strong>${(profile.xp || 0).toLocaleString()}</strong><span>总经验值 XP</span></div></div>
      <div class="kpi-card"><span style="font-size:26px">📖</span><div><strong>${stats.familiar + stats.master} 句</strong><span>熟词+大师句</span></div></div>
      <div class="kpi-card"><span style="font-size:26px">⭐</span><div><strong>${stats.totalNodeStars} 星</strong><span>关卡总星级</span></div></div>
    </div>

    <!-- Daily Goal Progress -->
    <div class="w-card" style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:900;margin-bottom:6px">
        <span>🎯 今日学习目标</span>
        <span style="color:#16A34A">${profile.today_xp || 0} / ${profile.daily_goal_xp || 60} XP (${todayPct}%)</span>
      </div>
      <div class="p-rail"><div class="p-fill" style="width:${Math.max(4, todayPct)}%;background:#58CC02"></div></div>
    </div>

    <!-- 7-Day Flame Chain -->
    ${renderV8StreakChainCard({ streak: profile.streak_days || 0, freezes, gems: profile.gems || 0, weekCheckins })}

    <!-- Tiered Achievement Badges -->
    <div class="w-card" style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <strong style="font-size:15px">🏅 分级成就勋章库（${achievements.filter(a => a.ok).length}/${achievements.length}）</strong>
        <span class="c-tag" style="background:#FEF3C7;color:#92400E">阶段成长</span>
      </div>
      <div class="grid-2" style="margin-bottom:10px">
        ${tieredBadges.map(b => {
          const pct = Math.min(100, Math.round((b.cur / b.target) * 100));
          return `<div class="w-card" style="padding:10px 11px;background:${b.bg};border:1.5px solid ${b.bd}">
            <div style="font-size:13px;font-weight:900">${b.ico} ${b.name}</div>
            <div class="p-rail" style="margin:6px 0 4px;height:8px"><div class="p-fill" style="width:${pct}%;background:#F59E0B"></div></div>
            <div style="font-size:11px;font-weight:800;color:#475569">${pct}% · ${b.cur}/${b.target}${b.unit}</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <!-- iOS Grouped Tools & Settings -->
    <div class="v9-ios-group">
      <button class="v9-ios-row" data-action="v8-open-mic"><span>🎙️ 麦克风测试与环境噪声自检</span><span style="color:#64748B">检测 dB ›</span></button>
      <button class="v9-ios-row" data-action="v8-open-voice"><span>🎚️ 5 档发音语速 & 男女声偏好</span><span style="color:#64748B">${profile.default_rate || 1.0}x ›</span></button>
      <button class="v9-ios-row" data-action="v8-open-storage"><span>💾 离线语音包与存储空间管理</span><span style="color:#64748B">查看/清理 ›</span></button>
      <button class="v9-ios-row" data-action="v8-open-pron"><span>📘 ${esc(course.fullLabel)}发音核心指南</span><span style="color:#64748B">速查 ›</span></button>
    </div>

    <!-- Groq Whisper Free Speech Recognition Card -->
    <div class="w-card" style="margin-bottom:14px;background:${gq.enabled ? '#F4FEF7' : '#F8FAFC'};border:2px solid ${gq.enabled ? '#86EFAC' : '#E2E8F0'}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <strong style="font-size:15px">⚡ Groq Whisper 免费高清语音识别</strong>
        <span class="c-tag" style="background:${gq.enabled ? '#DCFCE7' : '#E2E8F0'};color:${gq.enabled ? '#166534' : '#475569'}">${gq.enabled ? '✓ 已启用 Whisper' : '浏览器内置兜底'}</span>
      </div>
      <div style="font-size:12px;color:#475569;font-weight:700;margin-bottom:8px;line-height:1.45">
        手机 Safari/Chrome 通用（MediaRecorder + 结束延迟 500ms 防吞字 + 11 语言 ISO 码 + ≥75% 容错）。免费每天 2,000 次：
        <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" style="color:#0284C7;text-decoration:underline">获取 gsk_ 密钥 ↗</a>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <input id="groq-key-input" type="${groqShowKey ? 'text' : 'password'}" class="search-in" style="margin-bottom:0;flex:1" placeholder="粘贴以 gsk_ 开头的密钥…" value="${esc(gq.apiKey)}" />
        <button class="d-btn d-btn-ghost d-btn-sm" data-action="groq-toggle-show">${groqShowKey ? '🙈' : '👁️'}</button>
      </div>
      <select id="groq-model-select" class="search-in" style="margin-bottom:8px">
        ${GROQ_MODELS.map(m => `<option value="${m.id}" ${gq.model === m.id ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}
      </select>
      <div style="display:flex;gap:8px">
        <button class="d-btn d-btn-green d-btn-sm" style="flex:2" data-action="groq-save-config">保存并启用 Whisper</button>
        ${gq.apiKey ? `<button class="d-btn d-btn-ghost d-btn-sm" style="flex:1;color:var(--duo-red)" data-action="groq-clear-key">清除</button>` : ''}
      </div>
      <div style="font-size:11px;color:#64748B;margin-top:6px">🔒 密钥仅存本机浏览器 localStorage，绝不上传至公开仓库。</div>
    </div>

    <!-- Blind Box & Cultural Collection (Preserved!) -->
    <div class="w-card" style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <strong style="font-size:15px">🎁 街头盲盒 & 巴西文化图鉴</strong>
        <button class="d-btn d-btn-gold d-btn-sm" data-action="open-box" ${items.blind_boxes > 0 ? '' : 'disabled'}>开盲盒 (${items.blind_boxes || 0})</button>
      </div>
      <div class="grid-3">
        ${collectibleCards.slice(0, 6).map(c => {
          const own = cards.collected.find(x => x.id === c.id);
          const r = rarityConfig[c.rarity];
          return `<div class="badge-tile ${own ? '' : 'locked'}" style="${own ? `background:${r.bg};border-color:${r.color}` : ''}">
            <div style="height:34px;display:flex;align-items:center;justify-content:center">${own ? (c.id === 'c_toucan' ? renderAraraPose('./assets/avatars/parrot_s1_daily.png', 34) : `<span style="font-size:24px">${c.icon}</span>`) : `<span style="font-size:24px">❓</span>`}</div>
            <div style="font-size:11.5px;font-weight:900">${own ? esc(c.name) : '未解锁'}</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <!-- 4-Modal Mastery + 3-Year Plan (Preserved!) -->
    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:8px">📊 四维掌握度 & 🗓️ 三年计划</strong>
      ${modals.map(k => {
        const info = modalLabels[k];
        const cnt = stats.modalPassed[k];
        const pct = Math.round((cnt / Math.max(stats.total, 1)) * 100);
        return `<div class="quest-row">
          <div class="quest-meta"><span>${info.icon} ${info.name}</span><span>${cnt}/${stats.total} (${pct}%)</span></div>
          <div class="p-rail"><div class="p-fill" style="width:${pct}%;background:${info.color}"></div></div>
        </div>`;
      }).join('')}
      <div style="margin-top:10px;border-top:1.5px solid #F1F5F9;padding-top:8px">
        ${threeYearPlan.map(y => `<div style="display:flex;gap:8px;align-items:center;padding:5px 0;font-size:12px">
          <span style="background:${y.color};color:#fff;font-weight:900;padding:2px 7px;border-radius:8px">Y${y.year}</span>
          <span><b>${esc(y.title)}</b>（${y.days}）</span>
        </div>`).join('')}
      </div>
    </div>

    <!-- Voice & Preferences + PWA / Backup -->
    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:8px">🔊 播报音色与偏好</strong>
      <div style="background:#E8F6FE;border-radius:12px;padding:8px 11px;font-size:12px;font-weight:700;color:#0369A1;margin-bottom:9px">
        当前音色：<b>${esc(audioStatus.voiceName)}</b>（${esc(audioStatus.voiceLang)}）
      </div>
      ${voices.length ? `<select id="voice-select" class="search-in" style="margin-bottom:8px">
        <option value="">自动优选最佳 pt-BR 音色</option>
        ${voices.map(v => `<option value="${esc(v.name)}" ${profile.preferred_voice === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}
      </select>` : ''}
      <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1.5px solid #F1F5F9">
        <div><strong>🎧 街头快语混入 (1.12x)</strong></div>
        <button class="switch ${profile.speed_challenge ? 'on' : ''}" data-action="toggle-pref" data-key="speed_challenge"></button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1.5px solid #F1F5F9">
        <div><strong>🔤 显示音标提示 (IPA)</strong></div>
        <button class="switch ${profile.show_ipa ? 'on' : ''}" data-action="toggle-pref" data-key="show_ipa"></button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0">
        <div><strong>🔔 互动音效与动效反馈</strong></div>
        <button class="switch ${profile.sound_fx ? 'on' : ''}" data-action="toggle-pref" data-key="sound_fx"></button>
      </div>
    </div>

    <div class="w-card" style="display:flex;flex-direction:column;gap:8px">
      <button class="d-btn ${isStandalone ? 'd-btn-green' : 'd-btn-gold'}" data-action="pwa-install">${isStandalone ? '✓ 已安装为桌面 / 主屏幕 App' : '📲 安装到桌面 / iOS 主屏幕（PWA）'}</button>
      <button class="d-btn d-btn-green" data-action="open-backup">📦 JSON 备份与恢复</button>
      <button class="d-btn d-btn-ghost" data-action="migrate-legacy">🔄 检查旧版 localStorage 迁移</button>
      <button class="d-btn d-btn-ghost" style="color:var(--duo-red)" data-action="reset-progress">🗑️ 重置本地进度</button>
    </div>
  `;
}

export function renderV9VictoryCard({ ses, acc, isBlitz, prevBest }) {
  const stars = acc >= 90 ? 3 : acc >= 60 ? 2 : 1;
  const wrongCnt = (ses.wrongs || []).length;
  const comboBonus = (ses.maxCombo || 0) * 2;
  const ribbonText = acc >= 95 ? 'PERFEITO! 完美过关' : acc >= 75 ? 'EXCELENTE! 干得漂亮' : 'BOM TRABALHO! 继续加油';
  const mascot = isBlitz ? './assets/avatars/parrot_party.png'
    : stars === 3 ? './assets/avatars/parrot_victory.png'
    : './assets/avatars/parrot_trophy.png';
  const starSvg = (lit, cls, sz) => `<svg class="v9-star-svg ${cls} ${lit ? '' : 'dim'}" width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M32 4L40.2 21.1L59 23.6L45.2 36.7L48.7 55.4L32 46.3L15.3 55.4L18.8 36.7L5 23.6L23.8 21.1L32 4Z" fill="url(#v9sg)" stroke="#D97706" stroke-width="3.2" stroke-linejoin="round"/>
    <defs><linearGradient id="v9sg" x1="12" y1="6" x2="52" y2="56"><stop stop-color="#FEF08A"/><stop offset="0.5" stop-color="#FACC15"/><stop offset="1" stop-color="#F59E0B"/></linearGradient></defs>
  </svg>`;

  return `
    <div class="v9-victory-card">
      <div class="v9-sunburst-bg"></div>
      <div class="v9-victory-stars">
        ${starSvg(stars >= 1, 'l', 48)}
        ${starSvg(stars >= 2, 'mid', 62)}
        ${starSvg(stars >= 3, 'r', 48)}
      </div>
      <div class="v9-ribbon-pill">${ribbonText}</div>
      <div style="position:relative;z-index:2;margin:10px 0 4px">
        ${renderAraraPose(mascot, 124, 'Arara 庆祝')}
      </div>
      <h2 style="position:relative;z-index:2;margin:2px 0 4px;font-size:24px;font-weight:900;color:#0F172A">
        ${isBlitz ? `50题冲刺：${ses.correctCount} / ${ses.queue.length} 分` : '恭喜通关！太棒啦！'}
      </h2>
      <div style="position:relative;z-index:2;font-size:12.5px;font-weight:800;color:#64748B;margin-bottom:12px">
        ${isBlitz ? `历史最高 ${prevBest}/50 · 正确率 ${acc}%` : 'Parabéns! 你的口语流利度又进了一大步！'}
      </div>
      <div class="profile-kpi-grid" style="position:relative;z-index:2;margin:0 0 10px">
        <div class="kpi-card" style="background:#EFF8FF;border-color:#BAE6FD;justify-content:center"><div><strong style="color:#0284C7">⚡ +${ses.xpEarned} XP</strong><span>经验值</span></div></div>
        <div class="kpi-card" style="background:#ECFDF5;border-color:#A7F3D0;justify-content:center"><div><strong style="color:#15803D">🎯 ${acc}%</strong><span>准确率</span></div></div>
      </div>
      <div style="position:relative;z-index:2;background:#FEF9C3;border:1.5px solid #FDE047;border-radius:14px;padding:7px 10px;font-size:12px;font-weight:900;color:#854D0E;margin-bottom:14px">
        🎁 基础 ${Math.max(0, ses.xpEarned - comboBonus)} XP · 连击加成 +${comboBonus} XP · 宝石 +10 💎 · 盲盒 +1
      </div>
      <div class="grid-2" style="position:relative;z-index:2">
        <button class="d-btn d-btn-green" data-action="close-lesson">继续前进 →</button>
        ${wrongCnt > 0 ? `<button class="d-btn d-btn-orange" data-action="v8-review-wrong">回顾错题 (${wrongCnt})</button>` : `<button class="d-btn d-btn-gold" data-action="finish-open-box">去开盲盒 🎁</button>`}
      </div>
    </div>
  `;
}

export function renderV9ChestModal({ unitNo, gems, shards, xp }) {
  return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card chest-modal" style="overflow:hidden;position:relative">
    <div class="v9-sunburst-bg" style="top:-80px"></div>
    <span class="c-tag" style="position:relative;z-index:2;background:#FFC800;color:#5C4300">🎁 BAÚ DE RECOMPENSA · 第 ${unitNo} 阶段宝箱</span>
    <div style="position:relative;z-index:2;display:flex;justify-content:center;margin:8px 0 4px">
      <img src="./assets/avatars/parrot_chest_open.png" alt="开启神秘宝箱" width="168" height="168" style="width:168px;height:168px;object-fit:contain;filter:drop-shadow(0 10px 18px rgba(180,83,9,0.22));animation:v9PeekPop 0.6s var(--ease-spring) both"/>
    </div>
    <h2 style="position:relative;z-index:2;margin:0 0 6px;font-size:23px;color:#0F172A">开启神秘黄金宝箱！</h2>
    <div style="position:relative;z-index:2;text-align:left;margin:10px 0 12px">
      <div class="reward-row-card" style="--rw-bg:#E8F6FE;--rw-bd:#93D5FB;--rw-col:#1CB0F6">
        <span class="rarity-tag">宝石</span>
        <strong>💎 +${gems} 钻石</strong><small style="color:#0369A1;font-weight:700">可兑换守护卡/盲盒</small>
      </div>
      <div class="reward-row-card" style="--rw-bg:#FFF4E3;--rw-bd:#F7D49A;--rw-col:#FF9600">
        <span class="rarity-tag">词魂</span>
        <strong>✨ +${shards} 词魂</strong><small style="color:#8C4F16;font-weight:700">回炉兑换护盾/红心</small>
      </div>
      <div class="reward-row-card" style="--rw-bg:#EDF9E7;--rw-bd:#B5E6A0;--rw-col:#58CC02">
        <span class="rarity-tag">经验</span>
        <strong>⚡ +${xp} XP</strong><small style="color:#166534;font-weight:700">直推探索等级升级</small>
      </div>
    </div>
    <button class="d-btn d-btn-gold" style="position:relative;z-index:2;width:100%" data-action="close-modal">开心收下奖励！🙌</button>
  </div></div>`;
}
