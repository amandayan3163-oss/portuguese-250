import { db, todayStr, getJourneyDay } from './db/indexeddb.js';
import { renderKineticBar, hydrateProgressBars, triggerClaimBurst } from './ui/progress-fx.js';
import { videoLiveMotion } from './ui/video-live-motion.js';
import {
  MODALS,
  MODAL_LABELS,
  SPEED_PROFILES,
  SCENE_LABELS,
  createEmptyMeta,
  getPassedModalCount,
  applyReviewResult,
  buildSessionQueue,
  normalizeText
} from './engine/srs-cross-modal.js';
import {
  configureAudio,
  getAudioStatus,
  getChineseVoiceStatus,
  setManualVoice,
  setManualZhVoice,
  listBrazilianVoices,
  listChineseVoices,
  playSfx,
  playTextOrSentence,
  stopPlayback,
  hasSpeechRecognition,
  listenForSpeech,
  stopRecognition,
  scorePronunciation,
  prefetchVoices
} from './engine/audio-eval.js';
import {
  RARITY_CONFIG,
  COLLECTIBLE_CARDS,
  CARD_BACKS,
  FURNACE_SHOP,
  updateStreakOnStudy,
  isIceBreakStreak,
  openBlindBox
} from './engine/gacha-streak.js';
import {
  getGameRank,
  initMatchBoard,
  attemptMatch,
  initBubbleGame,
  tapBubble,
  initFlashGame,
  answerFlash,
  initMemoryGame,
  flipMemoryCard,
  initClozeGame,
  answerCloze
} from './engine/mini-games.js';

function getAllGamePoints(profile) {
  return (profile.match_total || 0)
    + (profile.bubble_total || 0)
    + (profile.flash_total || 0)
    + (profile.memory_total || 0)
    + (profile.cloze_total || 0);
}
import { renderCharacter } from './ui/mascots.js';
import { VOICE_CALLS } from '../data/calls/voice-calls.js';
import { getCallsCatalogForLang, buildCallEpisode } from '../data/calls/call-300-engine.js';
import { DICT_EXTRA } from '../data/vocab/dict-extra.js';
import {
  FLAGS_SVG,
  ALL_COURSE_IDS,
  COURSE_NAV_LIST,
  POLYGLOT_TIERS,
  POLYGLOT_SCENES,
  POLYGLOT_TOTAL_PER_LANG,
  getPolyglotPack,
  getPolyglotLessonSlice,
  getPolyglotProgressiveDaySlice,
  getPolyglotBatch,
  getPolyglotSentenceAt,
  PTPT_VOCAB_PAIRS,
  PTPT_GRAMMAR_TIPS
} from '../data/courses/registry.js';
import {
  PRON_GUIDES,
  FALSE_FRIENDS,
  CONTRACTION_PUZZLES,
  BALANCE_SCALES,
  SPOT_ERROR_ITEMS,
  CONJ_LAB_QUIZ,
  GRAMMAR_FLIP_CARDS,
  SCENE_STRIPE_COLORS
} from '../data/v8/grammar-arcade-data.js';
import {
  getMazePuzzlesForLang,
  getPicQuizForLang,
  getPriceDrillsForLang,
  getCategoryBubblesForLang,
  getParticleBubbleForLang,
  getGenderBasketForLang,
  getHexVerbsForLang,
  getVerbMatrixForLang,
  getBossQuestionsForLang,
  getTimelineForLang
} from '../data/v8/polyglot-arcade-engine.js';
import { buildErrorReview, renderErrorReviewCard } from './engine/error-review.js';
import {
  hasRecordedClip,
  playMyRecording,
  startSelfRecord,
  stopSelfRecord,
  startMicMonitor,
  stopMicMonitor,
  startMetronome,
  stopMetronome,
  filterVoiceByGender,
  getStorageReport,
  clearAudioCacheOnly,
  clearRecordedClip,
  buildSharePosterCanvas,
  shareOrDownloadPoster
} from './engine/v8-audio-tools.js';
import {
  renderClickableWords,
  renderV8ArcadeHub,
  renderV8StreakChainCard,
  renderV8Modal,
  renderV8LabOverlay
} from './ui/v8-views.js';
import {
  V9_TEN_STAGES,
  V11_THREE_YEAR_MONTHS,
  renderAraraPose,
  renderV9TopBar,
  renderV9StageMap,
  renderV9GamesHub,
  getAllV15Games,
  renderV9FurnaceHub,
  renderV13CallsHub,
  renderV9CallOverlay,
  renderV9ProfileView,
  renderV9VictoryCard,
  renderV9ChestModal
} from './ui/v9-screens.js';
import {
  buildWeeklyVideoLesson,
  createVideoLessonState,
  matchVideoSpokenReply,
  renderVideoLessonOverlay
} from './ui/video-lesson.js';
import {
  createInitialAuthState,
  initSilentAuth,
  signInAsAnonymousGuest,
  signInWithGoogleOAuth,
  bindOrSignInWithGoogle,
  signOutToGuest,
  saveAuthConfig,
  hasEnteredAsGuest,
  detectOAuthCallbackError,
  scheduleCloudSync,
  pushCloudProgressNow,
  mergeCloudProfile
} from './engine/auth-sync.js';
import {
  renderAuthLoginPage,
  renderFirstWinBindModal,
  renderAuthSetupModal,
  renderIdentityConflictModal
} from './ui/auth-view.js';
import {
  playV9Sfx,
  burstConfetti,
  floatBadge,
  haptic
} from './engine/v9-juice.js';
import {
  GROQ_MODELS,
  getGroqConfig,
  saveGroqConfig,
  canUseMediaRecorder,
  startGroqRecording,
  isGroqRecording,
  stopGroqRecordingWithTail,
  cancelGroqRecording,
  getLastGroqClipUrl,
  transcribeWithGroq,
  scoreFuzzyMatch,
  toIso6391
} from './engine/groq-whisper.js';
import {
  THREE_YEAR_PLAN,
  FINE_SCENES,
  FINE_SCENE_MAP,
  getMatrixTotalCount,
  generateMatrixSentences,
  getDayPlan
} from '../data/curriculum/three-year-engine.js';

const UNIT_THEMES = [
  { name: '浅粉', color: '#F0A4C8', deep: '#D381A8', bg: '#FDF0F6', bd: '#F3CCE0', ink: '#8E3762' },
  { name: '天蓝', color: '#6AC3F0', deep: '#49A3D4', bg: '#EBF6FD', bd: '#C6E4F7', ink: '#1B5E86' },
  { name: '暖杏', color: '#F5B567', deep: '#D89646', bg: '#FFF4E6', bd: '#F7DEC1', ink: '#8C4F16' },
  { name: '浅紫', color: '#C2A5F2', deep: '#9F80D6', bg: '#F4EFFD', bd: '#DDD0F6', ink: '#5C3A92' },
  { name: '薄荷', color: '#72D1BE', deep: '#4DB19D', bg: '#EAF8F5', bd: '#C0E7DF', ink: '#1B665A' },
  { name: '羽绿', color: '#78CE6C', deep: '#59AF4E', bg: '#EDF8EE', bd: '#CBE8CD', ink: '#256430' }
];

const TIER_PILL_COLORS = {
  T1: ['#FDF0F6', '#F3CCE0', '#8E3762'],
  T2: ['#E8F4FC', '#BEDDF4', '#1B5E86'],
  T3: ['#F2ECFC', '#D8C9F3', '#5A3A92'],
  T4: ['#FFF3E3', '#F5D6B3', '#8C4F16'],
  T5: ['#FFECEC', '#F4C6C6', '#943030'],
  T6: ['#E6F7F3', '#BAE4DA', '#1B665A']
};

const BR_FLAG_SVG = FLAGS_SVG['pt-BR'];

const SPEAKER_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M4.5 9.5H8L12.8 5.5V18.5L8 14.5H4.5C3.95 14.5 3.5 14.05 3.5 13.5V10.5C3.5 9.95 3.95 9.5 4.5 9.5Z" fill="currentColor"/><path d="M16 9.2C17.1 10.1 17.6 11 17.6 12C17.6 13 17.1 13.9 16 14.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18.6 6.8C20.3 8.2 21.1 10 21.1 12C21.1 14 20.3 15.8 18.6 17.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/></svg>`;

function isStandalonePwa() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator?.standalone === true;
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

const ORAL_CAT_LABELS = {
  all: '全部',
  self_intro: '自我介绍',
  brazil_life: '巴西生活',
  work: '工作职业',
  family: '家庭日常',
  city: '城市印象',
  future: '未来规划'
};

function fineSceneLabel(id) {
  const s = FINE_SCENE_MAP[id];
  return s ? `${s.icon} ${s.label}` : (SCENE_LABELS[id] || id);
}

const appEl = document.getElementById('app');
const WAVE_H = [32, 60, 86, 48, 96, 68, 40, 88, 72, 50, 92, 58, 36, 82, 64, 48];

const state = {
  manifest: null,
  audioManifest: null,
  vocabManifest: null,
  tierData: new Map(),
  allSentences: [],
  vocabList: [],
  vocabToSentences: new Map(),
  profile: null,
  items: null,
  cards: null,
  citizenshipProgress: { oral: [], topics: [], writing: [], listening: [] },
  citizenshipData: { oral: [], topics: [], writing: [], listening: [] },
  citSub: 'oral', // oral | topics | writing | listening
  citOralCat: 'all',
  citWriteGenre: 'carta_do_leitor',
  citExpanded: new Set(),
  citReveal: new Set(),
  metaMap: new Map(),
  vocabMetaMap: new Map(),
  activeTab: 'learn', // learn | citizenship | calls | games | furnace | bank | profile
  activeTier: 'T1',
  callYearFilter: 'all', // all | 1 | 2 | 3
  callSearchQuery: '',
  callVisibleLimit: 24,
  callStarsByLang: {},
  bankSub: 'sentences', // sentences | vocab | matrix | starred
  bankQuery: '',
  vocabCelpeOnly: false,
  matrixScene: 'all',
  matrixSeed: 1,
  matrixPreview: [],
  vocabExpanded: new Set(),
  // V7.0 全局 11 门语言课程切换
  activeCourse: 'pt-BR',
  activePolyTier: 'T1',
  expandPolyLessons: false,
  polyPreviewSeed: 1,
  // V8.0 91 页参考全能态
  v8Lab: null,
  wrongLog: [],
  errFilterScene: 'all',
  v8VoiceGender: 'female',
  v8StreakFreezes: 1,
  v8WeekCheckins: [],
  v8PosterCanvas: null,
  // V9.0 / V11.0 三年 36 月 1,095 节微课可视化地图 / 游戏分组 / 回炉子页
  v9StageIdx: 0,
  v11Year: 1,
  v11MonthIdx: 0,
  v11ExpandMonth: false,
  v9GameGroup: 'hot',
  v9GameSearch: '',
  v9FurnaceSub: 'all',
  v9FurnaceSearch: '',
  dictFurnace: [],
  dictFurnaceByLang: Object.fromEntries(ALL_COURSE_IDS.map(id => [id, []])),
  courseStars: Object.fromEntries(ALL_COURSE_IDS.filter(id => id !== 'pt-BR').map(id => [id, {}])),
  courseChests: Object.fromEntries(ALL_COURSE_IDS.filter(id => id !== 'pt-BR').map(id => [id, {}])),
  dictOpenId: null,
  langSub: 'en',
  enScene: 'all',
  langProgress: { en: [], ptpt: [] },
  modalDialog: null,
  deferredInstallPrompt: null,
  // 练习会话
  session: null,
  // 电话语音对话
  activeCall: null,
  callTimerId: null,
  // V15.0 实景视频通话课程
  activeVideoLesson: null,
  vlAutoTimerId: null,
  // V16.0 默认静默游客 + Google 无感转正认证与云同步
  authState: createInitialAuthState(),
  authOverlay: null,      // null | { reason: 'profile' | 'first_win' | 'manual' }
  authLoading: false,
  // 小游戏
  matchGame: null,
  matchTimerId: null,
  bubbleGame: null,
  bubbleTimerId: null,
  flashGame: null,
  flashTimerId: null,
  memoryGame: null,
  memoryTimerId: null,
  clozeGame: null,
  guideUnit: null,
  bankWordFocus: null,
  // 音频波形状态
  playing: false,
  playProgress: 0,
  loopOn: false,
  currentRate: 1.0
};

function esc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function normSearch(s = '') {
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function speakGameWord(text, langOverride = null) {
  const clean = String(text || '')
    .replace(/\(.*?\)|（.*?）/g, '')
    .replace(/[✓×✕★☆🔊💡⚡🏆]/g, '')
    .replace(/^[-–—]+/, '')
    .trim();
  if (!clean || clean === '?' || clean === '_') return;
  const lang = langOverride || getCourseInfo().ttsLang || 'pt-BR';
  playTextOrSentence({ text: clean, rate: state.currentRate, lang });
}

function findExamplesForWord(word, entry = null, course = null) {
  const c = course || getCourseInfo();
  const isBr = c.id === 'pt-BR';
  const raw = String(word || '').trim();
  const nw = normSearch(raw);
  const tokens = nw.split(/[\s/,;·]+/).filter(t => t.length >= 2);
  const stem = tokens[0] ? tokens[0].slice(0, Math.max(3, Math.min(tokens[0].length, 5))) : nw;
  const zhKey = String(entry?.zh || '').split(/[；;，,（(]/)[0].trim();

  const out = [];
  const seen = new Set();
  const pushItem = (s) => {
    if (!s || !s.pt_br) return;
    const key = normSearch(s.pt_br);
    if (seen.has(key)) return;
    seen.add(key);
    out.push(s);
  };

  if (entry?.example_pt) {
    pushItem({
      id: `dict_ex_${entry.id || nw}`,
      tier: '词典精选',
      scene: 'dict',
      sceneIcon: '📖',
      pt_br: entry.example_pt,
      zh: entry.example_zh || entry.zh || '',
      ipa_hint: entry.ipa_hint || ''
    });
  }

  const matchesSent = (s, loose = false) => {
    const pt = normSearch(s.pt_br || '');
    const zh = String(s.zh || '');
    if (nw && pt.includes(nw)) return true;
    if (tokens.length && tokens.every(t => pt.includes(t))) return true;
    if (loose) {
      if (stem && stem.length >= 3 && pt.includes(stem)) return true;
      if (zhKey && zhKey.length >= 2 && zh.includes(zhKey)) return true;
    }
    return false;
  };

  if (isBr) {
    if (entry?.id && state.vocabToSentences?.get(entry.id)) {
      state.vocabToSentences.get(entry.id).forEach(pushItem);
    }
    state.allSentences.filter(s => matchesSent(s, false)).forEach(pushItem);
    if (out.length < 6) {
      state.allSentences.filter(s => matchesSent(s, true)).slice(0, 12).forEach(pushItem);
    }
    if (out.length < 8) {
      const mx = generateMatrixSentences({ count: 80, seed: 17 });
      mx.filter(s => matchesSent(s, true)).slice(0, 10).forEach(pushItem);
    }
    if (out.length < 3) {
      state.allSentences.slice(0, 5).forEach(pushItem);
    }
  } else {
    c.sentences.filter(s => matchesSent(s, false)).forEach(pushItem);
    if (out.length < 6) {
      c.sentences.filter(s => matchesSent(s, true)).slice(0, 12).forEach(pushItem);
    }
    if (out.length < 3) {
      c.sentences.slice(0, 5).forEach(pushItem);
    }
  }
  return out.slice(0, 24);
}

function toast(msg, ms = 2200) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el?.remove(), ms);
}

async function init() {
  await db.init();
  await db.migrateLegacyLocalStorage();
  await reloadDb();

  // 构造完整云同步快照（含错题本、多语言星级、宝箱与视频通关，确保零损耗）
  const buildCloudSnapshot = () => {
    const mistakes = [];
    for (const m of state.metaMap.values()) {
      if (m && (m.wrong_count > 0 || m.stage === 'learning')) {
        const s = state.allSentences.find(x => x.id === m.id);
        mistakes.push({ id: m.id, courseId: 'pt-BR', kind: 'sentence', pt: s?.pt_br || '', zh: s?.zh || '', wrongCount: m.wrong_count || 1, mastered: m.stage === 'master' });
      }
    }
    return {
      activeCourse: state.activeCourse,
      profile: state.profile,
      items: state.items,
      cards: state.cards,
      citizenship: state.citizenship,
      courseStars: state.courseStars,
      courseChests: state.courseChests,
      callStarsByLang: state.callStarsByLang,
      mistakes
    };
  };

  // 检测 OAuth 回调是否遇到 identity_already_exists
  const oauthErr = detectOAuthCallbackError();
  if (oauthErr?.isIdentityConflict) {
    state.modalDialog = { type: 'v16_identity_conflict' };
  }

  // 检查是否老用户/已进入过：老用户静默进游客（0 登录墙），全新访问展示 1:1 活力登录页（点绿色按钮秒进）
  const hasLocalHistory = (state.profile.xp || 0) > 0 || Object.keys(state.profile.node_stars || {}).length > 0;
  const shouldAutoGuest = hasEnteredAsGuest() || hasLocalHistory;

  initSilentAuth({
    autoSignInGuest: shouldAutoGuest,
    onAuthChange: (nextAuth) => {
      state.authState = nextAuth;
      if (nextAuth.isLinked) {
        state.authOverlay = null;
        state.authLoading = false;
        scheduleCloudSync(nextAuth, buildCloudSnapshot, (ts) => { state.authState.lastSyncedAt = ts; });
      }
      render();
    },
    onCloudSnapshot: async (snap) => {
      if (snap?.payload?.profile) {
        state.profile = mergeCloudProfile(state.profile, snap.payload.profile);
        await db.saveProfile(state.profile);
        if (snap.updatedAt) state.authState.lastSyncedAt = snap.updatedAt;
        render();
      }
    }
  }).then((initialAuth) => {
    state.authState = initialAuth;
    if (!initialAuth.isLinked && !initialAuth.hasSupabaseSession && !shouldAutoGuest) {
      state.authOverlay = { reason: 'welcome' };
    } else if (initialAuth.hasSupabaseSession && hasLocalHistory) {
      // 首次登录/静默匿名时将已有本地历史进度自动合并上传至 Supabase，绝不清零
      scheduleCloudSync(initialAuth, buildCloudSnapshot, (ts) => { state.authState.lastSyncedAt = ts; });
    }
    render();
  });

  const [mRes, aRes, vRes, oRes, tRes, wRes, lRes] = await Promise.all([
    fetch('./data/manifest.json'),
    fetch('./data/audio_manifest.json'),
    fetch('./data/vocab/manifest.json'),
    fetch('./data/citizenship/oral_qa.json').catch(() => null),
    fetch('./data/citizenship/topic_cards.json').catch(() => null),
    fetch('./data/citizenship/writing_templates.json').catch(() => null),
    fetch('./data/citizenship/listening_briefs.json').catch(() => null)
  ]);
  state.manifest = await mRes.json();
  state.audioManifest = await aRes.json();
  state.vocabManifest = await vRes.json();
  state.citizenshipData = {
    oral: oRes && oRes.ok ? await oRes.json() : [],
    topics: tRes && tRes.ok ? await tRes.json() : [],
    writing: wRes && wRes.ok ? await wRes.json() : [],
    listening: lRes && lRes.ok ? await lRes.json() : []
  };

  configureAudio({
    enabled: state.manifest.audio_pack_enabled === true,
    manifest: state.audioManifest,
    preferredVoice: state.profile.preferred_voice || '',
    preferredZhVoice: state.profile.preferred_zh_voice || ''
  });

  state.activeTier = state.profile.active_tier || 'T1';
  state.currentRate = state.profile.default_rate || 1.0;

  // 先加载 T1 首屏即玩，其余后台加载
  const shards = state.manifest.shards || [];
  if (shards.length) {
    await loadShard(shards[0]);
    rebuildIndexes();
    state.matrixPreview = generateMatrixSentences({ count: 16, seed: state.matrixSeed });
    render();
    prefetchRest(shards.slice(1));
  }

  prefetchVoices();
  registerEvents();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    if (state.activeTab === 'profile') render();
  });
}

async function loadShard(shard) {
  const mod = await import(`../${shard.file}`);
  const rows = mod.default || [];
  const prev = state.tierData.get(shard.tier) || [];
  const merged = [...prev];
  for (const r of rows) if (!merged.find(x => x.id === r.id)) merged.push(r);
  state.tierData.set(shard.tier, merged);
  await db.cachePackMeta(shard);
}

async function prefetchRest(shards) {
  for (const s of shards) {
    try { await loadShard(s); } catch (e) { console.warn('[Shard]', s.id, e); }
  }
  const allVocab = [];
  for (const vs of (state.vocabManifest?.shards || [])) {
    try {
      const ver = encodeURIComponent(vs.version || '3.2.0');
      const mod = await import(`../${vs.file}?v=${ver}`);
      if (Array.isArray(mod.default)) allVocab.push(...mod.default);
    } catch (e) { console.warn('[Vocab]', vs.id, e); }
  }
  state.vocabList = allVocab;
  rebuildIndexes();
  await reloadDb();
  render();
}

function rebuildIndexes() {
  const ordered = [];
  for (const t of ['T1', 'T2', 'T3', 'T4', 'T5', 'T6']) {
    const arr = state.tierData.get(t);
    if (arr) ordered.push(...arr);
  }
  state.allSentences = ordered;
  const map = new Map();
  for (const s of ordered) {
    for (const vid of (s.vocab_ids || [])) {
      if (!map.has(vid)) map.set(vid, []);
      map.get(vid).push(s);
    }
  }
  state.vocabToSentences = map;
}

async function reloadDb() {
  const snap = await db.getStateSnapshot();
  state.profile = snap.profile;
  state.items = snap.items;
  state.cards = snap.cards;
  state.citizenshipProgress = snap.citizenship || { oral: [], topics: [], writing: [], listening: [] };
  state.metaMap = snap.metaMap;
  state.vocabMetaMap = snap.vocabMetaMap;
  try {
    const df = await db.get('inventory', 'dict_furnace');
    state.dictFurnace = Array.isArray(df?.items) ? df.items : [];
  } catch (_) { state.dictFurnace = []; }
  try {
    const ac = await db.get('inventory', 'active_course');
    if (ALL_COURSE_IDS.includes(ac?.value)) state.activeCourse = ac.value;
  } catch (_) {}
  try {
    const dfl = await db.get('inventory', 'dict_furnace_by_lang');
    const map = {};
    for (const id of ALL_COURSE_IDS) {
      map[id] = Array.isArray(dfl?.[id]) ? dfl[id] : (id === 'pt-BR' ? state.dictFurnace : []);
    }
    state.dictFurnaceByLang = map;
  } catch (_) {
    const map = Object.fromEntries(ALL_COURSE_IDS.map(id => [id, []]));
    map['pt-BR'] = state.dictFurnace;
    state.dictFurnaceByLang = map;
  }
  try {
    const cp = await db.get('inventory', 'course_progress');
    const stars = {};
    const chests = {};
    for (const id of ALL_COURSE_IDS) {
      if (id === 'pt-BR') continue;
      stars[id] = cp?.stars?.[id] || {};
      chests[id] = cp?.chests?.[id] || {};
    }
    state.courseStars = stars;
    state.courseChests = chests;
  } catch (_) {}
  try {
    const lp = await db.get('inventory', 'lang_pack_progress');
    state.langProgress = {
      en: Array.isArray(lp?.en) ? lp.en : [],
      ptpt: Array.isArray(lp?.ptpt) ? lp.ptpt : []
    };
  } catch (_) { state.langProgress = { en: [], ptpt: [] }; }
  try {
    const wl = await db.get('inventory', 'wrong_log_v8');
    state.wrongLog = Array.isArray(wl?.items) ? wl.items : [];
  } catch (_) { state.wrongLog = []; }
  try {
    const vp = await db.get('inventory', 'v8_prefs');
    if (vp?.gender) state.v8VoiceGender = vp.gender;
    if (typeof vp?.freezes === 'number') state.v8StreakFreezes = vp.freezes;
    if (Array.isArray(vp?.weekCheckins)) state.v8WeekCheckins = vp.weekCheckins;
  } catch (_) {}
  try {
    const cs = await db.get('inventory', 'call_stars_v13');
    state.callStarsByLang = (cs && typeof cs.data === 'object' && cs.data) ? cs.data : {};
  } catch (_) { state.callStarsByLang = {}; }
}

async function saveCallStars() {
  try { await db.put('inventory', { key: 'call_stars_v13', data: state.callStarsByLang }); } catch (_) {}
}

function buildPolyglotVocabPool(pack) {
  const pool = (pack.dict || []).map(d => ({
    id: d.id,
    word: d.word,
    zh: String(d.zh || '').split('；')[0]
  }));
  const seen = new Set(pool.map(x => x.word.toLowerCase()));
  for (let sc = 0; sc < 8; sc++) {
    const words = pack.sceneWords?.[sc] || [];
    const zhItems = POLYGLOT_SCENES[sc]?.zhItems || [];
    for (let j = 0; j < words.length; j++) {
      const w = words[j];
      const z = zhItems[j];
      if (!w || !z || seen.has(w.toLowerCase())) continue;
      seen.add(w.toLowerCase());
      pool.push({ id: `${pack.id}_sw_${sc}_${j}`, word: w, zh: z });
    }
  }
  return pool;
}

function getCourseInfo(lang = state.activeCourse) {
  const pack = getPolyglotPack(lang);
  if (pack) {
    return {
      id: pack.id,
      shortLabel: pack.shortLabel,
      label: pack.fullLabel,
      fullLabel: pack.fullLabel,
      dictLabel: `${pack.shortLabel}词典`,
      ttsLang: pack.ttsLang,
      flag: FLAGS_SVG[pack.id] || BR_FLAG_SVG,
      badge: pack.badge,
      desc: pack.desc,
      mascot: 'arara',
      pastel: pack.pastel,
      totalCount: POLYGLOT_TOTAL_PER_LANG,
      sceneCount: POLYGLOT_SCENES.length,
      lessonCount: POLYGLOT_SCENES.length * 4,
      pack,
      sentences: getPolyglotBatch(pack, 80, state.polyPreviewSeed || 1),
      dict: pack.dict || [],
      calls: getCallsCatalogForLang(pack.id),
      vocabPool: buildPolyglotVocabPool(pack)
    };
  }
  return {
    id: 'pt-BR',
    shortLabel: '巴葡',
    label: '巴西葡语',
    fullLabel: '巴西葡语',
    dictLabel: '葡语字典',
    ttsLang: 'pt-BR',
    flag: BR_FLAG_SVG,
    badge: 'PT-BR · 巴西葡语',
    mascot: 'arara',
    pastel: { bg: '#F1FAF4', bd: '#CBEAD6', ink: '#1F3D2B', node: '#78CE6C', deep: '#59AF4E' },
    totalCount: state.allSentences.length + getMatrixTotalCount(),
    sceneCount: FINE_SCENES.length,
    lessonCount: Math.ceil(state.allSentences.length / 5),
    pack: null,
    sentences: state.allSentences,
    dict: getAllDictEntries(),
    calls: getCallsCatalogForLang('pt-BR'),
    vocabPool: state.vocabList
  };
}

function getCourseDictFurnace(lang = state.activeCourse) {
  return state.dictFurnaceByLang[lang] || [];
}

async function saveActiveCourseState() {
  try {
    await Promise.all([
      db.put('inventory', { key: 'active_course', value: state.activeCourse }),
      db.put('inventory', { key: 'dict_furnace_by_lang', ...state.dictFurnaceByLang }),
      db.put('inventory', { key: 'dict_furnace', items: state.dictFurnaceByLang['pt-BR'] || [] }),
      db.put('inventory', { key: 'course_progress', stars: state.courseStars, chests: state.courseChests })
    ]);
  } catch (_) {}
}

function renderCourseSwitcher() {
  return `
    <div class="course-switcher-bar" role="tablist" aria-label="切换学习语言（11 门语言）">
      ${COURSE_NAV_LIST.map(o => `
        <button class="cs-pill ${state.activeCourse === o.id ? 'active cs-' + o.id.toLowerCase() : ''}" data-action="switch-course" data-lang="${o.id}" role="tab" aria-selected="${state.activeCourse === o.id}" title="${o.full}">
          ${FLAGS_SVG[o.id] || ''}
          <span>${o.short}</span>
        </button>
      `).join('')}
      <button class="cs-pill cs-add" data-action="open-add-course" title="查看全部 11 门语言课程中心">＋ 全部</button>
    </div>
  `;
}

function getAllDictEntries() {
  const seen = new Set();
  const out = [];
  for (const d of DICT_EXTRA) {
    seen.add(d.word.toLowerCase());
    out.push(d);
  }
  for (const v of state.vocabList) {
    const key = (v.word || '').toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const ex = (state.vocabToSentences.get(v.id) || [])[0];
    out.push({
      id: v.id,
      word: v.word,
      pos: v.pos || '',
      zh: v.zh,
      ipa_hint: v.ipa_hint || '',
      root: v.root || v.word,
      usage: `词根：${v.root || v.word}。${(v.collocations || []).length ? `常用搭配：${v.collocations.join(' / ')}。` : '点击例句喇叭跟读巩固真实语境！'}`,
      collocations: v.collocations || [],
      example_pt: ex?.pt_br || '',
      example_zh: ex?.zh || ''
    });
  }
  return out;
}

async function saveDictFurnace() {
  try {
    await Promise.all([
      db.put('inventory', { key: 'dict_furnace_by_lang', ...state.dictFurnaceByLang }),
      db.put('inventory', { key: 'dict_furnace', items: state.dictFurnaceByLang['pt-BR'] || [] })
    ]);
  } catch (_) {}
}

async function saveLangProgress() {
  try { await db.put('inventory', { key: 'lang_pack_progress', en: state.langProgress.en, ptpt: state.langProgress.ptpt }); } catch (_) {}
}

function registerEvents() {
  window.addEventListener('keydown', (e) => {
    if (!state.session || state.session.done) return;
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        state.session.feedback ? nextQuestion() : checkAnswer();
      }
      return;
    }
    const item = state.session.queue[state.session.index];
    if (!item) return;
    if ((item.modal === 'listen' || item.modal === 'read') && !state.session.feedback) {
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx >= 0 && item.options[idx]) { state.session.selectedOpt = idx; render(); }
    }
    if (e.key === 'Enter') state.session.feedback ? nextQuestion() : checkAnswer();
  });
}

function getStats() {
  const total = state.allSentences.length || 700;
  let learning = 0, familiar = 0, master = 0, furnace = 0;
  const modalPassed = { listen: 0, read: 0, write: 0, speak: 0 };
  for (const s of state.allSentences) {
    const m = state.metaMap.get(s.id);
    if (!m) continue;
    if (m.stage === 'learning') learning++;
    if (m.stage === 'familiar') familiar++;
    if (m.stage === 'master') master++;
    if (m.in_furnace) furnace++;
    for (const k of MODALS) if (m.modals?.[k]?.passed) modalPassed[k]++;
  }
  const vocabMastered = state.vocabList.filter(v => state.vocabMetaMap.get(v.id)?.status === 'mastered').length;
  const totalNodeStars = Object.values(state.profile.node_stars || {}).reduce((a, b) => a + b, 0);
  const starredCount = (state.profile.starred_ids || []).length;
  const matrixCount = getMatrixTotalCount();
  return {
    total, learning, familiar, master, furnace, modalPassed,
    vocabTotal: state.vocabList.length, vocabMastered,
    totalNodeStars, starredCount, matrixCount,
    grandTotalSentences: total + matrixCount
  };
}

function getQuests() {
  const p = state.profile;
  const claimed = new Set(p.quest_claimed || []);
  return [
    { id: 'q_xp', icon: '⚡', label: `今日赚取 ${p.daily_goal_xp} XP`, cur: p.today_xp || 0, target: p.daily_goal_xp || 60, reward: '💎 20', claimed: claimed.has('q_xp') },
    { id: 'q_call', icon: '📞', label: '完成 1 次语音通话', cur: p.today_calls || 0, target: 1, reward: '🎁 盲盒+1', claimed: claimed.has('q_call') },
    { id: 'q_game', icon: '🎮', label: '玩 1 局互动小游戏', cur: p.today_games || 0, target: 1, reward: '✨ 词魂+15', claimed: claimed.has('q_game') }
  ];
}

function getAchievements(stats) {
  const p = state.profile;
  return [
    { icon: '🌱', title: '初次启程', desc: '完成 1 局练习', ok: (p.lessons_completed || 0) >= 1 },
    { icon: '🔥', title: '连击新星', desc: '连续学习 3 天', ok: (p.best_streak || 0) >= 3 },
    { icon: '📞', title: '开口破冰', desc: '完成 1 次通话对话', ok: (p.calls_completed || 0) >= 1 },
    { icon: '☎️', title: '巴西话痨', desc: '累计完成 5 次通话', ok: (p.calls_completed || 0) >= 5 },
    { icon: '⚡', title: '速配狂魔', desc: '连连看累计 200 分', ok: (p.match_total || 0) >= 200 },
    { icon: '🫧', title: '泡泡射手', desc: '泡泡接龙累计 200 分', ok: (p.bubble_total || 0) >= 200 },
    { icon: '⭐', title: '摘星达人', desc: '累计获得 10 颗星', ok: stats.totalNodeStars >= 10 },
    { icon: '🔖', title: '笔记控', desc: '收藏 5 句星标重点', ok: stats.starredCount >= 5 },
    { icon: '📚', title: '词海探险', desc: '掌握 20 个高频词', ok: stats.vocabMastered >= 20 },
    { icon: '👑', title: '四维大师', desc: '晋升 10 句熟词/大师', ok: (stats.familiar + stats.master) >= 10 },
    { icon: '🎁', title: '盲盒收藏家', desc: '集齐 4 张文化卡', ok: (state.cards?.collected?.length || 0) >= 4 },
    { icon: '🗓️', title: '坚持月卡', desc: '累计 300 XP', ok: (p.xp || 0) >= 300 }
  ];
}

// === 主渲染（全宽多邻国 3 栏布局）===
function render() {
  if (!state.profile || !state.manifest) return;
  const stats = getStats();
  const course = getCourseInfo();
  const navItems = [
    { id: 'learn', icon: '🗺️', label: '学习', badge: 0 },
    { id: 'calls', icon: '📞', label: '通话', badge: 0 },
    { id: 'games', icon: '🎮', label: '小游戏', badge: 0 },
    { id: 'furnace', icon: '🔥', label: '回炉', badge: getCourseDictFurnace().length + (state.activeCourse === 'pt-BR' ? stats.furnace : 0) },
    { id: 'bank', icon: '📚', label: '词库', badge: 0 },
    { id: 'profile', icon: `<img src="./assets/avatars/parrot_s1_daily.png" alt="我的" width="26" height="26" style="width:26px;height:26px;object-fit:contain"/>`, label: '我的', badge: state.items.blind_boxes || 0 }
  ];

  const xp = state.profile.xp || 0;
  const trainerLv = Math.floor(xp / 100) + 1;

  const sidebar = `
    <aside class="duo-sidebar">
      <div class="brand-lockup">
        ${renderAraraPose('./assets/avatars/parrot_s1_daily.png', 48, 'Arara')}
        <div style="min-width:0;flex:1">
          <strong>Arara</strong>
          <span class="lv-pill">Lv.${trainerLv} · ${course.ttsLang}</span>
        </div>
      </div>
      ${navItems.map(n => `
        <button class="side-nav-btn ${state.activeTab === n.id ? 'active' : ''}" data-action="tab" data-val="${n.id}">
          <span class="sn-ico">${n.icon}</span>
          <span>${n.label}</span>
          ${n.badge > 0 ? `<span class="nav-count-pill">${n.badge > 99 ? '99+' : n.badge}</span>` : ''}
        </button>
      `).join('')}
      ${state.activeCourse === 'pt-BR' ? `
      <button class="side-cit-btn ${state.activeTab === 'citizenship' ? 'active' : ''}" data-action="tab" data-val="citizenship">
        <img src="./assets/avatars/parrot_s10_grad.png" alt="入籍" width="30" height="30" style="width:30px;height:30px;object-fit:contain"/>
        <span style="line-height:1.15;text-align:left">入籍专区<br/><small style="font-size:10px;opacity:.85">Celpe-Bras</small></span>
      </button>` : ''}
      <button class="side-pwa-btn ${isStandalonePwa() ? 'installed' : ''}" data-action="pwa-install">
        <span>${isStandalonePwa() ? '✓ 已装桌面App' : '📲 安装到桌面'}</span>
      </button>
      <div class="side-footer-tip">
        ⏱ 每日 20 分钟微课制<br/>
        每课 10 新词 + 5 句 · 3 年 1,095 课
      </div>
    </aside>
  `;

  const mobileHud = `
    <header class="mobile-hud">
      <div style="display:flex;align-items:center;gap:6px;font-weight:900;color:var(--duo-green-dark);font-size:14px">
        ${renderCharacter('bobo', 'happy', 32)}
        <span>Lv.${trainerLv}</span>
      </div>
      <div style="display:flex;align-items:center;gap:4px">
        <span class="st-chip fire">🔥${state.profile.streak_days || 0}</span>
        <span class="st-chip gem">💎${state.profile.gems || 0}</span>
        ${isStandalonePwa() ? '' : `<button class="mob-pwa-btn" data-action="pwa-install">📲 装桌面</button>`}
      </div>
    </header>
  `;

  const mobileNav = `
    <nav class="mobile-bottom-nav" aria-label="主导航">
      ${navItems.map(n => `
        <button class="mob-nav-btn ${state.activeTab === n.id ? 'active' : ''}" data-action="tab" data-val="${n.id}" aria-label="${n.label}" title="${n.label}">
          <span class="mn-ico">${n.icon}</span>
          <span class="mob-label">${n.label}</span>
          ${n.badge > 0 ? `<span class="mob-badge">${n.badge > 99 ? '99' : n.badge}</span>` : ''}
        </button>
      `).join('')}
    </nav>
  `;

  let mainHtml = '';
  if (state.activeTab === 'learn') mainHtml = renderLearnTab(stats);
  else if (state.activeTab === 'citizenship') mainHtml = renderCitizenshipTab();
  else if (state.activeTab === 'calls') mainHtml = renderCallsTab();
  else if (state.activeTab === 'games') mainHtml = renderGamesTab();
  else if (state.activeTab === 'furnace') mainHtml = renderFurnaceTab(stats);
  else if (state.activeTab === 'bank') mainHtml = renderBankTab(stats);
  else mainHtml = renderProfileTab(stats);

  const widgets = renderRightWidgets(stats);

  const overlay = state.authOverlay ? renderAuthLoginPage(state.authState, { reason: state.authOverlay.reason, loading: state.authLoading })
    : state.activeVideoLesson ? renderVideoLessonOverlay(state.activeVideoLesson, (getGroqConfig().enabled && canUseMediaRecorder()) || hasSpeechRecognition())
    : state.v8Lab ? renderV8LabOverlay(state.v8Lab, getCourseInfo(), state.profile)
    : state.session ? renderLessonOverlay()
    : state.activeCall ? renderCallOverlay()
    : state.matchGame ? renderMatchOverlay()
    : state.bubbleGame ? renderBubbleOverlay()
    : state.flashGame ? renderFlashOverlay()
    : state.memoryGame ? renderMemoryOverlay()
    : state.clozeGame ? renderClozeOverlay()
    : state.guideUnit ? renderUnitGuideOverlay()
    : '';
  const dialog = state.modalDialog ? renderModal() : '';

  const v9Top = renderV9TopBar({ course, profile: state.profile, isStandalone: isStandalonePwa() });
  appEl.innerHTML = `
    ${v9Top}
    <div class="duo-shell">
      ${sidebar}
      <main class="duo-main">${mainHtml}</main>
      ${widgets}
    </div>
    ${mobileNav}
    ${overlay}
    ${dialog}
  `;
  bindEvents();
  hydrateProgressBars(appEl);
  syncVideoLiveRig(appEl);
}

function syncVideoLiveRig(rootEl) {
  const vl = state.activeVideoLesson;
  if (vl && vl.stage === 'live' && vl.script?.isNativeScene) {
    const stage = rootEl?.querySelector?.('.vl-stage.native-scene');
    if (stage) {
      const resetClock = Boolean(state.vlResetClockOnce);
      state.vlResetClockOnce = false;
      videoLiveMotion.mount(stage, vl.script.bgImg, {
        speaking: Boolean(vl.isSpeaking),
        listening: Boolean(vl.isListening),
        resetClock
      });
      return;
    }
  }
  videoLiveMotion.unmount();
}

function renderRightWidgets(stats) {
  const dayInfo = getDayPlan(getJourneyDay(state.profile));
  const quests = getQuests();
  const rank = getGameRank(getAllGamePoints(state.profile));

  return `
    <aside class="duo-widgets">
      <div class="stats-strip">
        <span class="st-chip fire" title="连续学习天数">🔥 ${state.profile.streak_days || 0}</span>
        <span class="st-chip star" title="累计关卡星级">⭐ ${stats.totalNodeStars}</span>
        <span class="st-chip gem" title="宝石">💎 ${state.profile.gems || 0}</span>
        <span class="st-chip heart" title="护心血量（跟读低分不扣血）">❤️ ${state.profile.hearts ?? 5}</span>
        <span class="st-chip box" title="盲盒">🎁 ${state.items.blind_boxes || 0}</span>
      </div>

      ${(() => {
        const anyReady = quests.some(q => q.cur >= q.target && !q.claimed);
        return `<div class="w-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <strong style="font-size:15px;display:inline-flex;align-items:center;gap:6px"><img src="./assets/avatars/parrot_chest_gold.png" alt="" width="26" height="26" class="ar-quest-chest-ico ${anyReady ? 'has-ready' : ''}"/>每日三大任务</strong>
          <span style="font-size:11px;font-weight:800;color:${anyReady ? '#D97706' : 'var(--duo-orange-dark)'}">${anyReady ? '✨ 有奖励可领！' : '点宝箱领奖'}</span>
        </div>
        ${quests.map(q => {
          const pct = Math.min(100, Math.round((q.cur / q.target) * 100));
          const ready = q.cur >= q.target && !q.claimed;
          return `
            <div class="quest-row">
              <div class="quest-meta">
                <span>${q.icon} ${esc(q.label)}</span>
                <span style="color:${q.claimed ? '#059669' : ready ? '#D97706' : 'inherit'}">${Math.min(q.cur, q.target)}/${q.target}</span>
              </div>
              <div style="display:flex;align-items:center;gap:7px">
                ${renderKineticBar({
                  id: `quest-${q.id}`,
                  pct,
                  claimed: q.claimed,
                  rewardFull: true,
                  theme: 'green',
                  size: 'md',
                  railStyle: 'flex:1'
                })}
                ${ready
                  ? `<button class="ar-claim-btn" data-action="claim-quest" data-id="${q.id}">🎁 领 ${q.reward}</button>`
                  : q.claimed
                    ? `<span class="ar-claimed-pill">✓ 已领</span>`
                    : `<span class="ar-reward-pill ${pct > 0 ? 'progressing' : 'waiting'}">${q.reward}</span>`}
              </div>
            </div>
          `;
        }).join('')}
      </div>`;
      })()}

      <div class="w-card" style="background:linear-gradient(125deg,#58CC02 0%,#39B948 100%);border:none;border-bottom:5px solid #46A302;color:#fff">
        <div style="display:flex;align-items:center;gap:9px;margin-bottom:8px">
          <img src="./assets/avatars/parrot_s10_grad.png" alt="Celpe-Bras" width="52" height="52" style="width:52px;height:52px;object-fit:contain;flex-shrink:0"/>
          <div style="min-width:0">
            <strong style="font-size:14px;display:block;color:#FFFFFF">巴西入籍 · Celpe-Bras</strong>
            <div style="font-size:11px;font-weight:700;color:rgba(255,255,255,0.92)">口试 ${state.citizenshipProgress.oral.length}/${state.citizenshipData.oral.length || 20} · 议题 ${state.citizenshipProgress.topics.length}/${state.citizenshipData.topics.length || 10} · 模板 ${state.citizenshipProgress.writing.length}/${state.citizenshipData.writing.length || 4} · 听写 ${state.citizenshipProgress.listening.length}/${state.citizenshipData.listening.length || 5}</div>
          </div>
        </div>
        <button class="d-btn d-btn-gold d-btn-sm" style="width:100%" data-action="tab" data-val="citizenship">进入专项备考 →</button>
      </div>

      <div class="w-card" style="background:#FFFFFF;border-color:#E5E5E5">
        <div style="display:flex;align-items:center;gap:11px;margin-bottom:9px">
          ${renderAraraPose('./assets/avatars/parrot_megaphone.png', 56, 'Arara 通话')}
          <div>
            <strong style="font-size:14.5px;display:flex;align-items:center;gap:5px;color:#0284C7">📞 Arara 陪你打实战电话</strong>
            <span style="font-size:11.5px;font-weight:700;color:var(--ink-500)">${VOICE_CALLS.length} 套真实巴西生活对话</span>
          </div>
        </div>
        <button class="d-btn d-btn-blue d-btn-sm" style="width:100%" data-action="start-call" data-id="call_cafe">立即接通：咖啡馆点单</button>
      </div>

      <div class="w-card" style="background:#FFFFFF;border-color:#E5E5E5">
        <div style="display:flex;align-items:center;gap:11px;margin-bottom:9px">
          ${renderAraraPose('./assets/avatars/parrot_champ_leap.png', 56, 'Arara 小游戏')}
          <div>
            <strong style="font-size:14.5px;display:flex;align-items:center;gap:5px;color:#E08600">🎮 积累小游戏段位</strong>
            <span style="font-size:12px;font-weight:900;color:${rank.color}">${rank.label} · ${getAllGamePoints(state.profile)} 分</span>
          </div>
        </div>
        <div class="grid-2">
          <button class="d-btn d-btn-orange d-btn-sm" data-action="start-match">⚡ 连连看</button>
          <button class="d-btn d-btn-blue d-btn-sm" data-action="start-bubble">🫧 泡泡词序</button>
        </div>
      </div>

      <div class="w-card">
        <strong style="font-size:14px;display:block;margin-bottom:4px">🗓️ 三年计划 · 第 ${dayInfo.day} / 1,095 天</strong>
        <div style="font-size:12px;font-weight:700;color:var(--ink-500);margin-bottom:7px">第 ${dayInfo.year} 年 · 本月主题：${esc(dayInfo.monthTitle)}</div>
        ${renderKineticBar({ id: 'journey-1095', pct: Math.max(2, Math.round((dayInfo.day / 1095) * 100)), theme: 'green', size: 'md' })}
      </div>
    </aside>
  `;
}

function getUnitChestProgress(tier, unitNo) {
  const tierList = state.tierData.get(tier) || [];
  const startLesson = (unitNo - 1) * 10;
  let done = 0;
  let req = 0;
  for (let j = 0; j < 5; j++) {
    const startIdx = (startLesson + j) * 5;
    if (startIdx >= tierList.length) break;
    req++;
    const slice = tierList.slice(startIdx, startIdx + 5);
    const pct = getSlicePct(slice);
    const key = `${tier}_${startIdx}`;
    const stars = Math.max(state.profile.node_stars?.[key] || 0, pct >= 90 ? 3 : pct >= 55 ? 2 : pct >= 20 ? 1 : 0);
    if (stars >= 1) done++;
  }
  return { done, req, unlocked: req > 0 && done >= req };
}

function renderAltCourseLearnTab(course) {
  const pack = course.pack;
  const activeTier = POLYGLOT_TIERS.some(t => t.tier === state.activePolyTier) ? state.activePolyTier : 'T1';
  const tierObj = POLYGLOT_TIERS.find(t => t.tier === activeTier) || POLYGLOT_TIERS[0];
  const starsMap = state.courseStars[course.id] || {};
  const chestsMap = state.courseChests[course.id] || {};
  const totalLessons = POLYGLOT_SCENES.length * 4; // 160 节微课
  const doneLessons = Object.values(starsMap).filter(v => v >= 1).length;
  const pctDone = Math.round((doneLessons / totalLessons) * 100);
  const xpNow = state.profile.xp || 0;
  const lvNow = Math.floor(xpNow / 100) + 1;
  const offs = [0, 1, 2, 3, 4, 5, 4, 3];
  const nodeIcons = ['★', '🎧', '📖', '📞'];

  const tierPills = POLYGLOT_TIERS.map(t => {
    const isAct = t.tier === activeTier;
    const cols = TIER_PILL_COLORS[t.tier] || ['#EDF8EE', '#CBE8CD', '#256430'];
    const style = isAct ? `background:${cols[0]};border:1.5px solid ${cols[1]};color:${cols[2]}` : '';
    return `<button class="t-pill ${isAct ? 'active' : ''}" style="${style}" data-action="switch-poly-tier" data-tier="${t.tier}">${t.tier} · ${t.name}</button>`;
  }).join('');

  const visibleScenes = state.expandPolyLessons ? tierObj.scenes : tierObj.scenes.slice(0, 4);
  let pulseDone = false;
  const rowsHtml = visibleScenes.map((scIdx, uPos) => {
    const sc = POLYGLOT_SCENES[scIdx];
    const uNo = scIdx + 1;
    const theme = UNIT_THEMES[scIdx % UNIT_THEMES.length];
    const lessonBase = uPos * 4;
    const lessonRows = [0, 1, 2, 3].map(sub => {
      const lInTier = lessonBase + sub;
      const key = `${course.id}_${activeTier}_${lInTier}`;
      const stars = starsMap[key] || 0;
      const isDone = stars === 3;
      const isCur = stars < 3 && !pulseDone;
      if (isCur) pulseDone = true;
      const isPending = !isCur && stars === 0;
      const nodeStateCls = isDone ? 'is-done' : isPending ? 'is-pending' : isCur ? 'is-current' : 'is-progress';
      const btnBg = isDone ? '#FFC800' : isPending ? '#E5E5E5' : theme.color;
      const btnLip = isDone ? '#E5B400' : isPending ? '#CECECE' : theme.deep;
      const ringColor = isDone ? '#FFC800' : isPending ? '#E5E5E5' : theme.color;
      const rx = 42, ry = 34;
      const c = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
      const off = c * (1 - (stars / 3));
      const rowOffset = offs[lInTier % offs.length];
      const matchedCall = course.calls[scIdx % Math.max(course.calls.length, 1)];
      const icon = isDone ? '👑' : nodeIcons[sub % nodeIcons.length];
      const btnAttrs = sub === 3 && matchedCall
        ? `data-action="start-call" data-id="${matchedCall.id}"`
        : `data-action="start-polyglot-lesson" data-lang="${course.id}" data-tier="${activeTier}" data-lesson="${lInTier}" data-key="${key}"`;
      const starStr = [1, 2, 3].map(s => s <= stars ? '⭐' : '<span style="opacity:.25">⭐</span>').join('');
      const subLabel = ['破冰词句', '听力磨耳', '实战巩固', '语音通话'][sub];
      return `
        <div class="snake-row">
          <div class="node-box off-${rowOffset} ${nodeStateCls}">
            ${isCur ? `<div class="start-bubble">开始!</div>` : ''}
            <div class="ring-wrap ${isCur ? 'pulse' : ''}">
              <svg width="98" height="84" viewBox="0 0 98 84">
                <ellipse cx="49" cy="43" rx="${rx}" ry="${ry}" fill="none" stroke="#EBEBEB" stroke-width="5.5"/>
                <ellipse cx="49" cy="43" rx="${rx}" ry="${ry}" fill="none" stroke="${ringColor}" stroke-width="5.5"
                  stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
              </svg>
              <button class="step-node" style="--node-bg:${btnBg};--node-lip:${btnLip}" ${btnAttrs}>
                <span class="node-glyph">${icon}</span>
              </button>
            </div>
            <div class="node-stars">${starStr}</div>
            <div class="node-title">${sc.icon} ${esc(sc.label)} · ${subLabel}</div>
          </div>
        </div>
      `;
    }).join('');

    const ck = `chest_${course.id}_${activeTier}_S${scIdx}`;
    const uDone = [0, 1, 2, 3].filter(sub => (starsMap[`${course.id}_${activeTier}_${lessonBase + sub}`] || 0) >= 1).length;
    const cOpened = Boolean(chestsMap[ck]);
    const cUnlocked = uDone >= 2;
    const cState = cOpened ? 'opened' : cUnlocked ? 'unopened' : 'locked';
    return `
      <div class="unit-header-bar" style="background:${theme.bg};border:1.5px solid ${theme.bd};color:${theme.ink}">
        <div class="unit-head-main">
          <span class="unit-head-kicker">${course.shortLabel} · ${activeTier} · 第 ${uNo}/40 单元</span>
          <span class="unit-head-title">${sc.icon} ${esc(sc.label)} · 512 句（4 节微课）</span>
        </div>
        <button class="unit-head-guide" style="border-left-color:${theme.bd};color:${theme.ink}" data-action="tab" data-val="bank"><span>📚</span><small>词典</small></button>
      </div>
      ${lessonRows}
      <div class="snake-row chest-row">
        <div class="node-box off-4">
          <button class="chest-node-btn ${cState}" data-action="claim-course-chest" data-lang="${course.id}" data-key="${ck}" data-unit="${uNo}" data-done="${uDone}">
            ${cState === 'unopened' ? `<span class="chest-aura"></span><span class="chest-sp sp1">✨</span><span class="chest-sp sp2">🌟</span>` : ''}
            ${cState === 'locked' ? `<span class="chest-lock-badge">🔒</span>` : ''}
            <img src="./assets/ui/emblem_box.png" alt="单元宝箱" class="ui-emblem chest-img" width="100" height="100"/>
            <span class="chest-label">${cState === 'opened' ? '✓ 已开启' : cState === 'unopened' ? '🎁 点开惊喜 +20💎' : `🔒 ${uDone}/2 课解锁`}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="tier-strip">${tierPills}</div>
    <div class="hero-banner" style="background:${course.pastel.bg};border:1.5px solid ${course.pastel.bd};border-bottom:1.5px solid ${course.pastel.bd};box-shadow:none;color:${course.pastel.ink}">
      <div class="hero-top-row">
        <div style="flex:1;min-width:0">
          <div class="hero-lv-ribbon" style="background:rgba(255,255,255,0.85);color:${course.pastel.ink}"><span>${course.flag}</span><span>${course.badge}</span></div>
          <h1 style="color:${course.pastel.ink}">${course.fullLabel} · Lv.${lvNow}</h1>
          <p style="color:${course.pastel.ink};opacity:0.86"><strong>${POLYGLOT_TOTAL_PER_LANG.toLocaleString()} 句</strong> · <strong>40 细场景</strong> · <strong>160 节微课（3年+）</strong> · ${esc(tierObj.desc)}</p>
          <div class="hero-xp-row" style="color:${course.pastel.ink}">
            <span>全课进度 ${doneLessons}/${totalLessons} (${pctDone}%)</span>
            ${renderKineticBar({ id: `poly-hero-${course.id}`, pct: pctDone, theme: 'custom', color: course.pastel.node, size: 'sm', railStyle: 'flex:1;max-width:180px' })}
          </div>
        </div>
        <div class="bobo-evo-stage">
          ${renderCharacter('arara', 'cheer', 90)}
          <span class="bobo-evo-label">${course.ttsLang}</span>
        </div>
      </div>
      <div class="hero-cta-row">
        <button class="d-btn d-btn-green d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="start-polyglot-lesson" data-lang="${course.id}" data-tier="${activeTier}" data-lesson="0" data-key="${course.id}_${activeTier}_0">🚀 开始${activeTier}微课</button>
        <button class="d-btn d-btn-blue d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="tab" data-val="calls">📞 ${course.calls.length}套通话</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="tab" data-val="games">🎮 小游戏</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="open-dict">📖 ${course.dictLabel}</button>
      </div>
    </div>
    ${course.id === 'pt-PT' ? `
      <div class="w-card" style="margin-bottom:14px;background:#FFF9F9;border:1.5px solid #F2D0D0;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="font-size:13px;font-weight:800;color:#7C2B2B">🔀 内置 <b>${PTPT_VOCAB_PAIRS.length} 组「巴葡 vs 欧葡」词汇对照</b> + 4 大发音差异速记</div>
        <button class="f-chip active" data-action="open-ptpt-compare">查看对照表 →</button>
      </div>
    ` : ''}
    ${pack ? `
      <div class="snake-area">${rowsHtml}</div>
      <div style="text-align:center;margin:10px 0 18px">
        <button class="d-btn d-btn-ghost d-btn-sm" style="min-width:220px" data-action="toggle-more-poly">
          ${state.expandPolyLessons ? `收起至前 4 单元（当前 10/10）` : `展开本阶段全部 40 节微课（还有 6 个场景） ▾`}
        </button>
      </div>
    ` : ''}
  `;
}

function getDayLessonSentences(lang, dayNo, scIdx = 0) {
  const d = Math.max(1, Math.min(1095, Number(dayNo) || 1));
  if (lang === 'pt-BR') {
    const start = (d - 1) * 5;
    if (start + 5 <= state.allSentences.length) {
      return state.allSentences.slice(start, start + 5);
    }
    const scId = POLYGLOT_SCENES[scIdx]?.id;
    const fineHit = FINE_SCENE_MAP[scId] ? scId : 'all';
    return generateMatrixSentences({ count: 5, seed: d * 37 + 13, scene: fineHit });
  }
  const pack = getPolyglotPack(lang);
  if (!pack) return [];
  return getPolyglotProgressiveDaySlice(pack, d, scIdx, 5);
}

// === TAB 1: 学习（V11 置顶 11 语 + 三年 36 月 1,095 节可视化微课蛇形地图）===
function renderLearnTab(stats) {
  const course = getCourseInfo();
  const citDone = state.citizenshipProgress.oral.length
    + state.citizenshipProgress.topics.length
    + state.citizenshipProgress.writing.length
    + state.citizenshipProgress.listening.length;
  const citTotal = (state.citizenshipData.oral.length || 20)
    + (state.citizenshipData.topics.length || 10)
    + (state.citizenshipData.writing.length || 4)
    + (state.citizenshipData.listening.length || 5);
  return renderV9StageMap({
    course,
    year: state.v11Year,
    monthIdx: state.v11MonthIdx,
    expandMonth: state.v11ExpandMonth,
    profile: state.profile,
    courseStars: state.courseStars,
    courseChests: state.courseChests,
    citDone,
    citTotal
  });
}

function renderLegacyLearnTabUnused(stats) {
  if (state.activeCourse !== 'pt-BR') {
    return renderAltCourseLearnTab(getCourseInfo());
  }
  const dayInfo = getDayPlan(getJourneyDay(state.profile));
  const tierObj = state.manifest.tiers.find(t => t.tier === state.activeTier) || state.manifest.tiers[0];
  const tierList = state.tierData.get(tierObj.tier) || [];

  const tierPills = state.manifest.tiers.map(t => {
    const [tbg, tbd, tink] = TIER_PILL_COLORS[t.tier] || ['#E8F7EA', '#BEE3C2', '#266832'];
    const activeStyle = t.tier === tierObj.tier ? `style="background:${tbg};border:1.5px solid ${tbd};color:${tink}"` : '';
    return `<button class="t-pill ${t.tier === tierObj.tier ? 'active' : ''}" ${activeStyle} data-action="switch-tier" data-tier="${t.tier}">
      ${t.tier} · ${esc(t.name)}
    </button>`;
  }).join('');

  const tierThemeIdx = Math.max(0, (Number(tierObj.tier.replace('T', '')) || 1) - 1) % UNIT_THEMES.length;
  const tierPastel = UNIT_THEMES[tierThemeIdx];
  let pathContent = '';
  if (tierObj.status === 'matrix') {
    const mx = generateMatrixSentences({ count: 8, seed: state.matrixSeed + (tierObj.tier.charCodeAt(1) * 17), scene: state.matrixScene });
    const sceneChips = FINE_SCENES.map(sc => `
      <button class="f-chip ${state.matrixScene === sc.id ? 'active' : ''}" data-action="matrix-scene" data-val="${sc.id}">${sc.icon} ${esc(sc.label)}</button>
    `).join('');
    pathContent = `
      <div class="unit-card-bar" style="background:${tierPastel.bg};border:1.5px solid ${tierPastel.bd};color:${tierPastel.ink}">
        <div>
          <div style="font-size:11px;font-weight:800;opacity:.82">${tierObj.tier} · 44 大细分类两万句实战矩阵全解锁</div>
          <h2>${esc(tierObj.name)}</h2>
          <p>${esc(tierObj.description)}</p>
        </div>
        ${renderCharacter(tierObj.mascot || 'bobo', 'cheer', 64)}
      </div>
      <div class="w-card" style="margin-bottom:12px">
        <strong style="font-size:15px">✨ 44 大多邻国细场景 · ${stats.matrixCount.toLocaleString()} 句拓展特训</strong>
        <p style="font-size:12.5px;color:var(--ink-500);margin:4px 0 10px">点击任意细场景，实时从 <b>${stats.matrixCount.toLocaleString()}</b> 组地道巴葡语法骨架×词槽组合中抽取练习（总库 <b>${stats.grandTotalSentences.toLocaleString()}</b> 句）！</p>
        <div class="chip-row" style="margin-bottom:10px">${sceneChips}</div>
        <div class="hero-cta-row">
          <button class="d-btn d-btn-green" style="flex:1" data-action="start-matrix">🚀 开始当前场景 6 题拓展</button>
          <button class="d-btn d-btn-purple d-btn-sm" data-action="tab" data-val="calls">📞 去打电话</button>
        </div>
      </div>
      <div class="grid-2">
        ${mx.map(s => `
          <div class="w-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="c-tag c-tag-scene" style="background:#EDF8EE;color:#2E6A3A">${esc(fineSceneLabel(s.scene))} · ${s.register}</span>
              <button class="spk-flat-btn" data-action="speak-text" data-text="${esc(s.pt_br)}" title="朗读">${SPEAKER_SVG}</button>
            </div>
            <div style="font-size:14.5px;font-weight:900;margin:6px 0 3px">${esc(s.pt_br)}</div>
            <div style="font-size:12.5px;font-weight:700;color:var(--ink-500)">${esc(s.zh)}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else {
    // 按用户黄金节奏拆分：每节课 = 5 句话 + 10 个新词（适合每天 20 分钟！）
    // 每 10 节微课（50 句）归为一个主题单元，视觉井井有条、再也不会只有 1 个球！
    const groupSize = 5;
    const nodes = [];
    const baseNo = tierObj.tier === 'T2' ? 251 : tierObj.tier === 'T3' ? 651 : 1;
    for (let i = 0; i < tierList.length; i += groupSize) {
      const slice = tierList.slice(i, i + groupSize);
      const pct = getSlicePct(slice);
      const key = `${tierObj.tier}_${i}`;
      const stars = Math.max(state.profile.node_stars?.[key] || 0, pct >= 90 ? 3 : pct >= 55 ? 2 : pct >= 20 ? 1 : 0);
      nodes.push({
        idx: i, len: slice.length, pct, stars, key,
        lessonNo: Math.floor(i / groupSize) + 1,
        unitNo: Math.floor(i / 50) + 1,
        startNo: baseNo + i,
        scene: SCENE_LABELS[slice[0]?.scene] || '日常'
      });
    }
    const offs = [0, 1, 2, 3, 4, 5, 4, 3];
    const mascots = ['bobo', 'sami', 'leo', 'mia'];
    let pulseDone = false;
    const totalLessons = nodes.length;
    const showLimit = state.expandAllNodes ? nodes.length : Math.min(nodes.length, 20);
    const visibleNodes = nodes.slice(0, showLimit);

    const tierStageNo = Number(tierObj.tier.replace('T', '')) || 1;
    const nodeKindPattern = [
      { kind: 'lesson', icon: '★', label: '精学微课' },
      { kind: 'listen', icon: '🎧', label: '磨耳听辨' },
      { kind: 'read',   icon: '📖', label: '重点句读' },
      { kind: 'call',   icon: '📹', label: '语音通话' },
      { kind: 'review', icon: '🏋️', label: '巩固强化' },
      { kind: 'lesson', icon: '★', label: '精学微课' },
      { kind: 'listen', icon: '🎧', label: '听辨特训' },
      { kind: 'read',   icon: '📖', label: '场景阅读' },
      { kind: 'review', icon: '🏋️', label: '综合复习' },
      { kind: 'finale', icon: '🏆', label: '单元收官' }
    ];
    let lastUnit = 0;
    const unitBaseOffset = tierObj.tier === 'T2' ? 2 : tierObj.tier === 'T3' ? 4 : 0;
    const rowsHtml = visibleNodes.map((n, k) => {
      const isCur = n.stars < 3 && !pulseDone;
      if (isCur) pulseDone = true;
      const rx = 42, ry = 34;
      const c = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
      const off = c * (1 - n.pct / 100);
      const uTheme = UNIT_THEMES[(n.unitNo - 1 + unitBaseOffset) % UNIT_THEMES.length];
      const uKey = `${tierObj.tier}_U${n.unitNo}`;
      const chestKey = `chest_${uKey}`;
      const chestOpened = Boolean(state.profile.unit_chests?.[chestKey]);
      const bestBlitz = state.profile.blitz_best?.[uKey];
      const rowInUnit = k % 10;
      const spec = nodeKindPattern[rowInUnit];
      const callIdx = ((n.unitNo - 1) * 3 + (tierStageNo - 1) * 5) % VOICE_CALLS.length;
      const matchedCall = VOICE_CALLS[callIdx];
      const showBlitz = rowInUnit === 2 || rowInUnit === 7;
      const showChar = !showBlitz && (rowInUnit === 4 || rowInUnit === 9);
      const rowOffset = offs[k % offs.length];
      const sideClass = (rowOffset === 4 || rowOffset === 5) ? 'left' : 'right';
      const sideMascotKey = mascots[(n.unitNo + k) % 4];
      const mascotQuotes = ['Bora! 冲!', '每天20分钟稳!', '听准鼻化音~', '摘满三颗星!'];
      const starStr = [1, 2, 3].map(s => s <= n.stars ? '⭐' : '<span style="opacity:.25">⭐</span>').join('');
      const unitHeader = n.unitNo !== lastUnit ? `
        <div class="unit-header-bar" style="background:${uTheme.bg};border:1.5px solid ${uTheme.bd};color:${uTheme.ink}">
          <div class="unit-head-main">
            <span class="unit-head-kicker">第 ${tierStageNo} 阶段，第 ${n.unitNo} 部分</span>
            <span class="unit-head-title">${esc(n.scene)}微课 · 5句+10词</span>
            <button class="d-btn d-btn-gold d-btn-sm unit-header-blitz-mob" style="min-height:28px;padding:3px 10px;font-size:11px" data-action="start-blitz" data-tier="${tierObj.tier}" data-unit="${n.unitNo}">🔥 50题强化${bestBlitz ? `(${bestBlitz})` : ''}</button>
          </div>
          <button class="unit-head-guide" style="border-left-color:${uTheme.bd};color:${uTheme.ink}" data-action="open-guide" data-tier="${tierObj.tier}" data-unit="${n.unitNo}" data-scene="${esc(n.scene)}" data-color="${uTheme.bg}" data-mascot="${mascots[(n.unitNo - 1) % 4]}" title="打开单元指南书">
            <span>📒</span><small>指南</small>
          </button>
        </div>
      ` : '';
      lastUnit = n.unitNo;
      const sideCardHtml = showBlitz ? `
        <button class="side-blitz-card ${sideClass}" data-action="start-blitz" data-tier="${tierObj.tier}" data-unit="${n.unitNo}">
          <img src="./assets/ui/emblem_blitz.png" alt="强化50题" class="ui-emblem bz-emblem" width="46" height="46"/>
          <div class="bz-top"><span>章节强化</span><span>· 50题</span></div>
          <div class="bz-title">第 ${n.unitNo} 单元冲刺</div>
          <div class="bz-sub">高强度连答看得分</div>
          <span class="bz-score">${bestBlitz ? `最高 ${bestBlitz}/50` : '点击开刷 →'}</span>
        </button>
      ` : showChar ? `
        <div class="side-mascot ${sideClass}">${renderCharacter(sideMascotKey, 'cheer', 68)}<span class="mascot-bubble">${mascotQuotes[k % 4]}</span></div>
      ` : '';
      const chestProg = rowInUnit === 5 ? getUnitChestProgress(tierObj.tier, n.unitNo) : null;
      const chestState = chestOpened ? 'opened' : (chestProg?.unlocked ? 'unopened' : 'locked');
      const chestRow = rowInUnit === 5 ? `
        <div class="snake-row chest-row">
          <div class="node-box off-${offs[(k + 2) % offs.length]}">
            <button class="chest-node-btn ${chestState}" data-action="claim-unit-chest" data-key="${chestKey}" data-tier="${tierObj.tier}" data-unit="${n.unitNo}">
              ${chestState === 'unopened' ? `<span class="chest-aura"></span><span class="chest-sp sp1">✨</span><span class="chest-sp sp2">🌟</span><span class="chest-sp sp3">✨</span>` : ''}
              ${chestState === 'locked' ? `<span class="chest-lock-badge">🔒</span>` : ''}
              <img src="./assets/ui/emblem_box.png" alt="单元惊喜宝箱" class="ui-emblem chest-img" width="108" height="108"/>
              <span class="chest-label">${chestState === 'opened' ? '✓ 已开启' : chestState === 'unopened' ? '🎁 点开惊喜 +20💎' : `🔒 ${chestProg.done}/${chestProg.req} 课解锁`}</span>
            </button>
          </div>
        </div>
      ` : '';
      const isDone = n.stars === 3;
      const isInProgress = !isDone && (n.stars > 0 || n.pct > 0);
      const isPending = !isCur && !isDone && !isInProgress;
      const nodeStateCls = isDone ? 'is-done' : isPending ? 'is-pending' : isCur ? 'is-current' : 'is-progress';
      const ringColor = isDone ? '#FFC800' : isPending ? '#E5E5E5' : uTheme.color;
      const btnBg = isDone ? '#FFC800' : isPending ? '#E5E5E5' : uTheme.color;
      const btnLip = isDone ? '#E5B400' : isPending ? '#CECECE' : uTheme.deep;
      const nodeGlyph = isDone ? '👑' : spec.icon;
      const btnAttrs = spec.kind === 'call' && matchedCall
        ? `data-action="start-call" data-id="${matchedCall.id}"`
        : `data-action="start-slice" data-tier="${tierObj.tier}" data-start="${n.idx}" data-len="${n.len}" data-key="${n.key}" data-lno="${n.lessonNo}"`;
      return `
        ${unitHeader}
        ${chestRow}
        <div class="snake-row">
          ${sideCardHtml}
          <div class="node-box off-${rowOffset} ${nodeStateCls}">
            ${isCur ? `<div class="start-bubble">开始!</div>` : ''}
            <div class="ring-wrap ${isCur ? 'pulse' : ''}">
              <svg width="98" height="84" viewBox="0 0 98 84">
                <ellipse cx="49" cy="43" rx="${rx}" ry="${ry}" fill="none" stroke="#EBEBEB" stroke-width="5.5"/>
                <ellipse cx="49" cy="43" rx="${rx}" ry="${ry}" fill="none" stroke="${ringColor}" stroke-width="5.5"
                  stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
              </svg>
              <button class="step-node" style="--node-bg:${btnBg};--node-lip:${btnLip}" ${btnAttrs} title="第${n.lessonNo}课 · ${spec.label}${isPending ? '（未完成，点击可提前学）' : ''}">
                <span class="node-glyph">${nodeGlyph}</span>
              </button>
            </div>
            <div class="node-stars">${starStr}</div>
            <div class="node-title">${spec.label} · ${n.lessonNo}</div>
          </div>
        </div>
      `;
    }).join('');

    const moreBtn = nodes.length > showLimit
      ? `<button class="d-btn d-btn-ghost d-btn-sm" style="margin-top:6px" data-action="toggle-more-nodes">展开全部 ${totalLessons} 节微课（当前显示 ${showLimit} 节）</button>`
      : (nodes.length > 20 ? `<button class="d-btn d-btn-ghost d-btn-sm" style="margin-top:6px" data-action="toggle-more-nodes">收起部分微课</button>` : '');

    pathContent = `
      <div class="unit-card-bar" style="background:${tierPastel.bg};border:1.5px solid ${tierPastel.bd};color:${tierPastel.ink}">
        <div>
          <div style="font-size:11px;font-weight:800;opacity:.8">${tierObj.tier} · 纯巴葡 pt-BR · 共 ${totalLessons} 节 20 分钟微课</div>
          <h2>${esc(tierObj.name)}</h2>
          <p>${esc(tierObj.description)}（精学 ${tierList.length} 句）</p>
        </div>
        ${renderCharacter(tierObj.mascot || 'bobo', 'cheer', 68)}
      </div>
      <div class="snake-area">${rowsHtml}${moreBtn}</div>
    `;
  }

  const citDoneTotal = state.citizenshipProgress.oral.length
    + state.citizenshipProgress.topics.length
    + state.citizenshipProgress.writing.length
    + state.citizenshipProgress.listening.length;
  const citTotal = (state.citizenshipData.oral.length || 20)
    + (state.citizenshipData.topics.length || 10)
    + (state.citizenshipData.writing.length || 4)
    + (state.citizenshipData.listening.length || 5);

  const xpNow = state.profile.xp || 0;
  const lvNow = Math.floor(xpNow / 100) + 1;
  const lvPct = xpNow % 100;
  const totalGamesPts = getAllGamePoints(state.profile);
  const evoMedals = [
    { id: 'm1', img: './assets/ui/emblem_star.png', name: '萌芽启程', hint: '完成 1 节微课', ok: (state.profile.lessons_completed || 0) >= 1 },
    { id: 'm2', img: './assets/ui/emblem_call.png', name: '开口破冰', hint: '完成 1 次语音通话', ok: (state.profile.calls_completed || 0) >= 1 },
    { id: 'm3', img: './assets/ui/emblem_blitz.png', name: '连击新星', hint: '累计 150 XP 或连学 3 天', ok: xpNow >= 150 || (state.profile.best_streak || 0) >= 3 },
    { id: 'm4', img: './assets/ui/emblem_games.png', name: '游戏达人', hint: '小游戏累计 150 分', ok: totalGamesPts >= 150 },
    { id: 'm5', img: './assets/ui/emblem_celpe.png', name: '入籍先锋', hint: '入籍专区练熟 ≥ 3 项', ok: citDoneTotal >= 3 },
    { id: 'm6', img: './assets/ui/emblem_box.png', name: '皇冠导师', hint: '累计 600 XP 解锁终极形态', ok: xpNow >= 600 }
  ];
  const litCount = evoMedals.filter(m => m.ok).length;
  const evoStage = litCount >= 6 ? 4 : litCount >= 4 ? 3 : litCount >= 2 ? 2 : 1;
  const evoNames = ['', '雏羽 Arara', '旋风 Arara', '领航 Arara', 'EX 皇冠 Arara'];

  return `
    <div class="hero-banner">
      <div class="hero-top-row">
        <div style="flex:1;min-width:0">
          <div class="hero-lv-ribbon"><span>Lv.${lvNow}</span><span>·</span><span>第 ${dayInfo.day} / 1,095 天</span></div>
          <h1>${evoNames[evoStage]}已就绪！</h1>
          <p>每课 <strong>10 新词 + 5 句</strong> · 核心 <strong>${stats.total}</strong> + 44细场景 <strong>${stats.matrixCount.toLocaleString()}</strong> = <strong>${stats.grandTotalSentences.toLocaleString()}</strong> 句</p>
          <div class="hero-xp-row">
            <span>XP ${lvPct}/100</span>
            ${renderKineticBar({ id: 'hero-xp', pct: lvPct, theme: 'green', size: 'sm', railStyle: 'flex:1;max-width:200px' })}
          </div>
        </div>
        <div class="bobo-evo-stage">
          <div class="bobo-evo-ring stage-${evoStage}">
            ${evoStage === 4 ? `<span class="bobo-crown">👑</span>` : ''}
            ${renderCharacter('bobo', evoStage >= 3 ? 'cheer' : 'happy', 94)}
          </div>
          <span class="bobo-evo-label">${evoNames[evoStage]} · ${litCount}/6</span>
        </div>
      </div>

      <div class="hero-medals-bar">
        <span class="hero-medals-meta">进化勋章（${litCount}/6）</span>
        <div class="hero-medals-row">
          ${evoMedals.map(m => `
            <button class="evo-medal ${m.ok ? 'unlocked' : 'locked'}" data-action="toast-msg" data-msg="${m.ok ? `✅ 已点亮「${m.name}」` : `🔒 ${m.hint}即可点亮「${m.name}」`}" title="${m.name}：${m.hint}">
              <img src="${m.img}" alt="${m.name}" width="30" height="30"/>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="hero-cta-row">
        <button class="d-btn d-btn-green d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="start-quick">🚀 今日微课</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="start-star-review"><img src="./assets/ui/emblem_star.png" alt="" class="ui-emblem" width="18" height="18"/>星级(${stats.starredCount})</button>
        <button class="d-btn d-btn-blue d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="start-speed-listen">🎧 快语听辨</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="min-height:40px;padding:8px 10px" data-action="tab" data-val="calls"><img src="./assets/ui/emblem_call.png" alt="" class="ui-emblem" width="18" height="18"/>${VOICE_CALLS.length}套通话</button>
      </div>
    </div>
    <button class="cit-entry-card" data-action="tab" data-val="citizenship">
      <img src="./assets/ui/emblem_celpe.png" alt="Celpe-Bras" class="ui-emblem float" width="52" height="52"/>
      <div style="flex:1;min-width:0">
        <span class="cit-entry-badge">${BR_FLAG_SVG} 特别活动 · Celpe-Bras</span>
        <div style="font-size:15.5px;font-weight:900;color:#1F3D2B">巴西入籍专区 · 口试 / 议题 / 写作 / 听写</div>
        <div style="font-size:12px;font-weight:700;color:#52725F;margin-top:2px">独立专项数据 · 进度 ${citDoneTotal}/${citTotal}（盲听模式 + 一键复制模板）</div>
      </div>
      <span class="cit-go-btn">出击 →</span>
    </button>
    <div class="lang-quick-row" style="grid-template-columns:1fr">
      <button class="lang-quick-pill dict" data-action="open-dict">
        <span>📖 葡语字典 · 点开查用法与例句，自动收入回炉</span>
        <small>${getCourseDictFurnace('pt-BR').length ? `已查 ${getCourseDictFurnace('pt-BR').length}` : '点开就查 →'}</small>
      </button>
    </div>
    <div class="tier-strip">${tierPills}</div>
    ${pathContent}
  `;
}

// === DEDICATED TAB: 巴西入籍专区 · Celpe-Bras ===
function renderCitizenshipTab() {
  const prog = state.citizenshipProgress;
  const data = state.citizenshipData;
  const oralDone = prog.oral.length, oralTot = data.oral.length || 20;
  const topicDone = prog.topics.length, topicTot = data.topics.length || 10;
  const writeDone = prog.writing.length, writeTot = data.writing.length || 4;
  const listenDone = prog.listening.length, listenTot = data.listening.length || 5;
  const totalDone = oralDone + topicDone + writeDone + listenDone;
  const totalAll = oralTot + topicTot + writeTot + listenTot;
  const pct = Math.round((totalDone / Math.max(totalAll, 1)) * 100);

  const ratePills = SPEED_PROFILES.map(sp =>
    `<button class="sp-pill ${Math.abs(state.currentRate - sp.rate) < 0.02 ? 'active' : ''}" data-action="set-rate" data-rate="${sp.rate}">${sp.short} ${sp.label}</button>`
  ).join('');

  let content = '';
  if (state.citSub === 'oral') {
    const cats = ['all', 'self_intro', 'brazil_life', 'work', 'family', 'city', 'future'];
    const items = state.citOralCat === 'all' ? data.oral : data.oral.filter(x => x.category === state.citOralCat);
    content = `
      <div class="chip-row">
        ${cats.map(c => `<button class="f-chip ${state.citOralCat === c ? 'active' : ''}" data-action="cit-cat" data-val="${c}">${ORAL_CAT_LABELS[c] || c}</button>`).join('')}
      </div>
      ${items.map((it, idx) => {
        const done = prog.oral.includes(it.id);
        const open = state.citExpanded.has(it.id);
        return `<div class="cit-card ${done ? 'mastered' : ''}">
          <div class="cit-card-top">
            <span class="c-tag" style="background:#DCFCE7;color:#166534">${ORAL_CAT_LABELS[it.category] || it.category} · #${esc(it.id.replace('oral_', ''))}</span>
            <button class="cit-done-btn ${done ? 'done' : ''}" data-action="cit-toggle-done" data-bucket="oral" data-id="${it.id}">${done ? '✓ 已练熟' : '标记练熟'}</button>
          </div>
          <div style="font-size:15.5px;font-weight:900;margin-bottom:3px">${esc(it.question_pt)}</div>
          <div style="font-size:12.5px;font-weight:700;color:var(--ink-500);margin-bottom:9px">${esc(it.question_zh)}</div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center">
            <button class="d-btn d-btn-blue d-btn-sm" data-action="speak-text" data-text="${esc(it.question_pt)}">🔊 听考官提问</button>
            <button class="d-btn d-btn-ghost d-btn-sm" data-action="cit-toggle-expand" data-id="${it.id}">${open ? '收起参考回答 ▲' : '展开基础/加分回答 ▼'}</button>
          </div>
          ${open ? `<div class="cit-drawer">
            <div style="margin-bottom:8px">
              <strong style="color:#0369A1">🌱 基础稳妥版：</strong>
              <div>${esc(it.answer_basic_pt)}</div>
            </div>
            <div style="margin-bottom:8px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                <strong style="color:#15803D">🚀 Intermediário+ 加分版：</strong>
                <button class="sp-pill active" data-action="speak-text" data-text="${esc(it.answer_pro_pt)}">🔊 跟读范例</button>
              </div>
              <div style="font-weight:800;margin-top:3px">${esc(it.answer_pro_pt)}</div>
              <div style="font-size:12px;color:var(--ink-500);margin-top:3px">${esc(it.answer_zh)}</div>
            </div>
            <div class="cit-chunk-row">${(it.key_chunks || []).map(k => `<span class="cit-chunk">✦ ${esc(k)}</span>`).join('')}</div>
            ${it.follow_up_pt ? `<div style="margin-top:8px;padding-top:7px;border-top:1px dashed #A7F3D0;font-size:12px"><b>考官追问：</b>${esc(it.follow_up_pt)} <button class="sp-pill" data-action="speak-text" data-text="${esc(it.follow_up_pt)}">🔊</button></div>` : ''}
          </div>` : ''}
        </div>`;
      }).join('')}
    `;
  } else if (state.citSub === 'topics') {
    content = data.topics.map(it => {
      const done = prog.topics.includes(it.id);
      const open = state.citExpanded.has(it.id);
      return `<div class="cit-card ${done ? 'mastered' : ''}">
        <div class="cit-card-top">
          <span class="c-tag" style="background:var(--duo-blue-soft);color:var(--duo-blue-dark)">议题 #${esc(it.id.replace('topic_', ''))}</span>
          <button class="cit-done-btn ${done ? 'done' : ''}" data-action="cit-toggle-done" data-bucket="topics" data-id="${it.id}">${done ? '✓ 已练熟' : '标记练熟'}</button>
        </div>
        <h3 style="margin:0 0 6px;font-size:17px">${esc(it.title_zh)}</h3>
        <div class="cit-prompt-box">
          <div style="font-size:12.5px;font-weight:900;color:#1E40AF">🖼️ ${esc(it.prompt_pt)}</div>
          <div style="font-size:12px;font-weight:700;color:var(--ink-500);margin-top:3px">${esc(it.prompt_zh)}</div>
        </div>
        <div style="margin:8px 0;font-size:13px">
          <strong>考官三连问：</strong>
          <ul style="margin:5px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:5px">
            ${(it.questions_pt || []).map(q => `<li>${esc(q)} <button class="sp-pill" data-action="speak-text" data-text="${esc(q)}">🔊</button></li>`).join('')}
          </ul>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          <button class="d-btn d-btn-ghost d-btn-sm" data-action="cit-toggle-expand" data-id="${it.id}">${open ? '收起答题框架 ▲' : '展开 4 步答题框架 ▼'}</button>
        </div>
        ${open ? `<div class="cit-drawer">
          <div><strong>① 观点：</strong>${esc(it.framework?.opinion)}</div>
          <div style="margin-top:4px"><strong>② 原因：</strong>${esc(it.framework?.reason)}</div>
          <div style="margin-top:4px"><strong>③ 例子：</strong>${esc(it.framework?.example)}</div>
          <div style="margin-top:4px"><strong>④ 总结：</strong>${esc(it.framework?.conclusion)}</div>
          <div class="cit-chunk-row">${(it.connectors || []).map(c => `<span class="cit-chunk">🔗 ${esc(c)}</span>`).join('')}</div>
          <button class="d-btn d-btn-blue d-btn-sm" style="margin-top:9px" data-action="speak-text" data-text="${esc([it.framework?.opinion, it.framework?.reason, it.framework?.example, it.framework?.conclusion].filter(Boolean).join(' '))}">🔊 朗读完整口语框架</button>
        </div>` : ''}
      </div>`;
    }).join('');
  } else if (state.citSub === 'writing') {
    const activeW = data.writing.find(x => x.genre === state.citWriteGenre) || data.writing[0];
    if (activeW) {
      const done = prog.writing.includes(activeW.id);
      const open = state.citExpanded.has(activeW.id);
      content = `
        <div class="chip-row">
          ${data.writing.map(w => `<button class="f-chip ${w.genre === activeW.genre ? 'active' : ''}" data-action="cit-genre" data-val="${w.genre}">${esc(w.title_zh.split('（')[0])}${prog.writing.includes(w.id) ? ' ✓' : ''}</button>`).join('')}
        </div>
        <div class="cit-card ${done ? 'mastered' : ''}">
          <div class="cit-card-top">
            <span class="c-tag" style="background:#E8F6FE;color:#0369A1">笔试模板</span>
            <button class="cit-done-btn ${done ? 'done' : ''}" data-action="cit-toggle-done" data-bucket="writing" data-id="${activeW.id}">${done ? '✓ 已练熟' : '标记练熟'}</button>
          </div>
          <h3 style="margin:0 0 4px;font-size:18px">${esc(activeW.title_zh)}</h3>
          <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:var(--ink-500)">${esc(activeW.scenario_zh)}</p>
          <div style="font-size:12px;font-weight:900;color:#0369A1;margin-bottom:6px">📋 点击任意段落卡片一键复制套用句段：</div>
          ${(activeW.structure || []).map(seg => `
            <button class="cit-copy-seg" data-action="cit-copy" data-text="${esc(seg.example_pt)}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="font-size:13px;color:#14532D">${esc(seg.part)} · <span style="font-weight:700;color:var(--ink-500)">${esc(seg.tip_zh)}</span></strong>
                <span class="c-tag" style="background:#DBEAFE;color:#1E40AF">复制</span>
              </div>
              <div style="font-size:13.5px;font-weight:800;margin-top:4px;color:var(--ink-900)">${esc(seg.example_pt)}</div>
            </button>
          `).join('')}
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="d-btn d-btn-ghost d-btn-sm" data-action="cit-toggle-expand" data-id="${activeW.id}">${open ? '收起高分范文 ▲' : '展开高分范文与译文 ▼'}</button>
            <button class="d-btn d-btn-blue d-btn-sm" data-action="cit-copy" data-text="${esc(activeW.model_essay_pt)}">📋 复制整篇范文</button>
          </div>
          ${open ? `<div class="cit-drawer">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px">
              <strong>高分范文（pt-BR）</strong>
              <button class="sp-pill active" data-action="speak-text" data-text="${esc(activeW.model_essay_pt)}">🔊 朗读范文</button>
            </div>
            <div style="font-weight:800;white-space:pre-line">${esc(activeW.model_essay_pt)}</div>
            <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #A7F3D0;font-size:12.5px;color:var(--ink-700)"><b>中文对照：</b>${esc(activeW.model_essay_zh)}</div>
          </div>` : ''}
        </div>
      `;
    }
  } else {
    content = data.listening.map(it => {
      const done = prog.listening.includes(it.id);
      const revealed = state.citReveal.has(it.id);
      return `<div class="cit-card ${done ? 'mastered' : ''}">
        <div class="cit-card-top">
          <span class="c-tag" style="background:var(--duo-orange-soft);color:#B45309">听转写 · ${esc(it.id.replace('listen_', '#'))}</span>
          <button class="cit-done-btn ${done ? 'done' : ''}" data-action="cit-toggle-done" data-bucket="listening" data-id="${it.id}">${done ? '✓ 已练熟' : '标记练熟'}</button>
        </div>
        <h3 style="margin:0 0 8px;font-size:16.5px">${esc(it.title_zh)}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button class="d-btn d-btn-blue d-btn-sm" data-action="speak-text" data-text="${esc(it.transcript_pt)}">🔊 ${revealed ? '再听一遍' : '开始盲听'}</button>
          <button class="d-btn d-btn-ghost d-btn-sm" data-action="cit-toggle-reveal" data-id="${it.id}">${revealed ? '🙈 隐藏原文回到盲听' : '👁️ 显示文本与要点'}</button>
        </div>
        ${revealed ? `<div class="cit-drawer">
          <div style="margin-bottom:7px"><strong>📝 内容摘要：</strong>${esc(it.summary_zh)}</div>
          <div style="margin-bottom:7px"><strong>🎯 关键事实：</strong>
            <ul style="margin:4px 0 0;padding-left:18px">${(it.key_facts || []).map(f => `<li>${esc(f)}</li>`).join('')}</ul>
          </div>
          <div style="margin-bottom:7px"><strong>💬 说话人立场：</strong>${esc(it.speaker_stance_zh)}</div>
          <div style="padding-top:7px;border-top:1px dashed #A7F3D0"><strong>📜 葡语原文：</strong><div style="margin-top:3px;font-weight:700">${esc(it.transcript_pt)}</div></div>
        </div>` : `<div class="cit-blind-box">🎧 盲听训练模式已开启：建议先用 0.78x / 1.0x 听 2 遍，试着记下 3 个关键事实后再点「显示文本与要点」对照！</div>`}
      </div>`;
    }).join('');
  }

  return `
    <div class="v9-stage-hero" style="--st-col:#10B981;--st-deep:#059669;--st-ring:rgba(16,185,129,0.38);flex-direction:column;align-items:stretch;gap:10px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <div style="flex:1;min-width:0">
          <div class="v9-stage-hero-kicker">${BR_FLAG_SVG}<span>Naturalização · 目标 Intermediário+ · 总进度 ${pct}%</span></div>
          <h1>巴西入籍专区 · Celpe-Bras</h1>
          <div class="v9-stage-hero-sub">口试 ${oralDone}/${oralTot} · 议题 ${topicDone}/${topicTot} · 写作 ${writeDone}/${writeTot} · 盲听 ${listenDone}/${listenTot}</div>
        </div>
        <img src="./assets/avatars/parrot_s10_grad.png" alt="Celpe-Bras" width="84" height="84" style="width:84px;height:84px;object-fit:contain;flex-shrink:0"/>
      </div>
      ${renderKineticBar({ id: 'cit-hero', pct, theme: 'gold', size: 'md', railStyle: 'background:rgba(255,255,255,0.28)' })}
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <div class="speed-pills" style="margin-top:0">${ratePills}</div>
        <button class="v9-hero-cta" style="padding:7px 12px;font-size:12px" data-action="tab" data-val="learn">← 返回地图</button>
      </div>
    </div>
    <div class="cit-sub-tabs">
      <button class="cit-tab-btn ${state.citSub === 'oral' ? 'active' : ''}" data-action="cit-sub" data-val="oral">🗣️ 口试破冰 (${oralDone}/${oralTot})</button>
      <button class="cit-tab-btn ${state.citSub === 'topics' ? 'active' : ''}" data-action="cit-sub" data-val="topics">🖼️ 看图讨论 (${topicDone}/${topicTot})</button>
      <button class="cit-tab-btn ${state.citSub === 'writing' ? 'active' : ''}" data-action="cit-sub" data-val="writing">✍️ 写作模板 (${writeDone}/${writeTot})</button>
      <button class="cit-tab-btn ${state.citSub === 'listening' ? 'active' : ''}" data-action="cit-sub" data-val="listening">🎧 听转写 (${listenDone}/${listenTot})</button>
    </div>
    ${content || `<div class="w-card" style="text-align:center;padding:24px;color:var(--ink-500);font-weight:800">入籍数据加载中，请稍候…</div>`}
  `;
}

// === TAB 2: 通话（V14 全 11 门语言 × 300 套实景 × 3 段独立剧情 = 900 段/语种）===
function renderCallsTab() {
  const course = getCourseInfo();
  return renderV13CallsHub({
    course,
    calls: course.calls,
    yearFilter: state.callYearFilter,
    searchQuery: state.callSearchQuery,
    visibleLimit: state.callVisibleLimit,
    starsByCall: state.callStarsByLang[course.id] || {}
  });
}

// === TAB 3: 小游戏（V9 24 种去重分组语法街机与互动游戏大厅）===
function renderGamesTab() {
  const course = getCourseInfo();
  const totalPts = getAllGamePoints(state.profile);
  const rank = getGameRank(totalPts);
  return renderV9GamesHub({
    course,
    profile: state.profile,
    gameGroup: state.v9GameGroup,
    gameSearch: state.v9GameSearch,
    totalPts,
    rank
  });
}

function renderLegacyGamesTabUnused() {
  const course = getCourseInfo();
  const totalPts = getAllGamePoints(state.profile);
  const rank = getGameRank(totalPts);
  const nextGap = rank.next ? rank.next.min - totalPts : 0;
  return `
    <div class="hero-banner hero-colored" style="background:#FFF7E0;border:1.5px solid #F3DFA8;color:#644600">
      <div style="flex:1">
        <div class="hero-lv-ribbon" style="background:#FFEEC2;color:#7B5300">${course.flag}<span>${course.fullLabel} · 4 大互动游戏</span></div>
        <h1>${course.fullLabel} · 小游戏竞技场</h1>
        <p>词义配对、语序拼句、听音抢答与实战填空全部自动切换为<strong>${course.fullLabel}（${course.ttsLang}）</strong>！</p>
        <div style="font-size:13px;font-weight:800;color:#8D6206">${rank.label} · 总积分 ${totalPts} ${rank.next ? `（距下一段位差 ${nextGap} 分）` : '（已登顶！）'}</div>
      </div>
      ${renderCharacter('sami', 'cheer', 102)}
    </div>

    <div class="games-grid">
      <div class="game-tile" style="background:#FFF5E8;border:1.5px solid #F7DEC1;color:#6E3D0F">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:34px">⚡</span>
          <span class="gt-pill" style="background:#FCE9D2;color:#8C4F16">75秒 · 补位</span>
        </div>
        <h2 style="margin:0;font-size:19px;font-weight:900">葡语速配连连看</h2>
        <p style="margin:0;font-size:12.5px;font-weight:700;opacity:.82">5 对 5 实时补位消消乐！连击触发 ×2 / ×3 / ×4 倍率加分与延时奖励！</p>
        <div class="gt-stat" style="background:rgba(255,255,255,0.75);color:#7B4514">
          最高：${state.profile.match_best || 0} &nbsp;|&nbsp; 累计：${state.profile.match_total || 0}
        </div>
        <button class="d-btn d-btn-sm gt-btn" style="background:#F7C98B;color:#5E340C;border-bottom-color:#DFAC69" data-action="start-match">▶ 开始连连看</button>
      </div>

      <div class="game-tile" style="background:#EBF6FD;border:1.5px solid #C6E4F7;color:#1D4F70">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:34px">🫧</span>
          <span class="gt-pill" style="background:#D8EEFC;color:#1B5E86">6关 · 语序</span>
        </div>
        <h2 style="margin:0;font-size:19px;font-weight:900">泡泡词序冲刺</h2>
        <p style="margin:0;font-size:12.5px;font-weight:700;opacity:.82">看中文意思，按正确语序戳破飘浮的彩色葡语泡泡，拼出完整地道句子！</p>
        <div class="gt-stat" style="background:rgba(255,255,255,0.75);color:#1B5E86">
          最高：${state.profile.bubble_best || 0} &nbsp;|&nbsp; 累计：${state.profile.bubble_total || 0}
        </div>
        <button class="d-btn d-btn-sm gt-btn" style="background:#9FD4F4;color:#14415E;border-bottom-color:#7EBDE4" data-action="start-bubble">▶ 开始泡泡冲刺</button>
      </div>

      <div class="game-tile" style="background:#EAF8F5;border:1.5px solid #C0E7DF;color:#1A594E">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:34px">🎧</span>
          <span class="gt-pill" style="background:#D5F0EA;color:#1B665A">10回合 · 磨耳</span>
        </div>
        <h2 style="margin:0;font-size:19px;font-weight:900">听音秒杀抢答</h2>
        <p style="margin:0;font-size:12.5px;font-weight:700;opacity:.82">听纯巴葡发音，在 10 秒倒计时内 4 选 1 抢答中文意思，越快得分越高！</p>
        <div class="gt-stat" style="background:rgba(255,255,255,0.75);color:#1B665A">
          最高：${state.profile.flash_best || 0} &nbsp;|&nbsp; 累计：${state.profile.flash_total || 0}
        </div>
        <button class="d-btn d-btn-sm gt-btn" style="background:#96DDD0;color:#11463E;border-bottom-color:#73C4B5" data-action="start-flash">▶ 开始听音秒杀</button>
      </div>

      <div class="game-tile" style="background:#FFF0F0;border:1.5px solid #F6CECE;color:#7D2C2C">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:34px">🎯</span>
          <span class="gt-pill" style="background:#FDE0E0;color:#943030">10题 · 填空</span>
        </div>
        <h2 style="margin:0;font-size:19px;font-weight:900">地道填空狙击</h2>
        <p style="margin:0;font-size:12.5px;font-weight:700;opacity:.82">从真实巴葡句子中抠出核心词，看中文提示 4 选 1 精准补位并朗读！</p>
        <div class="gt-stat" style="background:rgba(255,255,255,0.75);color:#943030">
          最高：${state.profile.cloze_best || 0} &nbsp;|&nbsp; 累计：${state.profile.cloze_total || 0}
        </div>
        <button class="d-btn d-btn-sm gt-btn" style="background:#F5B3B3;color:#681F1F;border-bottom-color:#DF9595" data-action="start-cloze">▶ 开始填空狙击</button>
      </div>
    </div>

    <div class="w-card">
      <strong style="font-size:15px;display:block;margin-bottom:8px">🏆 附加挑战入口</strong>
      <div class="grid-2">
        <button class="d-btn d-btn-green d-btn-sm" data-action="start-speed-listen">🎧 街头快语听辨战</button>
        <button class="d-btn d-btn-purple d-btn-sm" data-action="start-speak-drill">🎙️ 跟读得分挑战</button>
      </div>
    </div>
    ${renderV8ArcadeHub(course)}
  `;
}

// === TAB 4: 回炉熔炼炉（V9 珊瑚红错题本 2.0 + 4 洁净子标签）===
function renderFurnaceTab(stats) {
  const course = getCourseInfo();
  const isBr = course.id === 'pt-BR';
  const dfList = getCourseDictFurnace();
  const furnaceList = isBr ? state.allSentences.filter(s => state.metaMap.get(s.id)?.in_furnace) : [];
  const starredList = isBr ? state.allSentences.filter(s => (state.profile.starred_ids || []).includes(s.id)) : [];
  return renderV9FurnaceHub({
    course,
    isBr,
    subTab: state.v9FurnaceSub,
    wrongLog: state.wrongLog,
    errFilterScene: state.errFilterScene,
    furnaceSearch: state.v9FurnaceSearch,
    dfList,
    furnaceList,
    starredList,
    items: state.items,
    profile: state.profile,
    shop: FURNACE_SHOP,
    sceneLabels: SCENE_LABELS,
    speakerSvg: SPEAKER_SVG
  });
}

function renderLegacyFurnaceTabUnused(stats) {
  const course = getCourseInfo();
  const isBr = course.id === 'pt-BR';
  const dfList = getCourseDictFurnace();
  const furnaceList = isBr ? state.allSentences.filter(s => state.metaMap.get(s.id)?.in_furnace) : [];
  const starredList = isBr ? state.allSentences.filter(s => (state.profile.starred_ids || []).includes(s.id)) : [];
  return `
    <div class="hero-banner hero-colored" style="background:#FFF1EC;border:1.5px solid #F7D2C6;color:#6E2E22">
      <div style="flex:1">
        <div class="hero-lv-ribbon" style="background:#FCE0D7;color:#993A2B">${course.flag}<span>${course.fullLabel} · 熔炼工坊</span><span>·</span><span>零惩罚回炉</span></div>
        <h1>${course.fullLabel} · 回炉熔炼炉</h1>
        <p>${isBr ? '跟读低分与做错的句子、查过的字典单词都温和收在这里，<strong>绝不扣血</strong>！' : `在「词库 → ${course.dictLabel}」里查过的单词都会自动进入这里复习！`}</p>
        <div style="font-size:13px;font-weight:800;color:#A64530">✨ 词魂：${state.items.soul_shards || 0} &nbsp;|&nbsp; 查词待复习：${dfList.length} 词 ${isBr ? `&nbsp;|&nbsp; 待回炉句：${furnaceList.length}` : ''}</div>
      </div>
      ${renderCharacter('mia', 'cheer', 102)}
    </div>

    ${isBr ? `<div class="grid-2" style="margin-bottom:14px">
      <button class="d-btn d-btn-orange" data-action="start-furnace" ${furnaceList.length ? '' : 'disabled'}><img src="./assets/ui/emblem_furnace.png" alt="" class="ui-emblem" width="24" height="24"/>熔炼回炉 (${furnaceList.length})</button>
      <button class="d-btn d-btn-gold" data-action="start-star-review" ${starredList.length ? '' : 'disabled'}><img src="./assets/ui/emblem_star.png" alt="" class="ui-emblem" width="24" height="24"/>星标复习 (${starredList.length})</button>
    </div>` : `<div style="margin-bottom:14px"><button class="d-btn d-btn-blue" data-action="open-dict">📖 去「${course.dictLabel}」查词</button></div>`}

    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:8px">🏪 词魂保底兑换铺</strong>
      ${FURNACE_SHOP.map(item => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1.5px solid #F1F5F9">
          <div><strong>${item.icon} ${esc(item.title)}</strong><div style="font-size:11.5px;color:var(--ink-500);font-weight:700">${esc(item.desc)}</div></div>
          <button class="d-btn d-btn-purple d-btn-sm" data-action="buy-furnace" data-id="${item.id}" ${(state.items.soul_shards || 0) >= item.cost ? '' : 'disabled'}>✨ ${item.cost}</button>
        </div>
      `).join('')}
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px">
        <div><strong>❤️ 补满护心血量</strong><div style="font-size:11.5px;color:var(--ink-500);font-weight:700">消耗 10 词魂恢复到 5 颗心</div></div>
        <button class="d-btn d-btn-red d-btn-sm" data-action="refill-hearts" ${(state.items.soul_shards || 0) >= 10 && (state.profile.hearts ?? 5) < 5 ? '' : 'disabled'}>✨ 10</button>
      </div>
    </div>

    <strong style="font-size:15px;display:block;margin-bottom:8px">📖 ${course.dictLabel}查过的词（${dfList.length}）</strong>
    ${dfList.length ? `<div class="grid-2 dict-grid" style="margin-bottom:16px">${dfList.map(d => `
      <div class="w-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
          <div>
            <strong style="font-size:16px">${esc(d.word)}</strong>
            <span class="c-tag">${esc(d.pos || '')}</span>
            <span class="c-tag" style="background:#FFF4E6;color:#9B5A12">查 ${d.count || 1} 次</span>
            <div style="font-size:13px;font-weight:700;color:var(--ink-700);margin-top:2px">${esc(d.zh)}</div>
          </div>
          <button class="spk-flat-btn" data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(d.word)}" title="朗读">${SPEAKER_SVG}</button>
        </div>
        ${d.usage ? `<div style="font-size:12px;color:var(--ink-500);margin-top:5px;line-height:1.45">${esc(d.usage)}</div>` : ''}
        ${d.example_pt ? `<div style="font-size:12px;background:#F7FAF8;border-radius:10px;padding:6px 8px;margin-top:6px;display:flex;justify-content:space-between;align-items:center;gap:6px">
          <div><strong>${esc(d.example_pt)}</strong><div style="color:var(--ink-500)">${esc(d.example_zh || '')}</div></div>
          <button class="spk-flat-btn" data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(d.example_pt)}" title="朗读例句">${SPEAKER_SVG}</button>
        </div>` : ''}
        <button class="d-btn d-btn-ghost d-btn-sm" style="margin-top:8px" data-action="dict-furnace-remove" data-id="${esc(d.id)}">✓ 记牢移出</button>
      </div>
    `).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:18px;margin-bottom:16px;color:var(--ink-500);font-weight:700">去「词库 → 📖 ${course.dictLabel}」查过任意单词后，会自动收进这里方便复习！</div>`}

    ${(() => {
      const langErrs = state.wrongLog.filter(x => (x.lang || 'pt-BR') === course.id);
      const scenes = Array.from(new Set(langErrs.map(x => x.scene).filter(Boolean)));
      const shownErrs = state.errFilterScene === 'all' ? langErrs : langErrs.filter(x => x.scene === state.errFilterScene);
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:14px 0 8px">
          <strong style="font-size:15.5px">📕 错题复习本 · Caderno de Erros（${langErrs.length}）</strong>
          <span class="c-tag" style="background:#FFE4E6;color:#BE123C">⚡ 巩固错题双倍 XP</span>
        </div>
        ${scenes.length ? `<div class="chip-row" style="margin-bottom:8px">
          <button class="f-chip ${state.errFilterScene === 'all' ? 'active' : ''}" data-action="v8-err-scene" data-val="all">全部 (${langErrs.length})</button>
          ${scenes.map(sc => `<button class="f-chip ${state.errFilterScene === sc ? 'active' : ''}" data-action="v8-err-scene" data-val="${esc(sc)}">${esc(SCENE_LABELS[sc] || sc)} (${langErrs.filter(x => x.scene === sc).length})</button>`).join('')}
        </div>` : ''}
        ${shownErrs.length ? `<div class="grid-2" style="margin-bottom:16px">${shownErrs.map(e => `
          <div class="w-card stripe-card" style="--stripe-color:#F87171;display:flex;flex-direction:column;gap:5px">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
              <strong style="font-size:14.5px">${esc(e.pt_br)}</strong>
              <button class="d-btn d-btn-orange d-btn-sm" style="min-height:30px;padding:3px 10px;font-size:11.5px;white-space:nowrap" data-action="v8-retry-wrong" data-id="${esc(e.id)}">练习 🎤</button>
            </div>
            <div style="font-size:12.5px;color:var(--ink-500);font-weight:700">${esc(e.zh)}</div>
            <span class="err-note">⚠️ ${esc(e.reason || '待巩固')} · 上次 ${e.score ?? 55} 分</span>
          </div>
        `).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:14px;margin-bottom:14px;color:var(--ink-500);font-weight:700">✨ 暂无错题记录！练习中失误或跟读低分的句子会自动归类到这里。</div>`}
      `;
    })()}

    ${isBr ? `<strong style="font-size:15px;display:block;margin-bottom:8px">待回炉句子（${furnaceList.length}）</strong>
    ${furnaceList.length ? `<div class="grid-2">${furnaceList.map(s => `
      <div class="w-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <span class="c-tag c-tag-scene" style="background:var(--duo-orange-soft);color:#9B5A12">${esc(SCENE_LABELS[s.scene] || s.scene)}</span>
          <button class="spk-flat-btn" data-action="speak-text" data-text="${esc(s.pt_br)}" title="朗读">${SPEAKER_SVG}</button>
        </div>
        <div style="font-size:14.5px;font-weight:900">${esc(s.pt_br)}</div>
        <div style="font-size:12.5px;font-weight:700;color:var(--ink-500)">${esc(s.zh)}</div>
      </div>
    `).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:24px;color:var(--ink-500);font-weight:800">🎉 熔炼炉空空如也，去挑一局新关卡或电话对话吧！</div>`}` : ''}
  `;
}

// === TAB 5: 词库（核心 700 句 + 高频词 282 + 槽位万句拓展 + 星标收藏）===
function renderBankTab(stats) {
  const course = getCourseInfo();
  const isBr = course.id === 'pt-BR';
  const q = state.bankQuery.trim().toLowerCase();
  const dfList = getCourseDictFurnace();
  let listHtml = '';

  if (!isBr) {
    const sub = state.bankSub === 'compare' && course.id === 'pt-PT' ? 'compare'
      : state.bankSub === 'sentences' ? 'sentences'
      : 'dict';
    if (sub === 'dict') {
      const matches = course.dict.filter(d => !q || `${d.word} ${d.zh} ${d.usage || ''}`.toLowerCase().includes(q));
      listHtml = `
        <div class="w-card" style="margin-bottom:12px;background:${course.pastel.bg};border:1.5px solid ${course.pastel.bd};padding:11px 14px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span style="font-size:13px;font-weight:800;color:${course.pastel.ink}">${course.flag} ${course.dictLabel}共 <b>${course.dict.length}</b> 词条 · 点击查用法并<strong>自动加入${course.shortLabel}回炉</strong></span>
            <button class="f-chip" data-action="tab" data-val="furnace">去回炉 (${dfList.length}) →</button>
          </div>
        </div>
        <div class="grid-2 dict-grid">${matches.map(d => {
          const isOpen = state.dictOpenId === d.id || Boolean(q && matches.length <= 4);
          const inFurnace = dfList.some(x => x.id === d.id);
          return `<div class="w-card stripe-card dict-card ${isOpen ? 'open' : ''}" style="--stripe-color:${course.pastel.node}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
              <button style="flex:1;text-align:left;padding:0" data-action="dict-lookup" data-id="${esc(d.id)}">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <strong style="font-size:17px;color:var(--ink-900)">${esc(d.word)}</strong>
                  <span class="c-tag">${esc(d.pos || '')}</span>
                  ${inFurnace ? `<span class="c-tag" style="background:#FFF4E6;color:#9B5A12">🔥 已在回炉</span>` : ''}
                </div>
                <div style="font-size:13px;font-weight:700;color:var(--ink-700);margin-top:3px">${esc(d.zh)}</div>
              </button>
              <button class="spk-flat-btn" data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(d.word)}" title="朗读">${SPEAKER_SVG}</button>
            </div>
            ${isOpen ? `
              <div class="dict-usage-box">
                ${d.ipa_hint ? `<div style="font-size:11.5px;color:#52725F;margin-bottom:4px">发音提示：<b>${esc(d.ipa_hint)}</b></div>` : ''}
                <div style="font-size:12.5px;line-height:1.5;color:#1F3D2B"><strong>💡 用法：</strong>${esc(d.usage || '')}</div>
                ${(d.collocations || []).length ? `<div class="cit-chunk-row" style="margin-top:6px">${d.collocations.map(col => `<span class="cit-chunk">${esc(col)}</span>`).join('')}</div>` : ''}
                ${d.example_pt ? `<div class="dict-example-row">
                  <div><strong>${esc(d.example_pt)}</strong><div style="font-size:12px;color:var(--ink-500)">${esc(d.example_zh || '')}</div></div>
                  <button class="spk-flat-btn" data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(d.example_pt)}" title="朗读例句">${SPEAKER_SVG}</button>
                </div>` : ''}
                <div style="display:flex;gap:8px;margin-top:8px">
                  <button class="d-btn d-btn-blue d-btn-sm" style="flex:1" data-action="jump-word-examples" data-id="${esc(d.id)}" data-word="${esc(d.word)}" data-zh="${esc(d.zh)}">📚 跳看全部相关例句 →</button>
                </div>
              </div>
            ` : `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px">
                <button class="dict-expand-hint" style="margin-top:0" data-action="dict-lookup" data-id="${esc(d.id)}">查看用法（入回炉）▾</button>
                <button class="f-chip" style="padding:3px 10px;font-size:11.5px;background:#E8F6FE;border-color:#93D5FB;color:#0369A1" data-action="jump-word-examples" data-id="${esc(d.id)}" data-word="${esc(d.word)}" data-zh="${esc(d.zh)}">📚 相关例句 →</button>
              </div>`}
          </div>`;
        }).join('')}</div>
      `;
    } else if (sub === 'compare' && course.id === 'pt-PT') {
      listHtml = `
        <strong style="font-size:14.5px;display:block;margin-bottom:8px">🔀 巴葡 vs 欧葡 高频词对照（${PTPT_VOCAB_PAIRS.length} 组）</strong>
        <div class="grid-2" style="margin-bottom:14px">${PTPT_VOCAB_PAIRS.map(p => `
          <div class="w-card" style="padding:11px 13px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong style="font-size:14.5px">${esc(p.zh)}</strong>
              <button class="v9-gold-spk" style="width:34px;height:34px" data-action="speak-text" data-lang="pt-PT" data-text="${esc(p.ptpt)}" title="听欧洲葡语">${SPEAKER_SVG}</button>
            </div>
            <div class="vs-split">
              <div class="vs-col br"><small>🇧🇷 巴西葡语</small><strong>${esc(p.ptbr)}</strong></div>
              <div class="vs-col pt"><small>🇵🇹 欧洲葡语</small><strong>${esc(p.ptpt)}</strong></div>
            </div>
            <div style="font-size:11.5px;color:#64748B;margin-top:6px;font-weight:700">${esc(p.tip)}</div>
          </div>
        `).join('')}</div>
        <strong style="font-size:14.5px;display:block;margin-bottom:8px">📘 发音与语法差异速记</strong>
        <div class="grid-2">${PTPT_GRAMMAR_TIPS.map(t => `
          <div class="w-card" style="padding:11px 13px;background:#FAF8F8">
            <strong style="font-size:13px;color:#6E2E22">${esc(t.title)}</strong>
            <div style="font-size:12px;color:var(--ink-500);margin-top:4px;line-height:1.45">${esc(t.desc)}</div>
          </div>
        `).join('')}</div>
      `;
    } else {
      const focus = state.bankWordFocus && state.bankWordFocus.lang === course.id ? state.bankWordFocus : null;
      const filtered = focus ? focus.sentences : course.sentences.filter(s => !q || `${s.pt_br} ${s.zh} ${s.scene}`.toLowerCase().includes(q));
      listHtml = `
        ${focus ? `
          <div class="w-card" style="margin-bottom:10px;background:#E8F6FE;border:2px solid #29B6F6;padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <div>
              <strong style="font-size:14.5px;color:#0369A1;display:block">📖 词典联动：「${esc(focus.word)}」（${esc(focus.zh)}）相关例句 · 共 ${filtered.length} 句</strong>
              <span style="font-size:12px;color:#0C4A6E;font-weight:700">点击句子中任意词可继续查词拆解，点喇叭立即跟读</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="d-btn d-btn-green d-btn-sm" data-action="practice-word-examples">🚀 一键精练这组例句</button>
              <button class="d-btn d-btn-ghost d-btn-sm" data-action="back-to-dict">← 返回词典</button>
            </div>
          </div>
        ` : `
          <div class="w-card" style="margin-bottom:10px;background:${course.pastel.bg};border:1.5px solid ${course.pastel.bd};padding:10px 13px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span style="font-size:12.5px;font-weight:800;color:${course.pastel.ink}">当前抽样 <b>${filtered.length}</b> / <strong>${POLYGLOT_TOTAL_PER_LANG.toLocaleString()}</strong> 句（40 细场景全覆盖）</span>
            <button class="f-chip active" data-action="shuffle-poly-preview">🎲 换一批场景</button>
          </div>
        `}
        <div class="grid-2">${filtered.map(s => `
          <div class="v9-bank-card">
            <div class="v9-bank-strip" style="--stripe-col:${course.pastel.node}">${s.sceneIcon || '💬'}</div>
            <div class="v9-bank-body">
              <span class="c-tag" style="background:${course.pastel.bg};color:${course.pastel.ink};margin-bottom:4px">${s.tier} · ${esc(s.scene)}</span>
              <div style="font-size:14.5px;font-weight:900;color:#0F172A">${renderClickableWords(s.pt_br, course.id)}</div>
              <div style="font-size:12.5px;font-weight:700;color:#64748B;margin-top:2px">${esc(s.zh)}</div>
              ${s.ipa_hint ? `<div style="font-size:11px;color:#94A3B8;margin-top:3px">${esc(s.ipa_hint)}</div>` : ''}
            </div>
            <div class="v9-bank-spk-wrap">
              <button class="v9-gold-spk" data-action="speak-text" data-lang="${course.ttsLang}" data-text="${esc(s.pt_br)}" title="朗读">${SPEAKER_SVG}</button>
            </div>
          </div>
        `).join('')}</div>`;
    }
    return `
      <div class="v9-stage-hero" style="--st-col:#1CB0F6;--st-deep:#1899D6;--st-ring:rgba(28,176,246,0.36);padding:14px 16px">
        <div style="flex:1;min-width:0">
          <div class="v9-stage-hero-kicker">${course.flag} ${esc(course.fullLabel)} · 词句典藏馆</div>
          <h1>${course.dictLabel} & 万句库</h1>
          <div class="v9-stage-hero-sub">点句中任意单词即拆解用法 · 查过的词自动送回炉</div>
        </div>
        <button style="padding:0;flex-shrink:0" data-action="v9-pet-arara" data-cheer="戴上领带查字典，点任意单词即可拆解！" data-lang="${course.id}">
          ${renderAraraPose('./assets/avatars/parrot_s7_biz.png', 80, '学者 Arara')}
        </button>
      </div>
      <input class="search-in" id="bank-search" type="search" placeholder="搜索${course.fullLabel}、中文或用法…" value="${esc(state.bankQuery)}" />
      <div class="chip-row">
        <button class="f-chip ${sub === 'dict' ? 'active' : ''}" data-action="bank-sub" data-val="dict">📖 ${course.dictLabel} (${course.dict.length})</button>
        <button class="f-chip ${sub === 'sentences' ? 'active' : ''}" data-action="bank-sub" data-val="sentences">📚 句库预览 (${course.sentences.length} / 20,480)</button>
        ${course.id === 'pt-PT' ? `<button class="f-chip ${sub === 'compare' ? 'active' : ''}" data-action="bank-sub" data-val="compare">🔀 巴葡 vs 欧葡对照 (16)</button>` : ''}
        <button class="f-chip" data-action="v8-open-pron">📘 ${course.shortLabel}发音指南</button>
      </div>
      ${listHtml}
    `;
  }

  if (state.bankSub === 'dict') {
    const allDict = getAllDictEntries();
    const matches = allDict.filter(d => !q || `${d.word} ${d.zh} ${d.root || ''} ${d.usage || ''}`.toLowerCase().includes(q)).slice(0, 60);
    const liveExamples = q ? state.allSentences.filter(s => `${s.pt_br} ${s.zh}`.toLowerCase().includes(q)).slice(0, 6) : [];
    listHtml = `
      <div class="w-card" style="margin-bottom:12px;background:#F6FAF8;border:1.5px solid #D4E8DC;padding:11px 14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:13px;font-weight:800;color:#27583B">📖 葡语词典共 <b>${allDict.length}</b> 词条 · 点击查用法并<strong>自动加入回炉</strong></span>
          <button class="f-chip" data-action="tab" data-val="furnace">去回炉复习 (${dfList.length}) →</button>
        </div>
      </div>
      <div class="grid-2 dict-grid">${matches.map(d => {
        const isOpen = state.dictOpenId === d.id || Boolean(q && matches.length <= 4);
        const inFurnace = dfList.some(x => x.id === d.id);
        return `<div class="w-card dict-card ${isOpen ? 'open' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
            <button style="flex:1;text-align:left;padding:0" data-action="dict-lookup" data-id="${esc(d.id)}">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <strong style="font-size:17px;color:var(--ink-900)">${esc(d.word)}</strong>
                <span class="c-tag">${esc(d.pos || '')}</span>
                ${inFurnace ? `<span class="c-tag" style="background:#FFF4E6;color:#9B5A12">🔥 已在回炉</span>` : ''}
              </div>
              <div style="font-size:13px;font-weight:700;color:var(--ink-700);margin-top:3px">${esc(d.zh)}</div>
            </button>
            <button class="spk-flat-btn" data-action="speak-text" data-text="${esc(d.word)}" title="朗读">${SPEAKER_SVG}</button>
          </div>
          ${isOpen ? `
            <div class="dict-usage-box">
              ${d.ipa_hint ? `<div style="font-size:11.5px;color:#52725F;margin-bottom:4px">发音提示：<b>${esc(d.ipa_hint)}</b></div>` : ''}
              <div style="font-size:12.5px;line-height:1.5;color:#1F3D2B"><strong>💡 用法：</strong>${esc(d.usage || '')}</div>
              ${(d.collocations || []).length ? `<div class="cit-chunk-row" style="margin-top:6px">${d.collocations.map(col => `<span class="cit-chunk">${esc(col)}</span>`).join('')}</div>` : ''}
              ${d.example_pt ? `<div class="dict-example-row">
                <div><strong>${esc(d.example_pt)}</strong><div style="font-size:12px;color:var(--ink-500)">${esc(d.example_zh || '')}</div></div>
                <button class="spk-flat-btn" data-action="speak-text" data-text="${esc(d.example_pt)}" title="朗读例句">${SPEAKER_SVG}</button>
              </div>` : ''}
              <div style="display:flex;gap:8px;margin-top:8px">
                <button class="d-btn d-btn-blue d-btn-sm" style="flex:1" data-action="jump-word-examples" data-id="${esc(d.id)}" data-word="${esc(d.word)}" data-zh="${esc(d.zh)}">📚 跳看全部相关例句 →</button>
              </div>
            </div>
          ` : `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px">
              <button class="dict-expand-hint" style="margin-top:0" data-action="dict-lookup" data-id="${esc(d.id)}">查看用法（入回炉）▾</button>
              <button class="f-chip" style="padding:3px 10px;font-size:11.5px;background:#E8F6FE;border-color:#93D5FB;color:#0369A1" data-action="jump-word-examples" data-id="${esc(d.id)}" data-word="${esc(d.word)}" data-zh="${esc(d.zh)}">📚 相关例句 →</button>
            </div>`}
        </div>`;
      }).join('')}</div>
      ${liveExamples.length ? `
        <strong style="font-size:14px;display:block;margin:14px 0 8px">📚 相关核心句库用法（${liveExamples.length}）</strong>
        <div class="grid-2">${liveExamples.map(s => `
          <div class="w-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="c-tag c-tag-scene" style="background:#EDF8EE;color:#2C6A37">${s.tier} · ${SCENE_LABELS[s.scene] || s.scene}</span>
              <button class="spk-flat-btn" data-action="speak-text" data-text="${esc(s.pt_br)}" title="朗读">${SPEAKER_SVG}</button>
            </div>
            <div style="font-size:14px;font-weight:800;margin-top:5px">${esc(s.pt_br)}</div>
            <div style="font-size:12.5px;color:var(--ink-500)">${esc(s.zh)}</div>
          </div>
        `).join('')}</div>
      ` : ''}
    `;
  } else if (state.bankSub === 'langs') {
    listHtml = `
      <div class="w-card" style="text-align:center;padding:24px;background:#F6FAF8;border:1.5px solid #D4E8DC">
        <div style="font-size:15px;font-weight:900;color:#1F3D2B;margin-bottom:6px">🌐 11 门语言已升级为顶部全局切换</div>
        <div style="font-size:12.5px;color:#52725F;margin-bottom:12px">点击顶部课程栏任意国旗或下方按钮，整站同步切换学习路径、通话、游戏、回炉与词典！</div>
        <button class="d-btn d-btn-blue d-btn-sm" data-action="open-add-course">打开 11 门语言课程中心</button>
      </div>
    `;
  } else if (state.bankSub === 'vocab') {
    const celpeCount = state.vocabList.filter(v => Array.isArray(v.tags) && v.tags.includes('celpe_bras')).length;
    const filtered = state.vocabList.filter(v => {
      if (state.vocabCelpeOnly && !(Array.isArray(v.tags) && v.tags.includes('celpe_bras'))) return false;
      return !q || `${v.word} ${v.zh} ${v.root}`.toLowerCase().includes(q);
    }).slice(0, 80);
    listHtml = `
      <div class="chip-row">
        <button class="f-chip ${!state.vocabCelpeOnly ? 'active' : ''}" data-action="toggle-vocab-celpe" data-val="0">全部高频词 (${state.vocabList.length})</button>
        <button class="f-chip ${state.vocabCelpeOnly ? 'active' : ''}" data-action="toggle-vocab-celpe" data-val="1">🇧🇷 Celpe-Bras 入籍高频 (${celpeCount})</button>
      </div>
      <div class="grid-2">${filtered.map(v => {
        const mastered = state.vocabMetaMap.get(v.id)?.status === 'mastered';
        const isCelpe = Array.isArray(v.tags) && v.tags.includes('celpe_bras');
        const ex = state.vocabToSentences.get(v.id) || [];
        return `<div class="w-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div><strong style="font-size:17px">${esc(v.word)}</strong> <span class="c-tag">${esc(v.pos)}</span> ${isCelpe ? '<span class="tag-celpe">🇧🇷 入籍</span>' : ''}<div style="font-size:12.5px;font-weight:700;color:var(--ink-500);margin-top:2px">${esc(v.zh)}</div></div>
            <button class="spk-flat-btn" data-action="speak-text" data-text="${esc(v.word)}" title="朗读">${SPEAKER_SVG}</button>
          </div>
          <div style="font-size:11.5px;color:var(--ink-500);margin-top:5px">词根：<b>${esc(v.root)}</b> · ${esc((v.collocations || []).slice(0, 2).join(' / '))}</div>
          <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
            <button class="d-btn ${mastered ? 'd-btn-ghost' : 'd-btn-green'} d-btn-sm" data-action="toggle-vocab-master" data-id="${v.id}">${mastered ? '✓ 已掌握' : '掌握'}</button>
            <button class="d-btn d-btn-blue d-btn-sm" data-action="jump-word-examples" data-id="${esc(v.id)}" data-word="${esc(v.word)}" data-zh="${esc(v.zh)}">📚 看例句</button>
            ${ex.length ? `<button class="d-btn d-btn-orange d-btn-sm" data-action="jump-vocab" data-id="${v.id}">🚀 练例句(${ex.length})</button>` : ''}
          </div>
        </div>`;
      }).join('')}</div>`;
  } else if (state.bankSub === 'matrix') {
    const sceneChips = FINE_SCENES.map(sc => `
      <button class="f-chip ${state.matrixScene === sc.id ? 'active' : ''}" data-action="matrix-scene" data-val="${sc.id}">${sc.icon} ${esc(sc.label)}</button>
    `).join('');
    listHtml = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <span style="font-size:12.5px;font-weight:800;color:var(--ink-500)">44 大多邻国细场景 · 总容量 <b>${stats.matrixCount.toLocaleString()}</b> 句（总句库 <b>${stats.grandTotalSentences.toLocaleString()}</b>）</span>
        <div style="display:flex;gap:6px">
          <button class="d-btn d-btn-green d-btn-sm" data-action="start-matrix">🚀 练这场景6题</button>
          <button class="d-btn d-btn-blue d-btn-sm" data-action="shuffle-matrix">🎲 换一批</button>
        </div>
      </div>
      <div class="chip-row">${sceneChips}</div>
      <div class="grid-2">${state.matrixPreview.map(s => `
        <div class="v9-bank-card">
          <div class="v9-bank-strip" style="--stripe-col:${SCENE_STRIPE_COLORS[s.scene] || '#1CB0F6'}">${FINE_SCENE_MAP[s.scene]?.icon || '✨'}</div>
          <div class="v9-bank-body">
            <span class="c-tag" style="background:#E8F6FE;color:#0369A1;margin-bottom:3px">${esc(fineSceneLabel(s.scene))} · ${s.register}</span>
            <div style="font-size:14.5px;font-weight:900;color:#0F172A">${renderClickableWords(s.pt_br, 'pt-BR')}</div>
            <div style="font-size:12.5px;font-weight:700;color:#64748B;margin-top:2px">${esc(s.zh)}</div>
          </div>
          <div class="v9-bank-spk-wrap">
            <button class="v9-gold-spk" data-action="speak-text" data-text="${esc(s.pt_br)}" title="朗读">${SPEAKER_SVG}</button>
          </div>
        </div>
      `).join('')}</div>
    `;
  } else {
    const focus = state.bankSub === 'sentences' && state.bankWordFocus && state.bankWordFocus.lang === 'pt-BR' ? state.bankWordFocus : null;
    const src = focus
      ? focus.sentences
      : state.bankSub === 'starred'
      ? state.allSentences.filter(s => (state.profile.starred_ids || []).includes(s.id))
      : state.allSentences;
    const filtered = focus ? src : src.filter(s => !q || `${s.id} ${s.pt_br} ${s.zh}`.toLowerCase().includes(q)).slice(0, 60);
    const focusBanner = focus ? `
      <div class="w-card" style="margin-bottom:10px;background:#E8F6FE;border:2px solid #29B6F6;padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div>
          <strong style="font-size:14.5px;color:#0369A1;display:block">📖 词典联动：「${esc(focus.word)}」（${esc(focus.zh)}）相关例句 · 共 ${filtered.length} 句</strong>
          <span style="font-size:12px;color:#0C4A6E;font-weight:700">点句中任意词继续拆解，点金色喇叭立即跟读</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="d-btn d-btn-green d-btn-sm" data-action="practice-word-examples">🚀 一键精练这组例句</button>
          <button class="d-btn d-btn-ghost d-btn-sm" data-action="back-to-dict">← 返回词典</button>
        </div>
      </div>` : '';
    listHtml = focusBanner + (filtered.length ? `<div class="grid-2">${filtered.map(s => {
      const starred = (state.profile.starred_ids || []).includes(s.id);
      const col = SCENE_STRIPE_COLORS[s.scene] || '#58CC02';
      const scIco = FINE_SCENE_MAP[s.scene]?.icon || (s.sceneIcon || '💬');
      return `<div class="v9-bank-card">
        <div class="v9-bank-strip" style="--stripe-col:${col}">${scIco}</div>
        <div class="v9-bank-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:3px">
            <span class="c-tag" style="background:#F1F5F9;color:#334155">${esc(s.tier || '核心')} · ${esc(SCENE_LABELS[s.scene] || (s.scene === 'dict' ? '词典例句' : s.scene))}</span>
            <button style="font-size:17px;color:#94A3B8;padding:0 3px" data-action="toggle-star" data-id="${s.id}" title="星标收藏">${starred ? '⭐' : '☆'}</button>
          </div>
          <div style="font-size:14.5px;font-weight:900;color:#0F172A">${renderClickableWords(s.pt_br, 'pt-BR')}</div>
          <div style="font-size:12.5px;font-weight:700;color:#64748B;margin-top:2px">${esc(s.zh)}</div>
        </div>
        <div class="v9-bank-spk-wrap">
          <button class="v9-gold-spk" data-action="speak-text" data-text="${esc(s.pt_br)}" title="朗读">${SPEAKER_SVG}</button>
        </div>
      </div>`;
    }).join('')}</div>` : `<div class="w-card" style="text-align:center;padding:24px;color:var(--ink-500);font-weight:800">还没有星标收藏句子，点任意句子右上角的 ☆ 即可加入！</div>`);
  }

  return `
    <div class="v9-stage-hero" style="--st-col:#1CB0F6;--st-deep:#1899D6;--st-ring:rgba(28,176,246,0.36);padding:14px 16px">
      <div style="flex:1;min-width:0">
        <div class="v9-stage-hero-kicker">${course.flag} ${esc(course.fullLabel)} · 词句典藏馆</div>
        <h1>句库 & 高频词典</h1>
        <div class="v9-stage-hero-sub">点句中任意单词即拆解用法 · 查过的词自动送回炉</div>
      </div>
      <button style="padding:0;flex-shrink:0" data-action="v9-pet-arara" data-cheer="戴上领带查字典，点任意单词即可拆解！" data-lang="${course.id}">
        ${renderAraraPose('./assets/avatars/parrot_s7_biz.png', 80, '学者 Arara')}
      </button>
    </div>
    <input class="search-in" id="bank-search" type="search" placeholder="搜索巴西葡语、中文或词根…（点句中单词可拆解）" value="${esc(state.bankQuery)}" />
    <div class="chip-row">
      <button class="f-chip ${state.bankSub === 'dict' ? 'active' : ''}" data-action="bank-sub" data-val="dict">📖 葡语字典 (${getAllDictEntries().length})</button>
      <button class="f-chip ${state.bankSub === 'sentences' ? 'active' : ''}" data-action="bank-sub" data-val="sentences">核心句库 (${stats.total})</button>
      <button class="f-chip ${state.bankSub === 'vocab' ? 'active' : ''}" data-action="bank-sub" data-val="vocab">高频词 (${stats.vocabTotal})</button>
      <button class="f-chip ${state.bankSub === 'matrix' ? 'active' : ''}" data-action="bank-sub" data-val="matrix">槽位拓展 (${stats.matrixCount.toLocaleString()})</button>
      <button class="f-chip ${state.bankSub === 'starred' ? 'active' : ''}" data-action="bank-sub" data-val="starred">⭐ 星标 (${stats.starredCount})</button>
      <button class="f-chip" data-action="v8-open-pron">📘 发音指南</button>
    </div>
    ${listHtml}
  `;
}

// === TAB 6: 我的（V9 天蓝顶带个人中心 + iOS 分组设置 + Groq Whisper + 盲盒 + 三年计划）===
function renderProfileTab(stats) {
  return renderV9ProfileView({
    course: getCourseInfo(),
    profile: state.profile,
    authState: state.authState,
    items: state.items,
    cards: state.cards,
    stats,
    achievements: getAchievements(stats),
    voices: listBrazilianVoices(),
    audioStatus: getAudioStatus(),
    threeYearPlan: THREE_YEAR_PLAN,
    collectibleCards: COLLECTIBLE_CARDS,
    rarityConfig: RARITY_CONFIG,
    modals: MODALS,
    modalLabels: MODAL_LABELS,
    isStandalone: isStandalonePwa(),
    weekCheckins: state.v8WeekCheckins,
    freezes: state.v8StreakFreezes,
    groqShowKey: Boolean(state.groqShowKey)
  });
}

function renderLegacyProfileTabUnused(stats) {
  const course = getCourseInfo();
  const achievements = getAchievements(stats);
  const voices = listBrazilianVoices();
  const audioStatus = getAudioStatus();
  const dayInfo = getDayPlan(getJourneyDay(state.profile));

  return `
    <div class="hero-banner" style="background:#F1FAF4;border:1.5px solid #CBEAD6;border-bottom:1.5px solid #CBEAD6;box-shadow:none;color:#1F3D2B">
      <div style="display:flex;align-items:center;gap:15px">
        ${renderCharacter('bobo', 'cheer', 96)}
        <div>
          <div class="hero-lv-ribbon" style="background:#FFF4C7;color:#6E5000"><span>🏆 Arara 多语档案</span><span>·</span><span>当前 ${course.shortLabel}</span></div>
          <h1 style="margin:5px 0 3px;color:#1F3D2B">${course.fullLabel}探险家 · Lv.${Math.floor((state.profile.xp || 0) / 100) + 1}</h1>
          <p style="margin:0;font-size:13px;color:#52725F">累计 <strong>${state.profile.xp || 0} XP</strong> · 最高连击 <strong>${state.profile.best_streak || 0} 天</strong> · 通话 <strong>${state.profile.calls_completed || 0} 次</strong></p>
        </div>
      </div>
    </div>

    <div class="profile-kpi-grid">
      <div class="kpi-card"><span style="font-size:26px">🔥</span><div><strong>${state.profile.streak_days || 0} 天</strong><span>连胜天数</span></div></div>
      <div class="kpi-card"><span style="font-size:26px">⚡</span><div><strong>${(state.profile.xp || 0).toLocaleString()}</strong><span>总经验值 XP</span></div></div>
      <div class="kpi-card"><span style="font-size:26px">📚</span><div><strong>${stats.familiar + stats.master} 句</strong><span>熟词 + 大师句</span></div></div>
      <div class="kpi-card"><span style="font-size:26px">⭐</span><div><strong>${stats.totalNodeStars} 星</strong><span>关卡总星级</span></div></div>
    </div>

    ${renderV8StreakChainCard({ streak: state.profile.streak_days || 0, freezes: state.v8StreakFreezes, gems: state.profile.gems || 0, weekCheckins: state.v8WeekCheckins })}

    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:8px">🛠️ V8 语音自检、离线管理与战报</strong>
      <div class="grid-2">
        <button class="d-btn d-btn-blue d-btn-sm" data-action="v8-open-mic">🎙️ 麦克风测试 (dB)</button>
        <button class="d-btn d-btn-purple d-btn-sm" data-action="v8-open-voice">🎚️ 5档语速 & 男女声</button>
        <button class="d-btn d-btn-ghost d-btn-sm" data-action="v8-open-storage">💾 离线缓存管理</button>
        <button class="d-btn d-btn-gold d-btn-sm" data-action="v8-open-poster">📸 生成分享战报</button>
      </div>
    </div>

    ${(() => {
      const gq = getGroqConfig();
      return `<div class="w-card" style="margin-bottom:14px;background:${gq.enabled ? '#F4FEF7' : '#F8FAFC'};border:1.5px solid ${gq.enabled ? '#B4DFC2' : '#E2E8F0'}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <strong style="font-size:15px">⚡ Groq Whisper 免费语音识别</strong>
          <span class="c-tag" style="background:${gq.enabled ? '#DCFCE7' : '#E2E8F0'};color:${gq.enabled ? '#166534' : '#475569'}">${gq.enabled ? '✓ 已启用 Whisper' : '浏览器内置兜底'}</span>
        </div>
        <div style="font-size:12px;color:var(--ink-500);font-weight:700;margin-bottom:8px;line-height:1.45">
          兼容 iOS Safari / 安卓 Chrome（<b>MediaRecorder + 结束延迟 500ms 防吞字</b> + 强制 ISO 语言码 + ≥75% 模糊容错）。免费额度每天 <b>2,000 次 / 8 小时</b>、无需绑卡：
          <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" style="color:#0284C7;text-decoration:underline">免费获取 gsk_ 密钥 ↗</a>
        </div>
        <label style="font-size:12px;font-weight:800;display:block;margin-bottom:4px">Groq API Key（仅存本机浏览器 localStorage）</label>
        <div style="display:flex;gap:6px;margin-bottom:8px">
          <input id="groq-key-input" type="${state.groqShowKey ? 'text' : 'password'}" class="search-in" style="margin-bottom:0;flex:1" placeholder="粘贴以 gsk_ 开头的密钥…" value="${esc(gq.apiKey)}" />
          <button class="d-btn d-btn-ghost d-btn-sm" data-action="groq-toggle-show" title="显示/隐藏">${state.groqShowKey ? '🙈' : '👁️'}</button>
        </div>
        <label style="font-size:12px;font-weight:800;display:block;margin-bottom:4px">识别模型</label>
        <select id="groq-model-select" class="search-in" style="margin-bottom:8px">
          ${GROQ_MODELS.map(m => `<option value="${m.id}" ${gq.model === m.id ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}
        </select>
        <div style="display:flex;gap:8px">
          <button class="d-btn d-btn-green d-btn-sm" style="flex:2" data-action="groq-save-config">保存并启用 Whisper</button>
          ${gq.apiKey ? `<button class="d-btn d-btn-ghost d-btn-sm" style="flex:1;color:var(--duo-red)" data-action="groq-clear-key">清除</button>` : ''}
        </div>
        <div style="font-size:11px;color:#64748B;margin-top:7px">🔒 安全提示：密钥绝不写入公开代码；如日后公开给多人使用，建议搭配 Cloudflare Workers 免费代理转发隐藏密钥。</div>
      </div>`;
    })()}

    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:10px">🗓️ 三年（1,095 天）完整学习路线</strong>
      ${THREE_YEAR_PLAN.map(y => `
        <div style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1.5px solid #F1F5F9">
          <span style="background:${y.color};color:#fff;font-weight:900;font-size:12px;padding:4px 9px;border-radius:10px;white-space:nowrap">Y${y.year}</span>
          <div>
            <strong style="font-size:13.5px">${esc(y.title)}（${y.days}）</strong>
            <div style="font-size:12px;color:var(--ink-500);font-weight:700">${esc(y.focus)}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:10px">📊 四维掌握度（听 / 读 / 写 / 说）</strong>
      ${MODALS.map(k => {
        const info = MODAL_LABELS[k];
        const cnt = stats.modalPassed[k];
        const pct = Math.round((cnt / Math.max(stats.total, 1)) * 100);
        return `<div class="quest-row">
          <div class="quest-meta"><span>${info.icon} ${info.name}</span><span>${cnt}/${stats.total} (${pct}%)</span></div>
          ${renderKineticBar({ id: `leg-modal-${k}`, pct, theme: 'custom', color: info.color, size: 'sm' })}
        </div>`;
      }).join('')}
    </div>

    <div class="w-card" style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <strong style="font-size:15px;display:inline-flex;align-items:center;gap:7px"><img src="./assets/ui/emblem_box.png" alt="盲盒" class="ui-emblem" width="32" height="32"/>街头盲盒 & 巴西文化图鉴</strong>
        <button class="d-btn d-btn-purple d-btn-sm" data-action="open-box" ${state.items.blind_boxes > 0 ? '' : 'disabled'}>开盲盒 (${state.items.blind_boxes || 0})</button>
      </div>
      <div class="grid-3">
        ${COLLECTIBLE_CARDS.slice(0, 6).map(c => {
          const own = state.cards.collected.find(x => x.id === c.id);
          const r = RARITY_CONFIG[c.rarity];
          return `<div class="badge-tile ${own ? '' : 'locked'}" style="${own ? `background:${r.bg};border-color:${r.color}` : ''}">
            <div style="height:34px;display:flex;align-items:center;justify-content:center">${own ? (c.id === 'c_toucan' ? `<img src="./assets/avatars/arara_cutout.png" alt="Arara" width="34" height="34" style="object-fit:contain"/>` : `<span style="font-size:24px">${c.icon}</span>`) : `<span style="font-size:24px">❓</span>`}</div>
            <div style="font-size:11.5px;font-weight:900">${own ? esc(c.name) : '未解锁'}</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:10px">🏅 成就徽章墙（${achievements.filter(a => a.ok).length}/${achievements.length}）</strong>
      <div class="grid-3">
        ${achievements.map(a => `
          <div class="badge-tile ${a.ok ? '' : 'locked'}">
            <div style="font-size:26px">${a.icon}</div>
            <div style="font-size:12px;font-weight:900">${esc(a.title)}</div>
            <div style="font-size:10.5px;color:var(--ink-500);font-weight:700">${esc(a.desc)}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="w-card" style="margin-bottom:14px">
      <strong style="font-size:15px;display:block;margin-bottom:8px">🔊 发音音色与偏好设置</strong>
      <div style="background:var(--duo-blue-soft);border-radius:12px;padding:9px 11px;font-size:12px;font-weight:700;color:#0369A1;margin-bottom:10px">
        💡 当前命中：<b>${esc(audioStatus.voiceName)}</b>（${esc(audioStatus.voiceLang)}）。Windows 电脑端建议用 <b>Microsoft Edge</b> 打开，自带免费神经女声 <i>Francisca Online (Natural)</i>，柔和度接近真人！
      </div>
      ${voices.length ? `
        <div style="margin-bottom:10px">
          <label style="font-size:12.5px;font-weight:800;display:block;margin-bottom:4px">手动选择葡语音色</label>
          <select id="voice-select" class="search-in" style="margin-bottom:0">
            <option value="">自动优选最佳 pt-BR 音色</option>
            ${voices.map(v => `<option value="${esc(v.name)}" ${state.profile.preferred_voice === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}
          </select>
        </div>
      ` : ''}
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1.5px solid #F1F5F9">
        <div><strong>🎧 巴西街头快语混入</strong><div style="font-size:11.5px;color:var(--ink-500)">听辨题随机 1.12x 连读</div></div>
        <button class="switch ${state.profile.speed_challenge ? 'on' : ''}" data-action="toggle-pref" data-key="speed_challenge"></button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1.5px solid #F1F5F9">
        <div><strong>🔤 显示音标提示 (IPA)</strong></div>
        <button class="switch ${state.profile.show_ipa ? 'on' : ''}" data-action="toggle-pref" data-key="show_ipa"></button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0">
        <div><strong>🔔 游戏音效</strong></div>
        <button class="switch ${state.profile.sound_fx ? 'on' : ''}" data-action="toggle-pref" data-key="sound_fx"></button>
      </div>
    </div>

    <div class="w-card" style="display:flex;flex-direction:column;gap:8px">
      <button class="d-btn ${isStandalonePwa() ? 'd-btn-green' : 'd-btn-gold'}" data-action="pwa-install">${isStandalonePwa() ? '✓ 已安装为桌面 / 主屏幕 App' : '📲 安装到桌面 / iOS 主屏幕（PWA）'}</button>
      <button class="d-btn d-btn-green" data-action="open-backup">📦 JSON 备份与恢复（兼容 v1/v2/v3）</button>
      <button class="d-btn d-btn-ghost" data-action="migrate-legacy">🔄 检查旧版 localStorage 迁移</button>
      <button class="d-btn d-btn-ghost" style="color:var(--duo-red)" data-action="reset-progress">🗑️ 重置本地进度</button>
    </div>
  `;
}

// === 打电话语音对话运行态（300 套 × 3 段独立剧情 · 三星持久化）===
function startCall(callId, epIdx = null) {
  const course = getCourseInfo();
  const callMeta = course.calls.find(c => c.id === callId) || course.calls[0];
  if (!callMeta) { toast('通话剧本加载中，请稍候'); return; }
  const doneEps = state.callStarsByLang[course.id]?.[callMeta.id] || [];
  const chosenEp = epIdx !== null && !Number.isNaN(Number(epIdx))
    ? Math.max(0, Math.min(2, Number(epIdx)))
    : ([0, 1, 2].find(e => !doneEps.includes(e)) ?? 0);
  const call = buildCallEpisode(course.id, callMeta, chosenEp, course.sentences);
  playSfx('tap', state.profile.sound_fx);
  const firstTurn = call.turns[0];
  state.activeCall = {
    call,
    courseId: course.id,
    lang: course.ttsLang,
    turnIdx: 0,
    seconds: 0,
    history: [{ who: 'partner', pt: firstTurn.partner_pt, zh: firstTurn.partner_zh }],
    recording: false,
    finished: false,
    spokenText: ''
  };
  clearInterval(state.callTimerId);
  state.callTimerId = setInterval(() => {
    if (!state.activeCall || state.activeCall.finished) return;
    state.activeCall.seconds++;
    const el = document.getElementById('call-clock');
    if (el) el.textContent = formatClock(state.activeCall.seconds);
  }, 1000);
  render();
  setTimeout(() => playTextOrSentence({ text: firstTurn.partner_pt, rate: state.currentRate, lang: state.activeCall.lang }), 260);
}

function formatClock(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

function renderCallOverlay() {
  const cId = state.activeCall?.courseId || state.activeCourse;
  const doneEps = state.callStarsByLang[cId]?.[state.activeCall?.call?.id] || [];
  return renderV9CallOverlay(state.activeCall, hasSpeechRecognition(), formatClock, state.profile, doneEps);
}

function renderLegacyCallOverlayUnused() {
  const ac = state.activeCall;
  const turn = ac.call.turns[ac.turnIdx];
  return `
    <div class="call-overlay">
      <div class="call-stage">
        <div class="call-top">
          <span class="call-live-pill">● 通话中 <span id="call-clock">${formatClock(ac.seconds)}</span></span>
          <button class="d-btn d-btn-red d-btn-sm" data-action="end-call">挂断</button>
        </div>
        <div class="call-avatar-zone">
          <div class="call-ring-pulse">${renderCharacter(ac.call.mascot, ac.finished ? 'cheer' : 'talk', 92)}</div>
          <div style="font-size:18px;font-weight:900;margin-top:8px">${esc(ac.call.partner)}</div>
          <div style="font-size:12.5px;opacity:.75;font-weight:700">${esc(ac.call.title)} · 第 ${Math.min(ac.turnIdx + 1, ac.call.turns.length)}/${ac.call.turns.length} 轮</div>
        </div>
        <div class="call-transcript" id="call-scroll">
          ${ac.history.map(m => `<div class="msg-bubble ${m.who}">${m.who === 'user' ? renderClickableWords(m.pt, ac.lang) : esc(m.pt)}<small class="${m.who === 'user' ? 'rp-zh-hl' : ''}">${esc(m.zh)}</small></div>`).join('')}
        </div>
        ${ac.finished ? `
          <div class="call-reply-zone" style="text-align:center">
            <div style="font-size:19px;font-weight:900;color:#89E219">🎉 通话完成！+35 XP · +1 盲盒进度</div>
            <button class="d-btn d-btn-green" data-action="end-call">返回通话列表</button>
          </div>
        ` : `
          <div class="call-reply-zone">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:12px;font-weight:900;opacity:.85">选一句开口回答（点击即播报）</span>
              <button class="sp-pill" style="color:#111" data-action="replay-partner">🔊 重听对方</button>
            </div>
            ${turn.replies.map((r, i) => `
              <button class="reply-chip" data-action="call-reply" data-idx="${i}">
                ${esc(r.pt)}
                <small>${esc(r.zh)} · 💡 ${esc(r.hint)}</small>
              </button>
            `).join('')}
            ${(getGroqConfig().enabled && canUseMediaRecorder()) || hasSpeechRecognition() ? `
              <button class="d-btn ${ac.recording ? 'd-btn-red' : 'd-btn-blue'} d-btn-sm" style="width:100%" data-action="call-mic">
                ${ac.transcribing ? '⏳ Whisper 极速转写中…' : ac.recording ? '⏹ 说完点这里结束（+500ms 防吞字）' : (getGroqConfig().enabled ? `⚡ Groq Whisper 自由说（${toIso6391(ac.lang || state.activeCourse)}）` : `🎙️ 自己开口自由说（${ac.lang || state.activeCourse}）`)}
              </button>
            ` : ''}
          </div>
        `}
      </div>
    </div>
  `;
}

async function advanceCall(userPt, userZh = '你的语音回复') {
  const ac = state.activeCall;
  if (!ac) return;
  ac.history.push({ who: 'user', pt: userPt, zh: userZh });
  playSfx('correct', state.profile.sound_fx);

  if (ac.turnIdx + 1 >= ac.call.turns.length) {
    ac.finished = true;
    clearInterval(state.callTimerId);
    const cId = ac.courseId || state.activeCourse || 'pt-BR';
    const epIdx = ac.call.epIdx ?? 0;
    state.callStarsByLang[cId] = state.callStarsByLang[cId] || {};
    const prevEps = state.callStarsByLang[cId][ac.call.id] || [];
    const was3 = prevEps.length >= 3;
    const nextEps = Array.from(new Set([...prevEps, epIdx])).sort((a, b) => a - b);
    state.callStarsByLang[cId][ac.call.id] = nextEps;
    const newlyAll3 = !was3 && nextEps.length >= 3;
    const epXp = (ac.call.epXp || 25) + (newlyAll3 ? 30 : 0);
    const epGems = 10 + (newlyAll3 ? 15 : 0);

    updateStreakOnStudy(state.profile, state.items);
    state.profile.xp = (state.profile.xp || 0) + epXp;
    state.profile.today_xp = (state.profile.today_xp || 0) + epXp;
    state.profile.calls_completed = (state.profile.calls_completed || 0) + 1;
    state.profile.today_calls = (state.profile.today_calls || 0) + 1;
    state.profile.gems = (state.profile.gems || 0) + epGems;
    await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items), saveCallStars()]);
    playV9Sfx('perfect', { enabled: state.profile.sound_fx });
    burstConfetti(newlyAll3 ? 36 : 24);
    floatBadge(newlyAll3 ? '🏆 3星通话全满 +30 XP!' : `⭐ 点亮第 ${epIdx + 1} 颗星 · +${epXp} XP`, newlyAll3 ? 'gold' : 'blue');
    render();
    return;
  }

  ac.turnIdx++;
  const nextTurn = ac.call.turns[ac.turnIdx];
  ac.history.push({ who: 'partner', pt: nextTurn.partner_pt, zh: nextTurn.partner_zh });
  render();
  const box = document.getElementById('call-scroll');
  if (box) box.scrollTop = box.scrollHeight;
  setTimeout(() => playTextOrSentence({ text: nextTurn.partner_pt, rate: state.currentRate, lang: ac.lang || state.activeCourse }), 260);
}

// === 小游戏 1：速配连连看 ===
function startMatchGame() {
  const pool = getCourseInfo().vocabPool;
  if (!pool.length) { toast('词库加载中，请稍候 1 秒'); return; }
  playSfx('tap', state.profile.sound_fx);
  state.matchGame = initMatchBoard(pool, 5);
  clearInterval(state.matchTimerId);
  state.matchTimerId = setInterval(async () => {
    const g = state.matchGame;
    if (!g || g.finished) return;
    g.timeLeft = Math.max(0, +(g.timeLeft - 1).toFixed(1));
    const el = document.getElementById('match-time');
    if (el) {
      const s = Math.max(0, Math.ceil(g.timeLeft));
      el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    }
    if (g.timeLeft <= 0) await finishMatchGame();
  }, 1000);
  render();
}

async function finishMatchGame() {
  const g = state.matchGame;
  if (!g || g.finished) return;
  g.finished = true;
  clearInterval(state.matchTimerId);
  state.profile.match_best = Math.max(state.profile.match_best || 0, g.score);
  state.profile.match_total = (state.profile.match_total || 0) + g.score;
  state.profile.xp = (state.profile.xp || 0) + Math.min(40, Math.max(10, Math.round(g.score / 8)));
  state.profile.today_xp = (state.profile.today_xp || 0) + Math.min(40, Math.max(10, Math.round(g.score / 8)));
  state.profile.today_games = (state.profile.today_games || 0) + 1;
  state.profile.gems = (state.profile.gems || 0) + Math.min(20, Math.floor(g.matches / 2) + 4);
  await db.saveProfile(state.profile);
  playSfx('finish', state.profile.sound_fx);
  render();
}

function renderMatchOverlay() {
  const g = state.matchGame;
  const pct = Math.max(8, Math.min(100, Math.round((g.timeLeft / 75) * 100)));
  const mm = String(Math.floor(Math.max(0, Math.ceil(g.timeLeft)) / 60)).padStart(2, '0');
  const ss = String(Math.max(0, Math.ceil(g.timeLeft)) % 60).padStart(2, '0');
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="lesson-frame" style="padding:0">
        <div class="v12-top-hud">
          <button class="v10-close-btn" data-action="close-game" aria-label="退出">✕</button>
          ${renderKineticBar({ id: 'game-match', pct, theme: 'amber', size: 'md', urgent: g.timeLeft <= 12, railStyle: 'flex:1' })}
          <span class="v11-timer-pill ${g.timeLeft <= 12 ? 'low' : ''}">⏱ <span id="match-time">${mm}:${ss}</span></span>
        </div>
        <div style="padding:12px 16px 24px;flex:1;display:flex;flex-direction:column;gap:12px;overflow-y:auto">
        ${g.finished ? `
          <div class="v9-victory-card" style="margin:auto 0">
            <div class="v9-sunburst-bg"></div>
            <div class="v9-ribbon-pill" style="margin-bottom:8px">⚡ 闪电配对结算</div>
            <div style="position:relative;z-index:2;margin:6px 0">${renderAraraPose('./assets/avatars/parrot_trophy.png', 118, 'Arara 结算')}</div>
            <h2 style="position:relative;z-index:2;margin:4px 0 4px;font-size:26px">得分 ${g.score} 分！</h2>
            <p style="position:relative;z-index:2;font-weight:800;color:#64748B;margin:0 0 14px">最高连击 ${g.maxCombo} · 累计总分 ${state.profile.match_total}</p>
            <div class="grid-2" style="position:relative;z-index:2">
              <button class="d-btn d-btn-orange" data-action="start-match">再来一局</button>
              <button class="d-btn d-btn-ghost" data-action="close-game">返回</button>
            </div>
          </div>
        ` : `
          <div class="v12-match-head-card">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <strong style="font-size:20px;color:#0F172A">闪电配对赛</strong>
                <span class="v12-combo-flame">🔥 连击 ×${g.combo}</span>
              </div>
              <div style="font-size:12px;color:#64748B;font-weight:800;margin-top:2px">限时闪电配对 · 快速连线相同词意！</div>
            </div>
            <span class="v12-top-pill" style="--tp-bg:#FFF7DB;--tp-bd:#FCD34D;--tp-ink:#92400E">⚡ ${g.score}分</span>
          </div>
          <div class="match-board">
            <div class="match-col">
              ${g.leftSlots.map((s, i) => `
                <button class="match-card ${g.selectedLeft === i ? 'selected' : ''}" data-action="match-tap" data-side="L" data-idx="${i}">${esc(s.text)}</button>
              `).join('')}
            </div>
            <div class="match-col">
              ${g.rightSlots.map((s, i) => `
                <button class="match-card ${g.selectedRight === i ? 'selected' : ''}" data-action="match-tap" data-side="R" data-idx="${i}">${esc(s.text)}</button>
              `).join('')}
            </div>
          </div>
          <div class="v11-companion-bar" style="margin-top:2px">
            <img src="./assets/avatars/parrot_fighter.png" alt="竞速绿鹦鹉" class="v11-companion-bird" width="84" height="84" style="width:84px;height:84px"/>
            <div class="v11-companion-right">
              <div class="v11-speech-bubble">${g.combo >= 3 ? `手速超快！已连续配对 ${g.combo} 组，倍率狂飙中！⚡` : '配对成功立刻补位并加时 +1.5 秒，连击触发最高 ×4 倍率！'}</div>
            </div>
          </div>
          <div class="v12-match-head-card" style="padding:9px 13px;background:#F8FAFC">
            <span style="font-size:13px;font-weight:900;color:#475569">当前奖励：<b style="color:#D97706">⚡ +${Math.min(45, Math.max(12, Math.round(g.score / 8)))} XP</b></span>
            <span class="v12-top-pill" style="--tp-bg:#E8F6FE;--tp-bd:#93D5FB;--tp-ink:#0369A1">✨ 已配对 ${g.matches} 组</span>
          </div>
          ${g.lastReview ? renderErrorReviewCard(g.lastReview, getCourseInfo().ttsLang) : ''}
        `}
        </div>
      </div>
    </div>
  `;
}

// === 小游戏 2：泡泡词序冲刺 ===
function startBubbleGame() {
  const course = getCourseInfo();
  const next = initBubbleGame(course.sentences, 6);
  if (!next.rounds.length) {
    toast(`${course.shortLabel}为无空格连写语言，推荐玩「速配连连看」或「闪电听辨」哦！`);
    return;
  }
  playSfx('tap', state.profile.sound_fx);
  state.bubbleGame = next;
  clearInterval(state.bubbleTimerId);
  state.bubbleTimerId = setInterval(async () => {
    const g = state.bubbleGame;
    if (!g || g.finished) return;
    g.timeLeft = Math.max(0, g.timeLeft - 1);
    const el = document.getElementById('bubble-time');
    if (el) el.textContent = g.timeLeft;
    if (g.timeLeft <= 0) await finishBubbleGame();
  }, 1000);
  render();
}

async function finishBubbleGame() {
  const g = state.bubbleGame;
  if (!g || g.finished) return;
  g.finished = true;
  clearInterval(state.bubbleTimerId);
  state.profile.bubble_best = Math.max(state.profile.bubble_best || 0, g.score);
  state.profile.bubble_total = (state.profile.bubble_total || 0) + g.score;
  state.profile.xp = (state.profile.xp || 0) + Math.min(45, Math.max(12, Math.round(g.score / 8)));
  state.profile.today_xp = (state.profile.today_xp || 0) + Math.min(45, Math.max(12, Math.round(g.score / 8)));
  state.profile.today_games = (state.profile.today_games || 0) + 1;
  state.profile.gems = (state.profile.gems || 0) + g.stars * 2 + 4;
  await db.saveProfile(state.profile);
  playSfx('finish', state.profile.sound_fx);
  render();
}

function renderBubbleOverlay() {
  const g = state.bubbleGame;
  const round = g.rounds[g.roundIdx];
  const pct = Math.max(8, Math.min(100, Math.round(((g.roundIdx + (g.finished ? 1 : 0)) / Math.max(1, g.rounds.length)) * 100)));
  const bStyles = [
    { hi: '#64D2FF', mid: '#21A9F5', lo: '#0284C7', rim: '#7DD3FC', sh: 'rgba(2,132,199,0.4)', ink: '#FFFFFF' },
    { hi: '#8CE835', mid: '#58CC02', lo: '#42A100', rim: '#A3E635', sh: 'rgba(70,163,2,0.4)', ink: '#FFFFFF' },
    { hi: '#FFB74D', mid: '#FF9600', lo: '#E07700', rim: '#FDBA74', sh: 'rgba(234,88,12,0.4)', ink: '#FFFFFF' },
    { hi: '#FFE566', mid: '#FFD016', lo: '#F2A900', rim: '#FDE047', sh: 'rgba(217,119,6,0.38)', ink: '#1E293B' },
    { hi: '#5EEAD4', mid: '#14B8A6', lo: '#0F766E', rim: '#99F6E4', sh: 'rgba(13,148,136,0.38)', ink: '#FFFFFF' }
  ];
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="lesson-frame" style="padding:0">
        <div class="v12-top-hud">
          <button class="v10-close-btn" data-action="close-game" aria-label="退出">✕</button>
          ${renderKineticBar({ id: 'game-bubble', pct: g.finished ? 100 : pct, theme: g.finished ? 'gold' : 'green', rewardFull: Boolean(g.finished), size: 'md', minActivePct: 16, urgent: g.timeLeft <= 12, label: `${Math.min(g.roundIdx + 1, g.rounds.length)}/${g.rounds.length}`, railStyle: 'flex:1' })}
          <span class="v11-timer-pill ${g.timeLeft <= 12 ? 'low' : ''}">⏱ <span id="bubble-time">${g.timeLeft}</span>s</span>
          <span class="v12-hud-mini"><span class="f">🔥 ${g.combo}</span></span>
        </div>
        <div style="padding:12px 16px 24px;flex:1;display:flex;flex-direction:column;gap:10px;overflow-y:auto">
        ${g.finished ? `
          <div class="v9-victory-card" style="margin:auto 0">
            <div class="v9-sunburst-bg"></div>
            <div class="v9-ribbon-pill" style="margin-bottom:8px">🫧 泡泡冲刺通关</div>
            <div style="position:relative;z-index:2;margin:6px 0">${renderAraraPose('./assets/avatars/parrot_victory.png', 118, 'Arara 通关')}</div>
            <h2 style="position:relative;z-index:2;margin:4px 0 4px;font-size:26px">得分 ${g.score} 分！</h2>
            <p style="position:relative;z-index:2;font-weight:800;color:#64748B;margin:0 0 14px">集星 ${g.stars} 颗 · 累计总分 ${state.profile.bubble_total}</p>
            <div class="grid-2" style="position:relative;z-index:2">
              <button class="d-btn d-btn-blue" data-action="start-bubble">再来一局</button>
              <button class="d-btn d-btn-ghost" data-action="close-game">返回</button>
            </div>
          </div>
        ` : `
          <div class="v11-bubble-task-card">
            <span class="v11-bubble-task-pill">🫧 泡泡词序冲刺 · 得分 ${g.score}</span>
            <h3 style="margin:2px 0 6px;font-size:19.5px;color:#0F172A">${esc(round.sentence.zh)}</h3>
            <div class="ans-tray dashed-slots" style="min-height:52px;padding:8px;justify-content:center;gap:6px;display:flex;flex-wrap:wrap">
              ${round.targetTokens.map((t, i) => i < round.cursor
                ? `<span class="c-tag" style="background:#EDF9E7;border:1.5px solid #86EFAC;color:#166534;font-size:14px;padding:4px 10px">${esc(t)}</span>`
                : `<span class="slot-ghost">空位</span>`).join('')}
            </div>
          </div>
          <div class="v11-bubble-pool" style="min-height:260px">
            <span class="v11-mini-deco" style="left:9%;top:72%;width:20px;height:20px;--mdur:6.2s;--mdelay:0s"></span>
            <span class="v11-mini-deco" style="left:86%;top:18%;width:22px;height:22px;--mdur:7.1s;--mdelay:-1.5s"></span>
            ${round.bubbles.map((b, bi) => {
              const sty = bStyles[bi % bStyles.length];
              if (b.popped) {
                return `<div class="v11-bubble-slot" style="width:94px;height:94px"><span class="v11-splash-plus" style="position:static;font-size:15px">✓ ${esc(b.text)}</span></div>`;
              }
              return `<div class="v11-bubble-slot" style="width:96px;height:96px">
                <button class="v11-soap-bubble ${round.wrongFlashUid === b.uid ? 'wobble' : ''}"
                  style="--b-hi:${sty.hi};--b-mid:${sty.mid};--b-lo:${sty.lo};--b-rim:${sty.rim};--b-sh:${sty.sh};--b-ink:${sty.ink};--stagger-y:${bi % 2 === 0 ? -6 : 6}px;--dur:${3.9 + (bi % 3) * 0.5}s;--delay:${-(bi * 0.4).toFixed(2)}s"
                  data-action="bubble-tap" data-uid="${b.uid}">
                  <span class="v11-soap-word" style="font-size:15px">${esc(b.text)}</span>
                </button>
              </div>`;
            }).join('')}
          </div>
          <div class="v11-companion-bar" style="margin-top:0">
            <img src="./assets/avatars/parrot_bubbles.png" alt="吹泡泡绿鹦鹉" class="v11-companion-bird" width="88" height="88" style="width:88px;height:88px"/>
            <div class="v11-companion-right">
              <div class="v11-speech-bubble">按正确语序依次戳破漂浮泡泡，拼出完整地道句子！（已完成 ${round.cursor}/${round.targetTokens.length} 词）</div>
            </div>
          </div>
          ${g.lastReview ? renderErrorReviewCard(g.lastReview, getCourseInfo().ttsLang) : ''}
        `}
        </div>
      </div>
    </div>
  `;
}

// === 小游戏 3：听音秒杀抢答 ===
function startFlashGame() {
  const course = getCourseInfo();
  if (!course.sentences.length) { toast('句库加载中，请稍候'); return; }
  playSfx('tap', state.profile.sound_fx);
  state.flashGame = initFlashGame(course.sentences, 10);
  state.flashGame.lang = course.ttsLang;
  clearInterval(state.flashTimerId);
  state.flashTimerId = setInterval(() => {
    const g = state.flashGame;
    if (!g || g.finished) return;
    const r = g.rounds[g.roundIdx];
    if (r?.answered) return;
    g.roundTimeLeft = Math.max(0, +(g.roundTimeLeft - 0.5).toFixed(1));
    const el = document.getElementById('flash-time');
    if (el) el.textContent = Math.ceil(g.roundTimeLeft);
    const bar = document.getElementById('flash-bar');
    if (bar) {
      bar.style.width = `${Math.round((g.roundTimeLeft / 10) * 100)}%`;
      bar.closest('.ar-pb')?.classList.toggle('is-urgent', g.roundTimeLeft <= 3);
    }
    if (g.roundTimeLeft <= 0) handleFlashPick(-1);
  }, 500);
  render();
  const first = state.flashGame.rounds[0]?.sentence;
  if (first) setTimeout(() => playTextOrSentence({ text: first.pt_br, rate: state.currentRate, lang: state.flashGame?.lang || state.activeCourse }), 220);
}

async function handleFlashPick(idx) {
  const g = state.flashGame;
  if (!g || g.finished) return;
  const r = g.rounds[g.roundIdx];
  const res = answerFlash(g, idx);
  if (res.result === 'correct') {
    playSfx('correct', state.profile.sound_fx);
    g.lastReview = null;
  } else if (res.result === 'wrong') {
    playSfx('wrong', state.profile.sound_fx);
    const course = getCourseInfo();
    g.lastReview = buildErrorReview({
      lang: course.id,
      sentence: r.sentence,
      userChoice: idx >= 0 ? (r.options[idx]?.text || '') : '超时未作答',
      correctText: r.sentence.pt_br,
      zh: r.sentence.zh,
      modal: 'listen',
      course
    });
  } else return;
  const curS = g.rounds[g.roundIdx]?.sentence;
  if (curS?.pt_br) speakGameWord(curS.pt_br, g.lang || getCourseInfo().ttsLang);
  render();
  if (res.result === 'correct') {
    setTimeout(async () => {
      if (!state.flashGame || state.flashGame !== g) return;
      await advanceFlashRound();
    }, 750);
  }
}

async function advanceFlashRound() {
  const g = state.flashGame;
  if (!g || g.finished) return;
  g.lastReview = null;
  if (g.roundIdx + 1 >= g.rounds.length) await finishFlashGame();
  else {
    g.roundIdx++;
    g.roundTimeLeft = 10;
    render();
    const s = g.rounds[g.roundIdx]?.sentence;
    if (s) setTimeout(() => playTextOrSentence({ text: s.pt_br, rate: state.currentRate, lang: g.lang || state.activeCourse }), 180);
  }
}

async function finishFlashGame() {
  const g = state.flashGame;
  if (!g || g.finished) return;
  g.finished = true;
  clearInterval(state.flashTimerId);
  state.profile.flash_best = Math.max(state.profile.flash_best || 0, g.score);
  state.profile.flash_total = (state.profile.flash_total || 0) + g.score;
  const xp = Math.min(45, Math.max(12, Math.round(g.score / 8)));
  state.profile.xp = (state.profile.xp || 0) + xp;
  state.profile.today_xp = (state.profile.today_xp || 0) + xp;
  state.profile.today_games = (state.profile.today_games || 0) + 1;
  state.profile.gems = (state.profile.gems || 0) + Math.floor(g.hits / 2) + 4;
  await db.saveProfile(state.profile);
  playSfx('finish', state.profile.sound_fx);
  render();
}

function renderFlashOverlay() {
  const g = state.flashGame;
  const r = g.rounds[g.roundIdx];
  const pct = Math.max(8, Math.min(100, Math.round(((g.roundIdx + (g.finished ? 1 : 0)) / Math.max(1, g.rounds.length)) * 100)));
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="lesson-frame" style="padding:0">
        <div class="v12-top-hud">
          <button class="v10-close-btn" data-action="close-game" aria-label="退出">✕</button>
          ${renderKineticBar({ id: 'game-flash', pct: g.finished ? 100 : pct, theme: g.finished ? 'gold' : 'green', rewardFull: Boolean(g.finished), size: 'md', minActivePct: 16, label: `${Math.min(g.roundIdx + 1, g.rounds.length)}/${g.rounds.length}`, railStyle: 'flex:1' })}
          <span class="v11-timer-pill ${g.roundTimeLeft <= 3 ? 'low' : ''}">⏱ <span id="flash-time">${Math.ceil(g.roundTimeLeft)}</span>s</span>
          <span class="v12-hud-mini"><span class="f">🔥 ${g.combo}</span></span>
        </div>
        <div style="padding:12px 16px 24px;flex:1;display:flex;flex-direction:column;gap:10px;overflow-y:auto">
        ${g.finished ? `
          <div class="v9-victory-card" style="margin:auto 0">
            <div class="v9-sunburst-bg"></div>
            <div class="v9-ribbon-pill" style="margin-bottom:8px">🎧 听音抢答结算</div>
            <div style="position:relative;z-index:2;margin:6px 0">${renderAraraPose('./assets/avatars/parrot_speaker.png', 118, 'Arara 结算')}</div>
            <h2 style="position:relative;z-index:2;margin:4px 0 4px;font-size:26px">得分 ${g.score} 分！</h2>
            <p style="position:relative;z-index:2;font-weight:800;color:#64748B;margin:0 0 14px">命中 ${g.hits}/${g.rounds.length} · 最高连击 ${g.maxCombo} · 累计 ${state.profile.flash_total}</p>
            <div class="grid-2" style="position:relative;z-index:2">
              <button class="d-btn d-btn-green" data-action="start-flash">再来一局</button>
              <button class="d-btn d-btn-ghost" data-action="close-game">返回</button>
            </div>
          </div>
        ` : `
          <div style="text-align:center"><span class="v12-top-pill" style="--tp-bg:#ECFDF5;--tp-bd:#86EFAC;--tp-ink:#166534">🎧 听音秒杀抢答 · 得分 ${g.score}</span></div>
          ${renderKineticBar({ id: 'game-flash-cd', fillId: 'flash-bar', pct: Math.round((g.roundTimeLeft / 10) * 100), theme: 'amber', size: 'sm', urgent: g.roundTimeLeft <= 3 })}
          <div style="display:flex;align-items:center;justify-content:center;gap:18px;margin:4px 0">
            <button class="v12-big-blue-spk" style="margin:0" data-action="flash-replay" aria-label="重播音频">🔊</button>
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
              ${renderAraraPose('./assets/avatars/parrot_headphones.png', 94, '听音绿鹦鹉')}
              <span style="font-size:12px;font-weight:900;color:#0284C7">点击大喇叭重听 (${state.currentRate}x)</span>
            </div>
          </div>
          ${r.answered ? `<div class="w-card" style="text-align:center;background:#ECFDF5;border-color:#86EFAC;font-size:15.5px;font-weight:900;color:#166534">${esc(r.sentence.pt_br)}</div>` : ''}
          <div style="display:flex;flex-direction:column;gap:9px">
            ${r.options.map((o, i) => {
              const cls = r.answered ? (o.correct ? 'correct' : r.pickedIdx === i ? 'wrong' : '') : '';
              return `<button class="opt-card ${cls}" data-action="flash-pick" data-idx="${i}" ${r.answered ? 'disabled' : ''}><span class="opt-k">${['A','B','C','D'][i]}</span><span>${esc(o.text)}</span></button>`;
            }).join('')}
          </div>
          ${g.lastReview ? `${renderErrorReviewCard(g.lastReview, g.lang || getCourseInfo().ttsLang)}<button class="d-btn d-btn-green" style="width:100%" data-action="flash-next">看懂复盘，下一题 →</button>` : ''}
        `}
        </div>
      </div>
    </div>
  `;
}

// === 小游戏 4：外语记忆翻翻乐（全 11 门语言词库同步）===
function startMemoryGame() {
  const course = getCourseInfo();
  const pool = course.vocabPool?.length ? course.vocabPool : state.vocabList;
  if (!pool.length) { toast('词库加载中，请稍候 1 秒'); return; }
  playSfx('tap', state.profile.sound_fx);
  state.memoryGame = initMemoryGame(pool, 6);
  state.memoryGame.lang = course.ttsLang;
  clearInterval(state.memoryTimerId);
  state.memoryTimerId = setInterval(() => {
    const g = state.memoryGame;
    if (!g || g.finished) return;
    g.seconds++;
    const el = document.getElementById('mem-time');
    if (el) el.textContent = g.seconds;
  }, 1000);
  render();
}

async function handleMemoryFlip(uid) {
  const g = state.memoryGame;
  if (!g || g.finished) return;
  const res = flipMemoryCard(g, uid);
  if (res.result === 'ignored') return;
  if (res.card?.lang === 'pt') speakGameWord(res.card.text, g.lang || getCourseInfo().ttsLang);
  else playSfx('tap', state.profile.sound_fx);

  if (res.result === 'match') {
    g.lastReview = null;
    playSfx('correct', state.profile.sound_fx);
    render();
  } else if (res.result === 'complete') {
    clearInterval(state.memoryTimerId);
    g.finished = true;
    state.profile.memory_best = Math.max(state.profile.memory_best || 0, g.score);
    state.profile.memory_total = (state.profile.memory_total || 0) + g.score;
    const xp = Math.min(45, Math.max(14, Math.round(g.score / 8)));
    state.profile.xp = (state.profile.xp || 0) + xp;
    state.profile.today_xp = (state.profile.today_xp || 0) + xp;
    state.profile.today_games = (state.profile.today_games || 0) + 1;
    state.profile.gems = (state.profile.gems || 0) + 8;
    await db.saveProfile(state.profile);
    playSfx('finish', state.profile.sound_fx);
    render();
  } else if (res.result === 'mismatch') {
    const course = getCourseInfo();
    const pairCards = (res.pair || []).map(id => g.cards.find(x => x.uid === id)).filter(Boolean);
    const ptCard = pairCards.find(c => c.lang === 'pt');
    const mateZh = ptCard ? g.cards.find(c => c.pairId === ptCard.pairId && c.lang === 'zh') : null;
    if (ptCard && mateZh) {
      g.lastReview = buildErrorReview({
        lang: course.id,
        userChoice: pairCards.map(c => c.text).join(' ≠ '),
        correctText: ptCard.text,
        zh: mateZh.text,
        extraTip: `「${ptCard.text}」的真正意思是「${mateZh.text}」，再翻一次记住它的位置！`,
        course
      });
    }
    render();
    setTimeout(() => {
      if (!state.memoryGame) return;
      for (const id of res.pair) {
        const c = state.memoryGame.cards.find(x => x.uid === id);
        if (c && !c.matched) c.flipped = false;
      }
      state.memoryGame.openUids = [];
      state.memoryGame.locked = false;
      render();
    }, 650);
  } else {
    render();
  }
}

function renderMemoryOverlay() {
  const g = state.memoryGame;
  const pct = Math.max(8, Math.min(100, Math.round((g.pairsFound / Math.max(1, g.pairsTotal)) * 100)));
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="lesson-frame" style="padding:0">
        <div class="v12-top-hud">
          <button class="v10-close-btn" data-action="close-game" aria-label="退出">✕</button>
          ${renderKineticBar({ id: 'game-mem', pct: g.finished ? 100 : pct, theme: g.finished ? 'gold' : 'green', rewardFull: Boolean(g.finished), size: 'md', minActivePct: 16, label: `${g.pairsFound}/${g.pairsTotal}`, railStyle: 'flex:1' })}
          <span class="v11-timer-pill">⏱ <span id="mem-time">${g.seconds}</span>s</span>
        </div>
        <div style="padding:12px 16px 24px;flex:1;display:flex;flex-direction:column;gap:10px;overflow-y:auto">
        ${g.finished ? `
          <div class="v9-victory-card" style="margin:auto 0">
            <div class="v9-sunburst-bg"></div>
            <div class="v9-ribbon-pill" style="margin-bottom:8px">🧠 全部配对成功</div>
            <div style="position:relative;z-index:2;margin:6px 0">${renderAraraPose('./assets/avatars/parrot_trophy.png', 118, 'Arara 通关')}</div>
            <h2 style="position:relative;z-index:2;margin:4px 0 4px;font-size:26px">得分 ${g.score} 分！</h2>
            <p style="position:relative;z-index:2;font-weight:800;color:#64748B;margin:0 0 14px">用时 ${g.seconds} 秒 · 步数 ${g.moves} · 累计 ${state.profile.memory_total}</p>
            <div class="grid-2" style="position:relative;z-index:2">
              <button class="d-btn d-btn-blue" data-action="start-memory">再玩一局</button>
              <button class="d-btn d-btn-ghost" data-action="close-game">返回</button>
            </div>
          </div>
        ` : `
          <div style="text-align:center">
            <span class="v12-top-pill" style="--tp-bg:#E8F6FE;--tp-bd:#93D5FB;--tp-ink:#0369A1">🧠 记忆翻翻乐矩阵 · 得分 ${g.score}</span>
            <h3 style="margin:6px 0 2px;font-size:18px;color:#0F172A">翻牌配对外语单词与中文释义</h3>
          </div>
          <div class="mem-grid">
            ${g.cards.map(c => {
              const show = c.flipped || c.matched;
              return `<button class="mem-card ${c.matched ? 'matched' : c.flipped ? `flipped lang-${c.lang}` : ''}" data-action="mem-flip" data-uid="${c.uid}">
                ${show ? esc(c.text) : '✦'}
              </button>`;
            }).join('')}
          </div>
          <div class="v11-companion-bar" style="margin-top:4px">
            <img src="./assets/avatars/parrot_point.png" alt="绿鹦鹉" class="v11-companion-bird" width="84" height="84" style="width:84px;height:84px"/>
            <div class="v11-companion-right">
              <div class="v11-speech-bubble">翻出外语卡会自动朗读发音！已配对 ${g.pairsFound}/${g.pairsTotal} 组 · 当前 ${g.moves} 步</div>
            </div>
          </div>
          ${g.lastReview ? renderErrorReviewCard(g.lastReview, g.lang || getCourseInfo().ttsLang) : ''}
        `}
        </div>
      </div>
    </div>
  `;
}

// === 小游戏 5：地道填空狙击 ===
function startClozeGame() {
  const course = getCourseInfo();
  if (!course.sentences.length) { toast('句库加载中，请稍候'); return; }
  const next = initClozeGame(course.sentences, 10);
  if (!next.rounds.length) {
    toast(`${course.shortLabel}为无空格连写语言，推荐玩「速配连连看」或「闪电听辨」哦！`);
    return;
  }
  playSfx('tap', state.profile.sound_fx);
  state.clozeGame = next;
  state.clozeGame.lang = course.ttsLang;
  render();
}

async function handleClozePick(idx) {
  const g = state.clozeGame;
  if (!g || g.finished) return;
  const r = g.rounds[g.roundIdx];
  const res = answerCloze(g, idx);
  if (res.result === 'correct') {
    g.lastReview = null;
    playSfx('correct', state.profile.sound_fx);
    speakGameWord(r.sentence.pt_br, g.lang || getCourseInfo().ttsLang);
  } else if (res.result === 'wrong') {
    playSfx('wrong', state.profile.sound_fx);
    const pickedOpt = r.options?.[idx];
    if (pickedOpt?.text) speakGameWord(pickedOpt.text, g.lang || getCourseInfo().ttsLang);
    const course = getCourseInfo();
    g.lastReview = buildErrorReview({
      lang: course.id,
      sentence: r.sentence,
      userChoice: pickedOpt?.text || '',
      correctText: r.sentence.pt_br,
      zh: r.sentence.zh,
      extraTip: `空格处应填入「${r.answer}」，完整句子为「${r.sentence.pt_br}」。`,
      course
    });
  } else return;
  render();
  if (res.result === 'correct') {
    setTimeout(async () => {
      if (!state.clozeGame || state.clozeGame !== g) return;
      if (g.roundIdx + 1 >= g.rounds.length) await finishClozeGame();
      else { g.roundIdx++; render(); }
    }, 900);
  }
}

async function finishClozeGame() {
  const g = state.clozeGame;
  if (!g || g.finished) return;
  g.finished = true;
  state.profile.cloze_best = Math.max(state.profile.cloze_best || 0, g.score);
  state.profile.cloze_total = (state.profile.cloze_total || 0) + g.score;
  const xp = Math.min(45, Math.max(12, Math.round(g.score / 8)));
  state.profile.xp = (state.profile.xp || 0) + xp;
  state.profile.today_xp = (state.profile.today_xp || 0) + xp;
  state.profile.today_games = (state.profile.today_games || 0) + 1;
  state.profile.gems = (state.profile.gems || 0) + Math.floor(g.hits / 2) + 4;
  await db.saveProfile(state.profile);
  playSfx('finish', state.profile.sound_fx);
  render();
}

function renderClozeOverlay() {
  const g = state.clozeGame;
  const r = g.rounds[g.roundIdx];
  const pct = Math.max(8, Math.min(100, Math.round(((g.roundIdx + (g.finished ? 1 : 0)) / Math.max(1, g.rounds.length)) * 100)));
  const promptHtml = esc(r.promptPt).replace('_____', `<span class="inline-blank">${r.answered ? esc(r.answer) : '?'}</span>`);
  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="lesson-frame" style="padding:0">
        <div class="v12-top-hud">
          <button class="v10-close-btn" data-action="close-game" aria-label="退出">✕</button>
          ${renderKineticBar({ id: 'game-cloze', pct: g.finished ? 100 : pct, theme: g.finished ? 'gold' : 'green', rewardFull: Boolean(g.finished), size: 'md', minActivePct: 16, label: `${Math.min(g.roundIdx + 1, g.rounds.length)}/${g.rounds.length}`, railStyle: 'flex:1' })}
          <span class="v12-hud-mini">
            <span class="f">🔥 ${g.combo}</span>
            <span class="g">⚡ ${g.score}</span>
          </span>
        </div>
        <div style="padding:12px 16px 24px;flex:1;display:flex;flex-direction:column;gap:10px;overflow-y:auto">
        ${g.finished ? `
          <div class="v9-victory-card" style="margin:auto 0">
            <div class="v9-sunburst-bg"></div>
            <div class="v9-ribbon-pill" style="margin-bottom:8px">🎯 填空狙击结算</div>
            <div style="position:relative;z-index:2;margin:6px 0">${renderAraraPose('./assets/avatars/parrot_party.png', 118, 'Arara 通关')}</div>
            <h2 style="position:relative;z-index:2;margin:4px 0 4px;font-size:26px">得分 ${g.score} 分！</h2>
            <p style="position:relative;z-index:2;font-weight:800;color:#64748B;margin:0 0 14px">命中 ${g.hits}/${g.rounds.length} · 最高连击 ${g.maxCombo} · 累计 ${state.profile.cloze_total}</p>
            <div class="grid-2" style="position:relative;z-index:2">
              <button class="d-btn d-btn-red" data-action="start-cloze">再来一局</button>
              <button class="d-btn d-btn-ghost" data-action="close-game">返回</button>
            </div>
          </div>
        ` : `
          <div style="text-align:center"><span class="v12-top-pill" style="--tp-bg:#FFF0F0;--tp-bd:#FCA5A5;--tp-ink:#DC2626">🎯 地道填空狙击 · 补全核心词</span></div>
          <div class="w-card" style="text-align:center;padding:16px 14px;border:2px solid #E2E8F0;border-bottom:4.5px solid #CBD5E1;margin-bottom:2px">
            <div style="font-size:13px;font-weight:800;color:#64748B;margin-bottom:8px">中文意思：“${esc(r.sentence.zh)}”</div>
            <div style="font-size:20px;font-weight:900;color:#0F172A;line-height:1.55">${promptHtml}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px">
            ${r.options.map((o, i) => {
              const cls = r.answered ? (o.correct ? 'correct' : r.pickedIdx === i ? 'wrong' : '') : '';
              return `<button class="opt-card ${cls}" data-action="cloze-pick" data-idx="${i}" ${r.answered ? 'disabled' : ''}><span class="opt-k">${['A','B','C','D'][i]}</span><span>${esc(o.text)}</span></button>`;
            }).join('')}
          </div>
          <div class="v11-companion-bar" style="margin-top:2px">
            <img src="./assets/avatars/parrot_point.png" alt="绿鹦鹉" class="v11-companion-bird" width="84" height="84" style="width:84px;height:84px"/>
            <div class="v11-companion-right">
              <div class="v11-speech-bubble">结合中文语境选出最地道的缺空词汇，选对后立即朗读整句！</div>
            </div>
          </div>
          ${g.lastReview ? `${renderErrorReviewCard(g.lastReview, g.lang || getCourseInfo().ttsLang)}<button class="d-btn d-btn-green" style="width:100%" data-action="cloze-next">看懂复盘，下一题 →</button>` : ''}
        `}
        </div>
      </div>
    </div>
  `;
}

// === 标准 20 分钟微课会话（10 个新词热身 + 5 句话精学）===
function pickLessonVocab(sentences, count = 10) {
  const chosen = [];
  const used = new Set();
  for (const s of sentences) {
    for (const vid of (s.vocab_ids || [])) {
      if (chosen.length >= count || used.has(vid)) continue;
      const v = state.vocabList.find(x => x.id === vid);
      if (v) { used.add(vid); chosen.push(v); }
    }
  }
  for (const v of state.vocabList) {
    if (chosen.length >= count) break;
    if (!used.has(v.id)) { used.add(v.id); chosen.push(v); }
  }
  return chosen;
}

async function handlePwaInstall() {
  if (isStandalonePwa()) {
    toast('✓ 已经安装在桌面 / 主屏幕啦！');
    return;
  }
  if (state.deferredInstallPrompt) {
    try {
      state.deferredInstallPrompt.prompt();
      const res = await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      if (res?.outcome === 'accepted') toast('🎉 安装成功！已添加到桌面！');
      render();
      return;
    } catch (_) {}
  }
  state.modalDialog = { type: 'install_pwa' };
  render();
}

function startChapterBlitz(tier, unitNo) {
  playSfx('tap', state.profile.sound_fx);
  const tierList = state.tierData.get(tier) || state.allSentences;
  const start = (unitNo - 1) * 50;
  let chapterPool = tierList.slice(start, start + 50);
  if (!chapterPool.length) chapterPool = tierList.slice(0, 50);
  if (!chapterPool.length) { toast('本章节句库加载中，请稍候'); return; }

  // 凑满整整 50 题高强度强化复习（从该章节循环打乱抽取，题型在听辨/阅读/拼句间切换）
  const shuffled = [...chapterPool].sort(() => Math.random() - 0.5);
  const picked = [];
  for (let i = 0; i < 50; i++) picked.push(shuffled[i % shuffled.length]);

  const queue = picked.map((s, idx) => {
    const distractPool = state.allSentences.filter(x => x.id !== s.id);
    const distractors = distractPool.sort(() => Math.random() - 0.5).slice(0, 3);
    const modalCycle = ['read', 'listen', 'read', 'write', 'listen'];
    const modal = modalCycle[idx % modalCycle.length];
    const options = [
      { text: s.zh, correct: true },
      ...distractors.map(d => ({ text: d.zh, correct: false }))
    ].sort(() => Math.random() - 0.5);
    const rawTokens = s.pt_br.replace(/[?!.,;:()]/g, '').split(/\s+/).filter(Boolean);
    const wordBank = rawTokens.map((t, k) => ({ uid: `bz_${idx}_${k}`, text: t })).sort(() => Math.random() - 0.5);
    return {
      sentence: s,
      modal,
      rate: modal === 'listen' && state.profile.speed_challenge && idx % 3 === 0 ? 1.12 : (state.currentRate || 1.0),
      options,
      wordBank
    };
  });

  state.session = {
    mode: 'blitz',
    blitzKey: `${tier}_U${unitNo}`,
    nodeKey: null,
    queue,
    vocabWarmup: [],
    stage: 'practice',
    index: 0, combo: 0, maxCombo: 0, xpEarned: 0, correctCount: 0,
    startedAt: Date.now(), qStartedAt: Date.now(),
    selectedOpt: null, placedTokens: [], typingMode: false, typedText: '',
    isRecording: false, spokenTranscript: '', pronResult: null, feedback: null, done: false
  };
  toast(`🔥 第 ${unitNo} 单元 50 题高强度强化开始！`);
  render();
  if (queue[0]?.modal === 'listen') {
    setTimeout(() => triggerWavePlay(queue[0].sentence, queue[0].rate), 220);
  }
}

function startSession({ mode = 'quick', tier = null, startIdx = 0, len = 5, nodeKey = null, vocabId = null, size = 5 }) {
  playSfx('tap', state.profile.sound_fx);
  let subset = null;
  if (mode === 'slice' && tier) subset = (state.tierData.get(tier) || []).slice(startIdx, startIdx + len);
  else if (mode === 'starred') subset = state.allSentences.filter(s => (state.profile.starred_ids || []).includes(s.id));
  else if (mode === 'vocab_jump' && vocabId) subset = state.vocabToSentences.get(vocabId) || [];
  else if (mode === 'matrix') subset = generateMatrixSentences({ count: size, seed: state.matrixSeed++ * 13, scene: state.matrixScene });

  if ((mode === 'starred' || mode === 'vocab_jump') && (!subset || !subset.length)) {
    toast('先点右上角 ☆ 收藏几句重点句子再来星级复习吧！');
    return;
  }

  const queue = buildSessionQueue({
    sentences: mode === 'matrix' ? subset : state.allSentences,
    metaMap: state.metaMap,
    mode: (mode === 'starred' || mode === 'matrix') ? 'slice' : mode,
    subset,
    size,
    speedChallenge: state.profile.speed_challenge,
    defaultRate: state.currentRate
  });

  const vocabWarmup = (mode === 'slice' || mode === 'quick') ? pickLessonVocab(queue.map(q => q.sentence), 10) : [];

  state.session = {
    mode, nodeKey, queue, vocabWarmup, stage: vocabWarmup.length ? 'vocab_warmup' : 'practice',
    index: 0, combo: 0, maxCombo: 0, xpEarned: 0, correctCount: 0,
    startedAt: Date.now(), qStartedAt: Date.now(),
    selectedOpt: null, placedTokens: [], typingMode: false, typedText: '',
    isRecording: false, spokenTranscript: '', pronResult: null, feedback: null, done: false
  };
  render();
  if (state.session.stage === 'practice') {
    const first = queue[0];
    if (first && (first.modal === 'listen' || first.modal === 'speak')) {
      setTimeout(() => triggerWavePlay(first.sentence, first.rate || state.currentRate), 220);
    }
  }
}

function renderWaveBox(rate) {
  const ai = Math.floor(state.playProgress * WAVE_H.length);
  return `<div class="wave-box">
    <div class="wave-row">
      <button class="d-btn d-btn-blue d-btn-sm" style="width:42px;min-height:38px;padding:0;border-radius:50%" data-action="wave-play">${state.playing ? '⏸' : '▶'}</button>
      <div class="wave-bars">${WAVE_H.map((h, i) => `<span class="wave-bar ${state.playProgress > 0 && i <= ai ? 'played' : ''} ${state.playing ? 'playing' : ''}" style="height:${h}%"></span>`).join('')}</div>
    </div>
    <div class="speed-pills">
      ${SPEED_PROFILES.map(sp => `<button class="sp-pill ${Math.abs(rate - sp.rate) < 0.02 ? 'active' : ''}" data-action="set-rate" data-rate="${sp.rate}">${sp.short} ${sp.label}</button>`).join('')}
      <button class="sp-pill ${state.loopOn ? 'active' : ''}" data-action="toggle-loop">🔁 循环</button>
    </div>
  </div>`;
}

function renderLessonOverlay() {
  const ses = state.session;
  if (ses.done) {
    const acc = Math.round((ses.correctCount / ses.queue.length) * 100);
    const isBlitz = ses.mode === 'blitz';
    const prevBest = isBlitz && ses.blitzKey ? (state.profile.blitz_best?.[ses.blitzKey] || 0) : 0;
    return `<div class="lesson-overlay" style="background:radial-gradient(circle at 50% 0%, #FFFBEB 0%, #FFFFFF 65%)"><div class="lesson-frame" style="justify-content:center;padding:20px">
      ${renderV9VictoryCard({ ses, acc, isBlitz, prevBest })}
    </div></div>`;
  }

  if (ses.stage === 'vocab_warmup') {
    const stripCols = ['#58CC02', '#1CB0F6', '#FF9600', '#10B981', '#0284C7'];
    return `<div class="lesson-overlay" style="background:#FFFFFF"><div class="lesson-frame" style="padding:0">
      <div class="v10-overlay-top">
        <button class="v10-close-btn" data-action="close-lesson" aria-label="退出">✕</button>
        <div class="v10-prog-wrap">
          ${renderKineticBar({ id: 'lesson-top', pct: 20, theme: 'green', size: 'md', railStyle: 'flex:1' })}
          <span class="v10-prog-pill">热身 1/2</span>
        </div>
        <div class="v10-mini-hud">
          <span style="color:#F97316">🔥 ${state.profile.streak_days || 0}</span>
          <span style="color:#0EA5E9">💎 ${state.profile.gems || 0}</span>
        </div>
      </div>
      <div class="lesson-body">
        <div class="v9-ctx-strip" style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            ${renderAraraPose('./assets/avatars/parrot_teacher.png', 62, 'Arara 导师')}
            <div>
              <div style="font-size:16px;font-weight:900;color:#065F46">本课 ${ses.vocabWarmup.length} 个新词热身</div>
              <div style="font-size:12px;font-weight:700;color:#047857">先点金圈喇叭听一遍，待会练 5 句轻松拿 3 星！</div>
            </div>
          </div>
        </div>
        <div class="grid-2">
          ${ses.vocabWarmup.map((v, vi) => `
            <div class="v9-bank-card">
              <div class="v9-bank-strip" style="--stripe-col:${stripCols[vi % stripCols.length]}">✨</div>
              <div class="v9-bank-body">
                <div style="font-size:15.5px;font-weight:900;color:#0F172A">${esc(v.word)} <span class="c-tag" style="background:#F1F5F9;color:#475569">${esc(v.pos)}</span></div>
                <div style="font-size:12.5px;font-weight:700;color:#475569;margin-top:2px">${esc(v.zh)}</div>
                ${v.ipa_hint ? `<div style="font-size:11px;color:#059669;font-weight:700;margin-top:2px">${esc(v.ipa_hint)}</div>` : ''}
              </div>
              <div class="v9-bank-spk-wrap">
                <button class="v9-gold-spk" data-action="speak-text" data-text="${esc(v.word)}" title="朗读">${SPEAKER_SVG}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="lesson-foot">
        <button class="d-btn d-btn-green" data-action="start-lesson-practice">记熟了！进入 5 句精练 →<span class="cta-sub">听 · 读 · 拼 · 说全维拿 3 星</span></button>
      </div>
    </div></div>`;
  }

  const item = ses.queue[ses.index];
  const m = MODAL_LABELS[item.modal];
  const pct = Math.round(((ses.index + (ses.feedback ? 1 : 0)) / ses.queue.length) * 100);
  const starred = (state.profile.starred_ids || []).includes(item.sentence.id);
  const rate = ses.overrideRate || item.rate || state.currentRate;

  const curLangId = ses.courseLang || state.activeCourse;
  const curCourseLabel = getCourseInfo(curLangId).fullLabel;
  let body = '';
  if (item.modal === 'listen') {
    body = `
      <h2 style="margin:4px 0 6px;font-size:20px;color:#0F172A">听录音，选出正确的中文意思</h2>
      <div class="v10-big-spk-stage">
        <button class="v10-big-spk-btn" data-action="wave-play" aria-label="播放原音">${SPEAKER_SVG}</button>
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
          <span style="font-size:12px;font-weight:900;color:#475569">点击再次收听 🔊</span>
          ${renderAraraPose('./assets/avatars/parrot_speaker.png', 92, '听音绿鹦鹉')}
        </div>
      </div>
      <div style="text-align:center;margin-bottom:12px">
        <button class="v10-slow-chip" data-action="v8-play-slow" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}">🐢 再慢一点</button>
      </div>
      ${ses.feedback ? `<div class="v9-ipa-box" style="margin-bottom:10px;font-size:16px;font-weight:900;color:#0F172A">${renderClickableWords(item.sentence.pt_br, curLangId)}</div>` : ''}
      <div style="display:flex;flex-direction:column;gap:9px">
        ${item.options.map((o, i) => {
          const c = ses.feedback ? (o.correct ? 'correct' : ses.selectedOpt === i ? 'wrong' : '') : ses.selectedOpt === i ? 'selected' : '';
          const letter = ['A', 'B', 'C', 'D'][i] || String(i + 1);
          return `<button class="opt-card ${c}" data-action="sel-opt" data-idx="${i}" ${ses.feedback ? 'disabled' : ''}>
            <span class="opt-k">${letter}</span>
            <span style="flex:1;text-align:left">${esc(o.text)}</span>
            ${ses.selectedOpt === i && !ses.feedback ? `<span style="color:#1CB0F6;font-weight:900;font-size:16px">✓</span>` : ''}
          </button>`;
        }).join('')}
      </div>`;
  } else if (item.modal === 'read') {
    body = `
      <h2 style="margin:4px 0 8px;font-size:20px;color:#0F172A">这句话是什么意思？</h2>
      <div class="v9-speak-card" style="padding:14px">
        <div style="display:flex;gap:12px;align-items:center">
          ${renderAraraPose(ses.feedback ? (ses.feedback.kind === 'correct' ? './assets/avatars/parrot_victory.png' : './assets/avatars/parrot_s8_doctor.png') : './assets/avatars/parrot_s1_daily.png', 74, 'Arara')}
          <div style="flex:1;min-width:0">
            <div style="font-size:19.5px;font-weight:900;color:#0F172A;line-height:1.35">${renderClickableWords(item.sentence.pt_br, curLangId)}</div>
            ${state.profile.show_ipa && item.sentence.ipa_hint ? `<div style="font-size:12px;color:#047857;font-weight:700;margin-top:4px">🔤 ${esc(item.sentence.ipa_hint)}</div>` : ''}
          </div>
        </div>
        <div class="dual-speed-row" style="margin:10px 0 0">
          <button class="norm-pill-btn" data-action="speak-text" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}">🔊 正常朗读</button>
          <button class="slow-pill-btn" data-action="v8-play-slow" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}">🐢 慢速朗读</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:9px">
        ${item.options.map((o, i) => {
          const c = ses.feedback ? (o.correct ? 'correct' : ses.selectedOpt === i ? 'wrong' : '') : ses.selectedOpt === i ? 'selected' : '';
          const letter = ['A', 'B', 'C', 'D'][i] || String(i + 1);
          return `<button class="opt-card ${c}" data-action="sel-opt" data-idx="${i}" ${ses.feedback ? 'disabled' : ''}>
            <span class="opt-k">${letter}</span>
            <span style="flex:1;text-align:left">${esc(o.text)}</span>
            ${ses.selectedOpt === i && !ses.feedback ? `<span style="color:#1CB0F6;font-weight:900;font-size:16px">✓</span>` : ''}
          </button>`;
        }).join('')}
      </div>`;
  } else if (item.modal === 'write') {
    const used = new Set(ses.placedTokens.map(t => t.uid));
    const ghostCount = Math.max(0, item.sentence.pt_br.split(/\s+/).length - ses.placedTokens.length);
    body = `
      <h2 style="margin:4px 0 6px;font-size:20px;color:#0F172A">听录音连词成句</h2>
      <div class="v9-ctx-strip" style="margin-bottom:10px">
        <div style="font-size:15px;font-weight:900;color:#065F46">「${esc(item.sentence.zh)}」</div>
        <button class="v10-slow-chip" style="padding:4px 11px;font-size:11.5px" data-action="v8-play-slow" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}">🐢 慢速</button>
      </div>
      <div class="v10-big-spk-stage" style="padding:6px 0 10px">
        <button class="v10-big-spk-btn" style="width:74px;height:74px" data-action="speak-text" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}" aria-label="播放录音">${SPEAKER_SVG}</button>
        ${renderAraraPose('./assets/avatars/parrot_speaker.png', 78, '听音绿鹦鹉')}
      </div>
      <div class="ans-tray dashed-slots">
        ${ses.placedTokens.map((t, i) => `<button class="w-tile placed" data-action="rm-tok" data-idx="${i}">${esc(t.text)}</button>`).join('')}
        ${Array.from({ length: Math.min(ghostCount, 6) }).map(() => `<span class="slot-ghost">空位</span>`).join('')}
      </div>
      <div class="w-bank">${item.wordBank.map((t, i) => `<button class="w-tile ${used.has(t.uid) ? 'used' : ''}" data-action="add-tok" data-idx="${i}">${esc(t.text)}</button>`).join('')}</div>`;
  } else {
    const gq = getGroqConfig();
    const canMic = (gq.enabled && canUseMediaRecorder()) || hasSpeechRecognition();
    const wd = ses.lastWordDiff;
    body = `
      <div class="v9-ctx-strip">
        <div style="min-width:0">
          <div style="font-size:13px;font-weight:900;color:#065F46">🗣️ 情景跟读 · ${esc(SCENE_LABELS[item.sentence.scene] || item.sentence.scene)}</div>
          <div style="font-size:11.5px;font-weight:700;color:#047857">${esc(curCourseLabel)} · 点句中任意单词可拆解词义</div>
        </div>
        <span class="c-tag" style="background:#FFFFFF;color:#059669">${gq.enabled ? '⚡ Whisper' : '语音识别'}</span>
      </div>

      ${wd ? `
        <div class="v9-score-banner" style="${wd.score < 75 ? 'background:linear-gradient(135deg,#F59E0B,#D97706);border-bottom-color:#B45309' : ''}">
          <div style="font-size:26px;font-weight:900;line-height:1.1">${wd.score} 分 ${wd.score >= 85 ? '🌟 太棒了！' : wd.score >= 75 ? '👍 很流畅！' : '💪 再试一次'}</div>
          <div style="font-size:12px;font-weight:800;opacity:.95;margin-top:3px">你读成：「${esc(wd.spoken)}」${wd.latencyMs ? ` · ${wd.latencyMs}ms` : ''}</div>
        </div>
      ` : ''}

      <div class="v9-speak-card">
        <div style="display:flex;gap:12px;align-items:center">
          ${renderAraraPose('./assets/avatars/parrot_megaphone.png', 72, 'Arara 跟读')}
          <div style="flex:1;min-width:0">
            <div style="font-size:20px;font-weight:900;color:#0F172A;line-height:1.35">${renderClickableWords(item.sentence.pt_br, curLangId)}</div>
          </div>
        </div>
        ${wd?.words?.length ? `
          <div class="v9-word-diff-row" aria-label="逐词识别对照">
            ${wd.words.map(w => `
              <span class="v9-wd-item ${w.status}">
                <strong style="font-size:14px">${esc(w.raw)}</strong>
                <span class="v9-wd-bar"></span>
                <small style="font-size:10px;color:#64748B">${w.status === 'ok' ? '✓ 命中' : w.status === 'close' ? '≈ 接近' : '待补'}</small>
              </span>
            `).join('')}
          </div>
        ` : ''}
        <div class="v9-ipa-box">
          <div style="font-weight:900;color:#0F172A">${esc(item.sentence.zh)}</div>
          ${item.sentence.ipa_hint ? `<div style="margin-top:3px;color:#047857;font-weight:800">🔤 谐音/发音拆解：${esc(item.sentence.ipa_hint)}</div>` : ''}
        </div>
        <div class="dual-speed-row" style="margin-bottom:4px">
          <button class="norm-pill-btn" data-action="speak-text" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}">🔊 正常原音</button>
          <button class="slow-pill-btn" data-action="v8-play-slow" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}">🐢 慢速跟读</button>
        </div>
        <svg class="v9-wave-svg ${ses.isRecording ? 'recording' : ''}" viewBox="0 0 320 42" fill="none" aria-hidden="true">
          <path d="M0 21 Q 20 6, 40 21 T 80 21 T 120 21 T 160 21 T 200 21 T 240 21 T 280 21 T 320 21" stroke="${ses.isRecording ? '#EF4444' : '#58CC02'}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
          <path d="M0 21 Q 20 34, 40 21 T 80 21 T 120 21 T 160 21 T 200 21 T 240 21 T 280 21 T 320 21" stroke="${ses.isRecording ? '#FCA5A5' : '#1CB0F6'}" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
        </svg>
        ${canMic ? `
          <div class="v9-big-mic-wrap">
            <button class="v9-big-mic ${ses.isRecording ? 'recording' : ''}" data-action="lesson-mic" ${ses.isTranscribing ? 'disabled' : ''} aria-label="开始或结束跟读录音">
              ${ses.isTranscribing ? '⏳' : ses.isRecording ? '⏹' : '🎤'}
            </button>
            <span style="font-size:12px;font-weight:900;color:${ses.isRecording ? '#DC2626' : '#475569'}">
              ${ses.isTranscribing ? 'Groq Whisper 转写中…' : ses.isRecording ? '正在录音… 说完再点一次（+500ms 防吞字）' : (gq.enabled ? `点麦克风开口说 · Groq Whisper (${toIso6391(curLangId)})` : '点麦克风开始跟读（自动录下自听对比）')}
            </span>
          </div>
        ` : ''}
      </div>

      <div style="display:flex;flex-direction:column;gap:8px">
        ${!gq.enabled ? `<div style="text-align:center;font-size:11.5px;color:#64748B">💡 手机识别易断流？到「<button style="color:#0284C7;text-decoration:underline;font-weight:800;padding:0" data-action="tab" data-val="profile">我的 → Groq Whisper</button>」填入免费密钥即可毫秒级高清识别</div>` : ''}
        ${hasRecordedClip() || getLastGroqClipUrl() ? `<div class="grid-2">
          <button class="d-btn d-btn-ghost d-btn-sm" data-action="v8-play-my-rec">🎧 听我的录音</button>
          <button class="d-btn d-btn-ghost d-btn-sm" data-action="speak-text" data-lang="${esc(curLangId)}" data-text="${esc(item.sentence.pt_br)}">🔊 听标准原音</button>
        </div>` : ''}
        <div class="grid-2">
          <button class="d-btn d-btn-green" data-action="self-speak" data-score="90">✓ 读顺畅了</button>
          <button class="d-btn d-btn-orange" data-action="self-speak" data-score="55">🔁 入炉再练（不扣血）</button>
        </div>
        <div style="text-align:center"><button class="soft-skip-link" data-action="v8-switch-listen">现在不方便开口？点击切换至听力测试</button></div>
      </div>`;
  }

  const foot = ses.feedback ? `
    <div class="lesson-foot ${ses.feedback.kind}">
      <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:900;margin-bottom:4px">
        <span>${ses.feedback.kind === 'correct' ? '✓ ' : ses.feedback.kind === 'soft' ? '🔥 ' : '✕ '}${esc(ses.feedback.title)}</span>
        <span>+${ses.feedback.xp} XP</span>
      </div>
      <div style="font-size:13px;font-weight:700;margin-bottom:8px">${ses.feedback.detail}</div>
      ${ses.feedback.review ? `<div style="margin-bottom:10px;max-height:42vh;overflow-y:auto">${renderErrorReviewCard(ses.feedback.review, curLangId)}</div>` : ''}
      <button class="d-btn ${ses.feedback.kind === 'correct' ? 'd-btn-green' : ses.feedback.kind === 'soft' ? 'd-btn-orange' : 'd-btn-red'}" data-action="next-q">${ses.index + 1 >= ses.queue.length ? '查看结算' : '继续'}</button>
    </div>` : `
    <div class="lesson-foot">
      ${item.modal === 'speak'
        ? `<button class="d-btn d-btn-ghost" data-action="self-speak" data-score="50">跳过并收入回炉炉（不扣血）</button>`
        : `<button class="d-btn d-btn-green" data-action="check" ${(item.modal === 'write' ? ses.placedTokens.length : ses.selectedOpt !== null) ? '' : 'disabled'}>检查答案</button>`}
    </div>`;

  return `<div class="lesson-overlay" style="background:#FFFFFF"><div class="lesson-frame" style="padding:0">
    <div class="v10-overlay-top">
      <button class="v10-close-btn" data-action="close-lesson" aria-label="退出">✕</button>
      <div class="v10-prog-wrap">
        ${renderKineticBar({ id: 'lesson-top', pct, theme: pct >= 100 ? 'gold' : 'green', rewardFull: pct >= 100, size: 'md', railStyle: 'flex:1' })}
        <span class="v10-prog-pill">⭐ ${ses.index + 1}/${ses.queue.length}</span>
      </div>
      <div class="v10-mini-hud">
        <span style="color:#F97316">🔥 ${state.profile.streak_days || 0}</span>
        <span style="color:#EF4444">❤️ ${state.profile.hearts ?? 5}</span>
      </div>
      ${!item.sentence.id.startsWith('mx_') ? `<button style="font-size:20px;padding:0 2px" data-action="toggle-star" data-id="${item.sentence.id}" title="星标收藏">${starred ? '⭐' : '☆'}</button>` : ''}
    </div>
    <div class="lesson-body">
      <span class="c-tag" style="background:#E8F6FE;color:#0369A1;margin-bottom:6px">${m.icon} ${m.name} · ${SCENE_LABELS[item.sentence.scene] || item.sentence.scene} · ${item.sentence.register}</span>
      ${body}
    </div>
    ${foot}
  </div></div>`;
}

async function checkAnswer() {
  const ses = state.session;
  const item = ses.queue[ses.index];
  if (!item || ses.feedback) return;
  let score = 0, kind = 'wrong', title = '差点就对了', detail = `正确答案：<b>${esc(item.sentence.zh)}</b>`, userChoice = '';
  if (item.modal === 'listen' || item.modal === 'read') {
    const opt = item.options[ses.selectedOpt];
    userChoice = opt?.text || '';
    if (opt?.correct) { score = 100; kind = 'correct'; title = '回答正确！'; detail = esc(item.sentence.pt_br); }
  } else if (item.modal === 'write') {
    const raw = ses.placedTokens.map(t => t.text).join(' ');
    userChoice = raw;
    if (normalizeText(raw) === normalizeText(item.sentence.pt_br)) { score = 100; kind = 'correct'; title = '完美拼句！'; detail = esc(item.sentence.pt_br); }
    else { score = scorePronunciation(item.sentence.pt_br, raw).score; if (score >= 85) { kind = 'correct'; title = '几乎满分！'; } detail = `标准写法：<b>${esc(item.sentence.pt_br)}</b>`; }
  }
  await commitResult(item, score, kind, title, detail, userChoice);
}

function buildWordDiff(target, spoken, score, latencyMs = 0) {
  const spokenNorm = normalizeText(spoken || '').split(/\s+/).filter(Boolean);
  const words = String(target || '').split(/\s+/).filter(Boolean).map(raw => {
    const clean = normalizeText(raw);
    if (!clean) return { raw, status: 'ok' };
    if (spokenNorm.includes(clean)) return { raw, status: 'ok' };
    const close = spokenNorm.some(w => w.length >= 2 && clean.length >= 2 && (w.startsWith(clean.slice(0, 2)) || clean.startsWith(w.slice(0, 2))));
    return { raw, status: close ? 'close' : 'miss' };
  });
  return { score: Math.round(score), spoken: spoken || '', latencyMs, words };
}

async function commitResult(item, score, kind, title, detail, userChoice = '') {
  const ses = state.session;
  const isMatrix = (ses.courseLang && ses.courseLang !== 'pt-BR') || item.sentence.id.startsWith('mx_');
  const passed = score >= (item.modal === 'speak' ? 70 : 80);
  let xp = passed ? 14 : (item.modal === 'speak' ? 8 : 4);
  let review = null;

  if (!isMatrix) {
    const meta = state.metaMap.get(item.sentence.id) || createEmptyMeta(item.sentence.id);
    const res = applyReviewResult(meta, { modal: item.modal, score, streakBrokenBonus: isIceBreakStreak(state.profile) });
    state.metaMap.set(item.sentence.id, res.updatedMeta);
    await db.put('sentences_meta', res.updatedMeta);
    xp = res.xpBase;
    if (res.smeltedOut) { state.items.soul_shards = (state.items.soul_shards || 0) + 10; await db.saveItems(state.items); }
  }

  if (passed) {
    ses.combo++;
    ses.maxCombo = Math.max(ses.maxCombo, ses.combo);
    ses.correctCount++;
    playV9Sfx('combo_up', { enabled: state.profile.sound_fx, combo: ses.combo });
    floatBadge(ses.combo >= 2 ? `🔥 连击 x${ses.combo} · +${xp} XP` : `+${xp} XP`, ses.combo >= 3 ? 'gold' : 'green');
  } else {
    ses.combo = 0;
    playSfx(kind === 'soft' ? 'soft_retry' : 'wrong', state.profile.sound_fx);
    ses.wrongs = ses.wrongs || [];
    ses.wrongs.push(item.sentence);
    const reason = item.modal === 'listen' ? '听选失误' : item.modal === 'write' ? '词序待巩固' : item.modal === 'speak' ? '跟读待加强' : '语义理解错';
    const langId = ses.courseLang || state.activeCourse || 'pt-BR';
    const course = getCourseInfo(langId);
    review = buildErrorReview({
      lang: langId,
      sentence: item.sentence,
      userChoice,
      correctText: item.sentence.pt_br,
      zh: item.sentence.zh,
      modal: item.modal,
      course
    });
    state.wrongLog = [
      { id: item.sentence.id, pt_br: item.sentence.pt_br, zh: item.sentence.zh, scene: item.sentence.scene, lang: langId, reason, score: Math.round(score), review, expanded: false, ts: Date.now() },
      ...state.wrongLog.filter(x => x.id !== item.sentence.id)
    ].slice(0, 80);
    db.put('inventory', { key: 'wrong_log_v8', items: state.wrongLog }).catch(() => {});
  }
  ses.xpEarned += xp;
  ses.feedback = { kind, title, detail, xp, review };
  render();
}

async function nextQuestion() {
  const ses = state.session;
  stopPlayback(); stopRecognition(); state.playing = false; state.playProgress = 0;
  if (ses.index + 1 >= ses.queue.length) {
    updateStreakOnStudy(state.profile, state.items);
    const acc = Math.round((ses.correctCount / ses.queue.length) * 100);
    if (ses.nodeKey) {
      const targetPass = ses.starPass || 1;
      const earned = acc >= 55 ? targetPass : Math.max(1, targetPass - 1);
      if (ses.courseLang && ses.courseLang !== 'pt-BR') {
        state.courseStars[ses.courseLang] = state.courseStars[ses.courseLang] || {};
        const nextStars = Math.min(3, Math.max(state.courseStars[ses.courseLang][ses.nodeKey] || 0, earned));
        state.courseStars[ses.courseLang][ses.nodeKey] = nextStars;
        ses.earnedStars = nextStars;
        await saveActiveCourseState();
      } else {
        state.profile.node_stars = state.profile.node_stars || {};
        const nextStars = Math.min(3, Math.max(state.profile.node_stars[ses.nodeKey] || 0, earned));
        state.profile.node_stars[ses.nodeKey] = nextStars;
        ses.earnedStars = nextStars;
      }
    }
    if (ses.mode === 'blitz' && ses.blitzKey) {
      state.profile.blitz_best = state.profile.blitz_best || {};
      state.profile.blitz_best[ses.blitzKey] = Math.max(state.profile.blitz_best[ses.blitzKey] || 0, ses.correctCount);
      ses.xpEarned = Math.max(ses.xpEarned, ses.correctCount * 2);
    }
    const prevLv = Math.floor((state.profile.xp || 0) / 100) + 1;
    state.profile.xp = (state.profile.xp || 0) + ses.xpEarned;
    const newLv = Math.floor((state.profile.xp || 0) / 100) + 1;
    state.profile.today_xp = (state.profile.today_xp || 0) + ses.xpEarned;
    state.profile.gems = (state.profile.gems || 0) + 10;
    state.profile.lessons_completed = (state.profile.lessons_completed || 0) + 1;
    state.items.blind_boxes = (state.items.blind_boxes || 0) + 1;
    state.items.soul_shards = (state.items.soul_shards || 0) + 5;
    await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items)]);
    ses.done = true;
    scheduleCloudSync(state.authState, () => ({ profile: state.profile, items: state.items }), (ts) => { state.authState.lastSyncedAt = ts; });
    if (!state.authState?.isLinked && !state.profile.auth_nudge_shown) {
      state.profile.auth_nudge_shown = true;
      db.saveProfile(state.profile);
      setTimeout(() => {
        if (!state.authState?.isLinked && !state.modalDialog && !state.authOverlay) {
          state.modalDialog = { type: 'v16_first_win_nudge', payload: { rewardText: '🎉 恭喜通关首节微课' } };
          render();
        }
      }, 900);
    }
    burstConfetti(34);
    playV9Sfx(newLv > prevLv ? 'level_up' : 'perfect', { enabled: state.profile.sound_fx });
    if (newLv > prevLv) floatBadge(`🎉 升至 Lv.${newLv}！`, 'gold');
    render();
    return;
  }
  ses.index++; ses.selectedOpt = null; ses.placedTokens = []; ses.feedback = null; ses.overrideRate = null; ses.lastWordDiff = null;
  render();
  const next = ses.queue[ses.index];
  if (next && (next.modal === 'listen' || next.modal === 'speak')) setTimeout(() => triggerWavePlay(next.sentence, next.rate || state.currentRate), 200);
}

async function triggerWavePlay(sentence, rate) {
  state.playing = true; state.playProgress = 0.06;
  await playTextOrSentence({
    text: sentence.pt_br, audioId: sentence.audio_id, tier: sentence.tier, rate, lang: state.session?.courseLang || state.activeCourse, loop: state.loopOn,
    onProgress: (p) => {
      state.playProgress = p;
      document.querySelectorAll('.wave-bar').forEach((b, i) => {
        b.classList.toggle('played', p > 0 && i <= Math.floor(p * WAVE_H.length));
        b.classList.toggle('playing', true);
      });
    },
    onDone: () => {
      state.playing = false; state.playProgress = 0;
      document.querySelectorAll('.wave-bar').forEach(b => b.classList.remove('playing'));
    }
  });
}

function getSlicePct(arr) {
  if (!arr.length) return 0;
  let sum = 0;
  for (const s of arr) sum += getPassedModalCount(state.metaMap.get(s.id)) / 4;
  return Math.round((sum / arr.length) * 100);
}

function renderUnitGuideOverlay() {
  const g = state.guideUnit;
  if (!g) return '';
  const tierList = state.tierData.get(g.tier) || [];
  const start = (g.unit - 1) * 50;
  const sentences = tierList.slice(start, start + 12);
  const stageNo = Number(g.tier.replace('T', '')) || 1;
  const vocab = pickLessonVocab(sentences, 12);
  return `
    <div class="guide-overlay" style="background:#FFFFFF">
      <div class="guide-frame">
        <div class="v10-overlay-top">
          <button class="v10-close-btn" data-action="close-guide" aria-label="关闭">✕</button>
          <span style="flex:1;text-align:center;font-size:15px;font-weight:900;color:#0F172A">📒 单元指南书</span>
          <span style="width:38px"></span>
        </div>
        <div class="guide-scroll" style="padding:14px 16px">
          <div class="v9-stage-hero" style="--st-col:#58CC02;--st-deep:#46A302;--st-ring:rgba(88,204,2,0.34)">
            <div>
              <div class="v9-stage-hero-kicker">第 ${stageNo} 阶段 · 第 ${g.unit} 部分</div>
              <h1>${esc(g.scene)} · 重点句与高频词</h1>
            </div>
            ${renderAraraPose('./assets/avatars/parrot_teacher.png', 86, 'Arara 导师')}
          </div>
          <div style="font-size:14px;font-weight:900;color:#0F172A;margin:4px 0 10px">💬 本单元核心句（点金圈听原音）</div>
          <div style="display:flex;flex-direction:column;gap:9px">
          ${sentences.map(s => `
            <div class="v9-bank-card">
              <div class="v9-bank-strip" style="--stripe-col:#58CC02">💬</div>
              <div class="v9-bank-body">
                <div style="font-size:14.5px;font-weight:900;color:#0F172A">${renderClickableWords(s.pt_br, 'pt-BR')}</div>
                <div style="font-size:12.5px;font-weight:700;color:#64748B;margin-top:2px">${esc(s.zh)}</div>
              </div>
              <div class="v9-bank-spk-wrap">
                <button class="v9-gold-spk" data-action="speak-text" data-text="${esc(s.pt_br)}" title="朗读">${SPEAKER_SVG}</button>
              </div>
            </div>
          `).join('')}
          </div>
          ${vocab.length ? `
            <div style="font-size:14px;font-weight:900;color:#15803D;margin:16px 0 8px">📖 核心词速记（点击发音）</div>
            <div class="guide-vocab-grid">
              ${vocab.map(v => `
                <button class="guide-v-chip" data-action="speak-text" data-text="${esc(v.word)}">
                  <span style="color:#1CB0F6">🔊</span>
                  <strong>${esc(v.word)}</strong>
                  <span style="color:#64748B;font-size:12px">${esc(v.zh.split('；')[0])}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
        <div class="guide-foot">
          <div class="grid-2">
            <button class="d-btn d-btn-green" data-action="guide-start-lesson" data-tier="${g.tier}" data-start="${start}" data-key="${g.tier}_${start}">开始本单元第 1 课</button>
            <button class="d-btn d-btn-orange" data-action="guide-start-blitz" data-tier="${g.tier}" data-unit="${g.unit}">🔥 50题强化冲刺</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderModal() {
  const { type, payload } = state.modalDialog;
  if (type && type.startsWith('v8_')) {
    return renderV8Modal(state.modalDialog, { state });
  }
  if (type === 'v16_first_win_nudge') {
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:420px;padding:18px 16px">${renderFirstWinBindModal(state.authState, payload?.rewardText || '🎉 已存下首份学习成就')}</div></div>`;
  }
  if (type === 'v16_auth_setup') {
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:440px;padding:18px 16px;text-align:left">${renderAuthSetupModal()}</div></div>`;
  }
  if (type === 'v16_identity_conflict') {
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:420px;padding:18px 16px">${renderIdentityConflictModal()}</div></div>`;
  }
  if (type === 'v16_zh_voice') {
    const zhList = listChineseVoices();
    const curSt = getChineseVoiceStatus();
    const curSel = state.profile.preferred_zh_voice || curSt.name;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:440px;text-align:left">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <strong style="font-size:17px;color:#0F172A">🎙️ 中文教练音色选择（更圆润自然）</strong>
        <button class="v16-mini-btn ghost" data-action="close-modal">✕</button>
      </div>
      <div style="font-size:12px;color:#475569;line-height:1.5;margin-bottom:10px">
        当前优先音色：<strong>${esc(curSt.name)}</strong> ${curSt.isNatural ? '<span style="color:#059669;font-weight:900">（高拟真自然音色 ✓）</span>' : '<span style="color:#D97706;font-weight:900">（基础音色）</span>'}
      </div>
      ${curSt.isLegacyRobot ? `
        <div style="background:#FFFBEB;border:1.5px solid #FDE68A;border-radius:12px;padding:9px 11px;font-size:12px;color:#92400E;line-height:1.5;margin-bottom:10px">
          💡 <strong>如何秒变真人主播级音色：</strong>当前浏览器仅提供了旧版电脑机械音（Huihui/Yaoyao）。用<strong>手机打开</strong>，或在电脑上改用 <strong>Microsoft Edge 浏览器</strong>打开本站，系统会自动激活微软免费「<strong>晓晓 / 云希 Natural</strong>」神经网络真人音色，圆润连贯和真人几乎无差别！
        </div>
      ` : ''}
      <div style="max-height:230px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
        ${zhList.length ? zhList.map(v => `
          <button class="f-chip ${curSel === v.name ? 'active' : ''}" style="text-align:left;padding:9px 11px;display:flex;justify-content:space-between;align-items:center;gap:8px" data-action="vl-pick-zh-voice" data-voice="${esc(v.name)}">
            <span style="font-size:12.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(v.name)}</span>
            <span style="font-size:10.5px;opacity:0.75;flex-shrink:0">${v.score >= 180 ? '⭐ 神经真人' : v.score >= 120 ? '✨ 顺滑' : '标准'} · 试听</span>
          </button>
        `).join('') : `<div style="font-size:12.5px;color:#64748B;padding:8px">当前设备暂未列出可选中文音色，将使用系统默认普通话语音。</div>`}
      </div>
      <button class="d-btn d-btn-green d-btn-sm" style="width:100%" data-action="close-modal">完成并返回视频课 ✓</button>
    </div></div>`;
  }
  if (type === 'v16_legal') {
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:430px;text-align:left">
      <h3 style="margin:0 0 8px;font-size:18px">${esc(payload?.title || '服务条款与隐私政策')}</h3>
      <p style="font-size:13px;color:#475569;line-height:1.65;margin:0 0 12px">${esc(payload?.body || 'Arara 默认以静默游客方式将你的学习进度保存在本地浏览器 IndexedDB 中。仅当你主动绑定 Google 账号时，才会通过加密通道将学习记录、连胜天数、错题本与宝石同步至你的个人云端账号，绝不向第三方出售个人数据。')}</p>
      <button class="d-btn d-btn-green d-btn-sm" style="width:100%" data-action="close-modal">我知道了</button>
    </div></div>`;
  }
  if (type === 'v15_game_guide' && payload) {
    const g = payload;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:440px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
        <img src="${g.ava}" alt="${esc(g.name)}" width="64" height="64" style="width:64px;height:64px;object-fit:contain;border-radius:14px;background:#FFFBEB;padding:4px"/>
        <div style="text-align:left">
          <strong style="font-size:18px;color:#0F172A;display:block">${g.ico} ${esc(g.name)}</strong>
          <span style="font-size:12px;color:#64748B;font-weight:700">${esc(g.desc)}</span>
        </div>
      </div>
      <div style="background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:14px;padding:11px 13px;text-align:left;margin-bottom:12px;font-size:12.5px;color:#334155;font-weight:700;line-height:1.6">
        <div>🎯 <strong>玩法亮点：</strong>${g.tags.map(t => t.t).join(' · ')}</div>
        <div>⭐ <strong>三阶目标：</strong>${g.tiers.join(' → ')}</div>
        ${g.best !== undefined ? `<div>🏆 <strong>当前最高纪录：</strong>${g.best} 分</div>` : ''}
        <div>🔊 <strong>通关秘诀：</strong>点击任意外语单词都可直接听地道发音；答错会自动弹出 4 维复盘并归档进「回炉」诊所！</div>
      </div>
      <div class="v13-card-actions">
        <button class="v15-orange-btn" data-action="${g.act}" ${g.val ? `data-mode="${g.val}"` : ''}>${esc(g.cta)}</button>
        <button class="v13-story-btn" data-action="close-modal">关闭</button>
      </div>
    </div></div>`;
  }
  if (type === 'add_course') {
    const grandTotal = (state.allSentences.length + getMatrixTotalCount()) + (ALL_COURSE_IDS.length - 1) * POLYGLOT_TOTAL_PER_LANG;
    const cards = COURSE_NAV_LIST.map(o => {
      const info = getCourseInfo(o.id);
      const isAct = state.activeCourse === o.id;
      const cntStr = info.totalCount.toLocaleString();
      return `<button class="w-card course-hub-card ${isAct ? 'active' : ''}" style="background:${info.pastel.bg};border:1.5px solid ${isAct ? info.pastel.node : info.pastel.bd};color:${info.pastel.ink}" data-action="switch-course" data-lang="${o.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:900">${FLAGS_SVG[o.id] || ''} ${o.full}</span>
          <span class="c-tag" style="background:${isAct ? info.pastel.node : 'rgba(255,255,255,0.85)'};color:${isAct ? '#FFFFFF' : info.pastel.ink}">${isAct ? '当前' : '切换'}</span>
        </div>
        <div style="font-size:11.5px;font-weight:800;opacity:0.9">${cntStr} 句 · ${info.sceneCount} 细场景</div>
        <div style="font-size:10.5px;font-weight:700;opacity:0.75;margin-top:2px">词典 ${info.dict.length} · 通话 ${info.calls.length}${o.id === 'pt-BR' ? ' · 入籍专区' : ` · ${info.lessonCount} 微课`}</div>
      </button>`;
    }).join('');
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:520px">
      <h3 style="margin:0 0 4px;font-size:19px">🌐 Arara 11 门语言课程中心</h3>
      <p style="font-size:12px;color:var(--ink-500);font-weight:700;margin:0 0 11px">总句库容量 <strong>${grandTotal.toLocaleString()} 句</strong>！切换后学习路径、通话、小游戏、回炉、词典与原生发音整站同步切换。</p>
      <div class="course-hub-grid">${cards}</div>
      <button class="d-btn d-btn-ghost" style="margin-top:12px" data-action="close-modal">关闭</button>
    </div></div>`;
  }
  if (type === 'chest_reveal') {
    return renderV9ChestModal(payload);
  }
  if (type === 'gacha_reveal') {
    const { card, rarityMeta, isNew, bonusGems, bonusShards } = payload;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="text-align:center">
      <span class="c-tag" style="background:${rarityMeta.color};color:#fff">${rarityMeta.label} · ${isNew ? '新收集!' : '重复转词魂'}</span>
      <div style="margin:8px 0;display:flex;justify-content:center">${card.id === 'c_toucan' ? `<img src="./assets/avatars/parrot_party.png" alt="Arara" width="94" height="94" style="object-fit:contain"/>` : `<span style="font-size:66px">${card.icon}</span>`}</div>
      <h2 style="margin:0 0 4px">${esc(card.name)}</h2>
      <div style="color:var(--duo-blue-dark);font-weight:900;margin-bottom:6px">${esc(card.pt)}</div>
      <p style="font-size:13px;color:var(--ink-500);font-weight:700">${esc(card.desc)}</p>
      <div style="font-weight:900;margin:10px 0 14px">💎 +${bonusGems} ${bonusShards ? `· ✨ +${bonusShards} 词魂` : ''}</div>
      <button class="d-btn d-btn-green" data-action="close-modal">收入图鉴</button>
    </div></div>`;
  }
  if (type === 'install_pwa') {
    const ios = isIosDevice();
    const url = location.href.split('#')[0];
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card">
      <div style="text-align:center;margin-bottom:12px">
        <img src="./assets/icon-192.png" alt="Arara" style="width:74px;height:74px;border-radius:18px;border:2.5px solid #F5B82E;box-shadow:0 6px 14px rgba(58,36,23,0.22)"/>
        <h3 style="margin:8px 0 3px;font-size:19px">📲 把「Arara」装到桌面</h3>
        <div style="font-size:12px;font-weight:700;color:var(--ink-500)">装好后像原生 App 一样全屏打开、离线可用！</div>
      </div>
      ${ios ? `
        <div style="font-size:12px;font-weight:900;color:#9A3412;margin-bottom:7px">🍎 iPhone / iPad（Safari 3 步上桌面）：</div>
        <div class="install-step"><span class="install-num">1</span><div><strong>用 Safari 打开本网址</strong><div style="font-size:12px;color:var(--ink-500)">若当前在微信/其他 App 内，先点下方「复制网址」到 Safari 粘贴打开。</div></div></div>
        <div class="install-step"><span class="install-num">2</span><div><strong>点底部「分享 ⬆️」图标</strong><div style="font-size:12px;color:var(--ink-500)">就是底部工具栏中间那个方框向上箭头。</div></div></div>
        <div class="install-step"><span class="install-num">3</span><div><strong>下滑点「添加到主屏幕 ➕」→「添加」</strong><div style="font-size:12px;color:var(--ink-500)">桌面立即出现 Arara 金刚鹦鹉高清图标，点开即为独立全屏 App！</div></div></div>
      ` : `
        <div style="font-size:12px;font-weight:900;color:#9A3412;margin-bottom:7px">💻 电脑端 Chrome / Edge 一键安装：</div>
        <div class="install-step"><span class="install-num">1</span><div><strong>看浏览器地址栏最右侧</strong><div style="font-size:12px;color:var(--ink-500)">找到电脑带小箭头的「安装 Arara」图标（或右上角菜单 →「保存并分享 / 应用」→「安装此站点作为应用」）。</div></div></div>
        <div class="install-step"><span class="install-num">2</span><div><strong>点击「安装」</strong><div style="font-size:12px;color:var(--ink-500)">桌面和任务栏会自动生成独立图标，下次一键启动！</div></div></div>
        <div style="font-size:11.5px;color:var(--ink-500);background:#FFF6E6;padding:8px 10px;border-radius:11px;margin-bottom:10px">🍎 <b>如果是 iPhone / iPad</b>：请在 Safari 打开网址 → 点底部「分享 ⬆️」→「添加到主屏幕」。</div>
      `}
      <button class="d-btn d-btn-gold" style="margin-bottom:8px" data-action="cit-copy" data-text="${esc(url)}">📋 复制当前网址</button>
      <button class="d-btn d-btn-ghost" data-action="close-modal">我知道了</button>
    </div></div>`;
  }
  if (type === 'backup') {
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card">
      <h3 style="margin:0 0 8px">📦 JSON 备份与恢复</h3>
      <p style="font-size:12.5px;color:var(--ink-500);font-weight:700;margin:0 0 12px">兼容 v1 / v2 / v3 全部进度与星级收藏。</p>
      <button class="d-btn d-btn-green" style="margin-bottom:9px" data-action="download-backup">⬇️ 导出备份文件 (.json)</button>
      <label class="d-btn d-btn-blue" style="margin-bottom:9px;cursor:pointer">⬆️ 导入备份文件<input type="file" id="imp-file" accept=".json" style="display:none"/></label>
      <button class="d-btn d-btn-ghost" data-action="close-modal">关闭</button>
    </div></div>`;
  }
  return '';
}

function bindEvents() {
  const bs = document.getElementById('bank-search');
  if (bs) {
    bs.oninput = (e) => {
      const pos = e.target.selectionStart;
      state.bankQuery = e.target.value;
      state.bankWordFocus = null;
      render();
      const el = document.getElementById('bank-search');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
  }
  const cs = document.getElementById('call-search');
  if (cs) {
    cs.oninput = (e) => {
      const pos = e.target.selectionStart;
      state.callSearchQuery = e.target.value;
      state.callVisibleLimit = 24;
      render();
      const el = document.getElementById('call-search');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
  }
  const gs = document.getElementById('games-search');
  if (gs) {
    gs.oninput = (e) => {
      const pos = e.target.selectionStart;
      state.v9GameSearch = e.target.value;
      render();
      const el = document.getElementById('games-search');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
  }
  const fs = document.getElementById('furnace-search');
  if (fs) {
    fs.oninput = (e) => {
      const pos = e.target.selectionStart;
      state.v9FurnaceSearch = e.target.value;
      render();
      const el = document.getElementById('furnace-search');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
  }
  const vs = document.getElementById('voice-select');
  if (vs) {
    vs.onchange = async (e) => {
      state.profile.preferred_voice = e.target.value;
      setManualVoice(e.target.value);
      await db.saveProfile(state.profile);
      toast(e.target.value ? `已切换音色：${e.target.value}` : '已恢复自动优选');
      playTextOrSentence({ text: 'Oi, tudo bem com você? Vamos praticar!', rate: 1.0 });
    };
  }
  const imp = document.getElementById('imp-file');
  if (imp) {
    imp.onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try { const info = await db.importBackup(await f.text()); await reloadDb(); state.modalDialog = null; render(); toast(`恢复 ${info.sentences} 句 / ${info.vocab} 词`); }
      catch (err) { toast(err.message); }
    };
  }
  appEl.querySelectorAll('[data-action]').forEach(el => {
    el.onclick = async (e) => {
      const act = el.dataset.action;
      if (act === 'close-modal-bg' && e.target !== el) return;
      await handleAction(act, el.dataset);
    };
  });
}

async function handleAction(act, ds) {
  if (act && act.startsWith('auth-')) {
    if (act === 'auth-open-login') {
      state.modalDialog = null;
      state.authLoading = false;
      state.authOverlay = { reason: ds.reason || 'manual' };
      playSfx('tap', state.profile.sound_fx);
      render();
      return;
    }
    if (act === 'auth-close') {
      state.authOverlay = null;
      state.authLoading = false;
      playSfx('tap', state.profile.sound_fx);
      render();
      return;
    }
    if (act === 'auth-guest') {
      state.authLoading = true;
      render();
      const gRes = await signInAsAnonymousGuest();
      state.authLoading = false;
      if (gRes?.authState) state.authState = gRes.authState;
      state.authOverlay = null;
      playSfx('tap', state.profile.sound_fx);
      toast(gRes?.localOnly ? '🎉 已进入游客模式，本地自动保存进度！' : '🎉 已创建云端匿名游客账号，进度自动同步！');
      if (!gRes?.localOnly) {
        scheduleCloudSync(state.authState, () => ({ activeCourse: state.activeCourse, profile: state.profile, items: state.items }), (ts) => { state.authState.lastSyncedAt = ts; });
      }
      render();
      return;
    }
    if (act === 'auth-nudge-skip') {
      state.profile.auth_nudge_shown = true;
      await db.saveProfile(state.profile);
      state.modalDialog = null;
      playSfx('tap', state.profile.sound_fx);
      toast('随时可在「我的」页面顶部绑定 Google 账号哦');
      render();
      return;
    }
    if (act === 'auth-google') {
      state.authLoading = true;
      render();
      const preferLink = Boolean(state.authState?.hasSupabaseSession && state.authState?.isAnonymous);
      const res = await bindOrSignInWithGoogle({ preferLink });
      state.authLoading = false;
      if (res.needsSetup) {
        state.modalDialog = { type: 'v16_auth_setup' };
        render();
        return;
      }
      if (res.identityConflict) {
        state.modalDialog = { type: 'v16_identity_conflict' };
        render();
        return;
      }
      if (!res.ok) {
        toast(res.error || 'Google 登录启动失败，请确认已在 Supabase 填入 Google Client ID');
        render();
        return;
      }
      toast(res.method === 'linkIdentity' ? '🔗 正在无感绑定 Google 账号（保留原游客进度）…' : '🔗 正在跳转 Google 账号登录…');
      if (res.url && !res.url.startsWith('javascript:')) {
        window.location.assign(res.url);
      }
      return;
    }
    if (act === 'auth-switch-google') {
      state.modalDialog = null;
      state.authLoading = true;
      render();
      const res = await signInWithGoogleOAuth();
      state.authLoading = false;
      if (!res.ok) {
        toast(res.error || 'Google 登录启动失败，请稍后重试');
        render();
        return;
      }
      if (res.url && !res.url.startsWith('javascript:')) window.location.assign(res.url);
      return;
    }
    if (act === 'auth-save-config') {
      const urlEl = document.getElementById('v16-sb-url');
      const keyEl = document.getElementById('v16-sb-key');
      const supabaseUrl = urlEl?.value?.trim() || '';
      const supabaseAnonKey = keyEl?.value?.trim() || '';
      if (!/^https:\/\/.+\.supabase\.co$/i.test(supabaseUrl) || supabaseAnonKey.length < 20) {
        toast('请填写有效的 Supabase Project URL (https://xxx.supabase.co) 与 Anon Key');
        return;
      }
      saveAuthConfig({ supabaseUrl, supabaseAnonKey });
      state.modalDialog = null;
      state.authState = await initSilentAuth({
        onAuthChange: (next) => { state.authState = next; render(); }
      });
      toast('✅ Supabase 配置已保存！现在点击「使用 Google 账号登录」即可一键绑定');
      render();
      return;
    }
    if (act === 'auth-sync-now') {
      const r = await pushCloudProgressNow(
        state.authState,
        { profile: state.profile, items: state.items },
        (ts) => { state.authState.lastSyncedAt = ts; }
      );
      if (r.ok) toast('☁️ 进度、连胜、错题本与宝石已同步到云端！');
      else toast(r.error || '当前处于本地游客模式，绑定 Google 后自动云同步');
      render();
      return;
    }
    if (act === 'auth-signout') {
      state.authState = await signOutToGuest();
      toast('已退出 Google 账号，已切换回本地静默游客');
      render();
      return;
    }
    if (act === 'auth-other-tip') {
      toast('现阶段优先开放「游客 + Google」一键极速登录；未来上架 App Store 时将同步开启 Apple 与邮箱登录');
      return;
    }
    if (act === 'auth-terms' || act === 'auth-privacy') {
      state.modalDialog = {
        type: 'v16_legal',
        payload: {
          title: act === 'auth-terms' ? '《Arara 服务条款》' : '《Arara 隐私政策》',
          body: act === 'auth-terms'
            ? 'Arara 为多语言学习互动工具。你可免费以静默游客身份直接使用全部核心课程，也可自愿绑定 Google 账号以开启跨设备云同步。'
            : '游客模式下所有学习进度仅存储于你的本机浏览器 IndexedDB；当你主动点击「使用 Google 账号登录」并通过 linkIdentity 完成绑定后，仅同步你的学习进度、连胜天数、错题本与钻石，绝不收集无关隐私。'
        }
      };
      render();
      return;
    }
  }
  if (act && act.startsWith('v8-')) { await handleV8Action(act, ds); return; }
  if (act && act.startsWith('vl-')) {
    const waitMs = (ms) => new Promise(r => setTimeout(r, ms));
    const canVlMic = () => (getGroqConfig().enabled && canUseMediaRecorder()) || hasSpeechRecognition();

    // 极速无重绘 UI 同步（仅切 class 与文字，0 DOM 销毁、0 图片重载、<0.2ms）
    const syncVlSpeakingUi = (vl) => {
      const root = appEl.querySelector('.vl-backdrop');
      if (!root || !vl) return;
      const stage = root.querySelector('.vl-stage');
      const wrap = root.querySelector('.vl-char-wrap');
      const pill = root.querySelector('.vl-live-pill');
      const eq = root.querySelector('.vl-speak-eq');
      const wave = root.querySelector('.vl-live-wave');
      if (stage) {
        stage.classList.toggle('speaking', Boolean(vl.isSpeaking));
        stage.classList.toggle('listening', Boolean(vl.isListening));
      }
      if (wrap) {
        wrap.classList.toggle('talking', Boolean(vl.isSpeaking));
        wrap.classList.toggle('listening', !vl.isSpeaking && Boolean(vl.isListening));
        wrap.classList.toggle('idle', !vl.isSpeaking && !vl.isListening);
      }
      if (pill) {
        const showPill = Boolean(vl.isSpeaking || vl.isListening);
        pill.style.display = showPill ? '' : 'none';
        pill.classList.toggle('listening', Boolean(vl.isListening));
        if (showPill) pill.textContent = `● ${vl.isListening ? '正在认真听你说…' : (vl.speakLabel || '示范中')}`;
      }
      if (eq) eq.style.display = vl.isSpeaking ? '' : 'none';
      if (wave) {
        wave.style.display = (vl.isSpeaking || vl.isListening) ? '' : 'none';
        wave.classList.toggle('listening', Boolean(vl.isListening));
      }
      videoLiveMotion.setMode({ speaking: Boolean(vl.isSpeaking), listening: Boolean(vl.isListening) });
    };

    // 仅局部替换视频弹窗自身，不重绘背后 1,095 天地图与顶栏，顺滑 10 倍！
    const renderVlOnly = () => {
      const vl = state.activeVideoLesson;
      if (!vl) { videoLiveMotion.unmount(); render(); return; }
      const existing = appEl.querySelector('.vl-backdrop');
      if (!existing) { render(); return; }
      const tmp = document.createElement('div');
      tmp.innerHTML = renderVideoLessonOverlay(vl, canVlMic()).trim();
      const fresh = tmp.firstElementChild;
      if (!fresh) { render(); return; }
      existing.replaceWith(fresh);
      fresh.querySelectorAll('[data-action]').forEach(el => {
        el.onclick = async () => { await handleAction(el.dataset.action, el.dataset); };
      });
      hydrateProgressBars(fresh);
      syncVideoLiveRig(fresh);
    };

    // 可随时打断的串行双语语音播放引擎（纯轻量状态同步，绝不触发全页重绘）
    const runVlAudioSequence = async (vl, steps, onFinish) => {
      if (!vl) return;
      stopPlayback();
      clearTimeout(state.vlAutoTimerId);
      const mySeq = ++vl.audioSeqId;
      vl.isSpeaking = true;
      syncVlSpeakingUi(vl);
      for (const st of steps) {
        if (state.activeVideoLesson !== vl || vl.audioSeqId !== mySeq) return;
        if (st.pause) {
          await waitMs(st.pause);
          continue;
        }
        if (st.label) {
          vl.speakLabel = st.label;
          syncVlSpeakingUi(vl);
        }
        videoLiveMotion.startUtterance(st.text, st.rate || 1.0);
        const stepStart = performance.now();
        try {
          await playTextOrSentence({ text: st.text, rate: st.rate || 1.0, lang: st.lang || vl.lang });
        } catch (_) {}
        // 若设备静音或首次自动播报被系统瞬间拦断，仍保持自然口型与声浪节奏演完该句（点击任意操作立即打断）
        const elapsed = performance.now() - stepStart;
        if (elapsed < 180 && st.text && state.activeVideoLesson === vl && vl.audioSeqId === mySeq) {
          videoLiveMotion.startUtterance(st.text, st.rate || 1.0);
          const cjk = (st.text.match(/[\u3040-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g) || []).length;
          const words = Math.max(1, st.text.trim().split(/\s+/).length);
          const visDur = Math.min(2600, Math.max(1150, Math.max(words * 240, cjk * 145)));
          await waitMs(visDur);
        }
      }
      if (state.activeVideoLesson !== vl || vl.audioSeqId !== mySeq) return;
      vl.isSpeaking = false;
      vl.speakLabel = '';
      syncVlSpeakingUi(vl);
      if (onFinish) onFinish();
    };

    const speakVlPrompt = (turn) => {
      const vl = state.activeVideoLesson;
      if (!vl || !turn) return;
      const steps = [
        { text: turn.araraSpeak || turn.araraDisplay, rate: 0.96, lang: vl.lang, label: '外语原声发问…' }
      ];
      if (vl.zhCoachOn && turn.zhPromptCoach) {
        steps.push({ pause: 180 });
        steps.push({ text: turn.zhPromptCoach, rate: 0.95, lang: 'zh-CN', label: '中文语音提示…' });
        if (!turn.isClosing && turn.modelReply) {
          steps.push({ pause: 140 });
          steps.push({ text: turn.modelReply, rate: 0.86, lang: vl.lang, label: '慢速示范怎么说…' });
        }
      }
      runVlAudioSequence(vl, steps, () => {
        if (turn.isClosing) {
          state.vlAutoTimerId = setTimeout(() => {
            if (state.activeVideoLesson === vl && vl.stage === 'live') {
              vl.stage = 'feedback';
              playV9Sfx('perfect', { enabled: state.profile.sound_fx });
              renderVlOnly();
            }
          }, 1100);
        }
      });
    };

    const speakVlCoachEcho = (turn, isRepeatDrill = false) => {
      const vl = state.activeVideoLesson;
      if (!vl || !turn) return;
      const stdLine = turn.politeUpgrade || turn.modelReply || '';
      const steps = [];
      if (vl.zhCoachOn) {
        const zhTxt = isRepeatDrill
          ? '好的，不着急，再听我慢速和常速各示范一遍，跟着一起念'
          : (turn.zhEchoCoach || '说得真不错呀，听我再标准示范两遍，跟着巩固一下');
        steps.push({ text: zhTxt, rate: 0.95, lang: 'zh-CN', label: '中文教练点评…' });
        steps.push({ pause: 160 });
      }
      if (stdLine) {
        steps.push({ text: stdLine, rate: 0.85, lang: vl.lang, label: '第 1 遍 · 清晰慢速…' });
        steps.push({ pause: 260 });
        steps.push({ text: stdLine, rate: 1.0, lang: vl.lang, label: '第 2 遍 · 自然语速…' });
      }
      runVlAudioSequence(vl, steps);
    };

    // 用户说完/跟读后，先进入「标准示范 & 巩固跟读」阶段（coach_echo），再切下一轮
    const enterVlCoachEcho = async (spokenText, shouldSpeakUser = false) => {
      const vl = state.activeVideoLesson;
      if (!vl || vl.stage !== 'live') return;
      const curTurn = vl.script.turns[vl.turnIdx];
      if (!curTurn || curTurn.isClosing) return;
      vl.audioSeqId++;
      stopPlayback();
      vl.isListening = false;
      vl.showQuickPanel = false;
      vl.liveDraft = '';
      vl.lastUserReply = spokenText;
      vl.drillCount = 1;
      vl.history.push({ who: 'user', text: spokenText, speakText: spokenText });
      playV9Sfx('perfect', { enabled: state.profile.sound_fx });
      haptic(18);
      if (shouldSpeakUser) {
        try { await playTextOrSentence({ text: spokenText, rate: state.currentRate || 1.0, lang: vl.lang }); } catch (_) {}
      }
      if (state.activeVideoLesson !== vl) return;
      const stdLine = curTurn.politeUpgrade || curTurn.modelReply;
      if (stdLine && stdLine !== spokenText) {
        vl.history.push({
          who: 'arara',
          text: `👏 ${stdLine}`,
          speakText: stdLine,
          coachNote: curTurn.politeZh || '更地道的标准示范说法'
        });
      }
      vl.phase = 'coach_echo';
      renderVlOnly();
      videoLiveMotion.triggerPraise();
      setTimeout(() => speakVlCoachEcho(curTurn, false), 140);
    };

    const advanceToNextVlTurn = () => {
      const vl = state.activeVideoLesson;
      if (!vl || vl.stage !== 'live') return;
      vl.audioSeqId++;
      stopPlayback(); stopRecognition(); clearTimeout(state.vlAutoTimerId);
      const nextIdx = vl.turnIdx + 1;
      const nextTurn = vl.script.turns[nextIdx];
      if (!nextTurn) {
        vl.stage = 'feedback';
        playV9Sfx('perfect', { enabled: state.profile.sound_fx });
        renderVlOnly();
        return;
      }
      vl.turnIdx = nextIdx;
      vl.phase = 'prompt';
      vl.showQuickPanel = false;
      vl.isListening = false;
      vl.liveDraft = '';
      vl.drillCount = 1;
      vl.history.push({ who: 'arara', text: nextTurn.araraDisplay, speakText: nextTurn.araraSpeak, zh: nextTurn.araraZh });
      playSfx('tap', state.profile.sound_fx);
      renderVlOnly();
      setTimeout(() => speakVlPrompt(nextTurn), 160);
    };

    if (act === 'vl-start') {
      stopPlayback(); stopRecognition(); clearTimeout(state.vlAutoTimerId);
      state.modalDialog = null;
      const course = getCourseInfo();
      const mIdx = ds.month !== undefined ? Number(ds.month) : (state.v11MonthIdx || 0);
      const mObj = V11_THREE_YEAR_MONTHS[mIdx] || V11_THREE_YEAR_MONTHS[0];
      const wkIdx = Number(ds.week) || 0;
      const scIdx = ds.scidx !== undefined ? Number(ds.scidx) : (mObj.scenes[wkIdx % mObj.scenes.length] || 0);
      const sc = POLYGLOT_SCENES[scIdx] || POLYGLOT_SCENES[0];
      const startDay = Number(ds.startday) || (mObj.startDay + wkIdx * 5);
      const endDay = Number(ds.endday) || (startDay + 4);
      const weekSents = [];
      const seen = new Set();
      for (let dNo = startDay; dNo <= endDay; dNo++) {
        for (const s of getDayLessonSentences(course.id, dNo, scIdx)) {
          if (s && s.pt_br && !seen.has(s.pt_br)) { seen.add(s.pt_br); weekSents.push(s); }
        }
      }
      const script = buildWeeklyVideoLesson({
        course, monthObj: mObj, wkIdx, scene: sc, daySentences: weekSents, startDay, endDay
      });
      const zhCoachPref = state.profile.video_zh_coach !== false;
      state.activeVideoLesson = createVideoLessonState(script, course.id, zhCoachPref);
      state.vlResetClockOnce = true;
      playSfx('tap', state.profile.sound_fx);
      haptic(14);
      render();
      const firstTurn = state.activeVideoLesson.script.turns[0];
      setTimeout(() => speakVlPrompt(firstTurn), 220);
      return;
    }
    if (act === 'vl-close') {
      if (state.activeVideoLesson) state.activeVideoLesson.audioSeqId++;
      stopPlayback(); stopRecognition(); clearTimeout(state.vlAutoTimerId);
      videoLiveMotion.unmount();
      state.activeVideoLesson = null;
      render();
      return;
    }
    if (act === 'vl-voice-modal') {
      stopPlayback();
      state.modalDialog = { type: 'v16_zh_voice' };
      playSfx('tap', state.profile.sound_fx);
      render();
      return;
    }
    if (act === 'vl-pick-zh-voice') {
      const vn = ds.voice || '';
      setManualZhVoice(vn);
      state.profile.preferred_zh_voice = vn;
      await db.saveProfile(state.profile);
      render();
      playTextOrSentence({ text: '你好呀，我是你的中文语音教练，接下来我会陪你一起轻松开口说外语哦', rate: 0.95, lang: 'zh-CN' });
      return;
    }
    if (act === 'vl-toggle-zh') {
      const vl = state.activeVideoLesson;
      if (!vl) return;
      vl.zhCoachOn = !vl.zhCoachOn;
      state.profile.video_zh_coach = vl.zhCoachOn;
      db.saveProfile(state.profile);
      playSfx('tap', state.profile.sound_fx);
      toast(vl.zhCoachOn ? '🔊 已开启中文语音引导与双遍示范' : '🔇 已切换纯外语沉浸模式');
      renderVlOnly();
      return;
    }
    if (act === 'vl-replay') {
      const vl = state.activeVideoLesson;
      const t = vl?.script.turns[vl.turnIdx];
      if (!t) return;
      if (vl.phase === 'coach_echo') speakVlCoachEcho(t, true);
      else speakVlPrompt(t);
      return;
    }
    if (act === 'vl-play-model') {
      const vl = state.activeVideoLesson;
      const t = vl?.script.turns[vl.turnIdx];
      const stdLine = t?.politeUpgrade || t?.modelReply;
      if (vl && stdLine) {
        runVlAudioSequence(vl, [
          { text: stdLine, rate: 0.85, lang: vl.lang, label: '慢速清晰示范…' },
          { pause: 240 },
          { text: stdLine, rate: 1.0, lang: vl.lang, label: '自然语速示范…' }
        ]);
      }
      return;
    }
    if (act === 'vl-drill-again') {
      const vl = state.activeVideoLesson;
      const t = vl?.script.turns[vl.turnIdx];
      if (!vl || !t) return;
      vl.drillCount = (vl.drillCount || 1) + 1;
      playSfx('correct', state.profile.sound_fx);
      haptic(12);
      const pill = appEl.querySelector('.vl-drill-pill');
      if (pill) pill.textContent = `🔁 已跟读 ${vl.drillCount} 遍`;
      speakVlCoachEcho(t, true);
      return;
    }
    if (act === 'vl-next-turn') {
      advanceToNextVlTurn();
      return;
    }
    if (act === 'vl-cc') {
      const vl = state.activeVideoLesson;
      if (!vl) return;
      const nextMap = { bilingual: 'orig', orig: 'off', off: 'bilingual' };
      vl.ccMode = nextMap[vl.ccMode] || 'bilingual';
      playSfx('tap', state.profile.sound_fx);
      renderVlOnly();
      return;
    }
    if (act === 'vl-quick-reply') {
      const vl = state.activeVideoLesson;
      const t = vl?.script.turns[vl.turnIdx];
      const qr = t?.quickReplies?.[Number(ds.idx)];
      if (qr) {
        stopRecognition();
        await enterVlCoachEcho(qr.text, true);
      }
      return;
    }
    if (act === 'vl-mic') {
      const vl = state.activeVideoLesson;
      if (!vl || vl.stage !== 'live' || vl.phase !== 'prompt') return;
      const curTurn = vl.script.turns[vl.turnIdx];
      if (!curTurn || curTurn.isClosing) return;
      vl.audioSeqId++;
      stopPlayback();
      vl.isSpeaking = false;
      vl.showQuickPanel = true;

      const gq = getGroqConfig();
      if (gq.enabled && canUseMediaRecorder()) {
        if (!vl.isListening) {
          const started = await startGroqRecording();
          if (!started.ok) { toast('已为你展开快捷开口句，点一下就能跟读！'); renderVlOnly(); return; }
          vl.isListening = true; renderVlOnly(); return;
        }
        vl.isListening = false; renderVlOnly();
        const clip = await stopGroqRecordingWithTail(450);
        if (clip) {
          const tr = await transcribeWithGroq({ blob: clip.blob, ext: clip.ext, bcp47Lang: vl.lang });
          if (tr.ok && tr.text) {
            await enterVlCoachEcho(tr.text, false);
            return;
          }
        }
        toast('没听清，可直接点击上方参考句开口哦'); renderVlOnly(); return;
      }

      if (!hasSpeechRecognition()) {
        playSfx('tap', state.profile.sound_fx);
        renderVlOnly();
        return;
      }
      if (vl.isListening) {
        stopRecognition();
        vl.isListening = false;
        renderVlOnly();
        return;
      }
      vl.isListening = true;
      renderVlOnly();
      const res = await listenForSpeech({ lang: vl.lang });
      if (state.activeVideoLesson !== vl) return;
      vl.isListening = false;
      if (res.transcript && res.transcript.trim()) {
        vl.liveDraft = res.transcript.trim();
        const ok = matchVideoSpokenReply(res.transcript, curTurn);
        if (ok || res.transcript.trim().length >= 2) {
          await enterVlCoachEcho(res.transcript.trim(), false);
          return;
        }
      }
      toast('可以直接点击上方引导句跟读，或再点一次重新说哦');
      renderVlOnly();
      return;
    }
    if (act === 'vl-to-feedback') {
      const vl = state.activeVideoLesson;
      if (!vl) return;
      vl.audioSeqId++;
      stopPlayback(); stopRecognition(); clearTimeout(state.vlAutoTimerId);
      vl.stage = 'feedback';
      playV9Sfx('perfect', { enabled: state.profile.sound_fx });
      renderVlOnly();
      return;
    }
    if (act === 'vl-pick-fb') {
      const vl = state.activeVideoLesson;
      if (!vl) return;
      vl.feedbackChoice = ds.val || 'just_right';
      playSfx('tap', state.profile.sound_fx);
      renderVlOnly();
      return;
    }
    if (act === 'vl-to-review') {
      const vl = state.activeVideoLesson;
      if (!vl) return;
      state.profile.video_call_diff = vl.feedbackChoice;
      db.saveProfile(state.profile);
      vl.stage = 'review';
      playSfx('tap', state.profile.sound_fx);
      renderVlOnly();
      return;
    }
    if (act === 'vl-speak-line') {
      const vl = state.activeVideoLesson;
      if (!vl) return;
      const txt = ds.text || '';
      if (txt) playTextOrSentence({ text: txt, rate: state.currentRate || 1.0, lang: vl.lang });
      return;
    }
    if (act === 'vl-finish') {
      const vl = state.activeVideoLesson;
      if (vl) vl.audioSeqId++;
      stopPlayback(); stopRecognition(); clearTimeout(state.vlAutoTimerId);
      const cid = vl?.courseId || state.activeCourse;
      const vidId = vl?.script?.id || 'vid_w1_cafe';
      state.profile.video_lessons_done = state.profile.video_lessons_done || {};
      state.profile.video_lessons_done[vidId] = true;
      state.profile.video_lessons_done[`${cid}_${vidId}`] = true;
      state.profile.xp = (state.profile.xp || 0) + 45;
      state.profile.gems = (state.profile.gems || 0) + 20;
      await db.saveProfile(state.profile);
      state.activeVideoLesson = null;
      playV9Sfx('level_up', { enabled: state.profile.sound_fx });
      burstConfetti();
      toast('🎉 6 轮实景视频课通关！+45 XP · +20 💎');
      scheduleCloudSync(state.authState, () => ({ profile: state.profile, items: state.items }), (ts) => { state.authState.lastSyncedAt = ts; });
      if (!state.authState?.isLinked && !state.profile.auth_nudge_shown) {
        state.profile.auth_nudge_shown = true;
        db.saveProfile(state.profile);
        state.modalDialog = { type: 'v16_first_win_nudge', payload: { rewardText: '🎉 完成首节实景视频课 +45 XP' } };
      }
      render();
      return;
    }
  }
  if (act && act.startsWith('v11-')) {
    if (act === 'v11-bubble-hint') {
      const lab = state.v8Lab;
      if (!lab || lab.mode !== 'cat_bubble' || lab.done) return;
      const r = lab.items[lab.idx];
      const nextTarget = r?.targets?.find(w => !(lab.popped || []).includes(w));
      if (!nextTarget) return;
      if ((state.profile.gems || 0) >= 10) {
        state.profile.gems -= 10;
        await db.saveProfile(state.profile);
      }
      lab.hintBubble = nextTarget;
      lab.wrongBubble = '';
      lab.bubbleMsg = `✨ 提示已点亮！快点击发光的「${nextTarget}」泡泡吧！`;
      playV9Sfx('flip', { enabled: state.profile.sound_fx });
      haptic(12);
      render(); return;
    }
    if (act === 'v11-switch-year') {
      const y = Number(ds.year) || 1;
      state.v11Year = y;
      const firstM = V11_THREE_YEAR_MONTHS.find(m => m.y === y);
      if (firstM) state.v11MonthIdx = firstM.idx;
      state.v11ExpandMonth = false;
      playSfx('tap', state.profile.sound_fx); haptic(10); render(); return;
    }
    if (act === 'v11-switch-month') {
      const mi = Math.max(0, Math.min(V11_THREE_YEAR_MONTHS.length - 1, Number(ds.month) || 0));
      state.v11MonthIdx = mi;
      state.v11Year = V11_THREE_YEAR_MONTHS[mi].y;
      state.v11ExpandMonth = false;
      playSfx('tap', state.profile.sound_fx); haptic(10); render(); return;
    }
    if (act === 'v11-toggle-expand') {
      state.v11ExpandMonth = !state.v11ExpandMonth;
      playSfx('tap', state.profile.sound_fx); render(); return;
    }
    if (act === 'v11-open-day') {
      const lang = ds.lang || state.activeCourse;
      const dayNo = Number(ds.day) || 1;
      const scIdx = Number(ds.scidx) || 0;
      const mIdx = Number(ds.month) || state.v11MonthIdx || 0;
      const mObj = V11_THREE_YEAR_MONTHS[mIdx] || V11_THREE_YEAR_MONTHS[0];
      const st = V9_TEN_STAGES[mObj.st] || V9_TEN_STAGES[0];
      const sc = POLYGLOT_SCENES[scIdx] || POLYGLOT_SCENES[0];
      const sentences = getDayLessonSentences(lang, dayNo, scIdx);
      const starsMap = {};
      for (const s of sentences) {
        if (state.metaMap.get(s.id)?.stage && state.metaMap.get(s.id).stage !== 'new') starsMap[s.id] = 1;
      }
      const key = ds.key || (lang === 'pt-BR' ? `D${dayNo}` : `${lang}_D${dayNo}`);
      const curStars = lang === 'pt-BR' ? (state.profile.node_stars?.[key] || 0) : (state.courseStars[lang]?.[key] || 0);
      playSfx('tap', state.profile.sound_fx);
      state.modalDialog = {
        type: 'v8_scene_preview',
        payload: {
          title: `Day ${dayNo} · ${sc.icon} ${sc.label}（${getCourseInfo(lang).shortLabel}）`,
          kicker: `第 ${mObj.y} 年 · 第 ${mObj.m} 月 · ${mObj.short}`,
          sentences,
          starsMap,
          curStars,
          courseLang: lang,
          launchAttrs: `data-action="v11-launch-day" data-lang="${esc(lang)}" data-day="${dayNo}" data-scidx="${scIdx}" data-key="${esc(key)}"`,
          theme: { bg: '#F4FEF7', bd: st.col, ink: '#0F172A', xp: st.xp }
        }
      };
      render(); return;
    }
    if (act === 'v11-launch-day') {
      state.modalDialog = null;
      const lang = ds.lang || state.activeCourse;
      const dayNo = Number(ds.day) || 1;
      const scIdx = Number(ds.scidx) || 0;
      const key = ds.key || (lang === 'pt-BR' ? `D${dayNo}` : `${lang}_D${dayNo}`);
      const prevStars = lang === 'pt-BR' ? (state.profile.node_stars?.[key] || 0) : (state.courseStars[lang]?.[key] || 0);
      const starPass = Math.max(1, Math.min(3, Number(ds.pass) || (prevStars < 3 ? prevStars + 1 : 3)));
      const rawSubset = getDayLessonSentences(lang, dayNo, scIdx);
      if (!rawSubset.length) { toast('课程加载中，请稍候'); render(); return; }

      // 3-Star Spiral Progression: Pass 1 = clear core, Pass 2 = natural contextual variation (v2), Pass 3 = fast blind + extension (v3)!
      const subset = rawSubset.map(s => {
        if (starPass === 2 && s.v2 && s.v2 !== s.pt_br) {
          return { ...s, pt_br: s.v2, zh: s.v2_zh || s.zh };
        }
        if (starPass === 3 && s.v3 && s.v3 !== s.pt_br) {
          return { ...s, pt_br: s.v3, zh: s.v3_zh || s.zh };
        }
        return s;
      });
      const passRate = starPass === 1 ? 0.88 : starPass === 2 ? 1.0 : 1.08;
      const modalOrder = starPass === 1
        ? ['read', 'listen', 'read', 'write', 'listen']
        : starPass === 2
        ? ['listen', 'write', 'read', 'write', 'speak']
        : ['listen', 'write', 'speak', 'listen', 'speak'];

      const distractPool = lang === 'pt-BR'
        ? (state.allSentences.length >= 20 ? state.allSentences : subset)
        : (getPolyglotPack(lang) ? getPolyglotBatch(getPolyglotPack(lang), 28, dayNo + starPass * 5) : subset);

      const queue = subset.map((s, idx) => {
        const distractors = distractPool.filter(x => x.id !== s.id && x.zh !== s.zh).sort(() => Math.random() - 0.5).slice(0, 3);
        const cleanRaw = String(s.pt_br || '').replace(/[?!.,;:()、。！？¡¿]/g, '').trim();
        let rawTokens = cleanRaw.split(/\s+/).filter(Boolean);
        if (rawTokens.length < 2 && cleanRaw.length >= 6) {
          const step = Math.max(2, Math.ceil(cleanRaw.length / 4));
          rawTokens = [];
          for (let k = 0; k < cleanRaw.length; k += step) rawTokens.push(cleanRaw.slice(k, k + step));
        }
        let modal = modalOrder[idx % modalOrder.length];
        if (modal === 'write' && rawTokens.length < 2) modal = 'listen';
        const options = [{ text: s.zh, correct: true }, ...distractors.map(d => ({ text: d.zh, correct: false }))].sort(() => Math.random() - 0.5);
        const wordBank = rawTokens.map((t, k) => ({ uid: `v11_${dayNo}_p${starPass}_${idx}_${k}`, text: t })).sort(() => Math.random() - 0.5);
        return { sentence: s, modal, rate: passRate, options, wordBank };
      });
      const vocabWarmup = (lang === 'pt-BR' && starPass === 1) ? pickLessonVocab(queue.map(q => q.sentence), 10) : [];
      state.session = {
        mode: 'slice', courseLang: lang, nodeKey: key, starPass, dayMeta: { lang, dayNo, scIdx },
        queue, vocabWarmup, stage: vocabWarmup.length ? 'vocab_warmup' : 'practice',
        index: 0, combo: 0, maxCombo: 0, xpEarned: 0, correctCount: 0,
        startedAt: Date.now(), qStartedAt: Date.now(),
        selectedOpt: null, placedTokens: [], typingMode: false, typedText: '',
        isRecording: false, spokenTranscript: '', pronResult: null, feedback: null, done: false, lastWordDiff: null
      };
      render();
      if (state.session.stage === 'practice' && (state.session.queue[0]?.modal === 'listen' || state.session.queue[0]?.modal === 'speak')) {
        setTimeout(() => triggerWavePlay(state.session.queue[0].sentence, state.session.queue[0].rate || passRate), 220);
      }
      return;
    }
    if (act === 'v11-claim-week-chest') {
      const lang = ds.lang || state.activeCourse;
      const ck = ds.key;
      const done = Number(ds.done) || 0;
      const isBr = lang === 'pt-BR';
      const targetMap = isBr ? (state.profile.unit_chests = state.profile.unit_chests || {}) : (state.courseChests[lang] = state.courseChests[lang] || {});
      if (targetMap[ck]) { toast('本周宝箱已经领过啦！'); return; }
      if (done < 2) { playSfx('soft_retry', state.profile.sound_fx); toast(`🔒 再完成 ${2 - done} 节本周微课即可解锁宝箱！`); return; }
      targetMap[ck] = true;
      state.profile.gems = (state.profile.gems || 0) + 50;
      state.profile.xp = (state.profile.xp || 0) + 25;
      state.profile.today_xp = (state.profile.today_xp || 0) + 25;
      state.items.soul_shards = (state.items.soul_shards || 0) + 15;
      await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items), saveActiveCourseState()]);
      playV9Sfx('chest_open', { enabled: state.profile.sound_fx });
      burstConfetti(34);
      floatBadge('+50 💎 本周宝箱大开！', 'gold');
      state.modalDialog = { type: 'chest_reveal', payload: { unitNo: ds.week || '?', gems: 50, shards: 15, xp: 25 } };
      scheduleCloudSync(state.authState, () => ({ profile: state.profile, items: state.items }), (ts) => { state.authState.lastSyncedAt = ts; });
      if (!state.authState?.isLinked && !state.profile.auth_nudge_shown) {
        state.profile.auth_nudge_shown = true;
        db.saveProfile(state.profile);
        setTimeout(() => {
          if (!state.authState?.isLinked && !state.authOverlay) {
            state.modalDialog = { type: 'v16_first_win_nudge', payload: { rewardText: '🎁 已领取首个 +50 💎 宝箱奖励' } };
            render();
          }
        }, 2600);
      }
      render(); return;
    }
  }
  if (act && act.startsWith('v15-')) {
    if (act === 'v15-random-game') {
      const all = getAllV15Games(state.profile);
      const pick = all[Math.floor(Math.random() * all.length)];
      if (pick) {
        state.modalDialog = null;
        playV9Sfx('pop', { enabled: state.profile.sound_fx });
        if (pick.act === 'v8-start-lab' && pick.val) { startV8Lab(pick.val); }
        else if (pick.act === 'start-match') { startMatchGame(); }
        else if (pick.act === 'start-bubble') { startBubbleGame(); }
        else if (pick.act === 'start-flash') { startFlashGame(); }
        else if (pick.act === 'start-cloze') { startClozeGame(); }
      }
      return;
    }
    if (act === 'v15-game-guide') {
      const g = getAllV15Games(state.profile).find(x => x.id === ds.gid);
      if (g) {
        playSfx('tap', state.profile.sound_fx);
        state.modalDialog = { type: 'v15_game_guide', payload: g };
        render();
      }
      return;
    }
    if (act === 'v15-furnace-quick') {
      const cId = state.activeCourse || 'pt-BR';
      const langErrs = state.wrongLog.filter(x => (x.lang || 'pt-BR') === cId);
      if (langErrs.length) {
        const first = langErrs[0];
        state.modalDialog = null;
        startV8Lab('rhythm', null);
        if (state.v8Lab) {
          state.v8Lab.items = [{ pt_br: first.pt_br, zh: first.zh }];
          state.v8Lab.total = 1;
          render();
        }
      } else if (cId === 'pt-BR' && state.allSentences.some(s => state.metaMap.get(s.id)?.in_furnace)) {
        state.modalDialog = null;
        startSession({ mode: 'furnace', size: 5 });
      } else {
        const df = getCourseDictFurnace();
        if (df.length) {
          toast(`📖 即将跳到生词「${df[0].word}」例句巩固！`);
          state.modalDialog = null;
          state.activeTab = 'bank';
          state.bankQuery = df[0].word;
          render();
        } else {
          toast('✨ 诊所很健康，暂无待复习错题！去做一节微课或挑战小游戏吧～');
        }
      }
      return;
    }
  }
  if (act && act.startsWith('v9-')) {
    if (act === 'v9-switch-stage') {
      state.v9StageIdx = Math.max(0, Math.min(V9_TEN_STAGES.length - 1, Number(ds.stage) || 0));
      playSfx('tap', state.profile.sound_fx); haptic(10); render(); return;
    }
    if (act === 'v9-jump-stage') {
      const sIdx = Math.max(0, Math.min(V9_TEN_STAGES.length - 1, Number(ds.stage) || 0));
      state.v9StageIdx = sIdx;
      const hitMonth = V11_THREE_YEAR_MONTHS.find(m => m.st === sIdx) || V11_THREE_YEAR_MONTHS[0];
      state.v11Year = hitMonth.y;
      state.v11MonthIdx = hitMonth.idx;
      state.v11ExpandMonth = false;
      state.activeTab = 'learn';
      playV9Sfx('pop', { enabled: state.profile.sound_fx });
      floatBadge(`🦜 已切换至 第${hitMonth.y}年 M${hitMonth.m} ${hitMonth.short}！`, 'gold');
      render(); window.scrollTo({ top: 0 }); return;
    }
    if (act === 'v9-pet-arara') {
      playV9Sfx('pop', { enabled: state.profile.sound_fx });
      haptic(14);
      const cheer = ds.cheer || 'Bora lá! 今天也要元气满满！';
      floatBadge('❤️ ✨ ' + cheer.split('!')[0] + '!', 'gold');
      toast('🦜 Arara：' + cheer, 2400);
      document.querySelectorAll('.v9-map-mascot img, .v9-avatar-circle img').forEach(img => {
        img.classList.remove('v9-jump-pop');
        void img.offsetWidth;
        img.classList.add('v9-jump-pop');
      });
      const lang = ds.lang || state.activeCourse || 'pt-BR';
      const spokenCheer = lang === 'pt-BR' ? 'Bora lá! Você consegue!'
        : lang === 'ja-JP' ? 'がんばって！'
        : lang === 'ko-KR' ? '파이팅!'
        : lang === 'es-ES' ? '¡Vamos allá!'
        : lang === 'fr-FR' ? 'Allez, on y va!'
        : lang === 'de-DE' ? 'Los geht es!'
        : lang === 'it-IT' ? 'Andiamo!'
        : lang === 'th-TH' ? 'สู้ๆ นะ!'
        : lang === 'ms-MY' ? 'Jom mula!'
        : 'Let us go!';
      playTextOrSentence({ text: spokenCheer, rate: 1.0, lang });
      return;
    }
    if (act === 'v9-game-group') {
      state.v9GameGroup = ds.val || 'hot';
      state.v9GameSearch = '';
      playSfx('tap', state.profile.sound_fx); haptic(10); render(); return;
    }
    if (act === 'v9-furnace-sub') {
      state.v9FurnaceSub = ds.val || 'all';
      state.errFilterScene = 'all';
      playSfx('tap', state.profile.sound_fx); haptic(10); render(); return;
    }
    if (act === 'v9-open-node') {
      const lang = ds.lang || state.activeCourse;
      const st = V9_TEN_STAGES[Number(ds.stage) || 0] || V9_TEN_STAGES[0];
      const scIdx = Number(ds.scidx) || 0;
      const sc = POLYGLOT_SCENES[scIdx] || POLYGLOT_SCENES[0];
      let sentences = [];
      let launchAttrs = '';
      if (lang === 'pt-BR') {
        const start = Number(ds.start) || 0;
        sentences = state.allSentences.slice(start, start + 5);
        launchAttrs = `data-action="v9-launch-node" data-lang="pt-BR" data-start="${start}" data-key="${esc(ds.key || '')}"`;
      } else {
        const pack = getPolyglotPack(lang);
        const tier = ds.tier || st.tier;
        const lesson = Number(ds.lesson) || 0;
        sentences = pack ? getPolyglotLessonSlice(pack, tier, lesson, 5) : [];
        launchAttrs = `data-action="v9-launch-node" data-lang="${esc(lang)}" data-tier="${esc(tier)}" data-lesson="${lesson}" data-key="${esc(ds.key || '')}"`;
      }
      const starsMap = {};
      for (const s of sentences) {
        if (state.metaMap.get(s.id)?.stage && state.metaMap.get(s.id).stage !== 'new') starsMap[s.id] = 1;
      }
      playSfx('tap', state.profile.sound_fx);
      state.modalDialog = {
        type: 'v8_scene_preview',
        payload: {
          title: `${sc.icon} ${sc.label}（${getCourseInfo(lang).shortLabel}）`,
          kicker: `第 ${st.n} 阶段 · ${st.sub}`,
          sentences,
          starsMap,
          courseLang: lang,
          launchAttrs,
          theme: { bg: '#F4FEF7', bd: st.col, ink: '#0F172A', xp: st.xp }
        }
      };
      render(); return;
    }
    if (act === 'v9-launch-node') {
      state.modalDialog = null;
      const lang = ds.lang || state.activeCourse;
      if (lang === 'pt-BR') {
        const start = Number(ds.start) || 0;
        const subset = state.allSentences.slice(start, start + 5);
        if (!subset.length) { toast('句库加载中'); render(); return; }
        const queue = buildSessionQueue({
          sentences: state.allSentences,
          metaMap: state.metaMap,
          mode: 'slice',
          subset,
          size: subset.length,
          speedChallenge: state.profile.speed_challenge,
          defaultRate: state.currentRate
        });
        const vocabWarmup = pickLessonVocab(queue.map(q => q.sentence), 10);
        state.session = {
          mode: 'slice', nodeKey: ds.key, queue, vocabWarmup, stage: vocabWarmup.length ? 'vocab_warmup' : 'practice',
          index: 0, combo: 0, maxCombo: 0, xpEarned: 0, correctCount: 0,
          startedAt: Date.now(), qStartedAt: Date.now(),
          selectedOpt: null, placedTokens: [], typingMode: false, typedText: '',
          isRecording: false, spokenTranscript: '', pronResult: null, feedback: null, done: false, lastWordDiff: null
        };
        render();
        if (state.session.stage === 'practice' && (queue[0]?.modal === 'listen' || queue[0]?.modal === 'speak')) {
          setTimeout(() => triggerWavePlay(queue[0].sentence, queue[0].rate || state.currentRate), 220);
        }
      } else {
        await handleAction('start-polyglot-lesson', ds);
      }
      return;
    }
    if (act === 'v9-claim-chest') {
      const lang = ds.lang || state.activeCourse;
      const ck = ds.key;
      const done = Number(ds.done) || 0;
      const isBr = lang === 'pt-BR';
      const targetMap = isBr ? (state.profile.unit_chests = state.profile.unit_chests || {}) : (state.courseChests[lang] = state.courseChests[lang] || {});
      if (targetMap[ck]) { toast('这个阶段宝箱已经领过啦！'); return; }
      if (done < 2) { playSfx('soft_retry', state.profile.sound_fx); toast(`🔒 再完成 ${2 - done} 个本阶段场景即可解锁宝箱！`); return; }
      targetMap[ck] = true;
      state.profile.gems = (state.profile.gems || 0) + 50;
      state.profile.xp = (state.profile.xp || 0) + 25;
      state.profile.today_xp = (state.profile.today_xp || 0) + 25;
      state.items.soul_shards = (state.items.soul_shards || 0) + 15;
      await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items), saveActiveCourseState()]);
      playV9Sfx('chest_open', { enabled: state.profile.sound_fx });
      burstConfetti(34);
      floatBadge('+50 💎 宝箱大开！', 'gold');
      state.modalDialog = { type: 'chest_reveal', payload: { unitNo: ds.stage || '?', gems: 50, shards: 15, xp: 25 } };
      render(); return;
    }
  }
  switch (act) {
    case 'tab': playSfx('tap', state.profile.sound_fx); state.activeTab = ds.val; render(); window.scrollTo({ top: 0 }); break;
    case 'toast-msg': toast(ds.msg || ''); break;
    case 'switch-tier': state.activeTier = ds.tier; state.expandAllNodes = false; state.profile.active_tier = ds.tier; await db.saveProfile(state.profile); render(); break;
    case 'toggle-more-nodes': state.expandAllNodes = !state.expandAllNodes; render(); break;
    case 'call-year': state.callYearFilter = ds.val; state.callVisibleLimit = 24; render(); break;
    case 'call-load-more': state.callVisibleLimit = (state.callVisibleLimit || 24) + 30; render(); break;
    case 'call-load-all': state.callVisibleLimit = 300; render(); break;
    case 'call-random': {
      const course = getCourseInfo();
      const pool = course.calls.filter(c => state.callYearFilter === 'all' || String(c.year) === String(state.callYearFilter));
      if (!pool.length) break;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      startCall(pick.id, null);
      break;
    }
    case 'v14-toggle-err-rev': {
      const hit = state.wrongLog.find(x => x.id === ds.id);
      if (hit) {
        if (!hit.review) {
          const c = getCourseInfo(hit.lang || state.activeCourse);
          hit.review = buildErrorReview({ lang: c.id, sentence: hit, correctText: hit.pt_br, zh: hit.zh, course: c });
        }
        hit.expanded = !hit.expanded;
        render();
      }
      break;
    }
    case 'start-lesson-practice': {
      state.session.stage = 'practice';
      render();
      const first = state.session.queue[0];
      if (first && (first.modal === 'listen' || first.modal === 'speak')) {
        setTimeout(() => triggerWavePlay(first.sentence, first.rate || state.currentRate), 220);
      }
      break;
    }
    case 'start-quick': startSession({ mode: 'quick', size: 5 }); break;
    case 'start-star-review': startSession({ mode: 'starred', size: 5 }); break;
    case 'start-speed-listen': startSession({ mode: 'speed_listen', size: 5 }); break;
    case 'start-speak-drill': startSession({ mode: 'speak_drill', size: 5 }); break;
    case 'start-furnace': startSession({ mode: 'furnace', size: 5 }); break;
    case 'start-matrix': startSession({ mode: 'matrix', size: 6 }); break;
    case 'start-slice': startSession({ mode: 'slice', tier: ds.tier, startIdx: Number(ds.start), len: Number(ds.len), nodeKey: ds.key, size: 5 }); break;
    case 'start-blitz': startChapterBlitz(ds.tier, Number(ds.unit)); break;
    case 'open-guide':
      playSfx('tap', state.profile.sound_fx);
      state.guideUnit = { tier: ds.tier, unit: Number(ds.unit), scene: ds.scene, color: ds.color, mascot: ds.mascot };
      render(); break;
    case 'close-guide': stopPlayback(); state.guideUnit = null; render(); break;
    case 'guide-start-lesson':
      state.guideUnit = null;
      startSession({ mode: 'slice', tier: ds.tier, startIdx: Number(ds.start), len: 5, nodeKey: ds.key, size: 5 }); break;
    case 'guide-start-blitz':
      state.guideUnit = null;
      startChapterBlitz(ds.tier, Number(ds.unit)); break;
    case 'claim-unit-chest': {
      state.profile.unit_chests = state.profile.unit_chests || {};
      if (state.profile.unit_chests[ds.key]) { toast('这个单元宝箱已经领过啦！'); break; }
      const prog = getUnitChestProgress(ds.tier || state.activeTier, Number(ds.unit) || 1);
      if (!prog.unlocked) {
        playSfx('soft_retry', state.profile.sound_fx);
        toast(`🔒 再完成 ${Math.max(1, prog.req - prog.done)} 节前面微课即可解锁本单元宝箱！`);
        break;
      }
      state.profile.unit_chests[ds.key] = true;
      state.profile.gems = (state.profile.gems || 0) + 20;
      state.profile.xp = (state.profile.xp || 0) + 15;
      state.profile.today_xp = (state.profile.today_xp || 0) + 15;
      state.items.soul_shards = (state.items.soul_shards || 0) + 10;
      await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items)]);
      playSfx('combo', state.profile.sound_fx);
      state.modalDialog = { type: 'chest_reveal', payload: { unitNo: ds.unit || '?', gems: 20, shards: 10, xp: 15 } };
      render(); break;
    }
    case 'pwa-install': await handlePwaInstall(); break;
    case 'jump-vocab': startSession({ mode: 'vocab_jump', vocabId: ds.id, size: 5 }); break;
    case 'close-lesson': stopPlayback(); stopRecognition(); state.session = null; render(); break;
    case 'finish-open-box': stopPlayback(); stopRecognition(); state.session = null; state.activeTab = 'profile'; render(); await doOpenBox(); break;
    case 'sel-opt': state.session.selectedOpt = Number(ds.idx); playSfx('tap', state.profile.sound_fx); render(); break;
    case 'add-tok': {
      const tok = state.session.queue[state.session.index].wordBank[Number(ds.idx)];
      if (tok && !state.session.placedTokens.find(x => x.uid === tok.uid)) {
        state.session.placedTokens.push(tok);
        playSfx('tap', state.profile.sound_fx);
        speakGameWord(tok.text, state.session.courseLang || getCourseInfo().ttsLang);
        render();
      }
      break;
    }
    case 'rm-tok': state.session.placedTokens.splice(Number(ds.idx), 1); render(); break;
    case 'check': await checkAnswer(); break;
    case 'next-q': await nextQuestion(); break;
    case 'self-speak': await commitResult(state.session.queue[state.session.index], Number(ds.score), Number(ds.score) >= 70 ? 'correct' : 'soft', Number(ds.score) >= 70 ? '发音顺畅！' : '已入回炉炉（不扣血）', esc(state.session.queue[state.session.index].sentence.pt_br)); break;
    case 'groq-toggle-show': state.groqShowKey = !state.groqShowKey; render(); break;
    case 'groq-save-config': {
      const k = document.getElementById('groq-key-input')?.value || '';
      const m = document.getElementById('groq-model-select')?.value || GROQ_MODELS[0].id;
      const cfg = saveGroqConfig({ apiKey: k, model: m });
      toast(cfg.enabled ? `⚡ Groq Whisper 已启用（${cfg.model}）` : (k.trim() ? '⚠️ 密钥需以 gsk_ 开头，已保存但请核对' : '已切换回浏览器内置识别'));
      render(); break;
    }
    case 'groq-clear-key': saveGroqConfig({ apiKey: '' }); toast('已清除本地 Groq API Key'); render(); break;
    case 'lesson-mic': {
      const item = state.session.queue[state.session.index];
      const langId = state.session.courseLang || state.activeCourse || 'pt-BR';
      const gq = getGroqConfig();
      if (gq.enabled && canUseMediaRecorder()) {
        if (!state.session.isRecording) {
          const started = await startGroqRecording();
          if (!started.ok) { toast(started.error || '无法开始录音'); break; }
          state.session.isRecording = true; render(); break;
        }
        state.session.isTranscribing = true; render();
        const clip = await stopGroqRecordingWithTail(500);
        state.session.isRecording = false;
        if (!clip) { state.session.isTranscribing = false; toast('录音太短，请再试一次'); render(); break; }
        const tr = await transcribeWithGroq({ blob: clip.blob, ext: clip.ext, bcp47Lang: langId });
        state.session.isTranscribing = false;
        if (!tr.ok) { toast(tr.error || '转写失败'); render(); break; }
        const graded = scoreFuzzyMatch(item.sentence.pt_br, tr.text, 75);
        state.session.lastWordDiff = buildWordDiff(item.sentence.pt_br, tr.text, graded.score, tr.latencyMs);
        await commitResult(
          item,
          graded.score,
          graded.passed ? 'correct' : 'soft',
          graded.passed ? `⚡ Whisper ${graded.score} 分！（${tr.latencyMs}ms）` : `识别到 ${graded.score} 分（≥75% 通过）`,
          `你读成：「${esc(tr.text)}」· 可点上方「听我的录音」对比原音`
        );
        break;
      }
      state.session.isRecording = true; render();
      startSelfRecord().catch(() => {});
      const res = await listenForSpeech({ lang: langId });
      stopSelfRecord();
      state.session.isRecording = false;
      const graded = res.transcript ? scoreFuzzyMatch(item.sentence.pt_br, res.transcript, 75) : { score: 55, passed: false };
      if (res.transcript) state.session.lastWordDiff = buildWordDiff(item.sentence.pt_br, res.transcript, graded.score, 0);
      await commitResult(item, graded.score, graded.passed ? 'correct' : 'soft', graded.passed ? `发音 ${graded.score} 分！` : '已入回炉炉（不扣血）', `${esc(res.transcript || item.sentence.pt_br)} ${hasRecordedClip() ? '· 可点击上方「听我的录音」对比原音' : ''}`);
      break;
    }
    case 'wave-play': {
      const item = state.session?.queue[state.session.index];
      if (!item) break;
      if (state.playing) { stopPlayback(); state.playing = false; render(); }
      else triggerWavePlay(item.sentence, state.session.overrideRate || item.rate || state.currentRate);
      break;
    }
    case 'set-rate': state.currentRate = Number(ds.rate); if (state.session) state.session.overrideRate = state.currentRate; state.profile.default_rate = state.currentRate; await db.saveProfile(state.profile); render(); break;
    case 'toggle-loop': state.loopOn = !state.loopOn; if (!state.loopOn) stopPlayback(); render(); break;
    case 'switch-course': {
      const target = ds.lang;
      if (!ALL_COURSE_IDS.includes(target)) break;
      stopPlayback(); stopRecognition();
      state.activeCourse = target;
      state.expandPolyLessons = false;
      state.callSearchQuery = '';
      state.callVisibleLimit = 24;
      state.bankQuery = '';
      state.bankWordFocus = null;
      state.dictOpenId = null;
      state.bankSub = 'dict';
      if (state.activeTab === 'citizenship' && target !== 'pt-BR') state.activeTab = 'learn';
      state.modalDialog = null;
      await saveActiveCourseState();
      playSfx('tap', state.profile.sound_fx);
      toast(`🌐 已切换至「${getCourseInfo(target).fullLabel}」`);
      render(); break;
    }
    case 'switch-poly-tier': state.activePolyTier = ds.tier || 'T1'; state.expandPolyLessons = false; render(); break;
    case 'toggle-more-poly': state.expandPolyLessons = !state.expandPolyLessons; render(); break;
    case 'shuffle-poly-preview': state.polyPreviewSeed = (state.polyPreviewSeed || 1) + 1; render(); break;
    case 'start-polyglot-lesson': {
      const lang = ds.lang || state.activeCourse;
      const pack = getPolyglotPack(lang);
      if (!pack) { toast('课程准备中'); break; }
      const tier = ds.tier || state.activePolyTier || 'T1';
      const lInTier = Number(ds.lesson) || 0;
      const subset = getPolyglotLessonSlice(pack, tier, lInTier, 5);
      const distractPool = getPolyglotBatch(pack, 24, lInTier + 3);
      const queue = subset.map((s, idx) => {
        const distractors = distractPool.filter(x => x.id !== s.id).sort(() => Math.random() - 0.5).slice(0, 3);
        const rawTokens = s.pt_br.replace(/[?!.,;:()、。！]/g, '').split(/\s+/).filter(Boolean);
        const modal = rawTokens.length < 2
          ? (idx % 2 === 0 ? 'read' : 'listen')
          : ['read', 'listen', 'write', 'read', 'listen'][idx % 5];
        const options = [{ text: s.zh, correct: true }, ...distractors.map(d => ({ text: d.zh, correct: false }))].sort(() => Math.random() - 0.5);
        const wordBank = rawTokens.map((t, k) => ({ uid: `pg_${idx}_${k}`, text: t })).sort(() => Math.random() - 0.5);
        return { sentence: s, modal, rate: state.currentRate || 1.0, options, wordBank };
      });
      state.session = {
        mode: 'slice', courseLang: pack.id, nodeKey: ds.key, queue, vocabWarmup: [], stage: 'practice',
        index: 0, combo: 0, maxCombo: 0, xpEarned: 0, correctCount: 0,
        startedAt: Date.now(), qStartedAt: Date.now(),
        selectedOpt: null, placedTokens: [], typingMode: false, typedText: '',
        isRecording: false, spokenTranscript: '', pronResult: null, feedback: null, done: false
      };
      render();
      if (queue[0]?.modal === 'listen') setTimeout(() => triggerWavePlay(queue[0].sentence, queue[0].rate), 220);
      break;
    }
    case 'open-add-course': state.modalDialog = { type: 'add_course' }; render(); break;
    case 'open-ptpt-compare': state.activeTab = 'bank'; state.bankSub = 'compare'; state.bankQuery = ''; render(); break;
    case 'start-course-slice': {
      const course = getCourseInfo(ds.lang || state.activeCourse);
      const startIdx = Number(ds.start) || 0;
      const subset = course.sentences.slice(startIdx, startIdx + 5);
      if (!subset.length) { toast('课程准备中'); break; }
      const queue = subset.map((s, idx) => {
        const distractors = course.sentences.filter(x => x.id !== s.id).sort(() => Math.random() - 0.5).slice(0, 3);
        const modal = ['read', 'listen', 'write', 'read', 'listen'][idx % 5];
        const options = [{ text: s.zh, correct: true }, ...distractors.map(d => ({ text: d.zh, correct: false }))].sort(() => Math.random() - 0.5);
        const rawTokens = s.pt_br.replace(/[?!.,;:()]/g, '').split(/\s+/).filter(Boolean);
        const wordBank = rawTokens.map((t, k) => ({ uid: `cs_${idx}_${k}`, text: t })).sort(() => Math.random() - 0.5);
        return { sentence: s, modal, rate: state.currentRate || 1.0, options, wordBank };
      });
      state.session = {
        mode: 'slice', courseLang: course.id, nodeKey: ds.key, queue, vocabWarmup: [], stage: 'practice',
        index: 0, combo: 0, maxCombo: 0, xpEarned: 0, correctCount: 0,
        startedAt: Date.now(), qStartedAt: Date.now(),
        selectedOpt: null, placedTokens: [], typingMode: false, typedText: '',
        isRecording: false, spokenTranscript: '', pronResult: null, feedback: null, done: false
      };
      render();
      if (queue[0]?.modal === 'listen') setTimeout(() => triggerWavePlay(queue[0].sentence, queue[0].rate), 220);
      break;
    }
    case 'claim-course-chest': {
      const lang = ds.lang || state.activeCourse;
      const ck = ds.key;
      const done = Number(ds.done) || 0;
      state.courseChests[lang] = state.courseChests[lang] || {};
      if (state.courseChests[lang][ck]) { toast('这个单元宝箱已经领过啦！'); break; }
      if (done < 2) { toast(`🔒 再完成 ${2 - done} 节本单元微课即可解锁宝箱！`); break; }
      state.courseChests[lang][ck] = true;
      state.profile.gems = (state.profile.gems || 0) + 20;
      state.profile.xp = (state.profile.xp || 0) + 15;
      state.items.soul_shards = (state.items.soul_shards || 0) + 10;
      await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items), saveActiveCourseState()]);
      playSfx('combo', state.profile.sound_fx);
      state.modalDialog = { type: 'chest_reveal', payload: { unitNo: ds.unit || '?', gems: 20, shards: 10, xp: 15 } };
      render(); break;
    }
    case 'speak-text': playTextOrSentence({ text: ds.text, rate: state.currentRate, lang: ds.lang || state.activeCourse }); break;
    case 'open-dict': state.activeTab = 'bank'; state.bankSub = 'dict'; render(); break;
    case 'open-lang-pack': state.activeTab = 'bank'; state.bankSub = 'langs'; state.bankQuery = ''; state.langSub = ds.lang || 'en'; render(); break;
    case 'lang-sub': state.langSub = ds.val; render(); break;
    case 'en-scene': state.enScene = ds.val; render(); break;
    case 'lang-toggle': {
      const b = ds.bucket === 'ptpt' ? 'ptpt' : 'en';
      const arr = state.langProgress[b];
      const idx = arr.indexOf(ds.id);
      if (idx >= 0) arr.splice(idx, 1);
      else { arr.push(ds.id); playSfx('correct', state.profile.sound_fx); }
      await saveLangProgress();
      render(); break;
    }
    case 'dict-lookup': {
      const course = getCourseInfo();
      const all = course.dict;
      const entry = all.find(x => x.id === ds.id);
      if (!entry) break;
      state.dictOpenId = state.dictOpenId === entry.id ? null : entry.id;
      speakGameWord(entry.word, course.ttsLang);
      if (state.dictOpenId) {
        const list = getCourseDictFurnace(course.id);
        const existing = list.find(x => x.id === entry.id);
        if (existing) { existing.count = (existing.count || 1) + 1; existing.lookedAt = Date.now(); }
        else { list.unshift({ ...entry, lookedAt: Date.now(), count: 1 }); }
        state.dictFurnaceByLang[course.id] = list;
        if (course.id === 'pt-BR') state.dictFurnace = list;
        await saveDictFurnace();
        playSfx('tap', state.profile.sound_fx);
        toast(`🔥 已收入${course.shortLabel}回炉：「${entry.word}」用法已展开`);
      }
      render(); break;
    }
    case 'dict-furnace-remove': {
      const lang = state.activeCourse;
      state.dictFurnaceByLang[lang] = getCourseDictFurnace(lang).filter(x => x.id !== ds.id);
      if (lang === 'pt-BR') state.dictFurnace = state.dictFurnaceByLang[lang];
      await saveDictFurnace();
      playSfx('correct', state.profile.sound_fx);
      toast('✓ 已从回炉字典移除！');
      render(); break;
    }
    case 'toggle-star': {
      state.profile.starred_ids = state.profile.starred_ids || [];
      const i = state.profile.starred_ids.indexOf(ds.id);
      if (i >= 0) { state.profile.starred_ids.splice(i, 1); toast('已取消星标'); }
      else { state.profile.starred_ids.push(ds.id); toast('⭐ 已加入星标重点复习'); }
      await db.saveProfile(state.profile); render(); break;
    }
    case 'start-call': startCall(ds.id, ds.ep !== undefined ? Number(ds.ep) : null); break;
    case 'end-call': stopPlayback(); stopRecognition(); clearInterval(state.callTimerId); state.activeCall = null; render(); break;
    case 'replay-partner': {
      const ac = state.activeCall;
      const t = ac?.call.turns[ac.turnIdx];
      if (t) playTextOrSentence({ text: t.partner_pt, rate: state.currentRate, lang: ac.lang || state.activeCourse });
      break;
    }
    case 'call-reply': {
      const ac = state.activeCall;
      const r = ac?.call.turns[ac.turnIdx].replies[Number(ds.idx)];
      if (r) { await playTextOrSentence({ text: r.pt, rate: state.currentRate, lang: ac.lang || state.activeCourse }); await advanceCall(r.pt, r.zh); }
      break;
    }
    case 'call-mic': {
      const callLang = state.activeCall.lang || state.activeCourse || 'pt-BR';
      const gq = getGroqConfig();
      if (gq.enabled && canUseMediaRecorder()) {
        if (!state.activeCall.recording) {
          const started = await startGroqRecording();
          if (!started.ok) { toast(started.error || '无法开始录音'); break; }
          state.activeCall.recording = true; render(); break;
        }
        state.activeCall.transcribing = true; render();
        const clip = await stopGroqRecordingWithTail(500);
        state.activeCall.recording = false;
        if (!clip) { state.activeCall.transcribing = false; toast('录音太短，请再试一次'); render(); break; }
        const tr = await transcribeWithGroq({ blob: clip.blob, ext: clip.ext, bcp47Lang: callLang });
        state.activeCall.transcribing = false;
        if (!tr.ok || !tr.text) { toast(tr.error || '没识别到清晰语音，请重试'); render(); break; }
        await advanceCall(tr.text, `⚡ Groq Whisper（${tr.latencyMs}ms）`);
        break;
      }
      if (state.activeCall.recording) { stopRecognition(); break; }
      state.activeCall.recording = true; render();
      const res = await listenForSpeech({ lang: callLang });
      state.activeCall.recording = false;
      if (res.transcript) await advanceCall(res.transcript, '你的麦克风口语回复');
      else { toast('没听到声音，可直接点击上方回复气泡哦'); render(); }
      break;
    }
    case 'start-match': state.modalDialog = null; startMatchGame(); break;
    case 'start-bubble': state.modalDialog = null; startBubbleGame(); break;
    case 'start-flash': state.modalDialog = null; startFlashGame(); break;
    case 'start-memory': state.modalDialog = null; startMemoryGame(); break;
    case 'start-cloze': state.modalDialog = null; startClozeGame(); break;
    case 'flash-replay': {
      const s = state.flashGame?.rounds[state.flashGame.roundIdx]?.sentence;
      if (s) playTextOrSentence({ text: s.pt_br, rate: state.currentRate, lang: state.flashGame?.lang || state.activeCourse });
      break;
    }
    case 'flash-pick': await handleFlashPick(Number(ds.idx)); break;
    case 'flash-next': await advanceFlashRound(); break;
    case 'mem-flip': await handleMemoryFlip(ds.uid); break;
    case 'cloze-pick': await handleClozePick(Number(ds.idx)); break;
    case 'cloze-next': {
      const g = state.clozeGame;
      if (!g || g.finished) break;
      g.lastReview = null;
      if (g.roundIdx + 1 >= g.rounds.length) await finishClozeGame();
      else { g.roundIdx++; render(); }
      break;
    }
    case 'close-game':
      stopPlayback();
      clearInterval(state.matchTimerId); clearInterval(state.bubbleTimerId);
      clearInterval(state.flashTimerId); clearInterval(state.memoryTimerId);
      state.matchGame = null; state.bubbleGame = null;
      state.flashGame = null; state.memoryGame = null; state.clozeGame = null;
      render(); break;
    case 'jump-word-examples': {
      const course = getCourseInfo();
      const entry = (ds.id ? course.dict.find(x => x.id === ds.id) : null)
        || course.dict.find(x => normSearch(x.word) === normSearch(ds.word || ''));
      const word = ds.word || entry?.word || '';
      const zh = ds.zh || entry?.zh || '';
      const sentences = findExamplesForWord(word, entry, course);
      state.modalDialog = null;
      state.activeTab = 'bank';
      state.bankSub = 'sentences';
      state.bankQuery = word;
      state.bankWordFocus = { word, zh, lang: course.id, entry, sentences };
      speakGameWord(word, course.ttsLang);
      toast(`📚 已跳转至「${word}」的 ${sentences.length} 条相关例句！`);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'practice-word-examples': {
      const focus = state.bankWordFocus;
      if (!focus || !focus.sentences?.length) { toast('暂无可练例句'); break; }
      const course = getCourseInfo();
      const subset = focus.sentences.slice(0, 6);
      if (course.id === 'pt-BR') {
        const queue = buildSessionQueue({
          sentences: subset,
          metaMap: state.metaMap,
          mode: 'slice',
          subset,
          size: subset.length,
          speedChallenge: state.profile.speed_challenge,
          defaultRate: state.currentRate
        });
        state.session = {
          mode: 'slice', nodeKey: null, queue, vocabWarmup: [], stage: 'practice',
          index: 0, placedTokens: [], selectedOpt: null, feedback: null,
          results: [], wrongs: [], done: false, courseLang: 'pt-BR'
        };
      } else {
        startCourseLesson(course.id, null, subset);
      }
      render();
      break;
    }
    case 'back-to-dict': {
      state.bankWordFocus = null;
      state.bankQuery = '';
      state.bankSub = 'dict';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'match-tap': {
      const g = state.matchGame;
      const tappedSlot = ds.side === 'L' ? g?.leftSlots?.[Number(ds.idx)] : g?.rightSlots?.[Number(ds.idx)];
      if (ds.side === 'L' && tappedSlot?.text) speakGameWord(tappedSlot.text, getCourseInfo().ttsLang);
      const prevL = g?.selectedLeft !== null ? g?.leftSlots?.[g.selectedLeft] : null;
      const prevR = g?.selectedRight !== null ? g?.rightSlots?.[g.selectedRight] : null;
      const res = attemptMatch(g, ds.side, Number(ds.idx));
      if (res.result === 'match') { g.lastReview = null; playSfx('correct', state.profile.sound_fx); }
      else if (res.result === 'miss') {
        playSfx('wrong', state.profile.sound_fx);
        const course = getCourseInfo();
        const lObj = ds.side === 'L' ? tappedSlot : prevL;
        const rObj = ds.side === 'R' ? tappedSlot : prevR;
        const trueMate = lObj ? g.rightSlots.find(x => x.id === lObj.id) : null;
        if (lObj && trueMate) {
          g.lastReview = buildErrorReview({
            lang: course.id,
            userChoice: `${lObj.text} ≠ ${rObj?.text || ''}`,
            correctText: lObj.text,
            zh: trueMate.text,
            extraTip: `「${lObj.text}」应配对「${trueMate.text}」，别点错成「${rObj?.text || ''}」哦！`,
            course
          });
        }
      }
      else playSfx('tap', state.profile.sound_fx);
      render();
      break;
    }
    case 'bubble-tap': {
      const round = state.bubbleGame?.rounds?.[state.bubbleGame.roundIdx];
      const bObj = round?.bubbles?.find(x => x.uid === ds.uid);
      if (bObj?.text) speakGameWord(bObj.text, getCourseInfo().ttsLang);
      const expectedTok = round?.targetTokens?.[round.cursor];
      const res = tapBubble(state.bubbleGame, ds.uid);
      if (res.result === 'pop') { state.bubbleGame.lastReview = null; playSfx('tap', state.profile.sound_fx); }
      else if (res.result === 'wrong') {
        playSfx('wrong', state.profile.sound_fx);
        const course = getCourseInfo();
        state.bubbleGame.lastReview = buildErrorReview({
          lang: course.id,
          sentence: round?.sentence,
          userChoice: bObj?.text || '',
          correctText: round?.sentence?.pt_br || expectedTok,
          zh: round?.sentence?.zh || '',
          modal: 'write',
          extraTip: `下一个词应是「${expectedTok}」，不要先点「${bObj?.text || ''}」！`,
          course
        });
      }
      else if (res.result === 'round_clear') {
        state.bubbleGame.lastReview = null;
        const sent = state.bubbleGame?.rounds?.[state.bubbleGame.roundIdx]?.sentence;
        if (sent?.pt_br) setTimeout(() => speakGameWord(sent.pt_br, getCourseInfo().ttsLang), 180);
        playSfx('combo', state.profile.sound_fx);
        render();
        setTimeout(async () => {
          if (!state.bubbleGame) return;
          if (state.bubbleGame.roundIdx + 1 >= state.bubbleGame.rounds.length) await finishBubbleGame();
          else { state.bubbleGame.roundIdx++; render(); }
        }, 680);
        return;
      }
      render();
      break;
    }
    case 'bank-sub': if (ds.val === 'langs' || ds.val === 'dict') state.bankQuery = ''; state.bankWordFocus = null; state.bankSub = ds.val; render(); break;
    case 'toggle-vocab-celpe': state.vocabCelpeOnly = ds.val === '1'; render(); break;
    case 'matrix-scene': state.matrixScene = ds.val; state.matrixSeed++; state.matrixPreview = generateMatrixSentences({ count: 16, seed: state.matrixSeed * 7, scene: state.matrixScene }); render(); break;
    case 'shuffle-matrix': state.matrixSeed++; state.matrixPreview = generateMatrixSentences({ count: 16, seed: state.matrixSeed * 7, scene: state.matrixScene }); render(); break;
    case 'cit-sub': state.citSub = ds.val; render(); window.scrollTo({ top: 0 }); break;
    case 'cit-cat': state.citOralCat = ds.val; render(); break;
    case 'cit-genre': state.citWriteGenre = ds.val; render(); break;
    case 'cit-toggle-expand':
      if (state.citExpanded.has(ds.id)) state.citExpanded.delete(ds.id);
      else state.citExpanded.add(ds.id);
      render(); break;
    case 'cit-toggle-reveal':
      if (state.citReveal.has(ds.id)) state.citReveal.delete(ds.id);
      else state.citReveal.add(ds.id);
      render(); break;
    case 'cit-toggle-done': {
      const b = ds.bucket;
      const arr = Array.isArray(state.citizenshipProgress[b]) ? [...state.citizenshipProgress[b]] : [];
      const i = arr.indexOf(ds.id);
      if (i >= 0) { arr.splice(i, 1); toast('已取消练熟标记'); }
      else { arr.push(ds.id); playSfx('correct', state.profile.sound_fx); toast('✅ 已标记练熟！进度已保存'); }
      state.citizenshipProgress = { ...state.citizenshipProgress, [b]: arr };
      await db.saveCitizenship(state.citizenshipProgress);
      render(); break;
    }
    case 'cit-copy': {
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(ds.text);
        else {
          const ta = document.createElement('textarea'); ta.value = ds.text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        }
        toast('📋 已复制到剪贴板，可直接改写套用！');
      } catch (_) {
        toast('请长按选中句段手动复制');
      }
      break;
    }
    case 'toggle-vocab-master': {
      const prev = state.vocabMetaMap.get(ds.id);
      const next = { id: ds.id, status: prev?.status === 'mastered' ? 'learning' : 'mastered', reps: (prev?.reps || 0) + 1 };
      state.vocabMetaMap.set(ds.id, next); await db.saveVocabMeta(next); playSfx('correct', state.profile.sound_fx); render(); break;
    }
    case 'claim-quest': {
      const btnEl = appEl.querySelector(`[data-action="claim-quest"][data-id="${ds.id}"]`);
      state.profile.quest_claimed = Array.from(new Set([...(state.profile.quest_claimed || []), ds.id]));
      let rwTxt = '🎉 已领取';
      if (ds.id === 'q_xp') { state.profile.gems = (state.profile.gems || 0) + 20; rwTxt = '+20 💎'; }
      else if (ds.id === 'q_call') { state.items.blind_boxes = (state.items.blind_boxes || 0) + 1; rwTxt = '🎁 盲盒+1'; }
      else if (ds.id === 'q_game') { state.items.soul_shards = (state.items.soul_shards || 0) + 15; rwTxt = '✨ 词魂+15'; }
      triggerClaimBurst(btnEl, rwTxt);
      await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items)]);
      playSfx('combo', state.profile.sound_fx); toast(`🎉 任务奖励已发放：${rwTxt}！`); render(); break;
    }
    case 'claim-daily-goal': {
      const btnEl = appEl.querySelector('[data-action="claim-daily-goal"]');
      const claimed = Array.isArray(state.profile.quest_claimed) ? state.profile.quest_claimed : [];
      if (!claimed.includes('q_daily_goal')) {
        state.profile.quest_claimed = [...claimed, 'q_daily_goal'];
        state.profile.gems = (state.profile.gems || 0) + 10;
        triggerClaimBurst(btnEl, '+10 💎');
        await db.saveProfile(state.profile);
        playSfx('combo', state.profile.sound_fx);
        toast('🎉 今日达标奖励 +10 💎 已入账！');
        render();
      }
      break;
    }
    case 'buy-furnace': {
      const it = FURNACE_SHOP.find(x => x.id === ds.id);
      if (!it || (state.items.soul_shards || 0) < it.cost) break;
      state.items.soul_shards -= it.cost;
      if (it.reward === 'blind_box') state.items.blind_boxes++;
      else if (it.reward === 'shield') state.items.streak_shields++;
      else state.profile.gems += 25;
      await Promise.all([db.saveItems(state.items), db.saveProfile(state.profile)]);
      toast(`已兑换「${it.title}」`); render(); break;
    }
    case 'refill-hearts':
      if ((state.items.soul_shards || 0) >= 10) { state.items.soul_shards -= 10; state.profile.hearts = 5; await Promise.all([db.saveItems(state.items), db.saveProfile(state.profile)]); toast('❤️ 已补满 5 颗心！'); render(); }
      break;
    case 'open-box': await doOpenBox(); break;
    case 'toggle-pref': state.profile[ds.key] = !state.profile[ds.key]; await db.saveProfile(state.profile); render(); break;
    case 'open-backup': state.modalDialog = { type: 'backup' }; render(); break;
    case 'close-modal':
    case 'close-modal-bg': state.modalDialog = null; render(); break;
    case 'download-backup': {
      const bk = await db.exportBackup();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(bk, null, 2)], { type: 'application/json' }));
      a.download = `ptbr-v3-backup-${todayStr()}.json`; a.click();
      toast('已导出 V3 备份文件'); break;
    }
    case 'migrate-legacy': {
      const r = await db.migrateLegacyLocalStorage(true);
      await reloadDb(); render(); toast(r.found ? `迁移 ${r.migrated} 句旧进度` : '未发现旧版 localStorage 进度'); break;
    }
    case 'install-pwa': if (state.deferredInstallPrompt) { state.deferredInstallPrompt.prompt(); state.deferredInstallPrompt = null; render(); } break;
    case 'reset-progress': if (confirm('确定清空本地所有进度吗？建议先导出 JSON 备份。')) { await db.resetAllProgress(); await reloadDb(); render(); toast('已重置'); } break;
  }
}

async function doOpenBox() {
  const res = openBlindBox(state.items, state.cards);
  if (!res.ok) { toast('盲盒不足，完成一局练习或每日任务即可获得！'); return; }
  state.profile.gems = (state.profile.gems || 0) + res.bonusGems;
  await Promise.all([db.saveItems(state.items), db.saveCards(state.cards), db.saveProfile(state.profile)]);
  playV9Sfx('chest_open', { enabled: state.profile.sound_fx });
  burstConfetti(26);
  state.modalDialog = { type: 'gacha_reveal', payload: res };
  render();
}

async function saveV8Prefs() {
  try {
    await db.put('inventory', { key: 'v8_prefs', gender: state.v8VoiceGender, freezes: state.v8StreakFreezes, weekCheckins: state.v8WeekCheckins });
  } catch (_) {}
}

function buildMiniStoryFromCall(call) {
  const t = call?.turns?.[0];
  const r = t?.replies?.[0];
  if (!t || !r) return null;
  const altR = t.replies?.[1] || call.turns?.[1]?.replies?.[0];
  const cleanPt = r.pt.replace(/[?!.,。？！¡¿]/g, '').trim();
  let words = cleanPt.split(/\s+/).filter(Boolean);
  if (words.length < 2 && cleanPt.length >= 6) {
    const mid = Math.floor(cleanPt.length / 2);
    words = [cleanPt.slice(0, mid), cleanPt.slice(mid)];
  }
  const target = words[Math.min(1, words.length - 1)] || words[0];
  const pos = r.pt.indexOf(target);
  const before = pos >= 0 ? r.pt.slice(0, pos) : '';
  const after = pos >= 0 ? r.pt.slice(pos + target.length) : '';
  const altWords = String(altR?.pt || '').replace(/[?!.,。？！¡¿]/g, '').split(/\s+/).filter(w => w && w.toLowerCase() !== target.toLowerCase());
  const decoys = Array.from(new Set(altWords)).slice(0, 2);
  while (decoys.length < 2) {
    const pad = altR?.pt ? altR.pt.slice(0, Math.max(3, Math.min(8, target.length))) : (decoys.length === 0 ? '—' : '...');
    if (!decoys.includes(pad) && pad !== target) decoys.push(pad);
    else decoys.push(decoys.length === 0 ? '(A)' : '(B)');
  }
  const opts = [target, ...decoys].sort(() => Math.random() - 0.5);
  return {
    title: call.title,
    ans: target,
    opts,
    tip: r.hint || '结合上下文选择最自然的母语表达！',
    lines: [
      { who: call.partner, ava: call.avatarImg || './assets/avatars/parrot_barista_hd.png', pt: t.partner_pt, zh: t.partner_zh },
      { who: '你', ava: './assets/avatars/parrot_megaphone.png', blank: true, before, after, zh: r.zh }
    ]
  };
}

function buildSpellItems(course) {
  const pool = course.dict.filter(d => d.word && d.word.length >= 4 && !d.word.includes(' ')).slice(0, 6);
  const src = pool.length ? pool : [{ word: 'obrigado', zh: '谢谢(男)' }, { word: 'café', zh: '咖啡' }, { word: 'água', zh: '水' }];
  return src.map(d => {
    const w = d.word.trim();
    const blanks = [];
    for (let i = 1; i < w.length; i += 2) { if (blanks.length < 3) blanks.push(i); }
    if (!blanks.length) blanks.push(0);
    const needed = blanks.map(i => w[i]);
    const extras = ['a', 'e', 'o', 'i', 'u', 's', 'r'].filter(x => !needed.includes(x)).slice(0, 4);
    const keys = [...needed, ...extras].sort(() => Math.random() - 0.5);
    return { word: w, zh: String(d.zh || '').split('；')[0], blanks, keys };
  });
}

function makePairTiles(pairs) {
  const out = [];
  pairs.forEach(([l, r], idx) => {
    out.push({ uid: `L_${idx}`, side: 'L', pid: idx, text: l });
    out.push({ uid: `R_${idx}`, side: 'R', pid: idx, text: r });
  });
  return out.sort(() => Math.random() - 0.5);
}

let bubbleTimerId = null;
function stopBubbleTimer() {
  if (bubbleTimerId) { clearInterval(bubbleTimerId); bubbleTimerId = null; }
}
function startBubbleTimer() {
  stopBubbleTimer();
  bubbleTimerId = setInterval(() => {
    const lab = state.v8Lab;
    if (!lab || (lab.mode !== 'cat_bubble' && lab.mode !== 'boss') || lab.done) { stopBubbleTimer(); return; }
    if (typeof lab.timeLeft === 'number' && lab.timeLeft > 0) {
      lab.timeLeft -= 1;
      const el = document.querySelector('.v11-timer-pill');
      if (el) {
        el.textContent = `⏱ 00:${String(lab.timeLeft).padStart(2, '0')}`;
        el.classList.toggle('low', lab.timeLeft <= 10);
      }
      if (lab.timeLeft === 0) {
        stopBubbleTimer();
        lab.bubbleMsg = '⏱ 时间到！没关系，继续完成本局即可通关！';
        render();
      }
    }
  }, 1000);
}

function startV8Lab(mode, customPayload = null) {
  stopPlayback(); stopMetronome(); stopMicMonitor(); stopBubbleTimer();
  const course = getCourseInfo();
  const lang = course.id;
  playSfx('tap', state.profile.sound_fx);
  const base = { mode, idx: 0, total: 1, items: [], score: 0, xpEarned: 0, gemsEarned: 0, feedback: null, done: false, flipped: false, picked: null };

  if (mode === 'flashcard') {
    const items = course.dict.slice(0, 10);
    Object.assign(base, { items, total: items.length });
  } else if (mode === 'gram_flip') {
    Object.assign(base, { items: GRAMMAR_FLIP_CARDS, total: GRAMMAR_FLIP_CARDS.length });
  } else if (mode === 'cat_bubble') {
    const rounds = getCategoryBubblesForLang(lang).map(r => {
      const cols = ['#1CB0F6', '#58CC02', '#FF9600', '#0EA5E9', '#14B8A6', '#F59E0B', '#3B82F6', '#64748B'];
      const pool = [...r.targets, ...r.decoys].sort(() => Math.random() - 0.5).map((w, i) => ({ w, ico: r.icons[w] || '✨', c: cols[i % cols.length] }));
      return { ...r, pool };
    });
    Object.assign(base, { items: rounds, total: rounds.length, popped: [], timeLeft: 45, hearts: state.profile.hearts ?? 5, wrongBubble: '', hintBubble: '', bubbleMsg: '', wrongReview: null });
    setTimeout(startBubbleTimer, 80);
  } else if (mode === 'particle_bubble') {
    const p = getParticleBubbleForLang(lang);
    Object.assign(base, { items: [p], total: 1 });
  } else if (mode === 'false_friend') {
    Object.assign(base, { items: FALSE_FRIENDS, total: FALSE_FRIENDS.length });
  } else if (mode === 'pic_quiz') {
    const pq = getPicQuizForLang(lang);
    Object.assign(base, { items: pq.map(x => ({ ...x, opts: [...x.opts].sort(() => Math.random() - 0.5) })), total: pq.length });
  } else if (mode === 'price_listen') {
    const p = getPriceDrillsForLang(lang);
    Object.assign(base, { items: p, total: p.length });
  } else if (mode === 'spell') {
    const s = buildSpellItems(course);
    Object.assign(base, { items: s, total: s.length, spellFilled: {} });
  } else if (mode === 'gender_basket') {
    const gb = getGenderBasketForLang(lang);
    const binItems = {}; gb.bins.forEach(b => { binItems[b.id] = []; });
    Object.assign(base, { items: gb.items, total: gb.items.length, tip: gb.tip, bins: gb.bins, binItems });
  } else if (mode === 'timeline') {
    const tl = getTimelineForLang(lang);
    Object.assign(base, { items: tl, total: tl.length });
  } else if (mode === 'boss') {
    const bq = getBossQuestionsForLang(lang, course);
    Object.assign(base, { items: bq, total: bq.length, bossHp: 100, playerHp: 5, lastDmg: 0, timeLeft: 60, hearts: 5 });
    setTimeout(startBubbleTimer, 80);
  } else if (mode === 'contraction') {
    Object.assign(base, { items: CONTRACTION_PUZZLES, total: CONTRACTION_PUZZLES.length });
  } else if (mode === 'balance') {
    Object.assign(base, { items: BALANCE_SCALES, total: BALANCE_SCALES.length });
  } else if (mode === 'spot_error') {
    Object.assign(base, { items: SPOT_ERROR_ITEMS, total: SPOT_ERROR_ITEMS.length });
  } else if (mode === 'maze') {
    const mz = getMazePuzzlesForLang(lang).map(m => ({ ...m, paths: [m.ans, ...m.decoys].sort(() => Math.random() - 0.5) }));
    Object.assign(base, { items: mz, total: mz.length, mazeDeadEnds: [] });
  } else if (mode === 'hex_conj') {
    const hx = getHexVerbsForLang(lang);
    Object.assign(base, { items: hx, total: hx.length, tiles: makePairTiles(hx[0].pairs), selUid: null, matched: [], wrongReview: null });
  } else if (mode === 'verb_matrix') {
    const vm = getVerbMatrixForLang(lang);
    Object.assign(base, { items: [vm], total: 1, tiles: makePairTiles(vm.pairs), selUid: null, matched: [], wrongReview: null });
  } else if (mode === 'conj_lab') {
    Object.assign(base, { items: CONJ_LAB_QUIZ, total: CONJ_LAB_QUIZ.length });
  } else if (mode === 'mini_story') {
    const stories = customPayload
      ? [customPayload]
      : course.calls.slice(0, 4).map(c => buildMiniStoryFromCall(buildCallEpisode(lang, c, 0, course.sentences))).filter(Boolean);
    if (!stories.length) { toast('当前课程暂无可改编的故事剧本'); return; }
    Object.assign(base, { items: stories, total: stories.length });
  } else if (mode === 'rhythm') {
    const items = course.sentences.slice(0, 5);
    Object.assign(base, { items, total: items.length, bpm: 110, beat: -1, running: false });
  } else {
    toast('功能准备中'); return;
  }

  state.v8Lab = base;
  render();
}

async function finishV8Lab() {
  const lab = state.v8Lab;
  if (!lab || lab.done) return;
  stopMetronome(); stopBubbleTimer();
  lab.done = true;
  lab.xpEarned = Math.max(15, lab.score * 10 + 10);
  lab.gemsEarned = Math.max(5, Math.round(lab.xpEarned / 5));
  state.profile.xp = (state.profile.xp || 0) + lab.xpEarned;
  state.profile.today_xp = (state.profile.today_xp || 0) + lab.xpEarned;
  state.profile.gems = (state.profile.gems || 0) + lab.gemsEarned;
  state.profile.today_games = (state.profile.today_games || 0) + 1;
  const dow = (new Date().getDay() + 6) % 7;
  if (!state.v8WeekCheckins.includes(dow)) state.v8WeekCheckins.push(dow);
  updateStreakOnStudy(state.profile, state.items);
  await Promise.all([db.saveProfile(state.profile), db.saveItems(state.items), saveV8Prefs()]);
  burstConfetti(28);
  playV9Sfx('perfect', { enabled: state.profile.sound_fx });
  floatBadge(`+${lab.xpEarned} XP 挑战通关！`, 'gold');
  render();
}

async function handleV8Action(act, ds) {
  const lab = state.v8Lab;
  switch (act) {
    case 'v8-play-slow':
      playTextOrSentence({ text: ds.text, rate: 0.72, lang: ds.lang || state.activeCourse });
      break;
    case 'v8-play-my-rec': {
      const gUrl = getLastGroqClipUrl();
      if (gUrl) { const a = new Audio(gUrl); a.play().catch(() => {}); }
      else if (!playMyRecording()) toast('暂无录音，先点击麦克风跟读一句吧！');
      break;
    }
    case 'v8-switch-listen':
      if (state.session?.queue[state.session.index]) {
        state.session.queue[state.session.index].modal = 'listen';
        render();
        const s = state.session.queue[state.session.index].sentence;
        setTimeout(() => triggerWavePlay(s, state.currentRate), 150);
      }
      break;
    case 'v8-word-break': {
      const clean = (ds.word || '').toLowerCase();
      const lang = state.session?.courseLang || state.activeCourse;
      const course = getCourseInfo(lang);
      const dictHit = course.dict.find(d => d.word.toLowerCase() === clean);
      const examples = course.sentences.filter(s => s.pt_br.toLowerCase().includes(clean)).slice(0, 3);
      state.modalDialog = { type: 'v8_word_break', payload: { clean, raw: ds.raw || clean, dictHit, examples, lang } };
      render();
      break;
    }
    case 'v8-add-word-furnace': {
      const lang = state.activeCourse;
      const list = getCourseDictFurnace(lang);
      const id = `wb_${lang}_${ds.word}`;
      if (!list.some(x => x.id === id)) {
        list.unshift({ id, word: ds.word, zh: ds.zh || '点击查词补充释义', pos: '句内词', count: 1, lookedAt: Date.now() });
        state.dictFurnaceByLang[lang] = list;
        if (lang === 'pt-BR') state.dictFurnace = list;
        await saveDictFurnace();
      }
      state.modalDialog = null;
      toast(`🔥 已将「${ds.word}」收入回炉！`);
      render();
      break;
    }
    case 'v8-err-scene':
      state.v9FurnaceSub = 'errors';
      state.errFilterScene = ds.val || 'all'; render(); break;
    case 'v8-retry-wrong': {
      const e = state.wrongLog.find(x => x.id === ds.id);
      if (!e) break;
      startV8Lab('rhythm', null);
      if (state.v8Lab) {
        state.v8Lab.items = [{ pt_br: e.pt_br, zh: e.zh }];
        state.v8Lab.total = 1;
        render();
      }
      break;
    }
    case 'v8-review-wrong': {
      const wrongs = state.session?.wrongs || [];
      state.session = null;
      state.activeTab = 'furnace';
      toast(`📕 已为你打开错题复习本（本关 ${wrongs.length} 句待巩固）`);
      render();
      break;
    }
    case 'v8-call-story': {
      const course = getCourseInfo();
      const callMeta = course.calls.find(c => c.id === ds.id) || course.calls[0];
      const epCall = callMeta ? buildCallEpisode(course.id, callMeta, Number(ds.ep) || 0, course.sentences) : null;
      const st = epCall ? buildMiniStoryFromCall(epCall) : null;
      if (st) startV8Lab('mini_story', st);
      else toast('剧本转换中');
      break;
    }
    case 'v8-open-pron': {
      const c = getCourseInfo();
      state.modalDialog = { type: 'v8_pron_guide', payload: { lang: c.id, label: c.fullLabel } };
      render(); break;
    }
    case 'v8-open-mic': {
      state.modalDialog = { type: 'v8_mic_test', payload: { db: 30, level: 0, running: false, error: '' } };
      render();
      const res = await startMicMonitor(({ db, level }) => {
        if (state.modalDialog?.type !== 'v8_mic_test') return;
        state.modalDialog.payload = { db, level, running: true, error: '' };
        render();
      });
      if (!res.ok && state.modalDialog?.type === 'v8_mic_test') {
        state.modalDialog.payload = { db: 0, level: 0, running: false, error: res.reason };
        render();
      }
      break;
    }
    case 'v8-mic-restart': await handleV8Action('v8-open-mic', {}); break;
    case 'v8-mic-close': stopMicMonitor(); state.modalDialog = null; render(); break;
    case 'v8-open-voice': {
      const c = getCourseInfo();
      state.modalDialog = { type: 'v8_voice_prefs', payload: { rate: state.currentRate, gender: state.v8VoiceGender, ttsLang: c.ttsLang } };
      render(); break;
    }
    case 'v8-set-speed': {
      state.currentRate = Number(ds.rate) || 1.0;
      state.profile.default_rate = state.currentRate;
      await db.saveProfile(state.profile);
      if (state.modalDialog?.type === 'v8_voice_prefs') state.modalDialog.payload.rate = state.currentRate;
      render(); break;
    }
    case 'v8-set-gender': {
      state.v8VoiceGender = ds.val || 'female';
      const picked = filterVoiceByGender(listBrazilianVoices(), state.v8VoiceGender);
      if (picked) { setManualVoice(picked); state.profile.preferred_voice = picked; await db.saveProfile(state.profile); }
      await saveV8Prefs();
      if (state.modalDialog?.type === 'v8_voice_prefs') state.modalDialog.payload.gender = state.v8VoiceGender;
      toast(`已切换为${state.v8VoiceGender === 'male' ? '男声' : '女声'}偏好`);
      render(); break;
    }
    case 'v8-open-storage': {
      const rep = await getStorageReport();
      state.modalDialog = { type: 'v8_storage_mgr', payload: rep };
      render(); break;
    }
    case 'v8-clear-audio-cache': {
      await clearAudioCacheOnly();
      const rep = await getStorageReport();
      state.modalDialog = { type: 'v8_storage_mgr', payload: rep };
      toast('🧹 已清理离线音频缓存，学习记录完整保留！');
      render(); break;
    }
    case 'v8-clear-rec-clip': clearRecordedClip(); toast('已清除临时录音回放'); break;
    case 'v8-buy-freeze': {
      if ((state.profile.gems || 0) < 200) { toast('需要 💎 200 宝石兑换连胜守护卡'); break; }
      state.profile.gems -= 200;
      state.v8StreakFreezes = (state.v8StreakFreezes || 0) + 1;
      await Promise.all([db.saveProfile(state.profile), saveV8Prefs()]);
      playSfx('combo', state.profile.sound_fx);
      toast('🛡️ 已兑换 1 张连胜守护卡！');
      render(); break;
    }
    case 'v8-open-poster': {
      const c = getCourseInfo();
      const stats = getStats();
      const canvas = buildSharePosterCanvas({
        courseName: c.fullLabel,
        streak: state.profile.streak_days || 0,
        xp: state.profile.xp || 0,
        masteredCount: stats.familiar + stats.master,
        bestPhrase: c.sentences[0]?.pt_br || 'Tudo bem com você?',
        lv: Math.floor((state.profile.xp || 0) / 100) + 1
      });
      state.v8PosterCanvas = canvas;
      state.modalDialog = { type: 'v8_share_poster', payload: { dataUrl: canvas.toDataURL('image/png') } };
      render(); break;
    }
    case 'v8-poster-save': {
      if (!state.v8PosterCanvas) break;
      const r = await shareOrDownloadPoster(state.v8PosterCanvas);
      toast(r === 'shared' ? '已调起分享面板！' : r === 'downloaded' ? '📸 战报图片已保存！' : '保存失败');
      break;
    }
    case 'v8-start-lab': state.modalDialog = null; startV8Lab(ds.mode); break;
    case 'v8-close-lab': stopMetronome(); stopBubbleTimer(); stopPlayback(); state.v8Lab = null; render(); break;
    case 'v8-lab-flip': if (lab) {
      lab.flipped = !lab.flipped;
      playV9Sfx('flip', { enabled: state.profile.sound_fx });
      const curItem = lab.items?.[lab.idx];
      if (lab.mode === 'flashcard' && curItem?.word) speakGameWord(curItem.example_pt && lab.flipped ? curItem.example_pt : curItem.word, getCourseInfo().ttsLang);
      render();
    } break;
    case 'v8-lab-prev': if (lab && lab.idx > 0) { lab.idx--; lab.flipped = false; lab.feedback = null; lab.mazeDeadEnds = []; render(); } break;
    case 'v8-lab-next': {
      if (!lab) break;
      stopMetronome();
      if (lab.idx + 1 >= lab.total) await finishV8Lab();
      else {
        lab.idx++; lab.flipped = false; lab.feedback = null; lab.picked = null; lab.popped = []; lab.spellFilled = {}; lab.selUid = null; lab.matched = []; lab.lastDmg = 0; lab.wrongBubble = ''; lab.hintBubble = ''; lab.bubbleMsg = ''; lab.mazeDeadEnds = []; lab.wrongReview = null;
        if (lab.mode === 'cat_bubble') { lab.timeLeft = 45; startBubbleTimer(); }
        if (lab.mode === 'hex_conj' && lab.items[lab.idx]) lab.tiles = makePairTiles(lab.items[lab.idx].pairs);
        render();
      }
      break;
    }
    case 'v8-flash-mark': {
      if (!lab) break;
      const item = lab.items[lab.idx];
      if (ds.ok === '1') { lab.score++; playSfx('correct', state.profile.sound_fx); }
      else {
        const lang = state.activeCourse;
        const list = getCourseDictFurnace(lang);
        if (item && !list.some(x => x.id === item.id)) {
          list.unshift({ ...item, count: 1, lookedAt: Date.now() });
          state.dictFurnaceByLang[lang] = list;
          if (lang === 'pt-BR') state.dictFurnace = list;
          await saveDictFurnace();
        }
        toast('已自动收入回炉加强！');
      }
      await handleV8Action('v8-lab-next', {});
      break;
    }
    case 'v8-cat-pop': {
      if (!lab) break;
      const r = lab.items[lab.idx];
      const course = getCourseInfo();
      playTextOrSentence({ text: ds.word, rate: state.currentRate, lang: course.ttsLang });
      if (r.targets.includes(ds.word)) {
        if (!lab.popped.includes(ds.word)) {
          lab.popped.push(ds.word);
          lab.score++;
          lab.hintBubble = '';
          lab.wrongBubble = '';
          lab.bubbleMsg = `💥 戳爆「${ds.word}」+10 分！再找 ${Math.max(0, r.targets.length - lab.popped.length)} 个「${r.cat}」泡泡！`;
          playV9Sfx('pop', { enabled: state.profile.sound_fx });
          haptic(14);
          burstConfetti(10);
          floatBadge('+10 🫧', 'green');
        }
        if (lab.popped.length >= r.targets.length) {
          stopBubbleTimer();
          lab.bubbleMsg = `🎉 完美爆破！全部 ${r.targets.length} 个「${r.cat}」泡泡一网打尽！`;
          toast('🎉 本组词类泡泡全消除！');
          setTimeout(() => { if (state.v8Lab?.mode === 'cat_bubble' && !state.v8Lab.done) handleV8Action('v8-lab-next', {}); }, 850);
        }
      } else {
        lab.wrongBubble = ds.word;
        lab.hearts = Math.max(1, (lab.hearts ?? 5) - 1);
        lab.bubbleMsg = `哎呀！「${ds.word}」不是「${r.cat}」哦，别点错干扰泡泡！`;
        lab.wrongReview = buildErrorReview({
          lang: course.id,
          userChoice: ds.word,
          correctText: r.targets.find(w => !(lab.popped || []).includes(w)) || r.targets[0],
          zh: `属于「${r.cat}」类别的词`,
          extraTip: `「${ds.word}」是干扰词，不属于「${r.cat}」（目标词包含：${r.targets.join(' / ')}）。`,
          course
        });
        playSfx('wrong', state.profile.sound_fx);
        haptic([24, 30, 24]);
        toast(`「${ds.word}」不属于「${r.cat}」哦！`);
        setTimeout(() => { if (state.v8Lab?.wrongBubble === ds.word) state.v8Lab.wrongBubble = ''; }, 480);
      }
      render(); break;
    }
    case 'v8-part-pick': {
      if (!lab || lab.feedback) break;
      const p = lab.items[0];
      const course = getCourseInfo();
      const ok = ds.word === p.ans;
      const fullSent = p.sent.replace(/\[\s*\?\s*\]/, p.ans);
      speakGameWord(ok ? fullSent : ds.word, course.ttsLang);
      if (ok) { lab.score++; playV9Sfx('pop', { enabled: state.profile.sound_fx }); } else playSfx('wrong', state.profile.sound_fx);
      lab.feedback = {
        ok,
        msg: ok ? `✓ 选对啦！${p.tip}` : `正确答案：${p.ans}。${p.tip}`,
        review: ok ? null : buildErrorReview({ lang: course.id, userChoice: ds.word, correctText: fullSent, zh: p.zh, extraTip: p.tip, course })
      };
      render(); break;
    }
    case 'v8-ff-pick': {
      if (!lab || lab.feedback) break;
      const it = lab.items[lab.idx];
      const course = getCourseInfo();
      speakGameWord(it.word, it.lang || course.ttsLang);
      const ok = (ds.val === '1') === Boolean(it.isTrue);
      if (ok) { lab.score++; playV9Sfx('pop', { enabled: state.profile.sound_fx }); } else playSfx('wrong', state.profile.sound_fx);
      lab.feedback = {
        ok,
        msg: (ok ? '✓ 判断准确！' : '✕ 掉陷阱啦！') + it.hint,
        review: ok ? null : buildErrorReview({ lang: it.lang || course.id, userChoice: ds.val === '1' ? `误认为「${it.claim}」` : '误判为假', correctText: it.word, zh: it.hint, extraTip: it.hint, course })
      };
      render(); break;
    }
    case 'v8-pic-pick': {
      if (!lab || lab.feedback) break;
      const it = lab.items[lab.idx];
      const course = getCourseInfo();
      lab.picked = ds.word;
      speakGameWord(ds.word, course.ttsLang);
      const ok = ds.word === it.ans;
      if (ok) { lab.score++; playV9Sfx('pop', { enabled: state.profile.sound_fx }); } else playSfx('wrong', state.profile.sound_fx);
      lab.feedback = {
        ok,
        msg: ok ? `✓ 没错！${it.mnemonic}` : `应该是 ${it.ans}。${it.mnemonic}`,
        review: ok ? null : buildErrorReview({ lang: course.id, userChoice: ds.word, correctText: it.ans, zh: it.targetZh, extraTip: it.mnemonic, course })
      };
      render(); break;
    }
    case 'v8-maze-node-speak': {
      if (ds.word) speakGameWord(ds.word, getCourseInfo().ttsLang);
      break;
    }
    case 'v8-maze-pick': {
      if (!lab || lab.feedback?.ok) break;
      const it = lab.items[lab.idx];
      const course = getCourseInfo();
      const val = ds.val || '';
      const ok = val === it.ans;
      if (ok) {
        lab.score++;
        speakGameWord(it.fullPhrase || `${it.subj || it.start.split('(')[0].trim()} ${it.ans} ${it.obj || ''}`, course.ttsLang);
        playV9Sfx('pop', { enabled: state.profile.sound_fx });
        burstConfetti(14);
        floatBadge('🏆 主谓宾贯通！', 'green');
        lab.feedback = { ok: true, msg: `✓ 主谓宾贯通！${it.fullPhrase || ''} — ${it.tip}`, review: null };
      } else {
        speakGameWord(val, course.ttsLang);
        playSfx('wrong', state.profile.sound_fx);
        lab.mazeDeadEnds = Array.from(new Set([...(lab.mazeDeadEnds || []), val]));
        const optNote = (it.opts || []).find(o => o.v === val)?.s || '';
        lab.feedback = {
          ok: false,
          msg: `✕ 「${val}」无法连上宾语「${it.obj || ''}」！再选一条正确谓语拼成「${it.goalHint}」~`,
          review: buildErrorReview({ lang: course.id, userChoice: val, correctText: it.fullPhrase || it.ans, zh: it.goalHint, extraTip: `${optNote ? optNote + '。' : ''}${it.tip}`, course })
        };
      }
      render(); break;
    }
    case 'v8-mcq-pick': {
      if (!lab || lab.feedback) break;
      const it = lab.items[lab.idx];
      const course = getCourseInfo();
      const cLang = course.ttsLang;
      const ok = ds.val === it.ans;
      if (lab.mode === 'price_listen') speakGameWord(it.spoken || ds.val, cLang);
      else if (lab.mode === 'timeline') speakGameWord(it.pt, cLang);
      else if (lab.mode === 'balance') speakGameWord(ok ? `${it.left} ${it.ans}` : ds.val, cLang);
      else if (lab.mode === 'contraction') speakGameWord(ds.val, cLang);
      else if (lab.mode === 'conj_lab') speakGameWord(ds.val.startsWith('-') ? (it.prompt.replace(/^路牌：\s*/, '').replace(/\[\s*\?\s*\]/, ds.val.slice(1))) : ds.val, cLang);
      else speakGameWord(ds.val, cLang);
      if (ok) { lab.score++; playV9Sfx('pop', { enabled: state.profile.sound_fx }); } else playSfx('wrong', state.profile.sound_fx);
      const corPhrase = it.spoken || it.pt || (it.left ? `${it.left} ${it.ans}` : it.ans);
      lab.feedback = {
        ok,
        msg: (ok ? '✓ 太棒啦！' : `正确答案：${it.ans}。`) + (it.tip || it.hint || ''),
        review: ok ? null : buildErrorReview({ lang: course.id, userChoice: ds.val, correctText: corPhrase, zh: it.zh || it.title || '', extraTip: it.tip || it.hint || '', course })
      };
      render(); break;
    }
    case 'v8-boss-pick': {
      if (!lab || lab.feedback) break;
      const q = lab.items[lab.idx];
      const course = getCourseInfo();
      const ok = ds.val === q.ans;
      speakGameWord(q.prompt.includes('[ ? ]') ? q.prompt.replace(/\[\s*\?\s*\]/, ds.val) : ds.val, course.ttsLang);
      if (ok) {
        lab.score++; lab.lastDmg = 25; lab.bossHp = Math.max(0, lab.bossHp - 25);
        playV9Sfx('boss_hit', { enabled: state.profile.sound_fx });
        floatBadge('⚡ 暴击 -25!', 'gold');
      }
      else { lab.lastDmg = 0; lab.playerHp = Math.max(0, lab.playerHp - 1); playSfx('wrong', state.profile.sound_fx); }
      lab.feedback = {
        ok,
        msg: ok ? '⚡ 暴击命中！Boss 扣血 -25！' : `失手了！正确答案：${q.ans}`,
        review: ok ? null : buildErrorReview({ lang: course.id, userChoice: ds.val, correctText: q.prompt.includes('[ ? ]') ? q.prompt.replace(/\[\s*\?\s*\]/, q.ans) : q.ans, zh: q.zh, extraTip: (q.opts || []).find(o => o.v === q.ans)?.s || '', course })
      };
      render(); break;
    }
    case 'v8-spot-pick': {
      if (!lab || lab.feedback) break;
      const it = lab.items[lab.idx];
      const course = getCourseInfo();
      lab.picked = Number(ds.idx);
      const ok = lab.picked === it.badIdx;
      speakGameWord(ok ? it.fix : (it.tokens[lab.picked] || ''), course.ttsLang);
      if (ok) { lab.score++; playV9Sfx('pop', { enabled: state.profile.sound_fx }); } else playSfx('wrong', state.profile.sound_fx);
      const fixedSent = it.tokens.map((w, i) => i === it.badIdx ? it.fix : w).join(' ');
      lab.feedback = {
        ok,
        msg: ok ? `✓ 火眼金睛！应改为「${it.fix}」。${it.tip}` : `再看看第 ${it.badIdx + 1} 个词「${it.tokens[it.badIdx]}」应改为「${it.fix}」。`,
        review: ok ? null : buildErrorReview({ lang: course.id, userChoice: it.tokens[lab.picked] || '', correctText: fixedSent, zh: it.zh, extraTip: `错词是「${it.tokens[it.badIdx]}」，正确应改为「${it.fix}」。${it.tip}`, course })
      };
      render(); break;
    }
    case 'v8-bin-pick': {
      if (!lab || lab.feedback) break;
      const it = lab.items[lab.idx];
      const course = getCourseInfo();
      const binObj = lab.bins?.find(b => b.id === ds.bin);
      const trueBin = lab.bins?.find(b => b.id === it.bin);
      speakGameWord(`${binObj?.badge || ''} ${it.w}`, course.ttsLang);
      const ok = ds.bin === it.bin;
      if (ok) { lab.score++; lab.binItems[ds.bin] = [...(lab.binItems[ds.bin] || []), it.w]; playSfx('correct', state.profile.sound_fx); }
      else playSfx('wrong', state.profile.sound_fx);
      lab.feedback = {
        ok,
        msg: ok ? `✓ 分类正确！「${binObj?.badge || ''} ${it.w}」归入 ${ds.bin.toUpperCase()} 篮子。` : `「${it.w}」应该放进「${trueBin?.label || ''}」篮子哦！`,
        review: ok ? null : buildErrorReview({ lang: course.id, userChoice: `${binObj?.badge || ''} ${it.w}`, correctText: `${trueBin?.badge || ''} ${it.w}`, zh: it.zh, extraTip: lab.tip, course })
      };
      render(); break;
    }
    case 'v8-spell-key': {
      if (!lab || lab.feedback) break;
      const it = lab.items[lab.idx];
      const course = getCourseInfo();
      const nextBlank = it.blanks.find(bi => !lab.spellFilled[bi]);
      if (nextBlank === undefined) break;
      lab.spellFilled[nextBlank] = ds.ch;
      if (it.blanks.every(bi => lab.spellFilled[bi])) {
        const built = it.word.split('').map((c, i) => lab.spellFilled[i] || c).join('');
        const ok = built.toLowerCase() === it.word.toLowerCase();
        speakGameWord(it.word, course.ttsLang);
        if (ok) { lab.score++; playV9Sfx('pop', { enabled: state.profile.sound_fx }); } else playSfx('wrong', state.profile.sound_fx);
        lab.feedback = {
          ok,
          msg: ok ? `✓ 拼写满分：${it.word}！` : `正确拼写：${it.word}（你拼成了 ${built}）`,
          review: ok ? null : buildErrorReview({ lang: course.id, userChoice: built, correctText: it.word, zh: it.zh, extraTip: `注意拼写细节：「${it.word}」意为「${it.zh}」。`, course })
        };
      } else {
        speakGameWord(ds.ch, course.ttsLang);
      }
      render(); break;
    }
    case 'v8-spell-reset': if (lab) { lab.spellFilled = {}; lab.feedback = null; render(); } break;
    case 'v8-pair-tap': {
      if (!lab) break;
      const course = getCourseInfo();
      const t = lab.tiles.find(x => x.uid === ds.uid);
      if (!t || lab.matched.includes(t.uid)) break;
      if (!lab.selUid) {
        lab.selUid = t.uid;
        playSfx('tap', state.profile.sound_fx);
        speakGameWord(t.text.split('/')[0].trim(), course.ttsLang);
      } else if (lab.selUid === t.uid) {
        lab.selUid = null;
      } else {
        const prev = lab.tiles.find(x => x.uid === lab.selUid);
        if (prev && prev.side !== t.side && prev.pid === t.pid) {
          lab.matched.push(prev.uid, t.uid);
          lab.score++;
          lab.wrongReview = null;
          playSfx('correct', state.profile.sound_fx);
          const lText = (prev.side === 'L' ? prev.text : t.text).split('/')[0].trim();
          const rText = (prev.side === 'R' ? prev.text : t.text).split('/')[0].trim();
          speakGameWord(`${lText} ${rText}`, course.ttsLang);
        } else {
          playSfx('wrong', state.profile.sound_fx);
          speakGameWord(t.text.split('/')[0].trim(), course.ttsLang);
          const mate = lab.tiles.find(x => x.pid === prev?.pid && x.side !== prev?.side);
          if (prev && mate) {
            lab.wrongReview = buildErrorReview({
              lang: course.id,
              userChoice: `${prev.text} ≠ ${t.text}`,
              correctText: `${prev.side === 'L' ? prev.text : mate.text} ${prev.side === 'L' ? mate.text : prev.text}`,
              zh: lab.items[lab.idx]?.title || '正确变位配对',
              extraTip: `「${prev.text}」应配对「${mate.text}」哦！${lab.items[lab.idx]?.tip || ''}`,
              course
            });
          }
        }
        lab.selUid = null;
      }
      render(); break;
    }
    case 'v8-rhythm-bpm':
      if (lab) { lab.bpm = Number(ds.bpm) || 110; if (lab.running) { stopMetronome(); startMetronome(lab.bpm, b => { if (state.v8Lab) { state.v8Lab.beat = b; render(); } }); } render(); }
      break;
    case 'v8-rhythm-toggle':
      if (!lab) break;
      if (lab.running) { stopMetronome(); lab.running = false; lab.beat = -1; }
      else { lab.running = true; startMetronome(lab.bpm, b => { if (state.v8Lab) { state.v8Lab.beat = b; render(); } }); }
      render(); break;
  }
}

init().catch(err => {
  console.error('[V3 Init Error]', err);
  appEl.innerHTML = `<div class="w-card" style="margin:24px;text-align:center"><h2>加载出错</h2><p>${esc(err.message)}</p></div>`;
});
