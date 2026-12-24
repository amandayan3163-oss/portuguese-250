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

  const weeksHtml = Array.from({ length: visibleWeeks }).map((_, wkIdx) => {
    const wkDays = allDays.slice(wkIdx * 5, wkIdx * 5 + 5);
    const wkTheme = V9_TEN_STAGES[(mObj.st + wkIdx) % V9_TEN_STAGES.length];
    const wkSc = wkDays[0]?.sc || POLYGLOT_SCENES[0];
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
        : (p === 3 ? `<div class="v9-map-mascot" style="left:5%;opacity:0.95">${renderCharacter(wkTheme.buddy || 'speaker', 'cheer', 82)}</div>` : '');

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

    return `
      <div class="v11-week-banner" style="--wk-col:${wkTheme.col};--wk-bd:${wkTheme.col}44">
        <div style="min-width:0">
          <strong>第 ${wkIdx + 1} 周 · ${wkSc.icon} ${esc(wkSc.label)}（Day ${wkDays[0]?.dayNo}–${wkDays[wkDays.length - 1]?.dayNo}）</strong>
          <small>5 节 20 分钟微课（共 25 句 + 50 新词）· 本周进度 ${wkDone}/${wkDays.length}</small>
        </div>
        <button class="d-btn d-btn-ghost d-btn-sm" style="min-height:34px;padding:4px 10px;white-space:nowrap" data-action="${isBr ? 'start-blitz' : 'v8-start-lab'}" data-tier="${wkTheme.tier}" data-unit="${(wkIdx % 5) + 1}" data-mode="boss">🔥 50题/Boss</button>
      </div>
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
        <div class="w-card" style="padding:12px 14px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
            <div style="min-width:0;flex:1">
              <div style="font-size:15px;font-weight:900;color:#0F172A">${esc(e.pt_br)}</div>
              <div style="font-size:12.5px;font-weight:700;color:#64748B;margin-top:2px">${esc(e.zh)}</div>
              <span class="err-note">⚠️ ${esc(e.reason || '待巩固')} · 上次得分 ${e.score ?? 55}分</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:5px;flex-shrink:0">
              <button class="d-btn d-btn-orange d-btn-sm" style="white-space:nowrap;min-height:34px" data-action="v8-retry-wrong" data-id="${esc(e.id)}">练习 🎤</button>
              <button class="f-chip" style="padding:3px 8px;font-size:11px" data-action="v14-toggle-err-rev" data-id="${esc(e.id)}">🔍 深度复盘</button>
            </div>
          </div>
          ${e.expanded && e.review ? renderErrorReviewCard(e.review, course.ttsLang) : ''}
        </div>
      `).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:24px;color:#64748B;font-weight:800">✨ 错题本很干净！练习或小游戏中答错的句子会自动带着 4 维复盘归档到这里。</div>`}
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

  const PHONE_W_SVG = `<svg viewBox="0 0 24 24" width="17" height="17" fill="#FFFFFF" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>`;
  const BOOK_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#64748B" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 1 2 17.5v-12z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 0 2.5-2.5v-12z"/></svg>`;
  const STAR_SVG = (on) => `<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M12 2.5l2.82 5.72 6.31.92-4.57 4.45 1.08 6.29L12 16.9l-5.64 2.98 1.08-6.29L2.87 9.14l6.31-.92L12 2.5z" fill="${on ? '#FBBF24' : '#E2E8F0'}" stroke="${on ? '#D97706' : '#94A3B8'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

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
        const topCol = call.year === 3 ? '#FBBF24' : call.year === 2 ? '#60C5F8' : '#74E06B';
        const avaBg = call.year === 3 ? '#FFFBEB' : call.year === 2 ? '#EFF8FF' : '#ECFDF5';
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
                  <img src="${call.avatarImg || './assets/avatars/parrot_call_barista.png'}" alt="${esc(call.partner)}" width="72" height="64"/>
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
            <div class="p-rail" style="flex:1"><div class="p-fill" style="width:${pct}%;background:#58CC02"></div></div>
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

export function renderV9ProfileView({ course, profile, items, cards, stats, achievements, voices, audioStatus, threeYearPlan, collectibleCards, rarityConfig, modals, modalLabels, isStandalone, weekCheckins, freezes, groqShowKey }) {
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
    { ico: '🔥', name: '野火连胜 (III)', cur: profile.best_streak || profile.streak_days || 0, target: 30, unit: '天', hx: 'linear-gradient(180deg,#58CC02,#2F9E00)', bar: '#58CC02' },
    { ico: '📖', name: '词汇达人 (II)', cur: stats.vocabMastered, target: 50, unit: '词', hx: 'linear-gradient(180deg,#C27D4B,#8C4F23)', bar: '#C27D4B' },
    { ico: '📣', name: '对话能手 (II)', cur: profile.calls_completed || 0, target: 10, unit: '次', hx: 'linear-gradient(180deg,#38BDF8,#0284C7)', bar: '#0EA5E9' },
    { ico: '🏆', name: '摘星达人 (II)', cur: stats.totalNodeStars, target: 30, unit: '星', hx: 'linear-gradient(180deg,#FDE047,#D97706)', bar: '#F59E0B' }
  ];

  return `
    <!-- 1:1 复刻国风全景个人中心头图（切换 11 门语言实时变身对应国家风景！）-->
    <div class="v14-prof-hero">
      ${renderCountryHeroMedia(course.id)}
      <div class="v14-hero-scrim"></div>
      <div class="v14-hero-top">
        <div>
          <button class="v14-hero-lang-pill" data-action="open-add-course" title="切换 11 门语言与对应国家风情">
            ${course.flag}<span>${esc(course.shortLabel)}</span><span style="opacity:0.6;font-size:11px">▾</span>
          </button>
          <div><span class="v14-hero-league-pill">${leagueTitle}</span></div>
        </div>
        <button class="v14-hero-gear" data-action="v8-open-voice" title="语速与发音设置">⚙️</button>
      </div>
      <div class="v14-hero-bottom">
        <div class="v14-hero-title-row">
          <span class="v14-hero-title">${esc(heroMeta.titlePrefix)} · ${esc(heroMeta.honorTitle)}</span>
          <span class="v14-hero-lv-badge">★ ${lv}级</span>
        </div>
        <div>
          <span class="v14-hero-stats-pill">
            <span>🔥 ${profile.streak_days || 0} 连胜</span>
            <span style="opacity:0.35">·</span>
            <span>💎 ${profile.gems || 0} 宝石</span>
            <span style="opacity:0.35">·</span>
            <span>❤️ ${profile.hearts ?? 5} 生命</span>
          </span>
        </div>
      </div>
    </div>

    <!-- 学习概览（1:1 复刻 2x2 亮彩 3D 渐变数据卡）-->
    <div class="v14-sec-head">
      <strong>学习概览</strong>
      <button class="f-chip" style="padding:3px 10px;font-size:11.5px" data-action="v8-open-poster">📸 生成战报</button>
    </div>
    <div class="v14-kpi-grid">
      <div class="v14-kpi-box" style="--k-grad:linear-gradient(135deg,#FF9B26,#FF6B1A);--k-deep:#D64E00;--k-sh:rgba(255,107,26,0.45)">
        <span class="v14-kpi-ico">🔥</span>
        <div><span class="v14-kpi-val">${profile.streak_days || 0} 天</span><span class="v14-kpi-lbl">连胜天数</span></div>
      </div>
      <div class="v14-kpi-box dark-txt" style="--k-grad:linear-gradient(135deg,#FFE047,#F8B916);--k-deep:#D49300;--k-sh:rgba(245,158,11,0.42)">
        <span class="v14-kpi-ico">⚡</span>
        <div><span class="v14-kpi-val">${(profile.xp || 0).toLocaleString()} XP</span><span class="v14-kpi-lbl">总经验值</span></div>
      </div>
      <div class="v14-kpi-box" style="--k-grad:linear-gradient(135deg,#42B8F8,#1689DB);--k-deep:#0E6AB3;--k-sh:rgba(28,176,246,0.42)">
        <span class="v14-kpi-ico">📖</span>
        <div><span class="v14-kpi-val">${stats.familiar + stats.master} 句</span><span class="v14-kpi-lbl">熟词+大师句</span></div>
      </div>
      <div class="v14-kpi-box" style="--k-grad:linear-gradient(135deg,#FF746B,#EE4444);--k-deep:#C62828;--k-sh:rgba(239,68,68,0.42)">
        <span class="v14-kpi-ico">⭐</span>
        <div><span class="v14-kpi-val">${stats.totalNodeStars} 星</span><span class="v14-kpi-lbl">关卡总星级</span></div>
      </div>
    </div>

    <!-- 今日学习目标卡（带国风球标 + 宝箱奖励）-->
    <div class="v14-goal-card">
      <span style="font-size:30px;line-height:1;flex-shrink:0">🎯</span>
      <div style="flex:1;min-width:0">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:900;color:#0F172A">
          <span>今日学习目标 · ${todayXp} / ${goalXp} XP</span>
          <span style="color:#64748B;font-size:12.5px">${todayPct}%</span>
        </div>
        <div class="v14-goal-bar-wrap">
          <div class="v14-goal-bar-fill" style="width:${Math.max(4, todayPct)}%"></div>
          <span class="v14-goal-ball" style="left:${Math.max(6, Math.min(94, todayPct))}%">${heroMeta.ballIcon}</span>
        </div>
      </div>
      <button class="v14-goal-chest" data-action="open-box" title="每日达标开启盲盒/宝箱">
        <img src="./assets/avatars/parrot_chest_gold.png" alt="目标宝箱" width="38" height="38" style="width:38px;height:38px;object-fit:contain"/>
        <span>+10 💎</span>
      </button>
    </div>

    <!-- 本周连胜打卡卡（带国风主题草坪/主题条 + 火焰今日节点 + 守护卡）-->
    <div class="v14-streak-card">
      <div class="v14-streak-top">
        <strong style="font-size:15px;color:#0F172A">🔥 本周连胜打卡 · ${profile.streak_days || 0} 天</strong>
        <button class="v14-shield-pill" data-action="v8-buy-freeze">🛡️ 守护卡 (${freezes}) · 💎 200</button>
      </div>
      <div class="v14-streak-turf" style="--turf-grad:${heroMeta.turfGrad};--turf-line:${heroMeta.turfLine}">
        ${days.map((d, i) => {
          const isLit = wkSet.has(i) || ((profile.streak_days || 0) > 0 && i === dow);
          const isToday = i === dow;
          return `<div class="v14-st-day">
            <span class="wk">${d}</span>
            <div class="v14-st-orb ${isLit ? 'lit' : ''}">🔥</div>
            <span class="st">${isToday ? '今日' : (isLit ? '已签' : '待签')}</span>
          </div>`;
        }).join('')}
      </div>
      <div style="font-size:11.5px;color:#64748B;font-weight:700;margin-top:8px">守护卡可在漏签 1 天时自动保住连胜 · 当前宝石：💎 ${profile.gems || 0}</div>
    </div>

    <!-- 分级成就勋章库（1:1 复刻六角徽章 2x2 卡片）-->
    <div class="v14-sec-head">
      <strong>分级成就勋章库 (${achievements.filter(a => a.ok).length}/${achievements.length})</strong>
      <span style="font-size:12px;font-weight:800;color:#0284C7">阶段成长 ›</span>
    </div>
    <div class="v14-ach-grid">
      ${tieredBadges.map(b => {
        const pct = Math.min(100, Math.round((b.cur / b.target) * 100));
        return `<div class="v14-ach-card">
          <div class="v14-hex-shield" style="--hx-grad:${b.hx}">${b.ico}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13px;font-weight:900;color:#0F172A;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${b.name}</div>
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#64748B;margin:3px 0 4px">
              <span style="color:${b.bar}">${pct}%</span><span>${b.cur} / ${b.target}${b.unit}</span>
            </div>
            <div class="p-rail" style="height:7px"><div class="p-fill" style="width:${Math.max(4, pct)}%;background:${b.bar}"></div></div>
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

    <!-- 10-Costume Arara Showcase Wardrobe (Preserved!) -->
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
