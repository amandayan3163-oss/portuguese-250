/**
 * Arara V8.1 — 最高效能免费语音识别引擎（MediaRecorder + Groq Whisper API）
 * - 自动检测手机/桌面浏览器原生录音格式（iOS Safari mp4 / Android Chrome webm / Firefox ogg）
 * - 结束录音时延迟 500ms 再 stop()，防止吞掉句尾音节
 * - 强制传 ISO-639-1 语言代码（如 pt / en / es / fr / it / de / ja / ko / th / ms）
 * - 密钥仅保存在用户浏览器 localStorage（绝不硬编码进公开代码）
 * - 模糊判分：小写 + 去变音符号 + 去标点 + 多余空格，相似度 >= 75% 判定通过！
 */

const GROQ_KEY_STORAGE = 'arara_groq_api_key';
const GROQ_MODEL_STORAGE = 'arara_groq_model';
const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/audio/transcriptions';

export const GROQ_MODELS = [
  { id: 'whisper-large-v3-turbo', label: 'whisper-large-v3-turbo（推荐 · 0.3–0.8s 极速）' },
  { id: 'whisper-large-v3', label: 'whisper-large-v3（最高精准度）' }
];

const ISO_LANG_MAP = {
  'pt-br': 'pt', 'pt-pt': 'pt',
  'en-us': 'en', 'en-gb': 'en',
  'es-es': 'es', 'fr-fr': 'fr',
  'it-it': 'it', 'de-de': 'de',
  'ja-jp': 'ja', 'ko-kr': 'ko',
  'th-th': 'th', 'ms-my': 'ms'
};

export function toIso6391(bcp47 = 'pt-BR') {
  const k = String(bcp47 || 'pt-BR').toLowerCase();
  return ISO_LANG_MAP[k] || k.split('-')[0] || 'pt';
}

export function getGroqConfig() {
  try {
    const apiKey = (localStorage.getItem(GROQ_KEY_STORAGE) || '').trim();
    const model = (localStorage.getItem(GROQ_MODEL_STORAGE) || '').trim() || GROQ_MODELS[0].id;
    return { apiKey, model, enabled: apiKey.startsWith('gsk_') && apiKey.length >= 20 };
  } catch (_) {
    return { apiKey: '', model: GROQ_MODELS[0].id, enabled: false };
  }
}

export function saveGroqConfig({ apiKey, model }) {
  try {
    if (typeof apiKey === 'string') {
      const clean = apiKey.trim();
      if (clean) localStorage.setItem(GROQ_KEY_STORAGE, clean);
      else localStorage.removeItem(GROQ_KEY_STORAGE);
    }
    if (typeof model === 'string' && model.trim()) {
      localStorage.setItem(GROQ_MODEL_STORAGE, model.trim());
    }
  } catch (_) {}
  return getGroqConfig();
}

export function pickSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined') return { mimeType: '', ext: 'webm' };
  const candidates = [
    { mimeType: 'audio/webm;codecs=opus', ext: 'webm' },
    { mimeType: 'audio/webm', ext: 'webm' },
    { mimeType: 'audio/mp4', ext: 'mp4' },
    { mimeType: 'audio/ogg;codecs=opus', ext: 'ogg' },
    { mimeType: 'audio/ogg', ext: 'ogg' }
  ];
  for (const c of candidates) {
    try {
      if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(c.mimeType)) {
        return c;
      }
    } catch (_) {}
  }
  return { mimeType: '', ext: 'webm' };
}

export function canUseMediaRecorder() {
  return Boolean(
    typeof navigator !== 'undefined' &&
    navigator.mediaDevices?.getUserMedia &&
    typeof MediaRecorder !== 'undefined'
  );
}

let activeRecorder = null;
let activeChunks = [];
let activeStream = null;
let activeFmt = { mimeType: '', ext: 'webm' };
let lastAudioUrl = '';

export function getLastGroqClipUrl() {
  return lastAudioUrl;
}

export async function startGroqRecording() {
  cancelGroqRecording();
  if (!canUseMediaRecorder()) {
    return { ok: false, error: '当前浏览器不支持 MediaRecorder 录音' };
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    activeStream = stream;
    activeChunks = [];
    activeFmt = pickSupportedMimeType();
    const opts = activeFmt.mimeType ? { mimeType: activeFmt.mimeType } : undefined;
    const rec = opts ? new MediaRecorder(stream, opts) : new MediaRecorder(stream);
    activeRecorder = rec;
    rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) activeChunks.push(e.data); };
    rec.start();
    return { ok: true, mimeType: activeFmt.mimeType || rec.mimeType || 'audio/webm' };
  } catch (err) {
    cancelGroqRecording();
    return { ok: false, error: '无法打开麦克风，请在浏览器地址栏允许麦克风权限' };
  }
}

export function isGroqRecording() {
  return Boolean(activeRecorder && activeRecorder.state === 'recording');
}

export function cancelGroqRecording() {
  try {
    if (activeRecorder && activeRecorder.state !== 'inactive') activeRecorder.stop();
  } catch (_) {}
  activeRecorder = null;
  activeChunks = [];
  if (activeStream) {
    activeStream.getTracks().forEach(t => t.stop());
    activeStream = null;
  }
}

/**
 * 停止录音（默认延迟 500ms 再停止，防止吞掉句尾单词！）并返回一个 audio Blob
 */
export async function stopGroqRecordingWithTail(tailMs = 500) {
  const rec = activeRecorder;
  const stream = activeStream;
  if (!rec || rec.state === 'inactive') return null;

  if (tailMs > 0) {
    await new Promise(r => setTimeout(r, tailMs));
  }

  return await new Promise((resolve) => {
    const finalize = () => {
      try { stream?.getTracks().forEach(t => t.stop()); } catch (_) {}
      activeRecorder = null;
      activeStream = null;
      if (!activeChunks.length) { resolve(null); return; }
      const mime = activeFmt.mimeType || rec.mimeType || 'audio/webm';
      const blob = new Blob(activeChunks, { type: mime });
      if (lastAudioUrl) URL.revokeObjectURL(lastAudioUrl);
      lastAudioUrl = URL.createObjectURL(blob);
      resolve({ blob, ext: activeFmt.ext || 'webm', mime });
    };
    rec.onstop = finalize;
    try { rec.stop(); } catch (_) { finalize(); }
  });
}

/**
 * 调用 Groq 官方免费 Whisper 接口转写音频
 */
export async function transcribeWithGroq({ blob, ext = 'webm', bcp47Lang = 'pt-BR' }) {
  const cfg = getGroqConfig();
  if (!cfg.apiKey) {
    return { ok: false, text: '', error: '请先在「我的 → Groq Whisper 设置」填入 API Key' };
  }
  const iso = toIso6391(bcp47Lang);
  const fd = new FormData();
  fd.append('file', blob, `arara-speech.${ext}`);
  fd.append('model', cfg.model);
  fd.append('language', iso);
  fd.append('response_format', 'json');

  const t0 = performance.now();
  try {
    const resp = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${cfg.apiKey}` },
      body: fd
    });
    const latencyMs = Math.round(performance.now() - t0);
    if (!resp.ok) {
      let detail = `HTTP ${resp.status}`;
      try {
        const errJson = await resp.json();
        detail = errJson?.error?.message || detail;
      } catch (_) {}
      return { ok: false, text: '', latencyMs, error: `Groq 识别失败：${detail}` };
    }
    const data = await resp.json();
    const text = String(data?.text || '').trim();
    return { ok: true, text, latencyMs, model: cfg.model, language: iso };
  } catch (err) {
    return { ok: false, text: '', error: '网络错误：无法连接 Groq 接口，请检查网络或代理' };
  }
}

/**
 * 容错标准化：转小写 → 去变音符号（á/ç/ã 等）→ 去标点 → 合并多余空格
 */
export function normalizeForFuzzy(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function lev(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

/**
 * 相似度评分（>= 75% 判通过！兼容无空格 CJK/泰语与带变音符号拉丁语）
 */
export function scoreFuzzyMatch(target, spoken, passThreshold = 75) {
  const nt = normalizeForFuzzy(target);
  const ns = normalizeForFuzzy(spoken);
  if (!ns) return { score: 0, passed: false, wordDiff: [] };

  const dist = lev(nt, ns);
  const charSim = Math.max(0, 1 - dist / Math.max(nt.length, ns.length, 1));

  const tWords = target.split(/\s+/).filter(Boolean);
  const sWords = ns.split(/\s+/).filter(Boolean);
  if (tWords.length <= 1) {
    const score = Math.round(Math.min(100, charSim * 100));
    return { score, passed: score >= passThreshold, wordDiff: [{ word: target, status: score >= passThreshold ? 'ok' : 'miss' }] };
  }

  let matched = 0;
  const wordDiff = tWords.map((raw) => {
    const nw = normalizeForFuzzy(raw);
    if (!nw) return { word: raw, status: 'ok' };
    if (sWords.includes(nw)) { matched += 1; return { word: raw, status: 'ok' }; }
    const close = sWords.some(sw => lev(nw, sw) <= Math.max(1, Math.floor(nw.length * 0.34)));
    if (close) { matched += 0.65; return { word: raw, status: 'close' }; }
    return { word: raw, status: 'miss' };
  });
  const wordSim = tWords.length ? matched / tWords.length : 0;
  const score = Math.round(Math.min(100, (charSim * 0.45 + wordSim * 0.55) * 100));
  return { score, passed: score >= passThreshold, wordDiff };
}
