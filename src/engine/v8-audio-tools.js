/**
 * Arara V8.0 真实纯前端音频与工具引擎（零后端 / 零虚假数据）
 * - MediaRecorder 自录自听回放对比
 * - Web Audio API AnalyserNode 实时声波与环境分贝自检
 * - Web Audio API 节拍器（110 BPM 节奏跟读）
 * - 本地语音性别优选筛选
 * - navigator.storage.estimate() 真实存储统计与分级清理
 * - HTML Canvas 本地战报海报导出（支持下载 & Web Share API）
 */

let mediaRecorder = null;
let recChunks = [];
let lastRecUrl = '';
let lastRecStream = null;
let micMonitorCtx = null;
let micMonitorStream = null;
let micMonitorRaf = null;
let metronomeTimer = null;
let metronomeCtx = null;

export function hasRecordedClip() {
  return Boolean(lastRecUrl);
}

export function playMyRecording() {
  if (!lastRecUrl) return false;
  try {
    const a = new Audio(lastRecUrl);
    a.play().catch(() => {});
    return true;
  } catch (_) {
    return false;
  }
}

export async function startSelfRecord() {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    return { ok: false, reason: '浏览器暂不支持本地录音回放' };
  }
  stopSelfRecord();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    lastRecStream = stream;
    recChunks = [];
    const mr = new MediaRecorder(stream);
    mediaRecorder = mr;
    mr.ondataavailable = (e) => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
    mr.onstop = () => {
      if (recChunks.length) {
        if (lastRecUrl) URL.revokeObjectURL(lastRecUrl);
        lastRecUrl = URL.createObjectURL(new Blob(recChunks, { type: mr.mimeType || 'audio/webm' }));
      }
      stream.getTracks().forEach(t => t.stop());
      lastRecStream = null;
    };
    mr.start();
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: '未能获取麦克风权限，请在浏览器地址栏允许麦克风' };
  }
}

export function stopSelfRecord() {
  try {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
  } catch (_) {}
  mediaRecorder = null;
  if (lastRecStream) {
    lastRecStream.getTracks().forEach(t => t.stop());
    lastRecStream = null;
  }
}

export async function startMicMonitor(onLevel) {
  stopMicMonitor();
  if (!navigator.mediaDevices?.getUserMedia) {
    return { ok: false, reason: '当前环境不支持麦克风检测' };
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    micMonitorStream = stream;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    micMonitorCtx = new Ctx();
    const src = micMonitorCtx.createMediaStreamSource(stream);
    const analyser = micMonitorCtx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const loop = () => {
      if (!micMonitorCtx) return;
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / data.length);
      const db = Math.max(25, Math.min(95, Math.round(20 * Math.log10(rms + 0.0001) + 92)));
      const level = Math.min(1, rms * 5.2);
      if (onLevel) onLevel({ level, db });
      micMonitorRaf = requestAnimationFrame(loop);
    };
    loop();
    return { ok: true };
  } catch (_) {
    return { ok: false, reason: '未授予麦克风权限' };
  }
}

export function stopMicMonitor() {
  if (micMonitorRaf) { cancelAnimationFrame(micMonitorRaf); micMonitorRaf = null; }
  if (micMonitorStream) { micMonitorStream.getTracks().forEach(t => t.stop()); micMonitorStream = null; }
  if (micMonitorCtx) { try { micMonitorCtx.close(); } catch (_) {} micMonitorCtx = null; }
}

export function startMetronome(bpm = 110, onBeat) {
  stopMetronome();
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  metronomeCtx = new Ctx();
  if (metronomeCtx.state === 'suspended') metronomeCtx.resume().catch(() => {});
  let beat = 0;
  const intervalMs = Math.round(60000 / Math.max(60, Math.min(180, bpm)));
  const tick = () => {
    const isAccent = (beat % 4) === 0;
    if (metronomeCtx) {
      const osc = metronomeCtx.createOscillator();
      const g = metronomeCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isAccent ? 880 : 620, metronomeCtx.currentTime);
      g.gain.setValueAtTime(0.08, metronomeCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, metronomeCtx.currentTime + 0.06);
      osc.connect(g);
      g.connect(metronomeCtx.destination);
      osc.start();
      osc.stop(metronomeCtx.currentTime + 0.07);
    }
    if (onBeat) onBeat(beat % 4);
    beat++;
  };
  tick();
  metronomeTimer = setInterval(tick, intervalMs);
}

export function stopMetronome() {
  if (metronomeTimer) { clearInterval(metronomeTimer); metronomeTimer = null; }
  if (metronomeCtx) { try { metronomeCtx.close(); } catch (_) {} metronomeCtx = null; }
}

export function filterVoiceByGender(voices, gender = 'female') {
  if (!voices.length) return '';
  const femKeys = ['francisca', 'luciana', 'camila', 'vitoria', 'vitória', 'maria', 'sofia', 'samantha', 'female', 'woman', 'amelie', 'anna', 'kyoko', 'haruka', 'yuna', 'heami'];
  const maleKeys = ['antonio', 'antônio', 'daniel', 'felipe', 'ricardo', 'male', 'man', 'david', 'mark', 'thomas', 'otoya', 'ichiro'];
  const keys = gender === 'male' ? maleKeys : femKeys;
  const hit = voices.find(v => keys.some(k => v.name.toLowerCase().includes(k)));
  return hit ? hit.name : '';
}

export async function getStorageReport() {
  let usageMb = 0;
  let quotaMb = 0;
  let cacheKeys = [];
  if (navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      usageMb = +((est.usage || 0) / 1048576).toFixed(2);
      quotaMb = +((est.quota || 0) / 1048576).toFixed(0);
    } catch (_) {}
  }
  if ('caches' in window) {
    try { cacheKeys = await caches.keys(); } catch (_) {}
  }
  return { usageMb, quotaMb, cacheKeys };
}

export async function clearAudioCacheOnly() {
  if (!('caches' in window)) return 0;
  let removed = 0;
  const keys = await caches.keys();
  for (const k of keys) {
    if (k.includes('audio')) {
      await caches.delete(k);
      removed++;
    }
  }
  return removed;
}

export function clearRecordedClip() {
  if (lastRecUrl) { URL.revokeObjectURL(lastRecUrl); lastRecUrl = ''; }
  recChunks = [];
}

/**
 * 本地 HTML Canvas 生成分享学习战报 PNG（零后端 · 诚实数据）
 */
export function buildSharePosterCanvas({ courseName, streak, xp, masteredCount, bestPhrase, lv }) {
  const c = document.createElement('canvas');
  c.width = 720;
  c.height = 960;
  const ctx = c.getContext('2d');
  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, 960);
  bg.addColorStop(0, '#EDF9E7');
  bg.addColorStop(0.55, '#FFFFFF');
  bg.addColorStop(1, '#F2F9FF');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 960);

  // Outer card
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, 44, 52, 632, 856, 36);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#CBE8CD';
  ctx.stroke();

  // Top header ribbon
  ctx.fillStyle = '#58CC02';
  roundRect(ctx, 84, 96, 260, 44, 22);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText('Arara · 学习战报', 112, 126);

  ctx.fillStyle = '#64748B';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Lv.${lv} · ${courseName}`, 636, 126);
  ctx.textAlign = 'left';

  // Big title
  ctx.fillStyle = '#1E293B';
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('今天也在坚持开口！', 360, 260);
  ctx.fillStyle = '#52725F';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText(`${courseName} · 个人成长打卡记录`, 360, 306);

  // 2x2 metrics
  const stats = [
    { x: 96, y: 360, icon: '🔥', val: `${streak} 天`, lbl: '连续打卡', col: '#FFF4E3', ink: '#B45309' },
    { x: 372, y: 360, icon: '⚡', val: `${xp}`, lbl: '累计经验 XP', col: '#E8F6FE', ink: '#0369A1' },
    { x: 96, y: 500, icon: '🗣️', val: `${masteredCount} 句`, lbl: '已掌握核心句', col: '#EDF9E7', ink: '#15803D' },
    { x: 372, y: 500, icon: '🌟', val: `Lv.${lv}`, lbl: '当前探索等级', col: '#F4EFFD', ink: '#6D28D9' }
  ];
  for (const s of stats) {
    ctx.fillStyle = s.col;
    roundRect(ctx, s.x, s.y, 252, 120, 24);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = s.ink;
    ctx.font = '900 38px system-ui, sans-serif';
    ctx.fillText(`${s.icon} ${s.val}`, s.x + 126, s.y + 62);
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(s.lbl, s.x + 126, s.y + 98);
  }

  // Highlight quote
  ctx.fillStyle = '#FFF8DC';
  roundRect(ctx, 96, 668, 528, 124, 24);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7A5408';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText('今日金句', 360, 706);
  ctx.fillStyle = '#1E293B';
  ctx.font = '900 26px system-ui, sans-serif';
  ctx.fillText(bestPhrase.slice(0, 34), 360, 752);

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText('amandayan3163-oss.github.io/portuguese-250/', 360, 862);
  ctx.textAlign = 'left';
  return c;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function shareOrDownloadPoster(canvas, filename = 'arara-progress.png') {
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) { resolve('error'); return; }
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ title: 'Arara 学习战报', text: '我在 Arara 坚持每天开口学外语！', files: [file] });
          resolve('shared');
          return;
        } catch (_) {}
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      resolve('downloaded');
    }, 'image/png');
  });
}
