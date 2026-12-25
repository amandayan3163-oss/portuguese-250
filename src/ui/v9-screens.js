/**
 * Arara V9.0 — 91 页参考 1:1 复刻级主屏幕视图层
 * 全面重塑顶栏、10 阶段主题蛇形地图（11 语言全覆盖）、去重分组游戏大厅、
 * 错题本 2.0 回炉、白底双气泡角色通话与 iOS 分组个人中心，零内容丢失。
 */
import { renderCharacter } from './mascots.js';
import { POLYGLOT_SCENES, COURSE_NAV_LIST, FLAGS_SVG } from '../../data/courses/registry.js';
import { getGroqConfig, GROQ_MODELS, canUseMediaRecorder, toIso6391 } from '../engine/groq-whisper.js';
import { renderClickableWords, renderV8StreakChainCard } from './v8-views.js';
import { CALL_EPISODE_META } from '../../data/calls/call-300-engine.js';
import { COUNTRY_HERO_META, renderCountryHeroMedia } from './country-heroes.js';
import { renderErrorReviewCard } from '../engine/error-review.js';
import { getVideoSceneVisual } from './video-lesson.js';
import { renderProfileAuthCard } from './auth-view.js';
import { renderKineticBar } from './progress-fx.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const V9_TEN_STAGES = [
  { n: 1, tier: 'T1', short: '日常', title: '第 1 阶段：日常对话与高频表达', sub: '日常入门', cta: '开始测验 ⚡', col: '#58CC02', deep: '#46A302', ring: 'rgba(88,204,2,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #ECFDF5 0%, #FFFFFF 68%)', xp: 15, propL: './assets/props/prop_palm.png', propR: './assets/props/prop_palm.png', chest: '限时宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '日常终点测试', mascotImg: './assets/avatars/parrot_s1_daily.png', mascotName: '活力 Arara', buddy: 'speaker', cheer: 'Bora lá! 每天 5 句轻松开口！', sceneIdxs: [0, 1, 2, 3], enSubs: ['Greetings', 'Intro', 'Café', 'Dining'] },
  { n: 2, tier: 'T1', short: '美食', title: '第 2 阶段：美食点餐与集市采买', sub: '美食文化', cta: '开始点单 🍽️', col: '#FF9600', deep: '#DB7E00', ring: 'rgba(255,150,0,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #FFF7ED 0%, #FFFFFF 68%)', xp: 18, propL: './assets/props/prop_croissant.png', propR: './assets/props/prop_bistro.png', chest: '美食宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '美食终点测验', mascotImg: './assets/avatars/parrot_s2_chef.png', mascotName: '主厨 Arara', buddy: 'megaphone', cheer: 'Que delícia! 点杯拿铁配牛角包吧！', sceneIdxs: [4, 5, 6, 7], enSubs: ['Delivery', 'Market', 'Shopping', 'Time'] },
  { n: 3, tier: 'T2', short: '出行', title: '第 3 阶段：城市出行与交通路线', sub: '出行指南', cta: '去乘车 🚇', col: '#1CB0F6', deep: '#1899D6', ring: 'rgba(28,176,246,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #F0F9FF 0%, #FFFFFF 68%)', xp: 20, propL: './assets/props/prop_bus.png', propR: './assets/props/prop_car_red.png', chest: '交通宝箱', chestImg: './assets/avatars/parrot_chest_blue.png', end: '出行终点测验', mascotImg: './assets/avatars/parrot_s3_travel.png', mascotName: '领航 Arara', buddy: 'speaker', cheer: 'Boa viagem! 戴上护目镜出发探索！', sceneIdxs: [8, 9, 10, 11], enSubs: ['Weather', 'Directions', 'Transit', 'Airport'] },
  { n: 4, tier: 'T2', short: '度假', title: '第 4 阶段：酒店入住与海滩度假', sub: '度假休闲', cta: '去冲浪 🏄', col: '#10B981', deep: '#059669', ring: 'rgba(16,185,129,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #ECFDF5 0%, #FFFFFF 68%)', xp: 22, propL: './assets/props/prop_palm.png', propR: './assets/props/prop_beach.png', chest: '海滩宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '度假终点测验', mascotImg: './assets/avatars/parrot_s4_surf.png', mascotName: '冲浪 Arara', buddy: 'party', cheer: 'Tudo joia! 戴上墨镜去里约海滩！', sceneIdxs: [12, 30, 31, 38], enSubs: ['Hotel', 'Beach', 'Cooking', 'Photos'] },
  { n: 5, tier: 'T2', short: '居家', title: '第 5 阶段：购物集市与居家生活', sub: '日常生活', cta: '去购物 🛍️', col: '#EC4899', deep: '#DB2777', ring: 'rgba(236,72,153,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #FDF2F8 0%, #FFFFFF 68%)', xp: 25, propL: './assets/props/prop_stall.png', propR: './assets/props/prop_chili.png', chest: '购物宝箱', chestImg: './assets/avatars/parrot_chest_purple.png', end: '居家终点测验', mascotImg: './assets/avatars/parrot_s5_shop.png', mascotName: '逛街 Arara', buddy: 'megaphone', cheer: 'Mãos à obra! 采购居家全搞定！', sceneIdxs: [13, 14, 27, 28], enSubs: ['Home', 'Repair', 'Laundry', 'Moving'] },
  { n: 6, tier: 'T3', short: '娱乐', title: '第 6 阶段：社交聚会与桑巴音乐', sub: '文化艺术', cta: '去跳舞 💃', col: '#0284C7', deep: '#0369A1', ring: 'rgba(2,132,199,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #F0F9FF 0%, #FFFFFF 68%)', xp: 28, propL: './assets/props/prop_tambourine.png', propR: './assets/props/prop_guitar.png', chest: '音乐宝箱', chestImg: './assets/avatars/parrot_chest_blue.png', end: '音乐终点测验', mascotImg: './assets/avatars/parrot_s6_samba.png', mascotName: '桑巴 Arara', buddy: 'party', cheer: 'Viva o samba! 跟着节拍嗨起来！', sceneIdxs: [21, 22, 23, 37], enSubs: ['Emotion', 'Social', 'Music', 'Party'] },
  { n: 7, tier: 'T3', short: '职场', title: '第 7 阶段：工作职场与商务交流', sub: '职场商务', cta: '入职场 💼', col: '#2563EB', deep: '#1D4ED8', ring: 'rgba(37,99,235,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #EFF6FF 0%, #FFFFFF 68%)', xp: 30, propL: './assets/props/prop_notebook.png', propR: './assets/props/prop_laptop.png', chest: '职场宝箱', chestImg: './assets/avatars/parrot_chest_blue.png', end: '职场终点测验', mascotImg: './assets/avatars/parrot_s7_biz.png', mascotName: '精英 Arara', buddy: 'teacher', cheer: 'Sucesso total! 职场会议自信发言！', sceneIdxs: [19, 20, 32, 33], enSubs: ['Phone', 'Work', 'Tech', 'Study'] },
  { n: 8, tier: 'T3', short: '健康', title: '第 8 阶段：医疗健康与应急求助', sub: '健康生活', cta: '看医生 🏥', col: '#059669', deep: '#047857', ring: 'rgba(5,150,105,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #ECFDF5 0%, #FFFFFF 68%)', xp: 32, propL: './assets/props/prop_firstaid.png', propR: './assets/props/prop_pills.png', chest: '健康宝箱', chestImg: './assets/avatars/parrot_chest_med.png', end: '健康终点测验', mascotImg: './assets/avatars/parrot_s8_doctor.png', mascotName: '医师 Arara', buddy: 'speaker', cheer: 'Saúde em primeiro lugar! 应急不慌张！', sceneIdxs: [16, 24, 25, 35], enSubs: ['Health', 'Gym', 'Pets', 'Emergency'] },
  { n: 9, tier: 'T4', short: '定居', title: '第 9 阶段：租房定居与银行开户', sub: '定居生活', cta: '看房子 🔑', col: '#65A30D', deep: '#4D7C0F', ring: 'rgba(101,163,13,0.34)', ambient: 'radial-gradient(circle at 50% 0%, #F7FEE7 0%, #FFFFFF 68%)', xp: 35, propL: './assets/props/prop_keys.png', propR: './assets/props/prop_building.png', chest: '定居宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '定居终点测验', mascotImg: './assets/avatars/parrot_s9_home.png', mascotName: '定居 Arara', buddy: 'megaphone', cheer: 'Tudo certo! 租房开户一把罩！', sceneIdxs: [15, 17, 29, 36], enSubs: ['Bank', 'Booking', 'Driving', 'Rights'] },
  { n: 10, tier: 'T4', short: '毕业', title: '第 10 阶段：文化深度游与终极通关', sub: '终极通关', cta: '毕业测试 🎓', col: '#F59E0B', deep: '#D97706', ring: 'rgba(245,158,11,0.38)', ambient: 'radial-gradient(circle at 50% 0%, #FFFBEB 0%, #FFFFFF 68%)', xp: 40, propL: './assets/props/prop_palm.png', propR: './assets/props/prop_trophy.png', chest: '毕业宝箱', chestImg: './assets/avatars/parrot_chest_gold.png', end: '终极毕业测试', mascotImg: './assets/avatars/parrot_s10_grad.png', mascotName: '学士 Arara', buddy: 'trophy', cheer: 'Parabéns! 距离流利毕业一步之遥！', sceneIdxs: [18, 26, 34, 39], enSubs: ['Family', 'Beauty', 'Kids', 'Culture'] }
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

export const V11_THREE_YEAR_MONTHS = (() => {
  const defs = [
    // Year 1 (365 课 · Day 1–365 · 生存与日常流利)
    { y: 1, m: 1,  st: 0, short: '破冰问候', title: '日常破冰与高频口语', days: 30, scenes: [0, 1, 2, 3, 7, 8] },
    { y: 1, m: 2,  st: 1, short: '咖啡美食', title: '咖啡早点与餐厅点单', days: 30, scenes: [2, 3, 4, 5, 31, 2] },
    { y: 1, m: 3,  st: 4, short: '外卖集市', title: '外卖快递与超市采买', days: 30, scenes: [4, 5, 6, 31, 2, 3] },
    { y: 1, m: 4,  st: 4, short: '购物时间', title: '购物砍价与数字时间', days: 30, scenes: [6, 7, 5, 15, 0, 1] },
    { y: 1, m: 5,  st: 2, short: '城市出行', title: '天气问路与公交地铁', days: 30, scenes: [8, 9, 10, 29, 7, 11] },
    { y: 1, m: 6,  st: 2, short: '机场酒店', title: '机场登机与酒店入住', days: 30, scenes: [11, 12, 9, 10, 38, 17] },
    { y: 1, m: 7,  st: 3, short: '海滩度假', title: '海滩度假与旅行拍照', days: 30, scenes: [30, 38, 12, 8, 31, 22] },
    { y: 1, m: 8,  st: 8, short: '租房维修', title: '租房看房与家居维修', days: 30, scenes: [13, 14, 27, 28, 15, 17] },
    { y: 1, m: 9,  st: 1, short: '家庭烘焙', title: '家庭日常与做饭烘焙', days: 30, scenes: [18, 31, 5, 13, 25, 34] },
    { y: 1, m: 10, st: 7, short: '看病应急', title: '医疗药店与应急求助', days: 30, scenes: [16, 35, 17, 24, 18, 19] },
    { y: 1, m: 11, st: 6, short: '银行电话', title: '银行支付与电话沟通', days: 30, scenes: [15, 19, 17, 32, 36, 20] },
    { y: 1, m: 12, st: 9, short: '一年总考', title: '第 1 年全场景综合闯关', days: 35, scenes: [0, 2, 6, 10, 13, 16, 39] },
    // Year 2 (365 课 · Day 366–730 · 职场社交与地道进阶)
    { y: 2, m: 13, st: 5, short: '情绪闲聊', title: '情绪态度与朋友聚会', days: 30, scenes: [21, 22, 37, 0, 1, 23] },
    { y: 2, m: 14, st: 5, short: '桑巴音乐', title: '兴趣音乐与派对文化', days: 30, scenes: [23, 37, 39, 22, 21, 38] },
    { y: 2, m: 15, st: 6, short: '职场会议', title: '职场会议与项目推进', days: 30, scenes: [20, 19, 32, 33, 17, 15] },
    { y: 2, m: 16, st: 6, short: '求职商务', title: '面试求职与商务邮件', days: 30, scenes: [1, 20, 33, 19, 32, 36] },
    { y: 2, m: 17, st: 3, short: '健身户外', title: '健身运动与活力生活', days: 30, scenes: [24, 30, 8, 16, 25, 38] },
    { y: 2, m: 18, st: 4, short: '宠物美容', title: '宠物照料与理发美容', days: 30, scenes: [25, 26, 17, 6, 18, 22] },
    { y: 2, m: 19, st: 8, short: '家政搬家', title: '洗衣家政与搬家寄件', days: 30, scenes: [27, 28, 13, 14, 4, 17] },
    { y: 2, m: 20, st: 2, short: '自驾开车', title: '开车加油与城际自驾', days: 30, scenes: [29, 9, 10, 8, 35, 38] },
    { y: 2, m: 21, st: 0, short: '预约办事', title: '公共办事与机构预约', days: 30, scenes: [17, 15, 19, 36, 13, 16] },
    { y: 2, m: 22, st: 6, short: '数码网络', title: '手机网络与数码排障', days: 30, scenes: [32, 14, 20, 36, 19, 33] },
    { y: 2, m: 23, st: 9, short: '校园育儿', title: '学校学习与亲子育儿', days: 30, scenes: [33, 34, 18, 21, 23, 37] },
    { y: 2, m: 24, st: 9, short: '二年大考', title: '第 2 年职场社交总复盘', days: 35, scenes: [20, 21, 22, 24, 28, 32, 33] },
    // Year 3 (365 课 · Day 731–1095 · 定居维权与母语精通)
    { y: 3, m: 25, st: 8, short: '长居定居', title: '租房合同与社区安家', days: 30, scenes: [13, 14, 15, 17, 28, 18] },
    { y: 3, m: 26, st: 8, short: '银行理财', title: '银行开户与日常理财', days: 30, scenes: [15, 36, 17, 20, 19, 6] },
    { y: 3, m: 27, st: 7, short: '售后维权', title: '消费维权与高效协商', days: 30, scenes: [36, 4, 6, 19, 15, 17] },
    { y: 3, m: 28, st: 7, short: '深度就医', title: '深度看诊与健康管理', days: 30, scenes: [16, 24, 35, 17, 18, 25] },
    { y: 3, m: 29, st: 7, short: '应急应变', title: '突发状况与冷静求助', days: 30, scenes: [35, 16, 19, 29, 11, 36] },
    { y: 3, m: 30, st: 1, short: '美食文化', title: '地方菜系与饮食文化', days: 30, scenes: [3, 31, 2, 5, 22, 39] },
    { y: 3, m: 31, st: 5, short: '派对礼仪', title: '生日派对与深度社交', days: 30, scenes: [37, 22, 21, 23, 38, 39] },
    { y: 3, m: 32, st: 9, short: '历史节日', title: '节日传统与历史人文', days: 30, scenes: [39, 38, 23, 33, 30, 37] },
    { y: 3, m: 33, st: 2, short: '快语盲听', title: '街头连读与高速听辨', days: 30, scenes: [10, 11, 19, 22, 0, 39] },
    { y: 3, m: 34, st: 6, short: '观点辩论', title: '复杂观点与社会议题', days: 30, scenes: [20, 21, 33, 36, 39, 32] },
    { y: 3, m: 35, st: 3, short: '深度沉浸', title: '跨文化全场景实战演练', days: 30, scenes: [30, 38, 39, 22, 3, 12] },
    { y: 3, m: 36, st: 9, short: '三年毕业', title: '1,095 天母语级毕业盛典', days: 35, scenes: [0, 3, 11, 15, 20, 35, 39] }
  ];
  let cursor = 1;
  return defs.map((d, idx) => {
    const startDay = cursor;
    cursor += d.days;
    return { ...d, idx, startDay, endDay: cursor - 1 };
  });
})();

export function renderV9TopBar({ course, profile, isStandalone }) {
  const lv = Math.floor((profile.xp || 0) / 100) + 1;
  return `
    <header class="v9-topbar">
      <div class="v9-topbar-inner">
        <div style="display:flex;align-items:center;gap:8px;min-width:0">
          ${renderAraraPose('./assets/avatars/parrot_s1_daily.png', 34, 'Arara')}
          <div class="v9-brand-mini" style="display:flex">
            <strong>Arara · ${esc(course.fullLabel)}</strong>
            <small>${course.totalCount.toLocaleString()} 句 · 3年 1,095 节微课</small>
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
      <!-- 置顶 11 门全球语言切换栏（位于六大功能板块之上，一键秒切！） -->
      <nav class="v11-lang-ribbon" aria-label="11 门全球语言置顶切换">
        ${COURSE_NAV_LIST.map(o => `
          <button class="v11-lang-chip ${course.id === o.id ? 'active' : ''}" data-action="switch-course" data-lang="${o.id}" title="${o.full}">
            ${FLAGS_SVG[o.id] || ''}
            <span>${o.short}</span>
          </button>
        `).join('')}
        <button class="v11-lang-chip hub" data-action="open-add-course" title="查看 11 门语言 228,133 句总览">🌐 22.8万句总览</button>
      </nav>
    </header>
  `;
}

export function renderV9StageMap({ course, year, monthIdx, expandMonth, profile, courseStars, courseChests, citDone, citTotal }) {
  const curYear = [1, 2, 3].includes(year) ? year : 1;
  const yearMonths = V11_THREE_YEAR_MONTHS.filter(x => x.y === curYear);
  const mObj = V11_THREE_YEAR_MONTHS[monthIdx] && V11_THREE_YEAR_MONTHS[monthIdx].y === curYear
    ? V11_THREE_YEAR_MONTHS[monthIdx]
    : yearMonths[0];
  const st = V9_TEN_STAGES[mObj.st] || V9_TEN_STAGES[0];
  const isBr = course.id === 'pt-BR';
  const starsMap = isBr ? (profile.node_stars || {}) : (courseStars[course.id] || {});
  const chestsMap = isBr ? (profile.unit_chests || {}) : (courseChests[course.id] || {});

  const dayKey = (d) => isBr ? `D${d}` : `${course.id}_D${d}`;
  const totalDone3Y = Object.keys(starsMap).filter(k => (isBr ? /^D\d+$/.test(k) : k.startsWith(`${course.id}_D`)) && starsMap[k] >= 1).length;

  // Build all 30–35 visual micro-lessons for this month, grouped into Weekly Units of 5 lessons!
  const daySpecs = [
    { icon: '★',  tag: '精学微课', en: 'Core' },
    { icon: '🎧', tag: '磨耳听辨', en: 'Listen' },
    { icon: '📖', tag: '场景句读', en: 'Read' },
    { icon: '📞', tag: '实战对话', en: 'Speak' },
    { icon: '🏆', tag: '周考闯关', en: 'Review' }
  ];

  const allDays = [];
  let firstCurrentSet = false;
  for (let i = 0; i < mObj.days; i++) {
    const dayNo = mObj.startDay + i;
    const wkIdx = Math.floor(i / 5);
    const posInWk = i % 5;
    const scIdx = mObj.scenes[wkIdx % mObj.scenes.length];
    const sc = POLYGLOT_SCENES[scIdx] || POLYGLOT_SCENES[0];
    const key = dayKey(dayNo);
    const stars = Math.min(3, starsMap[key] || 0);
    const isDone = stars >= 3;
    let stateKind = 'pending';
    if (isDone) stateKind = 'done';
    else if (!firstCurrentSet) { stateKind = 'current'; firstCurrentSet = true; }
    else if (stars >= 1) { stateKind = 'current'; }
    allDays.push({
      dayNo, wkIdx, posInWk, scIdx, sc, key, stars, stateKind,
      spec: daySpecs[posInWk],
      xp: st.xp + (posInWk === 4 ? 10 : 0)
    });
  }

  const monthDoneCnt = allDays.filter(d => d.stars >= 1).length;
  const totalWeeks = Math.ceil(allDays.length / 5);
  const visibleWeeks = expandMonth ? totalWeeks : Math.min(3, totalWeeks); // Default 3 full weeks = 15 visual nodes!
  const currentDayObj = allDays.find(d => d.stateKind === 'current') || allDays[0];

  const makeLaunchAttrs = (d) =>
    `data-action="v11-open-day" data-lang="${course.id}" data-day="${d.dayNo}" data-scidx="${d.scIdx}" data-key="${d.key}" data-month="${mObj.idx}"`;

  const connectorSvg = (flip, lit, col) => {
    const pathD = flip ? 'M134 4 C122 26, 46 14, 34 36' : 'M34 4 C46 26, 122 14, 134 36';
    return `
      <svg class="v9-road-connector" viewBox="0 0 168 40" fill="none" aria-hidden="true">
        <path d="${pathD}" stroke="rgba(15,23,42,0.06)" stroke-width="10" stroke-linecap="round"/>
        <path d="${pathD}" class="${lit ? 'v9-road-dash-anim' : ''}" stroke="${lit ? col : '#D5DEE8'}" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
      </svg>`;
  };

  const SCENE_VISUAL_MAP = {
    greet:    { mascotImg: './assets/avatars/parrot_s1_daily.png',     mascotName: '活力 Arara',   coStarImg: './assets/avatars/parrot_victory.png',     coStarName: '欢呼 Arara', propR: './assets/props/prop_palm.png',          propL: './assets/props/prop_girls.png',         chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: 'Bora lá! 先学会自然打招呼，开口第一步！' },
    intro:    { mascotImg: './assets/avatars/parrot_megaphone.png',    mascotName: '介绍官 Arara', coStarImg: './assets/avatars/parrot_point.png',       coStarName: '向导 Arara', propR: './assets/props/prop_notebook.png',      propL: './assets/props/prop_lucas.png',         chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '很高兴认识你！自信介绍自己吧！' },
    cafe:     { mascotImg: './assets/avatars/parrot_barista_hd.png',   mascotName: '咖啡师 Arara', coStarImg: './assets/avatars/parrot_honey.png',       coStarName: '甜点 Arara', propR: './assets/props/prop_cafe.png',          propL: './assets/props/prop_croissant.png',     chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '早安！来一杯香醇拿铁配热牛角包吧！' },
    dining:   { mascotImg: './assets/avatars/parrot_s2_chef.png',      mascotName: '主厨 Arara',   coStarImg: './assets/avatars/parrot_speaker.png',     coStarName: '点餐 Arara', propR: './assets/props/prop_bistro.png',        propL: './assets/props/prop_suco.png',          chestImg: './assets/avatars/parrot_chest_purple.png', cheer: 'Que delícia! 学会地道点餐与结账！' },
    delivery: { mascotImg: './assets/avatars/parrot_rider_hd.png',     mascotName: '骑手 Arara',   coStarImg: './assets/avatars/parrot_flash_hd.png',    coStarName: '极速 Arara', propR: './assets/props/prop_bills_receipt.png', propL: './assets/props/prop_pao.png',           chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '外卖马上送到！轻松应对门卫与地址沟通！' },
    market:   { mascotImg: './assets/avatars/parrot_s5_shop.png',      mascotName: '采买 Arara',   coStarImg: './assets/avatars/parrot_cash.png',        coStarName: '收银 Arara', propR: './assets/props/prop_stall.png',         propL: './assets/props/prop_leite.png',         chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '超市集市新鲜采买，问价砍价超实用！' },
    shop:     { mascotImg: './assets/avatars/parrot_diamond.png',      mascotName: '逛街 Arara',   coStarImg: './assets/avatars/parrot_wand.png',        coStarName: '搭配 Arara', propR: './assets/props/prop_chili.png',         propL: './assets/props/prop_gold_key.png',      chestImg: './assets/avatars/parrot_chest_purple.png', cheer: '尺码、折扣、刷卡退换一把罩！' },
    time:     { mascotImg: './assets/avatars/parrot_flash_hd.png',     mascotName: '守时 Arara',   coStarImg: './assets/avatars/parrot_teacher.png',     coStarName: '规划 Arara', propR: './assets/props/prop_livro.png',         propL: './assets/props/prop_cha.png',           chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '几点见面？学会数字时间不再迟到！' },
    weather:  { mascotImg: './assets/avatars/parrot_s4_surf.png',      mascotName: '气象 Arara',   coStarImg: './assets/avatars/parrot_champ_leap.png',  coStarName: '晴空 Arara', propR: './assets/props/prop_beach.png',         propL: './assets/props/prop_agua.png',          chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '晴天海风还是阵雨？聊天气最易破冰！' },
    dir:      { mascotImg: './assets/avatars/parrot_point.png',        mascotName: '指路 Arara',   coStarImg: './assets/avatars/parrot_s3_travel.png',   coStarName: '探索 Arara', propR: './assets/props/prop_bus.png',           propL: './assets/props/prop_ana.png',           chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '直走右转！问路指路出门不迷路！' },
    transit:  { mascotImg: './assets/avatars/parrot_s3_travel.png',    mascotName: '领航 Arara',   coStarImg: './assets/avatars/parrot_headphones.png',  coStarName: '通勤 Arara', propR: './assets/props/prop_car_red.png',       propL: './assets/props/prop_bus.png',           chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '地铁公交快速换乘，出行超顺畅！' },
    airport:  { mascotImg: './assets/avatars/parrot_champ_leap.png',   mascotName: '机长 Arara',   coStarImg: './assets/avatars/parrot_megaphone.png',   coStarName: '播报 Arara', propR: './assets/props/prop_building.png',      propL: './assets/props/prop_gold_key.png',      chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '值机托运登机口，机场通关全搞定！' },
    hotel:    { mascotImg: './assets/avatars/parrot_diamond.png',      mascotName: '礼宾 Arara',   coStarImg: './assets/avatars/parrot_s9_home.png',     coStarName: '客房 Arara', propR: './assets/props/prop_keys.png',          propL: './assets/props/prop_cha.png',           chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '入住退房、要毛巾问 Wi-Fi 轻松说！' },
    home:     { mascotImg: './assets/avatars/parrot_s9_home.png',      mascotName: '定居 Arara',   coStarImg: './assets/avatars/parrot_honey.png',       coStarName: '安家 Arara', propR: './assets/props/prop_houses.png',        propL: './assets/props/prop_keys.png',          chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '看房租房签合同，拿下理想小家！' },
    repair:   { mascotImg: './assets/avatars/parrot_boss_robot.png',   mascotName: '管家 Arara',   coStarImg: './assets/avatars/parrot_point.png',       coStarName: '检修 Arara', propR: './assets/props/prop_gold_key.png',      propL: './assets/props/prop_building.png',      chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '热水器、门锁、宽带报修清晰表达！' },
    bank:     { mascotImg: './assets/avatars/parrot_cash.png',         mascotName: '金融 Arara',   coStarImg: './assets/avatars/parrot_scale.png',       coStarName: '账务 Arara', propR: './assets/props/prop_bills_receipt.png', propL: './assets/props/prop_laptop.png',        chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '开户转账、限额与账单核对一把罩！' },
    health:   { mascotImg: './assets/avatars/parrot_s8_doctor.png',    mascotName: '医师 Arara',   coStarImg: './assets/avatars/parrot_bubbles.png',     coStarName: '护理 Arara', propR: './assets/props/prop_firstaid.png',      propL: './assets/props/prop_pills.png',         chestImg: './assets/avatars/parrot_chest_med.png',    cheer: '健康第一！看诊买药把症状说清楚！' },
    appt:     { mascotImg: './assets/avatars/parrot_s7_biz.png',       mascotName: '专员 Arara',   coStarImg: './assets/avatars/parrot_teacher.png',     coStarName: '秘书 Arara', propR: './assets/props/prop_notebook.png',      propL: './assets/props/prop_building.png',      chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '预约改期、提交材料办事超高效！' },
    family:   { mascotImg: './assets/avatars/parrot_honey.png',        mascotName: '暖家 Arara',   coStarImg: './assets/avatars/parrot_s1_daily.png',    coStarName: '陪伴 Arara', propR: './assets/props/prop_houses.png',        propL: './assets/props/prop_ana.png',           chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '家庭日常温馨对话，表达关心更自然！' },
    phone:    { mascotImg: './assets/avatars/parrot_headphones.png',   mascotName: '接线 Arara',   coStarImg: './assets/avatars/parrot_speaker.png',     coStarName: '传声 Arara', propR: './assets/props/prop_laptop.png',        propL: './assets/props/prop_lucas.png',         chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '打电话不怕听不清！学会请对方慢一点！' },
    work:     { mascotImg: './assets/avatars/parrot_s7_biz.png',       mascotName: '精英 Arara',   coStarImg: './assets/avatars/parrot_trophy.png',      coStarName: '主管 Arara', propR: './assets/props/prop_laptop.png',        propL: './assets/props/prop_notebook.png',      chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '职场会议自信发言，对齐排期很专业！' },
    emo:      { mascotImg: './assets/avatars/parrot_victory.png',      mascotName: '暖心 Arara',   coStarImg: './assets/avatars/parrot_wand.png',        coStarName: '共情 Arara', propR: './assets/props/prop_girls.png',         propL: './assets/props/prop_suco.png',          chestImg: './assets/avatars/parrot_chest_purple.png', cheer: '表达开心、安慰与感谢，交流更有温度！' },
    social:   { mascotImg: './assets/avatars/parrot_party.png',        mascotName: '派对 Arara',   coStarImg: './assets/avatars/parrot_s6_samba.png',    coStarName: '热场 Arara', propR: './assets/props/prop_tambourine.png',    propL: './assets/props/prop_bistro.png',        chestImg: './assets/avatars/parrot_chest_purple.png', cheer: '周五聚会烤肉碰面，轻松聊成老友！' },
    hobby:    { mascotImg: './assets/avatars/parrot_s6_samba.png',     mascotName: '乐迷 Arara',   coStarImg: './assets/avatars/parrot_headphones.png',  coStarName: '听歌 Arara', propR: './assets/props/prop_guitar.png',        propL: './assets/props/prop_livro.png',         chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '聊聊音乐、电影与爱好，话题停不下来！' },
    gym:      { mascotImg: './assets/avatars/parrot_fighter.png',      mascotName: '健身 Arara',   coStarImg: './assets/avatars/parrot_champ_leap.png',  coStarName: '私教 Arara', propR: './assets/props/prop_agua.png',          propL: './assets/props/prop_trophy.png',        chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '动起来！私教课程与健身计划轻松说！' },
    pet:      { mascotImg: './assets/avatars/parrot_bubbles.png',      mascotName: '萌宠 Arara',   coStarImg: './assets/avatars/parrot_s1_daily.png',    coStarName: '遛宠 Arara', propR: './assets/props/prop_palm.png',          propL: './assets/props/prop_pao.png',           chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '照顾毛孩子日常，预约洗澡疫苗不慌张！' },
    beauty:   { mascotImg: './assets/avatars/parrot_wand.png',         mascotName: '造型 Arara',   coStarImg: './assets/avatars/parrot_diamond.png',     coStarName: '美妆 Arara', propR: './assets/props/prop_ana.png',           propL: './assets/props/prop_cha.png',           chestImg: './assets/avatars/parrot_chest_purple.png', cheer: '沟通发型长度与护理，清爽出门！' },
    laundry:  { mascotImg: './assets/avatars/parrot_bubbles.png',      mascotName: '家政 Arara',   coStarImg: './assets/avatars/parrot_s5_shop.png',     coStarName: '洁净 Arara', propR: './assets/props/prop_leite.png',         propL: './assets/props/prop_houses.png',        chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '干洗熨烫、去渍取衣沟通清晰！' },
    moving:   { mascotImg: './assets/avatars/parrot_rider_hd.png',     mascotName: '搬家 Arara',   coStarImg: './assets/avatars/parrot_s9_home.png',     coStarName: '收纳 Arara', propR: './assets/props/prop_car_red.png',       propL: './assets/props/prop_keys.png',          chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '打包寄件与搬家预约一条龙！' },
    car:      { mascotImg: './assets/avatars/parrot_driver_hd.png',    mascotName: '司机 Arara',   coStarImg: './assets/avatars/parrot_point.png',       coStarName: '导航 Arara', propR: './assets/props/prop_car_red.png',       propL: './assets/props/prop_bus.png',           chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '加油、停车、保养自驾一路畅通！' },
    beach:    { mascotImg: './assets/avatars/parrot_s4_surf.png',      mascotName: '冲浪 Arara',   coStarImg: './assets/avatars/parrot_party.png',       coStarName: '度假 Arara', propR: './assets/props/prop_beach.png',         propL: './assets/props/prop_suco.png',          chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '阳光沙滩椰子水，享受度假时光！' },
    cook:     { mascotImg: './assets/avatars/parrot_s2_chef.png',      mascotName: '烘焙 Arara',   coStarImg: './assets/avatars/parrot_honey.png',       coStarName: '大厨 Arara', propR: './assets/props/prop_pao.png',           propL: './assets/props/prop_chili.png',         chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '下厨烘焙聊食谱，地道食材都会说！' },
    tech:     { mascotImg: './assets/avatars/parrot_duel_boss_hd.png', mascotName: '数码 Arara',   coStarImg: './assets/avatars/parrot_flash_hd.png',    coStarName: '极客 Arara', propR: './assets/props/prop_laptop.png',        propL: './assets/props/prop_vs_emblem.png',     chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '办流量卡、连热点、手机设置秒懂！' },
    school:   { mascotImg: './assets/avatars/parrot_s10_grad.png',     mascotName: '学霸 Arara',   coStarImg: './assets/avatars/parrot_teacher.png',     coStarName: '导师 Arara', propR: './assets/props/prop_livro.png',         propL: './assets/props/prop_notebook.png',      chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '课堂笔记、考试复习稳稳进步！' },
    kids:     { mascotImg: './assets/avatars/parrot_teacher.png',      mascotName: '育儿 Arara',   coStarImg: './assets/avatars/parrot_victory.png',     coStarName: '故事 Arara', propR: './assets/props/prop_lucas.png',         propL: './assets/props/prop_leite.png',         chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '亲子互动、接送请假用语超暖心！' },
    emerg:    { mascotImg: './assets/avatars/parrot_s8_doctor.png',    mascotName: '救援 Arara',   coStarImg: './assets/avatars/parrot_megaphone.png',   coStarName: '守护 Arara', propR: './assets/props/prop_firstaid.png',      propL: './assets/props/prop_pills.png',         chestImg: './assets/avatars/parrot_chest_med.png',    cheer: '关键时刻冷静求助，安全第一！' },
    comp:     { mascotImg: './assets/avatars/parrot_scale.png',        mascotName: '维权 Arara',   coStarImg: './assets/avatars/parrot_s7_biz.png',      coStarName: '法务 Arara', propR: './assets/props/prop_bills_receipt.png', propL: './assets/props/prop_vs_emblem.png',     chestImg: './assets/avatars/parrot_chest_blue.png',   cheer: '退款、理赔、售后沟通有理有据！' },
    party:    { mascotImg: './assets/avatars/parrot_party.png',        mascotName: '庆典 Arara',   coStarImg: './assets/avatars/parrot_trophy.png',      coStarName: '主持 Arara', propR: './assets/props/prop_tambourine.png',    propL: './assets/props/prop_croissant.png',     chestImg: './assets/avatars/parrot_chest_purple.png', cheer: '举杯祝福，生日派对气氛拉满！' },
    photo:    { mascotImg: './assets/avatars/parrot_champ_leap.png',   mascotName: '旅拍 Arara',   coStarImg: './assets/avatars/parrot_s4_surf.png',     coStarName: '打卡 Arara', propR: './assets/props/prop_palm.png',          propL: './assets/props/prop_girls.png',         chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '微笑定格！请人帮忙拍照超自然！' },
    culture:  { mascotImg: './assets/avatars/parrot_s6_samba.png',     mascotName: '文化 Arara',   coStarImg: './assets/avatars/parrot_s10_grad.png',    coStarName: '人文 Arara', propR: './assets/props/prop_guitar.png',        propL: './assets/props/prop_trophy.png',        chestImg: './assets/avatars/parrot_chest_gold.png',   cheer: '深入当地节日与风情，地道表达精通！' }
  };

  // 全月零重复池（32 套 384x384 高清无底色立绘 + 31 套 256x256 透明道具），确保同月任意周之间绝不撞图！
  const HD_PARROT_POOL = [
    './assets/avatars/parrot_s1_daily.png', './assets/avatars/parrot_barista_hd.png', './assets/avatars/parrot_driver_hd.png',
    './assets/avatars/parrot_rider_hd.png', './assets/avatars/parrot_s2_chef.png', './assets/avatars/parrot_s3_travel.png',
    './assets/avatars/parrot_s4_surf.png', './assets/avatars/parrot_s5_shop.png', './assets/avatars/parrot_s6_samba.png',
    './assets/avatars/parrot_s7_biz.png', './assets/avatars/parrot_s8_doctor.png', './assets/avatars/parrot_s9_home.png',
    './assets/avatars/parrot_s10_grad.png', './assets/avatars/parrot_flash_hd.png', './assets/avatars/parrot_duel_boss_hd.png',
    './assets/avatars/parrot_megaphone.png', './assets/avatars/parrot_point.png', './assets/avatars/parrot_honey.png',
    './assets/avatars/parrot_speaker.png', './assets/avatars/parrot_teacher.png', './assets/avatars/parrot_victory.png',
    './assets/avatars/parrot_trophy.png', './assets/avatars/parrot_champ_leap.png', './assets/avatars/parrot_party.png',
    './assets/avatars/parrot_diamond.png', './assets/avatars/parrot_cash.png', './assets/avatars/parrot_scale.png',
    './assets/avatars/parrot_headphones.png', './assets/avatars/parrot_wand.png', './assets/avatars/parrot_fighter.png',
    './assets/avatars/parrot_bubbles.png', './assets/avatars/parrot_boss_robot.png'
  ];
  const HD_PROP_POOL = [
    './assets/props/prop_palm.png', './assets/props/prop_girls.png', './assets/props/prop_notebook.png',
    './assets/props/prop_lucas.png', './assets/props/prop_cafe.png', './assets/props/prop_croissant.png',
    './assets/props/prop_bistro.png', './assets/props/prop_suco.png', './assets/props/prop_livro.png',
    './assets/props/prop_cha.png', './assets/props/prop_beach.png', './assets/props/prop_agua.png',
    './assets/props/prop_bills_receipt.png', './assets/props/prop_pao.png', './assets/props/prop_stall.png',
    './assets/props/prop_leite.png', './assets/props/prop_chili.png', './assets/props/prop_gold_key.png',
    './assets/props/prop_bus.png', './assets/props/prop_ana.png', './assets/props/prop_car_red.png',
    './assets/props/prop_building.png', './assets/props/prop_keys.png', './assets/props/prop_houses.png',
    './assets/props/prop_laptop.png', './assets/props/prop_firstaid.png', './assets/props/prop_pills.png',
    './assets/props/prop_tambourine.png', './assets/props/prop_guitar.png', './assets/props/prop_trophy.png',
    './assets/props/prop_vs_emblem.png'
  ];
  const usedParrotsInMonth = new Set();
  const usedPropsInMonth = new Set();
  const pickUnique = (preferred, pool, usedSet, seedOffset = 0) => {
    if (preferred && !usedSet.has(preferred)) { usedSet.add(preferred); return preferred; }
    for (let k = 0; k < pool.length; k++) {
      const cand = pool[(k + seedOffset) % pool.length];
      if (!usedSet.has(cand)) { usedSet.add(cand); return cand; }
    }
    return preferred || pool[seedOffset % pool.length];
  };

  const weeksHtml = Array.from({ length: visibleWeeks }).map((_, wkIdx) => {
    const wkDays = allDays.slice(wkIdx * 5, wkIdx * 5 + 5);
    const baseStage = V9_TEN_STAGES[(mObj.st + wkIdx) % V9_TEN_STAGES.length];
    const wkSc = wkDays[0]?.sc || POLYGLOT_SCENES[0];
    const scVis = SCENE_VISUAL_MAP[wkSc.id] || {};
    const wkTheme = { ...baseStage, ...scVis };
    const seed = mObj.m * 7 + wkIdx * 3;
    wkTheme.mascotImg = pickUnique(wkTheme.mascotImg, HD_PARROT_POOL, usedParrotsInMonth, seed);
    wkTheme.coStarImg = pickUnique(wkTheme.coStarImg, HD_PARROT_POOL, usedParrotsInMonth, seed + 11);
    wkTheme.propR = pickUnique(wkTheme.propR, HD_PROP_POOL, usedPropsInMonth, seed);
    wkTheme.propL = pickUnique(wkTheme.propL, HD_PROP_POOL, usedPropsInMonth, seed + 9);
    const wkDone = wkDays.filter(d => d.stars >= 1).length;
    const chestKey = `v11_chest_${course.id}_M${mObj.m}_W${wkIdx + 1}`;
    const chestOpened = Boolean(chestsMap[chestKey]);
    const chestState = chestOpened ? 'opened' : (wkDone >= 2 ? 'unopened' : 'locked');
    const rowShifts = ['', 'shift-r', 'shift-l', 'shift-r', ''];

    const nodesHtml = wkDays.map((d, p) => {
      const isCur = d.stateKind === 'current';
      const isDone = d.stateKind === 'done';
      const isPend = d.stateKind === 'pending';
      const nextPassNum = Math.min(3, d.stars + 1);
      const pill = isDone
        ? `<div class="v9-status-pill done">✓ 3星通关 ★★★</div>`
        : isCur
        ? `<div class="v9-status-pill">${d.stars > 0 ? `冲第${nextPassNum}星 · 变式升级` : `Day ${d.dayNo} · 3遍拿3星`}<span class="v9-xp-float">+${d.xp} XP</span></div>`
        : '';

      const extraLeft = p === 1
        ? `<button class="v9-map-mascot" data-action="v9-pet-arara" data-cheer="${esc(wkTheme.cheer)}" data-lang="${course.id}" title="点我加油互动！">
            ${renderAraraPose(wkTheme.mascotImg, 112, wkTheme.mascotName)}
            <span class="v9-mascot-tap-pill">✨ ${esc(wkTheme.mascotName)}</span>
          </button>`
        : (p === 3 ? `<div class="v9-map-mascot" style="left:5%;opacity:0.96">${renderAraraPose(wkTheme.coStarImg, 88, wkTheme.coStarName || 'Arara 伙伴')}</div>` : '');

      const extraRight = p === 0
        ? `<img src="${wkTheme.propR}" alt="场景装饰" class="v9-map-prop v11-map-prop-img" style="right:6%;top:14px" width="64" height="64"/>`
        : (p === 2 ? `<button class="chest-node-btn ${chestState}" style="position:absolute;right:5%;top:50%;transform:translateY(-50%)" data-action="v11-claim-week-chest" data-lang="${course.id}" data-key="${chestKey}" data-week="${wkIdx + 1}" data-done="${wkDone}">
            ${chestState === 'unopened' ? `<span class="chest-aura"></span><span class="chest-sp sp1">✨</span><span class="chest-sp sp2">🌟</span>` : ''}
            ${chestState === 'locked' ? `<span class="chest-lock-badge">🔒</span>` : ''}
            <img src="${wkTheme.chestImg}" alt="本周宝箱" class="v9-chest-img" style="width:82px;height:82px" width="82" height="82"/>
            <span class="chest-label" style="font-size:10px">${chestState === 'opened' ? '✓ 已领' : chestState === 'unopened' ? '🎁 领 +50💎' : `🔒 ${wkDone}/2课`}</span>
          </button>` : (p === 4 ? `<img src="${wkTheme.propL}" alt="场景装饰" class="v9-map-prop v11-map-prop-img" style="left:6%;top:18px;animation-delay:-1.6s" width="60" height="60"/>` : ''));

      return `
        ${p > 0 ? connectorSvg(p % 2 === 0, isDone || isCur, wkTheme.col) : ''}
        <div class="v9-map-row ${rowShifts[p]}">
          ${extraLeft}
          <div class="v9-node-wrap">
            ${pill}
            <button class="v9-circle-node ${isCur ? 'pulse' : ''} ${isPend ? 'pending' : ''}" style="--st-col:${wkTheme.col};--st-deep:${wkTheme.deep};--st-ring:${wkTheme.ring}" ${makeLaunchAttrs(d)}>
              <span>${isCur ? '★' : d.spec.icon}</span>
              ${isDone ? `<span class="v9-node-corner top-r ok">✓</span>` : ''}
              ${isCur ? `<span class="v9-node-corner bot-r">${d.sc.icon}</span>` : ''}
              ${isPend ? `<span class="v9-node-corner top-r">🔒</span>` : ''}
            </button>
            <div class="v9-node-zh">${d.sc.icon} ${esc(d.spec.tag)}</div>
            <div class="v14-node-stars" aria-label="微课星级 ${d.stars}/3">
              ${[1, 2, 3].map(si => `<span class="${d.stars >= si ? 'on' : 'off'}">${d.stars >= si ? '★' : '☆'}</span>`).join('')}
            </div>
            <span class="v11-day-tag ${isCur ? 'cur' : isDone ? 'done' : ''}">Day ${d.dayNo} · ${esc(d.sc.label)}</span>
          </div>
          ${extraRight}
        </div>
      `;
    }).join('');

    const wkStartDay = wkDays[0]?.dayNo || 1;
    const wkEndDay = wkDays[wkDays.length - 1]?.dayNo || (wkStartDay + 4);
    const wkScIdx = wkDays[0]?.scIdx ?? 0;
    const wkVidKey = `vid_M${mObj.m}_W${wkIdx + 1}_${wkSc.id}`;
    const vidDone = Boolean(
      profile.video_lessons_done?.[`${course.id}_${wkVidKey}`] ||
      (mObj.m === 1 && wkIdx === 0 && profile.video_lessons_done?.vid_w1_cafe)
    );
    const wkVidVis = getVideoSceneVisual(wkSc.id);
    const weekVideoCard = `
      <button class="vl-week-card" data-action="vl-start" data-month="${mObj.idx}" data-week="${wkIdx}" data-scidx="${wkScIdx}" data-startday="${wkStartDay}" data-endday="${wkEndDay}" title="开启第 ${wkIdx + 1} 周实景视频通话课（6轮双语跟读巩固）">
        <div class="vl-week-thumb" style="background:linear-gradient(155deg,#FEF3C7 0%,#FDE68A 55%,#E0F2FE 100%)">
          <span class="vl-week-live-dot ${vidDone ? 'done' : ''}">${vidDone ? '✓ 已通关' : 'LIVE'}</span>
          <img src="${wkVidVis.thumbImg || wkVidVis.partnerImg}" class="${wkVidVis.isNativeScene ? 'native-crop' : ''}" alt="${esc(wkVidVis.partnerName)}" width="62" height="62" loading="lazy" decoding="async"/>
        </div>
        <div class="vl-week-meta">
          <span class="vl-week-kicker">🎬 第 ${wkIdx + 1} 周实景视频课 · 6 轮双语教练</span>
          <strong>${wkSc.icon} ${esc(wkSc.label)} · 实景视频开口</strong>
          <small>中文语音引导怎么说 · 说完示范再读 2 遍巩固</small>
        </div>
        <span class="vl-week-cta">${vidDone ? '再练一遍' : '📹 接通'}</span>
      </button>
    `;

    return `
      <div class="v11-week-banner" style="--wk-col:${wkTheme.col};--wk-bd:${wkTheme.col}44">
        <div style="min-width:0">
          <strong>第 ${wkIdx + 1} 周 · ${wkSc.icon} ${esc(wkSc.label)}（Day ${wkStartDay}–${wkEndDay}）</strong>
          <small>5 节 20 分钟微课（共 25 句 + 50 新词）· 本周进度 ${wkDone}/${wkDays.length}</small>
        </div>
        <button class="d-btn d-btn-ghost d-btn-sm" style="min-height:34px;padding:4px 10px;white-space:nowrap" data-action="${isBr ? 'start-blitz' : 'v8-start-lab'}" data-tier="${wkTheme.tier}" data-unit="${(wkIdx % 5) + 1}" data-mode="boss">🔥 50题/Boss</button>
      </div>
      ${weekVideoCard}
      ${nodesHtml}
    `;
  }).join('');

  return `
    <!-- 3-Year Expedition Switcher (1,095 Days = 1,095 Visual Micro-Lessons!) -->
    <div class="v11-year-bar" role="tablist" aria-label="三年完整学习计划">
      ${[
        { y: 1, label: '第 1 年 · 生存流利', sub: 'Day 1–365 · 365 课' },
        { y: 2, label: '第 2 年 · 职场社交', sub: 'Day 366–730 · 365 课' },
        { y: 3, label: '第 3 年 · 定居精通', sub: 'Day 731–1095 · 365 课' }
      ].map(yr => `
        <button class="v11-year-btn ${curYear === yr.y ? 'active' : ''}" data-action="v11-switch-year" data-year="${yr.y}">
          <strong>${yr.label}</strong>
          <small>${yr.sub}</small>
        </button>
      `).join('')}
    </div>

    <!-- 12 Monthly Chapters Strip inside Selected Year (36 Months Total Across 3 Years!) -->
    <div class="v9-stage-strip" role="tablist" aria-label="本年 12 个主题月">
      ${yearMonths.map(mo => {
        const ms = V9_TEN_STAGES[mo.st] || V9_TEN_STAGES[0];
        return `
          <button class="v9-stage-pill ${mo.idx === mObj.idx ? 'active' : ''}" style="--st-col:${ms.col};--st-deep:${ms.deep}" data-action="v11-switch-month" data-month="${mo.idx}">
            M${mo.m} ${mo.short} (${mo.days}课)
          </button>
        `;
      }).join('')}
    </div>

    <!-- High-Impact Monthly Hero Banner -->
    <div class="v9-stage-hero" style="--st-col:${st.col};--st-deep:${st.deep};--st-ring:${st.ring}">
      <div style="min-width:0;flex:1">
        <div class="v9-stage-hero-kicker">${course.flag} ${esc(course.fullLabel)} · 第 ${curYear} 年 第 ${mObj.m} 月（Day ${mObj.startDay}–${mObj.endDay}）</div>
        <h1>${esc(mObj.title)}</h1>
        <div class="v9-stage-hero-sub">⭐ 本月 ${monthDoneCnt}/${mObj.days} 课 · 三年总进度 ${totalDone3Y}/1,095 课 · ${course.totalCount.toLocaleString()} 句</div>
      </div>
      <button class="v9-hero-cta" ${makeLaunchAttrs(currentDayObj)}>Day ${currentDayObj.dayNo} 开学 ⚡</button>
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

    <!-- Multi-Week Full 3-Year Illustrated Winding Road Map -->
    <div class="v9-map-stage" style="--st-ambient:${st.ambient}">
      <span class="v9-ambient-sparkle s1">✨</span>
      <span class="v9-ambient-sparkle s2">⭐</span>
      <span class="v9-ambient-sparkle s3">✨</span>
      <div class="v9-map-road">
        ${weeksHtml}

        ${totalWeeks > 3 ? `
          <button class="d-btn d-btn-blue d-btn-sm" style="width:100%;max-width:340px;margin:4px 0" data-action="v11-toggle-expand">
            ${expandMonth
              ? `收起至前 3 周（当前显示本月全部 ${allDays.length} 节微课）▴`
              : `展开本月剩余 ${allDays.length - visibleWeeks * 5} 节微课（全月 ${allDays.length} 课 · 3年 1,095 课）▾`}
          </button>
        ` : ''}

        <!-- Monthly Final Golden Laurel Castle Endpoint (Boss Battle!) -->
        <div class="v9-map-row" style="min-height:110px">
          <button class="v9-castle-btn" data-action="v8-start-lab" data-mode="boss" title="开启本月终极 Boss 验收战">
            <span class="v9-castle-flag">${course.flag}</span>
            <img src="./assets/avatars/parrot_castle_gold.png" alt="月度终极城堡" class="v9-castle-img" width="102" height="102"/>
            <span class="v9-node-zh" style="margin-top:2px">第 ${mObj.m} 月终极城堡测验</span>
            <span class="c-tag" style="background:#FEF3C7;color:#92400E">⚔️ 挑战月度 Boss</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Quick Utility Strip -->
    <div class="grid-2" style="margin:6px 0 18px;gap:8px">
      <button class="d-btn d-btn-ghost d-btn-sm" data-action="${isBr ? 'start-blitz' : 'v8-start-lab'}" data-tier="${st.tier}" data-unit="${(mObj.m % 5) + 1}" data-mode="boss">🔥 50题强化 / Boss 战</button>
      ${isBr
        ? `<button class="d-btn d-btn-ghost d-btn-sm" data-action="start-matrix">🚀 44场景万句特训</button>`
        : `<button class="d-btn d-btn-ghost d-btn-sm" data-action="open-dict">📖 ${esc(course.dictLabel)} (${course.dict.length})</button>`}
      <button class="d-btn d-btn-ghost d-btn-sm" data-action="v8-open-pron">📘 ${esc(course.shortLabel)}发音指南</button>
      <button class="d-btn d-btn-ghost d-btn-sm" data-action="open-add-course">🌐 11门语言总览</button>
    </div>
  `;
}

const PHONE_W_SVG = `<svg viewBox="0 0 24 24" width="17" height="17" fill="#FFFFFF" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>`;
const BOOK_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#64748B" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 1 2 17.5v-12z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 0 2.5-2.5v-12z"/></svg>`;
const SEARCH_SVG = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>`;
const STAR_SVG = (on) => `<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M12 2.5l2.82 5.72 6.31.92-4.57 4.45 1.08 6.29L12 16.9l-5.64 2.98 1.08-6.29L2.87 9.14l6.31-.92L12 2.5z" fill="${on ? '#FBBF24' : '#E2E8F0'}" stroke="${on ? '#D97706' : '#94A3B8'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

export function getAllV15Games(profile = {}) {
  return [
    // 🔥 热门精选 (4)
    { id: 'boss', grp: 'hot', act: 'v8-start-lab', val: 'boss', ico: '⚔️', name: 'VS 单元 Boss 战', desc: 'Arara 5红心对抗机器人 Boss · 答对暴击 -25血!', ava: './assets/avatars/parrot_duel_boss_hd.png', pill: '挑战中', tags: [{ t: '血条对决', c: 'mint' }, { t: '全单元复习' }, { t: 'Boss挑战' }, { t: '-25血暴击', c: 'rose' }], tiers: ['基础战', '应变战', '终极Boss'], cta: '⚔️ 开启对决', secType: 'guide', stars: (profile.boss_wins || 0) >= 3 ? 3 : (profile.boss_wins || 0) >= 1 ? 1 : 0 },
    { id: 'match', grp: 'hot', act: 'start-match', val: '', ico: '⚡', name: '闪电速配连连看', desc: '5对5实时补位消消乐 · 连击倍率 x4!', ava: './assets/avatars/parrot_flash_hd.png', pill: '限时玩', tags: [{ t: `最高得分 ${profile.match_best || 0}`, c: 'gold' }, { t: '5对5速配' }, { t: '连击倍率 x4' }, { t: '限时连连看' }], tiers: ['词汇速配', '连击挑战', '闪电冲关'], cta: '⚡ 快速开始', secType: 'rank', best: profile.match_best || 0, stars: (profile.match_best || 0) >= 120 ? 3 : (profile.match_best || 0) >= 60 ? 2 : (profile.match_best || 0) > 0 ? 1 : 0 },
    { id: 'cat_bubble', grp: 'hot', act: 'v8-start-lab', val: 'cat_bubble', ico: '🫧', name: '词义泡泡消消乐', desc: '按分类戳破彩色泡泡 · 11 门语言全部畅玩!', ava: './assets/avatars/parrot_bubbles.png', pill: '11语言', tags: [{ t: '分类消消乐', c: 'mint' }, { t: '点击发声' }, { t: '词义归类' }, { t: '+20 XP', c: 'gold' }], tiers: ['饮品分类', '日常词汇', '全速混搭'], cta: '🫧 开始消泡泡', secType: 'guide', stars: 0 },
    { id: 'flashcard', grp: 'hot', act: 'v8-start-lab', val: 'flashcard', ico: '🃏', name: '翻转记忆闪卡', desc: '叠层卡片翻面 · 没记住一键直通错题回炉!', ava: './assets/avatars/parrot_teacher.png', pill: '主动记', tags: [{ t: '主动回忆', c: 'mint' }, { t: '一键回炉' }, { t: '语音跟读' }, { t: '高频核心', c: 'gold' }], tiers: ['核心词卡', '高频句卡', '速记冲刺'], cta: '🃏 开始翻卡', secType: 'guide', stars: 0 },
    // 🎮 听说速刷 (8)
    { id: 'flash', grp: 'listen', act: 'start-flash', val: '', ico: '🎧', name: '听音秒杀抢答', desc: '10 秒倒计时 4 选 1 · 磨耳极速抢答!', ava: './assets/avatars/parrot_headphones.png', pill: '磨耳战', tags: [{ t: `最高得分 ${profile.flash_best || 0}`, c: 'gold' }, { t: '10秒倒计时' }, { t: '原声盲听' }, { t: '4选1抢答' }], tiers: ['清晰慢速', '自然语速', '街头快语'], cta: '🎧 开始抢答', secType: 'rank', best: profile.flash_best || 0, stars: (profile.flash_best || 0) >= 80 ? 3 : (profile.flash_best || 0) > 0 ? 1 : 0 },
    { id: 'price_listen', grp: 'listen', act: 'v8-start-lab', val: 'price_listen', ico: '💵', name: '听音选金额价格', desc: 'R$ / $ / € / ¥ / ฿ 生活高频数字听辨!', ava: './assets/avatars/parrot_cash.png', pill: '实战价', tags: [{ t: '货币小票', c: 'mint' }, { t: '数字听辨' }, { t: '结账必备' }, { t: '+20 XP', c: 'gold' }], tiers: ['整数金额', '找零小数', '结账速听'], cta: '💵 开始听价', secType: 'guide', stars: 0 },
    { id: 'pic_quiz', grp: 'listen', act: 'v8-start-lab', val: 'pic_quiz', ico: '🖼️', name: '看图选词', desc: '2×2 图像直连词义 · 绕过翻译弯路!', ava: './assets/avatars/parrot_s5_shop.png', pill: '图像连', tags: [{ t: '点卡播音', c: 'mint' }, { t: '直觉联想' }, { t: '图文对应' }, { t: '+15 XP', c: 'gold' }], tiers: ['美食饮品', '生活物品', '极速盲选'], cta: '🖼️ 开始选词', secType: 'guide', stars: 0 },
    { id: 'spell', grp: 'listen', act: 'v8-start-lab', val: 'spell', ico: '✏️', name: '逐字母缺口拼写', desc: '听音补全易错元音与阴阳性词尾!', ava: './assets/avatars/parrot_wand.png', pill: '拼写练', tags: [{ t: '字母缺口', c: 'mint' }, { t: '拼写强化' }, { t: '听音填空' }, { t: '零错字', c: 'rose' }], tiers: ['元音补全', '词尾强化', '盲拼挑战'], cta: '✏️ 开始拼写', secType: 'guide', stars: 0 },
    { id: 'rhythm', grp: 'listen', act: 'v8-start-lab', val: 'rhythm', ico: '🎵', name: '节拍节奏跟读', desc: '110 BPM 实时节拍器 · 练出自然流利语速!', ava: './assets/avatars/parrot_s6_samba.png', pill: '节拍跟', tags: [{ t: '110 BPM', c: 'mint' }, { t: '真实节拍' }, { t: '口语连读' }, { t: '流利度', c: 'gold' }], tiers: ['90慢拍', '110标准拍', '128连读拍'], cta: '🎵 跟着节拍读', secType: 'guide', stars: 0 },
    { id: 'mini_story', grp: 'listen', act: 'v8-start-lab', val: 'mini_story', ico: '📖', name: '迷你故事阅读填空', desc: '由实景通话剧本改编的上下文对话填空!', ava: './assets/avatars/parrot_barista_hd.png', pill: '故事流', tags: [{ t: '对话改编', c: 'mint' }, { t: '场景阅读' }, { t: '语境填空' }, { t: '+20 XP', c: 'gold' }], tiers: ['日常对话', '应变插曲', '长句阅读'], cta: '📖 开始读故事', secType: 'guide', stars: 0 },
    { id: 'bubble', grp: 'listen', act: 'start-bubble', val: '', ico: '🫧', name: '泡泡词序冲刺', desc: '按正确语序戳破飘浮泡泡拼出完整句!', ava: './assets/avatars/parrot_bubbles.png', pill: '语序冲', tags: [{ t: `最高得分 ${profile.bubble_best || 0}`, c: 'gold' }, { t: '6关冲刺' }, { t: '点泡发声' }, { t: '地道语序' }], tiers: ['短句拼序', '日常表达', '长难句冲刺'], cta: '🫧 开始冲刺', secType: 'rank', best: profile.bubble_best || 0, stars: (profile.bubble_best || 0) >= 60 ? 3 : (profile.bubble_best || 0) > 0 ? 1 : 0 },
    { id: 'cloze', grp: 'listen', act: 'start-cloze', val: '', ico: '🎯', name: '地道填空狙击', desc: '抠出核心实词 · 4 选 1 精准狙击补位!', ava: './assets/avatars/parrot_fighter.png', pill: '精准填', tags: [{ t: `最高得分 ${profile.cloze_best || 0}`, c: 'gold' }, { t: '10题狙击' }, { t: '语境补位' }, { t: '4维复盘' }], tiers: ['核心动词', '高频介词', '实战综合'], cta: '🎯 开始狙击', secType: 'rank', best: profile.cloze_best || 0, stars: (profile.cloze_best || 0) >= 70 ? 3 : (profile.cloze_best || 0) > 0 ? 1 : 0 },
    // 🧪 语法实验室 (8)
    { id: 'gender_basket', grp: 'grammar', act: 'v8-start-lab', val: 'gender_basket', ico: '🧺', name: '冠词双篮子分类', desc: 'o/a · el/la · le/la · il/la · der/die 投篮分类!', ava: './assets/avatars/parrot_s5_shop.png', pill: '双篮分', tags: [{ t: '点击投放', c: 'mint' }, { t: '冠词阴阳性' }, { t: '即点即读' }, { t: '+20 XP', c: 'gold' }], tiers: ['基础名词', '高频混淆', '极速分类'], cta: '🧺 开始分类', secType: 'guide', stars: 0 },
    { id: 'balance', grp: 'grammar', act: 'v8-start-lab', val: 'balance', ico: '⚖️', name: '性数一致平衡天平', desc: '选对词尾或被动结构让微笑天平回正!', ava: './assets/avatars/parrot_scale.png', pill: '平衡感', tags: [{ t: '动态天平', c: 'mint' }, { t: '性数一致' }, { t: '语法直觉' }, { t: '+20 XP', c: 'gold' }], tiers: ['单复数配平', '形容词一致', '被动平衡'], cta: '⚖️ 配平天平', secType: 'guide', stars: 0 },
    { id: 'timeline', grp: 'grammar', act: 'v8-start-lab', val: 'timeline', ico: '🕒', name: '时态三色时间轴', desc: '过去 / 现在 / 将来 · 空间轨道秒懂时态!', ava: './assets/avatars/parrot_s3_travel.png', pill: '时间轴', tags: [{ t: '三色轨道', c: 'mint' }, { t: '过去现在将来' }, { t: '语境判断' }, { t: '+20 XP', c: 'gold' }], tiers: ['时间标志词', '三态切换', '快速归轨'], cta: '🕒 登上时间轴', secType: 'guide', stars: 0 },
    { id: 'contraction', grp: 'grammar', act: 'v8-start-lab', val: 'contraction', ico: '🧩', name: '介词缩合公式', desc: 'em+o=no / de+a=da / por+o=pelo 拼图秒记!', ava: './assets/avatars/parrot_s7_biz.png', pill: '公式拼', tags: [{ t: '公式拼图', c: 'mint' }, { t: '必考缩合' }, { t: '规则速记' }, { t: '+20 XP', c: 'gold' }], tiers: ['基础缩合', '高频组合', '综合测验'], cta: '🧩 拼合公式', secType: 'guide', stars: 0 },
    { id: 'spot_error', grp: 'grammar', act: 'v8-start-lab', val: 'spot_error', ico: '🔎', name: '句子找茬改错', desc: '点出句子中错误变位或搭配并秒懂原因!', ava: './assets/avatars/parrot_s8_doctor.png', pill: '找茬医', tags: [{ t: '火眼金睛', c: 'mint' }, { t: '错句诊断' }, { t: '一键修正' }, { t: '防踩坑', c: 'rose' }], tiers: ['动词纠错', '介词捉虫', '综合找茬'], cta: '🔎 开始找茬', secType: 'guide', stars: 0 },
    { id: 'false_friend', grp: 'grammar', act: 'v8-start-lab', val: 'false_friend', ico: '⚡', name: '极速正误判', desc: '专治假朋友词（Puxar=拉≠推 / Parentes=亲戚）!', ava: './assets/avatars/parrot_megaphone.png', pill: '防陷阱', tags: [{ t: '防陷阱', c: 'rose' }, { t: '假朋友词' }, { t: '极速判断' }, { t: '+20 XP', c: 'gold' }], tiers: ['入门避坑', '高阶伪同源', '闪电判断'], cta: '⚡ 开始判断', secType: 'guide', stars: 0 },
    { id: 'particle_bubble', grp: 'grammar', act: 'v8-start-lab', val: 'particle_bubble', ico: '💠', name: '虚词/助词泡泡', desc: '葡语间接宾语 lhe / 日语助词 を / 韩语 를!', ava: './assets/avatars/parrot_diamond.png', pill: '助词泡', tags: [{ t: '带括注泡', c: 'mint' }, { t: '全语种虚词' }, { t: '语境选泡' }, { t: '+20 XP', c: 'gold' }], tiers: ['常用介词', '助词辨析', '地道搭配'], cta: '💠 戳虚词泡', secType: 'guide', stars: 0 },
    { id: 'gram_flip', grp: 'grammar', act: 'v8-start-lab', val: 'gram_flip', ico: '🗂️', name: '语法规则翻牌表', desc: '2×2 翻面速记定/不定冠词、缩合与变位词尾!', ava: './assets/avatars/parrot_teacher.png', pill: '速查卡', tags: [{ t: '2×2速查', c: 'mint' }, { t: '翻牌记忆' }, { t: '例句朗读' }, { t: '考前必看', c: 'gold' }], tiers: ['冠词规律', '缩合速查', '高频词尾'], cta: '🗂️ 翻牌速记', secType: 'guide', stars: 0 },
    // 🐝 动词变位 (4)
    { id: 'maze', grp: 'verbs', act: 'v8-start-lab', val: 'maze', ico: '🏆', name: '路径迷宫连线', desc: '主语 → 谓语 → 宾语闯迷宫连成地道整句!', ava: './assets/avatars/parrot_trophy.png', pill: '主谓宾', tags: [{ t: '主谓宾迷宫', c: 'mint' }, { t: 'SVG管道' }, { t: '点击试路' }, { t: '11语言同步', c: 'gold' }], tiers: ['主谓宾入门', '时态进阶', '地道整句'], cta: '🏆 闯关迷宫', secType: 'guide', stars: 0 },
    { id: 'hex_conj', grp: 'verbs', act: 'v8-start-lab', val: 'hex_conj', ico: '🐝', name: '蜂巢不规则变位', desc: '六边形蜂巢棋盘专门攻克核心不规则动词!', ava: './assets/avatars/parrot_honey.png', pill: '蜂巢阵', tags: [{ t: '六边形', c: 'mint' }, { t: '不规则动词' }, { t: '连线发音' }, { t: '+25 XP', c: 'gold' }], tiers: ['现在时蜂巢', '过去时蜂巢', '全态混配'], cta: '🐝 攻克蜂巢', secType: 'guide', stars: 0 },
    { id: 'verb_matrix', grp: 'verbs', act: 'v8-start-lab', val: 'verb_matrix', ico: '🔲', name: '3×3 变位矩阵配对', desc: '一屏紧凑九宫格攻克过去完成时词尾!', ava: './assets/avatars/parrot_s10_grad.png', pill: '九宫格', tags: [{ t: '一屏矩阵', c: 'mint' }, { t: '人称配对' }, { t: '快速记忆' }, { t: '+20 XP', c: 'gold' }], tiers: ['规则词尾', '不规则词根', '极速矩阵'], cta: '🔲 开启矩阵', secType: 'guide', stars: 0 },
    { id: 'conj_lab', grp: 'verbs', act: 'v8-start-lab', val: 'conj_lab', ico: '🧪', name: '动词变位实验室', desc: '词根拼尾 / 元音反转 / 双胞胎动词 / 错词免疫!', ava: './assets/avatars/parrot_point.png', pill: '14全套', tags: [{ t: '14项全套', c: 'mint' }, { t: '变位规律' }, { t: '错词免疫' }, { t: '+25 XP', c: 'gold' }], tiers: ['词根拼尾', '元音变化', '高阶全套'], cta: '🧪 进入实验室', secType: 'guide', stars: 0 }
  ];
}

export function renderV9GamesHub({ course, profile, gameGroup, gameSearch, totalPts, rank }) {
  const grp = gameGroup || 'hot';
  const q = String(gameSearch || '').trim().toLowerCase();
  const tabs = [
    { id: 'hot', label: '🔥 热门精选' },
    { id: 'listen', label: '🎮 听说速刷' },
    { id: 'grammar', label: '🧪 语法实验室' },
    { id: 'verbs', label: '🐝 动词变位' }
  ];
  const allGames = getAllV15Games(profile);
  const playedIds = new Set(profile.played_games || []);
  if ((profile.match_best || 0) > 0) playedIds.add('match');
  if ((profile.bubble_best || 0) > 0) playedIds.add('bubble');
  if ((profile.flash_best || 0) > 0) playedIds.add('flash');
  if ((profile.cloze_best || 0) > 0) playedIds.add('cloze');
  if ((profile.boss_wins || 0) > 0) playedIds.add('boss');

  const list = q
    ? allGames.filter(g => `${g.name} ${g.desc} ${g.tags.map(x => x.t).join(' ')} ${g.tiers.join(' ')}`.toLowerCase().includes(q))
    : allGames.filter(g => g.grp === grp);

  const cleanRank = String(rank?.label || '新芽学徒').replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '').trim();

  return `
    <!-- 1:1 复刻琥珀橙街机横幅 -->
    <div class="v15-arcade-hero">
      <img class="v15-hub-hero-art" src="./assets/ui/games_hero_arcade.png" alt="Arara 街机"/>
      <div class="v13-call-hero-body">
        <div class="v13-call-hero-pill">🎮 互动语法街机 · ${allGames.length} 种不重复玩法</div>
        <h1>小游戏 & 语法竞技场</h1>
        <p>${esc(course.fullLabel)} · ${esc(cleanRank)} · 积分 ${totalPts} · 趣味通关</p>
      </div>
      <div class="v13-call-hero-bar">
        <span>已挑战 ${playedIds.size} / ${allGames.length} 种 · 累计积分 ${totalPts} 分</span>
        <button class="v13-random-btn" data-action="v15-random-game">🎲 随机挑战</button>
      </div>
    </div>

    <!-- 4 栏橙色高亮分类胶囊 -->
    <div class="v15-cat-strip">
      ${tabs.map(t => `<button class="v15-cat-pill orange ${(!q && grp === t.id) ? 'active' : ''}" data-action="v9-game-group" data-val="${t.id}">${t.label}</button>`).join('')}
    </div>

    <!-- 搜索框 -->
    <div class="v15-search-wrap">
      <span class="v15-search-ico">${SEARCH_SVG}</span>
      <input class="v15-search-in" id="games-search" type="search" placeholder="搜索 ${allGames.length} 种语法游戏、挑战或关卡..." value="${esc(gameSearch || '')}"/>
    </div>

    <!-- 1:1 复刻暖金顶条游戏卡片列表 -->
    <div class="v13-call-list">
      ${list.length ? list.map(g => {
        const starCnt = Math.max(g.stars || 0, playedIds.has(g.id) ? 1 : 0);
        const launchAttrs = `data-action="${g.act}" ${g.val ? `data-mode="${g.val}"` : ''} data-gid="${g.id}"`;
        return `
          <div class="v13-call-card">
            <div class="v13-card-stripe" style="--c-top:#FBBF24"></div>
            <div class="v13-card-inner">
              <div class="v13-card-top">
                <div class="v13-ava-wrap" style="--ava-bg:#F8FAF5">
                  <img src="${g.ava}" alt="${esc(g.name)}" width="72" height="64"/>
                  <span class="v13-online-pill">● ${esc(g.pill)}</span>
                </div>
                <div class="v13-card-info">
                  <div class="v13-card-title-row">
                    <div class="v13-card-title">${g.ico} ${esc(g.name)}</div>
                    <div class="v13-stars" title="已获 ${starCnt}/3 星">
                      ${[0, 1, 2].map(si => STAR_SVG(si < starCnt)).join('')}
                    </div>
                  </div>
                  <div class="v13-card-sub">${esc(g.desc)}</div>
                  <div class="v13-meta-row">
                    ${g.tags.map(tg => `<span class="v13-meta-pill ${tg.c === 'mint' ? 'y1' : tg.c === 'gold' ? 'xp' : tg.c === 'rose' ? 'rose' : ''}">${esc(tg.t)}</span>`).join('')}
                  </div>
                </div>
              </div>
              <div class="v13-ep-row">
                ${g.tiers.map((tr, ti) => `
                  <button class="v13-ep-pill ${ti < starCnt ? 'done' : ti === starCnt ? 'next' : ''}" ${launchAttrs}>
                    ${ti < starCnt ? '★✓' : '☆'} ${esc(tr)}
                  </button>
                `).join('')}
              </div>
              <div class="v13-card-actions">
                <button class="v15-orange-btn" ${launchAttrs}>${esc(g.cta)}</button>
                <button class="v13-story-btn" data-action="v15-game-guide" data-gid="${g.id}">
                  ${g.secType === 'rank' ? '🏆 排行榜' : `${BOOK_SVG}<span>查看攻略</span>`}
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('') : `<div class="w-card" style="text-align:center;padding:24px;color:#64748B;font-weight:800">没有找到匹配「${esc(gameSearch)}」的游戏，换个关键词试试～</div>`}
    </div>
  `;
}

export function renderV9FurnaceHub({ course, isBr, subTab, wrongLog, errFilterScene, furnaceSearch, dfList, furnaceList, starredList, items, profile, shop, sceneLabels, speakerSvg }) {
  const langErrs = wrongLog.filter(x => (x.lang || 'pt-BR') === course.id);
  const sub = subTab || 'all';
  const q = String(furnaceSearch || '').trim().toLowerCase();
  const scenes = Array.from(new Set(langErrs.map(x => x.scene).filter(Boolean)));
  const smeltCount = isBr ? (furnaceList.length + starredList.length) : 0;
  const allTotal = langErrs.length + dfList.length + smeltCount;
  const reviewedDone = profile.furnace_reviewed || 0;

  // Build unified clinic review cards for 'all' / 'errors' / 'smelt' / 'dict'
  const clinicItems = [];
  if (sub === 'all' || sub === 'errors') {
    const filteredErrs = errFilterScene === 'all' ? langErrs : langErrs.filter(x => x.scene === errFilterScene);
    filteredErrs.forEach(e => {
      const scName = sceneLabels[e.scene] || e.scene || '日常表达';
      clinicItems.push({
        kind: 'error',
        id: e.id,
        pt: e.pt_br,
        zh: e.zh,
        scene: scName,
        badge: '待消化',
        reason: e.reason || '语义理解错',
        score: e.score ?? 0,
        cnt: e.count || 1,
        stars: e.mastered ? 3 : 0,
        expanded: Boolean(e.expanded),
        review: e.review || null
      });
    });
  }
  if (sub === 'all' || sub === 'smelt') {
    const seen = new Set(clinicItems.map(x => x.pt));
    [...furnaceList, ...starredList].forEach(s => {
      if (seen.has(s.pt_br)) return;
      seen.add(s.pt_br);
      clinicItems.push({
        kind: 'smelt',
        id: s.id,
        pt: s.pt_br,
        zh: s.zh,
        scene: sceneLabels[s.scene] || s.scene || '核心精练',
        badge: '待熔炼',
        reason: '星标/低分句',
        score: 60,
        cnt: 1,
        stars: 1,
        expanded: false,
        review: null
      });
    });
  }
  if (sub === 'all' || sub === 'dict') {
    dfList.forEach(d => {
      clinicItems.push({
        kind: 'dict',
        id: d.id,
        pt: d.word,
        zh: d.zh,
        scene: '词典生词',
        badge: '生词回炉',
        reason: '查词自动入炉',
        score: 0,
        cnt: d.count || 1,
        stars: 0,
        expanded: false,
        review: null
      });
    });
  }

  const shownItems = q
    ? clinicItems.filter(it => `${it.pt} ${it.zh} ${it.scene} ${it.reason}`.toLowerCase().includes(q))
    : clinicItems;

  const firstScene = shownItems[0]?.scene || '破冰问候';
  const firstReason = shownItems[0]?.reason || '语义理解错';

  let bodyHtml = '';
  if (sub === 'shop') {
    bodyHtml = `
      <div class="v13-call-card" style="margin-bottom:14px">
        <div class="v13-card-stripe" style="--c-top:#FF6B6E"></div>
        <div class="v13-card-inner">
          <strong style="font-size:15.5px;display:block;margin-bottom:8px;color:#0F172A">🏪 词魂保底兑换铺（当前 ✨ ${items.soul_shards || 0}）</strong>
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
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="v13-call-list">
        ${shownItems.length ? shownItems.map(it => {
          const isErr = it.kind === 'error';
          const isDict = it.kind === 'dict';
          const practiceAttr = isErr
            ? `data-action="v8-retry-wrong" data-id="${esc(it.id)}"`
            : isDict
            ? `data-action="bank-jump-word" data-word="${esc(it.pt)}" data-zh="${esc(it.zh)}"`
            : `data-action="start-furnace"`;
          const reviewAttr = isErr
            ? `data-action="v14-toggle-err-rev" data-id="${esc(it.id)}"`
            : isDict
            ? `data-action="dict-furnace-remove" data-id="${esc(it.id)}"`
            : `data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(it.pt)}"`;
          return `
            <div class="v13-call-card">
              <div class="v13-card-stripe" style="--c-top:#FF6B6E"></div>
              <div class="v13-card-inner">
                <div class="v13-card-top">
                  <div class="v13-ava-wrap" style="--ava-bg:#EFFAF3">
                    <img src="./assets/avatars/parrot_s8_doctor.png" alt="医师 Arara" width="72" height="64"/>
                    <span class="v13-online-pill">● ${esc(it.badge)}</span>
                  </div>
                  <div class="v13-card-info">
                    <div class="v13-card-title-row">
                      <button class="v15-clinic-sent" data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(it.pt)}" title="点击听地道发音">${esc(it.pt)}</button>
                      <div class="v13-stars" title="复习掌握星级">${[0, 1, 2].map(si => STAR_SVG(si < it.stars)).join('')}</div>
                    </div>
                    <div class="v13-card-sub">${esc(it.zh)} · ${esc(it.scene)} 阶段</div>
                    <div style="margin-bottom:7px"><span class="v13-meta-pill xp">+20 XP · 双倍</span></div>
                  </div>
                </div>
                <div class="v13-meta-row" style="margin-top:8px">
                  <span class="v13-meta-pill y1">Y1 · ${esc(it.scene)}</span>
                  <span class="v13-meta-pill">${esc(it.reason)}</span>
                  <span class="v13-meta-pill">上次得分 ${it.score}分</span>
                  <span class="v13-meta-pill">${isDict ? `查词 ${it.cnt} 次` : `错题 ${it.cnt} 次`}</span>
                </div>
                <div class="v13-ep-row">
                  <button class="v13-ep-pill ${it.expanded ? 'next' : ''}" ${reviewAttr}>☆ 错因分析</button>
                  <button class="v13-ep-pill ${it.expanded ? 'next' : ''}" ${reviewAttr}>☆ 语义辨析</button>
                  <button class="v13-ep-pill ${it.expanded ? 'next' : ''}" ${reviewAttr}>☆ 深度复盘</button>
                </div>
                <div class="v13-card-actions">
                  <button class="v15-coral-btn" ${practiceAttr}>⚡ ${isDict ? '看例句练习' : '开启错题练习'}</button>
                  <button class="v13-story-btn" ${reviewAttr}>${isDict ? '✓ 记牢移出' : '🔍 深度复盘'}</button>
                </div>
                ${it.expanded && it.review ? `<div style="margin-top:10px">${renderErrorReviewCard(it.review, course.ttsLang)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('') : `
          <div class="v13-call-card">
            <div class="v13-card-stripe" style="--c-top:#FF6B6E"></div>
            <div class="v13-card-inner" style="text-align:center;padding:22px 16px">
              <img src="./assets/avatars/parrot_s8_doctor.png" alt="医师 Arara" width="76" height="76" style="width:76px;height:76px;object-fit:contain;margin-bottom:6px"/>
              <div style="font-size:16px;font-weight:900;color:#0F172A">✨ 当前诊所很健康，暂无待消化错题！</div>
              <div style="font-size:12.5px;color:#64748B;font-weight:700;margin:4px 0 12px">微课、小游戏答错的句子或在词库查过的生词，都会带着 4 维复盘自动收录到这里。</div>
              <button class="v15-coral-btn" style="width:100%" data-action="open-dict">📖 去词库查词 · 自动收录回炉</button>
            </div>
          </div>
        `}

        <!-- 1:1 复刻底部「错题专项巩固指南」卡 -->
        <div class="v13-call-card">
          <div class="v13-card-inner">
            <div style="font-size:17px;font-weight:900;color:#0F172A">错题专项巩固指南</div>
            <div style="font-size:12.5px;font-weight:700;color:#64748B;margin:3px 0 10px">复习完毕可得双倍 XP 奖励</div>
            <div class="v13-meta-row" style="margin-bottom:12px">
              <span class="v13-meta-pill y1">Y1 · ${esc(firstScene)}</span>
              <span class="v13-meta-pill">${esc(firstReason)}</span>
              <span class="v13-meta-pill">待巩固 ${shownItems.length} 题</span>
              <span class="v13-meta-pill">词魂 ✨${items.soul_shards || 0}</span>
            </div>
            <div class="v13-card-actions">
              <button class="v13-story-btn" style="flex:1" data-action="v8-open-pron">💡 查看攻略</button>
              <button class="v13-story-btn" style="flex:1" data-action="v15-furnace-quick">${BOOK_SVG}<span>去巩固</span></button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <!-- 1:1 复刻珊瑚红「错题急救诊所」横幅 -->
    <div class="v15-clinic-hero">
      <img class="v15-hub-hero-art" src="./assets/ui/furnace_hero_clinic.png" alt="医师 Arara 错题急救诊所"/>
      <div class="v13-call-hero-body">
        <div class="v13-call-hero-pill">🚑 错题急救 · 累计 ${langErrs.length} 错题 · ${dfList.length} 查词</div>
        <h1>错题急救诊所</h1>
        <p>${course.id === 'pt-BR' || course.id === 'pt-PT' ? 'Caderno de Erros' : esc(course.fullLabel)} · 巩固享双倍 XP!</p>
      </div>
      <div class="v13-call-hero-bar">
        <span>已复习 ${reviewedDone} / ${Math.max(allTotal, reviewedDone)} 题 · 待复盘 ${allTotal} 题</span>
        <button class="v13-random-btn" data-action="v15-furnace-quick">⚡ 快速开始</button>
      </div>
    </div>

    <!-- 横向筛选胶囊条（珊瑚红激活态） -->
    <div class="v15-clinic-strip">
      <button class="v15-cat-pill coral ${sub === 'all' && errFilterScene === 'all' ? 'active' : ''}" data-action="v9-furnace-sub" data-val="all">全部 (${allTotal})</button>
      <button class="v15-cat-pill coral ${sub === 'errors' && errFilterScene === 'all' ? 'active' : ''}" data-action="v9-furnace-sub" data-val="errors">错题本 (${langErrs.length})</button>
      <button class="v15-cat-pill coral ${sub === 'smelt' ? 'active' : ''}" data-action="v9-furnace-sub" data-val="smelt">熔炼/星标 (${smeltCount})</button>
      <button class="v15-cat-pill coral ${sub === 'dict' ? 'active' : ''}" data-action="v9-furnace-sub" data-val="dict">查词复习 (${dfList.length})</button>
      ${scenes.map(sc => `<button class="v15-cat-pill coral ${errFilterScene === sc ? 'active' : ''}" data-action="v8-err-scene" data-val="${esc(sc)}">${esc(sceneLabels[sc] || sc)}</button>`).join('')}
      <button class="v15-cat-pill coral ${sub === 'shop' ? 'active' : ''}" data-action="v9-furnace-sub" data-val="shop">词魂铺 (✨${items.soul_shards || 0})</button>
    </div>

    <!-- 搜索框 -->
    <div class="v15-search-wrap">
      <span class="v15-search-ico">${SEARCH_SVG}</span>
      <input class="v15-search-in" id="furnace-search" type="search" placeholder="搜索错题、生词、知识点..." value="${esc(furnaceSearch || '')}"/>
    </div>

    ${bodyHtml}
  `;
}

export function renderV13CallsHub({ course, calls, yearFilter, searchQuery, visibleLimit, starsByCall }) {
  const y1 = calls.filter(c => c.year === 1).length;
  const y2 = calls.filter(c => c.year === 2).length;
  const y3 = calls.filter(c => c.year === 3).length;
  const q = String(searchQuery || '').trim().toLowerCase();

  let totalStars = 0;
  let fullyClearedCalls = 0;
  for (const c of calls) {
    const eps = starsByCall[c.id] || [];
    const cnt = eps.length;
    totalStars += cnt;
    if (cnt >= 3) fullyClearedCalls++;
  }

  const filtered = calls.filter(c => {
    if (yearFilter !== 'all' && String(c.year) !== String(yearFilter)) return false;
    if (q && !`${c.title} ${c.partner} ${c.sceneTag} ${c.role}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const limit = visibleLimit || 24;
  const shown = filtered.slice(0, limit);

  return `
    <!-- 1:1 复刻蓝天球场绿鹦鹉实战横幅 -->
    <div class="v13-call-hero">
      <img src="./assets/ui/call_hero_stadium.png" alt="Arara 语音通话" class="v13-call-hero-art" width="245" height="175"/>
      <div class="v13-call-hero-body">
        <div class="v13-call-hero-pill">${course.flag}<span>语音通话 · ${calls.length} 套实景 · ${calls.length * 3} 段剧情</span></div>
        <h1>${esc(course.fullLabel)} · 语音通话实战</h1>
        <p>覆盖 Y1 生存 / Y2 职场 / Y3 深度社交</p>
      </div>
      <div class="v13-call-hero-bar">
        <span>已完成 ${fullyClearedCalls} / ${calls.length} 通 · ⭐ ${totalStars} / ${calls.length * 3} 星</span>
        <button class="v13-random-btn" data-action="call-random">🎲 随机挑战</button>
      </div>
    </div>

    <!-- Y1 / Y2 / Y3 筛选胶囊（4 颗完整一排不裁切）+ 快速搜索 -->
    <div class="v13-year-strip">
      <button class="v13-yr-pill ${yearFilter === 'all' ? 'active' : ''}" data-action="call-year" data-val="all">全部 (${calls.length})</button>
      <button class="v13-yr-pill ${yearFilter === '1' ? 'active' : ''}" data-action="call-year" data-val="1">Y1 生存 (${y1})</button>
      <button class="v13-yr-pill ${yearFilter === '2' ? 'active' : ''}" data-action="call-year" data-val="2">Y2 职场 (${y2})</button>
      <button class="v13-yr-pill ${yearFilter === '3' ? 'active' : ''}" data-action="call-year" data-val="3">Y3 社交 (${y3})</button>
    </div>
    <input class="search-in" id="call-search" type="search" placeholder="搜索 ${calls.length} 套通话主题、职业或城市…" value="${esc(searchQuery || '')}" style="margin-bottom:12px"/>

    <!-- 1:1 复刻三段三星通话卡片列表 -->
    <div class="v13-call-list">
      ${shown.map(call => {
        const eps = starsByCall[call.id] || [];
        const starCnt = eps.length;
        const nextEp = [0, 1, 2].find(e => !eps.includes(e)) ?? 0;
        const topCol = '#60C5F8';
        const avaBg = '#EFF8FF';
        const yCls = call.year === 3 ? 'y3' : call.year === 2 ? 'y2' : 'y1';
        const dialTxt = starCnt >= 3
          ? '重温 3 星对话'
          : starCnt > 0
          ? `继续第 ${nextEp + 1} 段 ★`
          : (call.incoming ? '接听来电' : '拨通对话');
        return `
          <div class="v13-call-card">
            <div class="v13-card-stripe" style="--c-top:${topCol}"></div>
            <div class="v13-card-inner">
              <div class="v13-card-top">
                <div class="v13-ava-wrap" style="--ava-bg:${avaBg}">
                  <img src="${call.avatarImg || './assets/avatars/parrot_barista_hd.png'}" alt="${esc(call.partner)}" width="72" height="64"/>
                  <span class="v13-online-pill">● 在线</span>
                </div>
                <div class="v13-card-info">
                  <div class="v13-card-title-row">
                    <div class="v13-card-title">${call.icon} ${esc(call.title)}</div>
                    <div class="v13-stars" title="完成 3 段不同剧情点亮 3 颗星（已点亮 ${starCnt}/3）">
                      ${[0, 1, 2].map(si => STAR_SVG(eps.includes(si))).join('')}
                    </div>
                  </div>
                  <div class="v13-card-sub">${esc(call.partner)} · ${esc(call.sceneTag)}</div>
                  <div class="v13-meta-row">
                    <span class="v13-meta-pill ${yCls}">Y${call.year} · ${esc(call.level)}</span>
                    <span class="v13-meta-pill">3 段剧情</span>
                    <span class="v13-meta-pill">⏱ ${esc(call.duration)}</span>
                    <span class="v13-meta-pill xp">+${call.xp} XP</span>
                  </div>
                </div>
              </div>

              <!-- 3 段独立剧情任务条（点任意段直接拨通点亮对应星星！）-->
              <div class="v13-ep-row">
                ${CALL_EPISODE_META.map((em, ei) => {
                  const isDone = eps.includes(ei);
                  const isNext = !isDone && ei === nextEp;
                  return `<button class="v13-ep-pill ${isDone ? 'done' : isNext ? 'next' : ''}" data-action="start-call" data-id="${esc(call.id)}" data-ep="${ei}" title="拨通第 ${em.ep} 段：${em.label}">
                    ${isDone ? '★✓' : '☆'} 第${em.ep}段·${em.short}
                  </button>`;
                }).join('')}
              </div>

              <div class="v13-card-actions">
                <button class="v13-dial-btn" data-action="start-call" data-id="${esc(call.id)}" data-ep="${nextEp}">${PHONE_W_SVG}<span>${dialTxt}</span></button>
                <button class="v13-story-btn" data-action="v8-call-story" data-id="${esc(call.id)}" data-ep="${nextEp}">${BOOK_SVG}<span>预习故事</span></button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    ${filtered.length > shown.length ? `
      <div style="display:flex;gap:8px;margin-bottom:20px">
        <button class="d-btn d-btn-blue d-btn-sm" style="flex:2" data-action="call-load-more">展开更多通话（已显示 ${shown.length} / ${filtered.length} 套 · 共 ${filtered.length * 3} 段剧情）▾</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="flex:1" data-action="call-load-all">展开本组全部</button>
      </div>
    ` : `<div style="text-align:center;font-size:12px;font-weight:800;color:#64748B;margin-bottom:18px">已全部显示 ${filtered.length} 套实景通话（共 ${filtered.length * 3} 段独立剧情）</div>`}
  `;
}

export function renderV9CallOverlay(ac, hasRec, formatClockFn, profile = {}, doneEps = []) {
  const turn = ac.call.turns[ac.turnIdx];
  const gq = getGroqConfig();
  const pct = Math.min(100, Math.round(((ac.turnIdx + (ac.finished ? 1 : 0)) / Math.max(1, ac.call.turns.length)) * 100));
  const epIdx = ac.call.epIdx ?? 0;
  const epNum = epIdx + 1;
  const hasNextEp = epIdx < 2;
  const partnerAva = ac.call.avatarImg
    ? `<img src="${ac.call.avatarImg}" alt="${esc(ac.call.partner)}" width="44" height="44" style="width:44px;height:44px;object-fit:contain;border-radius:12px;background:#F0F9FF;padding:2px;flex-shrink:0"/>`
    : renderCharacter(ac.call.mascot, 'talk', 42);
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="v9-call-sheet">
        <div class="v10-overlay-top" style="padding:0 0 10px;margin-bottom:10px">
          <button class="v10-close-btn" data-action="end-call" aria-label="结束通话">✕</button>
          <div class="v10-prog-wrap">
            ${renderKineticBar({
              id: 'call-top',
              pct,
              theme: ac.finished ? 'gold' : 'green',
              rewardFull: Boolean(ac.finished),
              size: 'md',
              railStyle: 'flex:1'
            })}
            <span class="v10-prog-pill">${Math.min(ac.turnIdx + 1, ac.call.turns.length)}/${ac.call.turns.length}</span>
          </div>
          <div class="v10-mini-hud">
            <span style="color:#F59E0B">${[0, 1, 2].map(i => (doneEps.includes(i) || (ac.finished && i === epIdx)) ? '★' : '☆').join('')}</span>
            <span id="call-clock" style="color:#64748B;font-size:11.5px">${formatClockFn(ac.seconds)}</span>
          </div>
        </div>

        <div class="v9-ctx-strip">
          <div style="min-width:0">
            <div style="font-size:13.5px;font-weight:900;color:#0F172A">${ac.call.icon} ${esc(ac.call.title)} · <span style="color:#0284C7">第 ${epNum}/3 段 (${esc(ac.call.epLabel || '实景')})</span></div>
            <div style="font-size:11.5px;font-weight:700;color:#475569">🤖 ${esc(ac.call.partner)} &nbsp;|&nbsp; ${esc(ac.call.sceneTag || '')} · 第 ${Math.min(ac.turnIdx + 1, ac.call.turns.length)}/${ac.call.turns.length} 轮</div>
          </div>
          <span class="c-tag" style="background:#FEF3C7;color:#92400E">${gq.enabled ? '⚡ Whisper' : '语音模式'}</span>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:4px 0 10px" id="call-scroll">
          ${ac.history.map(m => m.who === 'partner' ? `
            <div style="display:flex;align-items:flex-start;gap:8px">
              ${partnerAva}
              <div class="v9-chat-partner">
                <div style="font-size:15px;font-weight:900;color:#0F172A">${renderClickableWords(m.pt, ac.lang)}</div>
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
          <div class="w-card" style="text-align:center;background:#EDF9E7;border:2px solid #86EFAC;padding:14px">
            <div style="font-size:24px;margin-bottom:4px">${[0, 1, 2].map(i => (doneEps.includes(i) || i === epIdx) ? '⭐' : '☆').join(' ')}</div>
            <div style="font-size:17px;font-weight:900;color:#15803D;margin-bottom:6px">🎉 第 ${epNum} 段剧情通关！点亮第 ${epNum} 颗星 · +${ac.call.epXp || 25} XP</div>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${hasNextEp ? `<button class="d-btn d-btn-green" style="width:100%" data-action="start-call" data-id="${esc(ac.call.id)}" data-ep="${epIdx + 1}">📞 继续第 ${epNum + 1} 段（点亮第 ${epNum + 1} 颗星）→</button>` : ''}
              <button class="d-btn ${hasNextEp ? 'd-btn-ghost d-btn-sm' : 'd-btn-green'}" style="width:100%" data-action="end-call">${hasNextEp ? '先返回通话大厅' : '🏆 3 星全满！收下奖励返回'}</button>
            </div>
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

export function renderV9ProfileView({ course, profile, authState, items, cards, stats, achievements, voices, audioStatus, threeYearPlan, collectibleCards, rarityConfig, modals, modalLabels, isStandalone, weekCheckins, freezes, groqShowKey }) {
  const lv = Math.floor((profile.xp || 0) / 100) + 1;
  const leagueTitle = lv >= 10 ? '👑 黄金联赛 · 大师组' : lv >= 5 ? '🥈 白银联赛 · 进阶组' : '🏆 青铜联赛 · 新秀组';
  const todayXp = profile.today_xp || 0;
  const goalXp = Math.max(1, profile.daily_goal_xp || 60);
  const todayPct = Math.min(100, Math.round((todayXp / goalXp) * 100));
  const gq = getGroqConfig();
  const heroMeta = COUNTRY_HERO_META[course.id] || COUNTRY_HERO_META['pt-BR'];

  const days = ['一', '二', '三', '四', '五', '六', '日'];
  const dow = (new Date().getDay() + 6) % 7;
  const wkSet = new Set(weekCheckins || []);

  const tieredBadges = [
    { img: './assets/profile/prof_badge_streak.png', name: '野火连胜 (III)', cur: profile.best_streak || profile.streak_days || 0, target: 30, unit: '天', bar: '#4CA63E' },
    { img: './assets/profile/prof_badge_vocab.png',  name: '词汇达人 (II)',  cur: stats.vocabMastered, target: 50, unit: '词', bar: '#C27D4B' },
    { img: './assets/profile/prof_badge_call.png',   name: '对话能手 (II)',  cur: profile.calls_completed || 0, target: 10, unit: '次', bar: '#2A93D5' },
    { img: './assets/profile/prof_badge_star.png',   name: '摘星达人 (II)',  cur: stats.totalNodeStars, target: 30, unit: '星', bar: '#E09F1F' }
  ];

  return `
    <div class="v15-prof">
    <!-- 1:1 复刻手绘国风全景个人中心头图（切换 11 门语言实时变身对应国家风景！）-->
    <div class="v14-prof-hero v15-hero ${course.id === 'pt-BR' ? 'is-br' : ''}">
      ${renderCountryHeroMedia(course.id)}
      <div class="v14-hero-scrim"></div>
      <div class="v14-hero-top">
        <button class="v15-hero-lang" data-action="open-add-course" title="切换 11 门语言与对应国家风情">
          ${course.flag}<span>${esc(course.shortLabel)}</span><span style="opacity:0.55;font-size:11px">▾</span>
        </button>
        <button class="v15-hero-gear" data-action="v8-open-voice" title="语速与发音设置">
          <img src="./assets/profile/prof_gear.png" alt="设置" width="40" height="40"/>
        </button>
      </div>
      <div class="v15-hero-bottom">
        <div class="v15-hero-title-row">
          <span class="v15-hero-title">${esc(heroMeta.titlePrefix)} · ${esc(heroMeta.honorTitle)}</span>
          <span class="v15-lv-pill"><img src="./assets/profile/prof_lv_star.png" alt="" width="20" height="24"/><span>${lv}级</span></span>
        </div>
        <div>
          <span class="v15-hero-stats">
            <span class="v15-hs-item"><img src="./assets/profile/prof_kpi_flame.png" alt="" width="14" height="17"/> ${profile.streak_days || 0} 连胜</span>
            <span class="v15-hs-dot">·</span>
            <span class="v15-hs-item"><img src="./assets/profile/prof_gem.png" alt="" width="16" height="14"/> ${profile.gems || 0} 宝石</span>
            <span class="v15-hs-dot">·</span>
            <span class="v15-hs-item"><img src="./assets/profile/prof_heart.png" alt="" width="15" height="14"/> ${profile.hearts ?? 5} 生命</span>
          </span>
        </div>
      </div>
    </div>

    <div class="v15-body">
    <!-- 入口 1：「我的」页面顶部常驻 Google 账号绑定 / 云同步卡片 -->
    ${renderProfileAuthCard(authState)}

    <!-- 学习概览（1:1 复刻参考图手绘图标 + 柔和浅彩卡片）-->
    <div class="v15-sec-head">
      <strong>学习概览</strong>
      <button class="v15-whistle" data-action="v8-open-poster" title="生成学习战报">
        <img src="./assets/profile/prof_whistle.png" alt="战报" width="26" height="20"/>
      </button>
    </div>
    <div class="v15-kpi-grid">
      <div class="v15-kpi" style="--kb:#FFF7EC;--kd:#EEDAC3;--kv:#D96838">
        <img class="v15-kpi-img" src="./assets/profile/prof_kpi_flame.png" alt="连胜" width="36" height="44"/>
        <div><span class="v15-kpi-val">${profile.streak_days || 0} 天</span><span class="v15-kpi-lbl">连胜天数</span></div>
      </div>
      <div class="v15-kpi" style="--kb:#FEF7E4;--kd:#EAE0B8;--kv:#7C531E">
        <img class="v15-kpi-img" src="./assets/profile/prof_kpi_bolt.png" alt="经验" width="32" height="44"/>
        <div><span class="v15-kpi-val">${(profile.xp || 0).toLocaleString()} XP</span><span class="v15-kpi-lbl">总经验值</span></div>
      </div>
      <div class="v15-kpi" style="--kb:#EFF8F7;--kd:#CBE3E0;--kv:#1C5F6E">
        <img class="v15-kpi-img wide" src="./assets/profile/prof_kpi_book.png" alt="熟词" width="42" height="34"/>
        <div><span class="v15-kpi-val">${stats.familiar + stats.master} 句</span><span class="v15-kpi-lbl">熟词+大师句</span></div>
      </div>
      <div class="v15-kpi" style="--kb:#FEF3F1;--kd:#F2D2CD;--kv:#C44845">
        <img class="v15-kpi-img" src="./assets/profile/prof_kpi_ribbon.png" alt="星级" width="35" height="42"/>
        <div><span class="v15-kpi-val">${stats.totalNodeStars} 星</span><span class="v15-kpi-lbl">关卡总星级</span></div>
      </div>
    </div>

    <!-- 今日学习目标卡（四态高级动效：空态 / 推进中 / 满格金光待领 / 已领取翡翠荣耀）-->
    ${(() => {
      const goalClaimed = Array.isArray(profile.quest_claimed) && profile.quest_claimed.includes('q_daily_goal');
      const goalReady = todayPct >= 100 && !goalClaimed;
      return `<div class="v15-card v15-goal">
      <img class="v15-goal-target" src="./assets/profile/prof_goal_target.png" alt="今日目标" width="44" height="46"/>
      <div style="flex:1;min-width:0">
        <div class="v15-goal-head">
          <span>今日学习目标 · ${todayXp} / ${goalXp} XP</span>
          <span class="v15-pct-pill ${goalClaimed ? 'is-claimed' : goalReady ? 'is-full' : ''}">${goalClaimed ? '✓ 已达成' : `${todayPct}%`}</span>
        </div>
        <div class="v15-goal-row">
          ${course.id === 'pt-BR'
            ? `<img class="v15-goal-ball-img" src="./assets/profile/prof_goal_soccer.png" alt="" width="22" height="22"/>`
            : `<span class="v15-goal-ball">${heroMeta.ballIcon}</span>`}
          ${renderKineticBar({
            id: 'profile-daily-goal',
            pct: todayPct,
            claimed: goalClaimed,
            rewardFull: true,
            theme: 'green',
            size: 'sm',
            railStyle: 'flex:1'
          })}
          <button class="v15-goal-chest ${goalReady ? 'is-ready' : goalClaimed ? 'is-claimed' : ''}" data-action="${goalReady ? 'claim-daily-goal' : 'open-box'}" title="${goalReady ? '点击领取今日达标 +10 宝石！' : goalClaimed ? '今日目标奖励已领取 · 点击开盲盒' : '每日达标即可领取 +10 宝石'}">
            <img src="./assets/profile/prof_goal_chest.png" alt="目标宝箱" width="28" height="26"/>
            <span class="v15-chest-num">${goalClaimed ? '✓ 已领' : goalReady ? '领+10' : '+10'}</span>
            ${goalClaimed ? '' : `<img class="v15-inline-gem" src="./assets/profile/prof_gem.png" alt="宝石" width="16" height="14"/>`}
          </button>
        </div>
      </div>
    </div>`;
    })()}

    <!-- 本周连胜打卡卡（原图手绘火焰圆徽 + 发光今日节点 + 守护卡金盾）-->
    <div class="v15-card v15-streak">
      <div class="v15-streak-top">
        <span class="v15-streak-title"><img src="./assets/profile/prof_kpi_flame.png" alt="" width="17" height="21"/> 本周连胜打卡 · ${profile.streak_days || 0} 天</span>
        <button class="v15-shield-pill" data-action="v8-buy-freeze">
          <img src="./assets/profile/prof_shield.png" alt="" width="14" height="15"/>
          <span>守护卡 (${freezes}) ·</span>
          <img src="./assets/profile/prof_gem.png" alt="" width="14" height="12"/>
          <span>200</span>
        </button>
      </div>
      <div class="v15-week">
        ${days.map((d, i) => {
          const isLit = wkSet.has(i) || ((profile.streak_days || 0) > 0 && i === dow);
          const isToday = i === dow;
          return `<div class="v15-day ${isToday ? 'today' : ''}">
            <span class="wk">${d}</span>
            <div class="v15-orb-wrap">
              <img class="v15-orb-img ${isLit ? 'lit' : 'off'}" src="./assets/profile/${isLit ? 'prof_orb_on.png' : 'prof_orb_off.png'}" alt="${isLit ? '已签' : '待签'}" width="${isLit ? 46 : 38}" height="${isLit ? 46 : 38}"/>
            </div>
            <span class="st">${isToday ? '今日' : (isLit ? '已签' : '待签')}</span>
          </div>`;
        }).join('')}
      </div>
      <div class="v15-streak-foot">
        守护卡可在漏签 1 天时自动保住连胜 · 当前宝石：
        <img class="v15-inline-gem" src="./assets/profile/prof_gem.png" alt="" width="15" height="13"/>
        <strong>${profile.gems || 0}</strong>
      </div>
    </div>

    <!-- 分级成就勋章库（1:1 复刻 4 枚手绘月桂盾牌徽章）-->
    <div class="v15-sec-head">
      <strong>分级成就勋章库 (${achievements.filter(a => a.ok).length}/${achievements.length})</strong>
      <span class="v15-sec-link">阶段成长 ›</span>
    </div>
    <div class="v15-ach-grid">
      ${tieredBadges.map((b, bi) => {
        const pct = Math.min(100, Math.round((b.cur / b.target) * 100));
        return `<div class="v15-ach-card">
          <img class="v15-ach-badge" src="${b.img}" alt="${esc(b.name)}" width="48" height="48"/>
          <div style="flex:1;min-width:0">
            <div class="v15-ach-name">${b.name}</div>
            <div class="v15-ach-row">
              ${pct > 0 ? `<span class="v15-ach-pct" style="color:${b.bar}">●${pct}%</span>` : ''}
              ${renderKineticBar({
                id: `prof-ach-${bi}`,
                pct,
                claimed: pct >= 100,
                theme: 'custom',
                color: b.bar,
                size: 'xs',
                railStyle: 'flex:1;min-width:24px'
              })}
              <span class="v15-ach-cnt">${b.cur} / ${b.target}${b.unit}</span>
            </div>
          </div>
        </div>`;
      }).join('')}
    </div>

    <!-- iOS Grouped Tools & Settings -->
    <div class="v9-ios-group">
      <button class="v9-ios-row" data-action="v8-open-mic"><span>🎙️ 麦克风测试与环境噪声自检</span><span style="color:#64748B">检测 dB ›</span></button>
      <button class="v9-ios-row" data-action="v8-open-voice"><span>🎚️ 5 档发音语速 & 男女声偏好</span><span style="color:#64748B">${profile.default_rate || 1.0}x ›</span></button>
      <button class="v9-ios-row" data-action="v8-open-storage"><span>💾 离线语音包与存储空间管理</span><span style="color:#64748B">查看/清理 ›</span></button>
      <button class="v9-ios-row" data-action="v8-open-pron"><span>📘 ${esc(course.fullLabel)}发音核心指南</span><span style="color:#64748B">速查 ›</span></button>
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
          ${renderKineticBar({ id: `prof-modal-${k}`, pct, theme: 'custom', color: info.color, size: 'sm' })}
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
    </div>
    </div>
  `;
}

export function renderV9VictoryCard({ ses, acc, isBlitz, prevBest }) {
  const starPass = ses.starPass || 1;
  const stars = ses.nodeKey ? Math.min(3, ses.earnedStars || starPass) : (acc >= 90 ? 3 : acc >= 60 ? 2 : 1);
  const canUpgradeNext = Boolean(ses.nodeKey && ses.dayMeta && stars < 3);
  const nextPass = Math.min(3, stars + 1);
  const wrongCnt = (ses.wrongs || []).length;
  const comboBonus = (ses.maxCombo || 0) * 2;
  const passNames = ['', '第 1 遍 · 理解入门 ★', '第 2 遍 · 语境变式升级 ★★', '第 3 遍 · 母语盲听实战 ★★★'];
  const ribbonText = ses.nodeKey
    ? `${passNames[starPass] || '微课通关'} · 达成！`
    : (acc >= 95 ? 'PERFEITO! 完美过关' : acc >= 75 ? 'EXCELENTE! 干得漂亮' : 'BOM TRABALHO! 继续加油');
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
      <h2 style="position:relative;z-index:2;margin:2px 0 4px;font-size:23px;font-weight:900;color:#0F172A">
        ${isBlitz ? `50题冲刺：${ses.correctCount} / ${ses.queue.length} 分` : stars >= 3 ? '🏆 3 星全满！彻底掌握！' : `点亮第 ${stars} 颗星！太棒啦！`}
      </h2>
      <div style="position:relative;z-index:2;font-size:12.5px;font-weight:800;color:#64748B;margin-bottom:12px">
        ${isBlitz ? `历史最高 ${prevBest}/50 · 正确率 ${acc}%` : canUpgradeNext ? `下一遍将略有变化并升级难度：${nextPass === 2 ? '自然语速 + 地道语境变式' : '快语盲听 + 拼句与开口输出'}` : '三遍螺旋巩固完成，记忆牢固度翻倍！'}
      </div>
      <div class="profile-kpi-grid" style="position:relative;z-index:2;margin:0 0 10px">
        <div class="kpi-card" style="background:#EFF8FF;border-color:#BAE6FD;justify-content:center"><div><strong style="color:#0284C7">⚡ +${ses.xpEarned} XP</strong><span>经验值</span></div></div>
        <div class="kpi-card" style="background:#ECFDF5;border-color:#A7F3D0;justify-content:center"><div><strong style="color:#15803D">🎯 ${acc}%</strong><span>准确率</span></div></div>
      </div>
      <div style="position:relative;z-index:2;background:#FEF9C3;border:1.5px solid #FDE047;border-radius:14px;padding:7px 10px;font-size:12px;font-weight:900;color:#854D0E;margin-bottom:12px">
        🎁 基础 ${Math.max(0, ses.xpEarned - comboBonus)} XP · 连击 +${comboBonus} XP · 宝石 +${stars >= 3 ? 15 : 10} 💎 · 盲盒 +1
      </div>
      ${canUpgradeNext ? `
        <button class="d-btn d-btn-green" style="position:relative;z-index:2;width:100%;margin-bottom:8px" data-action="v11-launch-day" data-lang="${esc(ses.dayMeta.lang)}" data-day="${ses.dayMeta.dayNo}" data-scidx="${ses.dayMeta.scIdx}" data-key="${esc(ses.nodeKey)}" data-pass="${nextPass}">
          ${nextPass === 2 ? '🚀 继续第 2 遍 · 变式升级（点亮 ★★）→' : '🔥 冲击第 3 遍 · 母语实战（点亮 ★★★）→'}
        </button>
      ` : ''}
      <div class="grid-2" style="position:relative;z-index:2">
        <button class="d-btn ${canUpgradeNext ? 'd-btn-ghost' : 'd-btn-green'}" data-action="close-lesson">返回学习地图</button>
        ${wrongCnt > 0 ? `<button class="d-btn d-btn-orange" data-action="v8-review-wrong">复盘错题 (${wrongCnt})</button>` : `<button class="d-btn d-btn-gold" data-action="finish-open-box">去开盲盒 🎁</button>`}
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
