/**
 * V2 纯巴葡 pt-BR 双层零 404 音频引擎 + 波形驱动 + 麦克风跟读评测
 * - 仅当 manifest.audio_pack_enabled === true 且 data/audio_manifest.json 命中时请求 MP3，并写入 Cache Storage
 * - 未启用/未命中时零探测请求（0 404），直接按 pt-BR 原生音色评分优选 speechSynthesis
 * - 支持三档语速：0.78x（跟读慢速）/ 1.0x（自然语速）/ 1.12x（街头快语）
 */

import { normalizeText } from './srs-cross-modal.js';

const AUDIO_CACHE_NAME = 'pt250-audio-v2';

let audioCtx = null;
let audioManifest = null;
let audioPackEnabled = false;
let currentAudio = null;
let progressRaf = null;
let loopActive = false;
let manualVoiceName = '';

export function configureAudio({ enabled = false, manifest = null, preferredVoice = '' }) {
  audioPackEnabled = Boolean(enabled);
  audioManifest = manifest;
  manualVoiceName = preferredVoice || '';
}

export function setManualVoice(name) {
  manualVoiceName = name || '';
}

export function listBrazilianVoices() {
  if (typeof speechSynthesis === 'undefined') return [];
  const voices = speechSynthesis.getVoices() || [];
  return voices
    .filter(v => (v.lang || '').toLowerCase().startsWith('pt'))
    .map(v => ({ name: v.name, lang: v.lang, localService: v.localService }));
}

export function getAudioStatus() {
  const best = pickBestBrazilianVoice();
  return {
    mode: audioPackEnabled && audioManifest?.enabled ? 'mp3+tts' : 'tts-ptbr',
    voiceName: best ? best.name : '系统默认巴西音色',
    voiceLang: best ? best.lang : 'pt-BR'
  };
}

function getAudioCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * 克制精致的 Web Audio 微音效
 */
export function playSfx(type, enabled = true) {
  if (!enabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const tone = (freq, start, dur, wave = 'triangle', gain = 0.09) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + start);
    g.gain.setValueAtTime(0.001, now + start);
    g.gain.linearRampToValueAtTime(gain, now + start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.02);
  };

  if (type === 'correct') {
    tone(587.33, 0, 0.11, 'triangle', 0.11);
    tone(880.0, 0.08, 0.18, 'triangle', 0.1);
  } else if (type === 'combo') {
    tone(523.25, 0, 0.09, 'triangle', 0.1);
    tone(659.25, 0.06, 0.09, 'triangle', 0.1);
    tone(783.99, 0.12, 0.11, 'triangle', 0.1);
    tone(1046.5, 0.18, 0.22, 'triangle', 0.11);
  } else if (type === 'wrong') {
    tone(240, 0, 0.12, 'sine', 0.08);
    tone(198, 0.09, 0.16, 'sine', 0.06);
  } else if (type === 'soft_retry') {
    tone(392, 0, 0.12, 'sine', 0.08);
    tone(440, 0.09, 0.15, 'sine', 0.07);
  } else if (type === 'tap') {
    tone(660, 0, 0.038, 'sine', 0.04);
  } else if (type === 'box_open') {
    tone(523.25, 0, 0.09, 'triangle', 0.1);
    tone(659.25, 0.07, 0.09, 'triangle', 0.1);
    tone(783.99, 0.14, 0.1, 'triangle', 0.11);
    tone(1046.5, 0.22, 0.28, 'triangle', 0.12);
  } else if (type === 'finish') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle', 0.11));
  }
}

/**
 * 按 pt-BR 原生音色优先级智能打分选择（优先巴西本地/神经语音）
 */
export function pickBestBrazilianVoice() {
  if (typeof speechSynthesis === 'undefined') return null;
  const voices = speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  if (manualVoiceName) {
    const manual = voices.find(v => v.name === manualVoiceName);
    if (manual) return manual;
  }

  const preferred = audioManifest?.voice_profiles?.default?.preferred_names || [
    'Francisca', 'Luciana', 'Camila', 'Vitoria', 'Vitória', 'Antonio', 'Antônio',
    'Google português do Brasil', 'Natural', 'Neural'
  ];

  let best = null;
  let bestScore = -999;

  for (const v of voices) {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    let score = 0;

    if (lang === 'pt-br' || lang === 'pt_br') score += 100;
    else if (lang.startsWith('pt-br')) score += 90;
    else if (lang.startsWith('pt')) score += 20;
    else continue; // 忽略非葡语语音

    if (name.includes('brazil') || name.includes('brasil') || name.includes('br')) score += 35;
    if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 30;
    if (name.includes('google')) score += 18;
    if (v.localService) score += 12;

    for (let i = 0; i < preferred.length; i++) {
      if (name.includes(preferred[i].toLowerCase())) {
        score += Math.max(8, 28 - i * 2);
        break;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = v;
    }
  }
  return best;
}

export function stopPlayback() {
  loopActive = false;
  if (progressRaf) {
    cancelAnimationFrame(progressRaf);
    progressRaf = null;
  }
  if (currentAudio) {
    try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (_) {}
    currentAudio = null;
  }
  if (typeof speechSynthesis !== 'undefined') {
    try { speechSynthesis.cancel(); } catch (_) {}
  }
}

export function pickBestVoiceForLang(targetLang = 'pt-BR') {
  if (typeof speechSynthesis === 'undefined') return null;
  const voices = speechSynthesis.getVoices() || [];
  if (!voices.length) return null;
  const tl = targetLang.toLowerCase();
  if (tl === 'pt-br') return pickBestBrazilianVoice();

  let best = null;
  let bestScore = -999;
  for (const v of voices) {
    const vl = (v.lang || '').toLowerCase();
    const vn = (v.name || '').toLowerCase();
    let score = 0;
    if (vl === tl || vl === tl.replace('-', '_')) score += 100;
    else if (vl.startsWith(tl.split('-')[0])) score += 35;
    else continue;
    if (vn.includes('natural') || vn.includes('neural') || vn.includes('online')) score += 30;
    if (vn.includes('google')) score += 18;
    if (v.localService) score += 10;
    if (score > bestScore) { bestScore = score; best = v; }
  }
  return best;
}

/**
 * 播放句子或单词（零 404 + 波形进度回调 + 可选单句循环 + 多语种支持）
 */
export async function playTextOrSentence({ text, audioId = null, tier = 'T1', rate = 1.0, lang = 'pt-BR', onProgress, onDone, loop = false }) {
  stopPlayback();
  loopActive = loop;

  const mp3File = lang === 'pt-BR' && audioPackEnabled && audioManifest?.enabled && audioId
    ? audioManifest?.tiers?.[tier]?.files?.[audioId]
    : null;

  const runOnce = async () => {
    if (mp3File && location.protocol.startsWith('http')) {
      const url = (audioManifest.base_url || './audio/pt-br/') + mp3File;
      const ok = await playCachedMp3(url, rate, onProgress);
      if (ok) return 'mp3';
    }
    await speakBrazilianTTS(text, rate, onProgress, lang);
    return 'tts';
  };

  let engine = await runOnce();
  while (loopActive) {
    await new Promise(r => setTimeout(r, 420));
    if (!loopActive) break;
    engine = await runOnce();
  }
  if (onDone) onDone(engine);
  return engine;
}

async function playCachedMp3(url, rate, onProgress) {
  try {
    let blobUrl = url;
    if ('caches' in window) {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      let resp = await cache.match(url);
      if (!resp) {
        const fetched = await fetch(url);
        if (!fetched.ok) return false;
        cache.put(url, fetched.clone());
        resp = fetched;
      }
      const blob = await resp.blob();
      blobUrl = URL.createObjectURL(blob);
    }

    return await new Promise((resolve) => {
      const audio = new Audio(blobUrl);
      audio.playbackRate = rate;
      currentAudio = audio;
      const tick = () => {
        if (!currentAudio) return;
        const pct = audio.duration ? Math.min(1, audio.currentTime / audio.duration) : 0;
        if (onProgress) onProgress(pct);
        if (!audio.paused && !audio.ended) progressRaf = requestAnimationFrame(tick);
      };
      audio.onplay = () => { progressRaf = requestAnimationFrame(tick); };
      audio.onended = () => {
        if (onProgress) onProgress(1);
        if (blobUrl.startsWith('blob:')) URL.revokeObjectURL(blobUrl);
        currentAudio = null;
        resolve(true);
      };
      audio.onerror = () => {
        if (blobUrl.startsWith('blob:')) URL.revokeObjectURL(blobUrl);
        currentAudio = null;
        resolve(false);
      };
      audio.play().catch(() => resolve(false));
    });
  } catch (_) {
    return false;
  }
}

let ttsFallbackTimer = null;

function speakBrazilianTTS(text, rate = 1.0, onProgress, lang = 'pt-BR') {
  return new Promise((resolve) => {
    if (typeof speechSynthesis === 'undefined') {
      if (onProgress) onProgress(1);
      resolve();
      return;
    }
    try {
      if (ttsFallbackTimer) { clearTimeout(ttsFallbackTimer); ttsFallbackTimer = null; }
      const wasBusy = speechSynthesis.speaking || speechSynthesis.pending;
      speechSynthesis.cancel();

      const startSpeak = () => {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = rate;
        utter.pitch = 1.02;

        const voice = lang === 'pt-BR' ? pickBestBrazilianVoice() : pickBestVoiceForLang(lang);
        if (voice) utter.voice = voice;

        // 精准估算中/日/韩/泰/拉丁语播放时长，避免中文长句被误判为 1 词而提前掐断
        const words = Math.max(1, String(text || '').trim().split(/\s+/).length);
        const cjkChars = (String(text || '').match(/[\u3040-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g) || []).length;
        const units = Math.max(words, Math.ceil(cjkChars / 2.2));
        const estMs = Math.max(1200, (units * 450) / Math.max(0.6, rate));
        const startTs = performance.now();
        let active = true;

        const tick = () => {
          if (!active) return;
          const pct = Math.min(0.96, (performance.now() - startTs) / estMs);
          if (onProgress) onProgress(pct);
          progressRaf = requestAnimationFrame(tick);
        };

        const finish = () => {
          if (!active) return;
          active = false;
          if (ttsFallbackTimer) { clearTimeout(ttsFallbackTimer); ttsFallbackTimer = null; }
          if (progressRaf) { cancelAnimationFrame(progressRaf); progressRaf = null; }
          if (onProgress) onProgress(1);
          resolve();
        };

        utter.onstart = () => { if (onProgress) progressRaf = requestAnimationFrame(tick); };
        utter.onend = finish;
        utter.onerror = finish;
        ttsFallbackTimer = setTimeout(finish, estMs + 4500);
        speechSynthesis.speak(utter);
      };

      // Chromium/移动端在 cancel() 后紧跟 speak() 易产生卡顿或吞音，留 35ms 缓冲彻底顺滑
      if (wasBusy) setTimeout(startSpeak, 35);
      else startSpeak();
    } catch (_) {
      resolve();
    }
  });
}

export function hasSpeechRecognition() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

let activeRec = null;

export function stopRecognition() {
  if (activeRec) {
    try { activeRec.stop(); } catch (_) {}
    activeRec = null;
  }
}

export function listenForSpeech({ onInterim, onEnd, timeoutMs = 8000, lang = 'pt-BR' } = {}) {
  stopRecognition();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return Promise.resolve({ transcript: '', error: 'unsupported' });

  return new Promise((resolve) => {
    const rec = new SR();
    activeRec = rec;
    rec.lang = lang || 'pt-BR';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;

    let bestTranscript = '';
    let settled = false;
    const timer = setTimeout(() => { try { rec.stop(); } catch (_) {} }, timeoutMs);

    const finish = (res) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      activeRec = null;
      if (onEnd) onEnd(res);
      resolve(res);
    };

    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const str = e.results[i][0]?.transcript || '';
        if (e.results[i].isFinal) bestTranscript += ' ' + str;
        else interim += str;
      }
      if (onInterim) onInterim((bestTranscript + ' ' + interim).trim());
    };
    rec.onerror = (e) => finish({ transcript: bestTranscript.trim(), error: e.error || 'rec_error' });
    rec.onend = () => finish({ transcript: bestTranscript.trim(), error: null });

    try { rec.start(); } catch (err) { finish({ transcript: '', error: err.message }); }
  });
}

export function scorePronunciation(target, spoken) {
  const normT = normalizeText(target);
  const normS = normalizeText(spoken);
  if (!normS) {
    return { score: 0, passed: false, wordDiff: target.split(/\s+/).map(w => ({ word: w, status: 'miss' })) };
  }
  const dist = levenshtein(normT, normS);
  const charSim = Math.max(0, 1 - dist / Math.max(normT.length, normS.length, 1));
  const tWords = target.split(/\s+/).filter(Boolean);
  const sWords = normS.split(/\s+/).filter(Boolean);
  let matched = 0;

  const wordDiff = tWords.map((raw) => {
    const nw = normalizeText(raw);
    if (!nw) return { word: raw, status: 'ok' };
    if (sWords.includes(nw)) { matched++; return { word: raw, status: 'ok' }; }
    const close = sWords.some(sw => levenshtein(nw, sw) <= Math.max(1, Math.floor(nw.length * 0.35)));
    if (close) { matched += 0.6; return { word: raw, status: 'close' }; }
    return { word: raw, status: 'miss' };
  });

  const wordSim = tWords.length ? matched / tWords.length : 0;
  const score = Math.round(Math.min(100, (charSim * 0.45 + wordSim * 0.55) * 100));
  return { score, passed: score >= 70, wordDiff };
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function prefetchVoices() {
  if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  }
}
