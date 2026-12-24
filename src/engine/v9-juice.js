/**
 * Arara V9.0 — 动效与声音交互成就感引擎（Juicy Feedback Engine）
 * - 零 404 纯 Web Audio API 多和弦实时合成音效（含连击升调、Boss 暴击、泡泡啵、开箱闪耀、升级凯旋）
 * - 轻量级纸屑礼花爆发、上浮 +XP/-25! 飘字、微震动反馈（支持 prefers-reduced-motion 自动降级）
 */

let juiceCtx = null;

function getCtx() {
  if (!juiceCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) juiceCtx = new Ctx();
  }
  if (juiceCtx && juiceCtx.state === 'suspended') {
    juiceCtx.resume().catch(() => {});
  }
  return juiceCtx;
}

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function haptic(ms = 14) {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch (_) {}
}

/**
 * 丰富多层次成就感音效
 */
export function playV9Sfx(kind, { enabled = true, combo = 1 } = {}) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const note = (freq, start, dur, wave = 'triangle', vol = 0.09, endFreq = null) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + start);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + start + dur);
    g.gain.setValueAtTime(0.001, now + start);
    g.gain.linearRampToValueAtTime(vol, now + start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.03);
  };

  if (kind === 'pop') {
    note(320, 0, 0.07, 'sine', 0.11, 780);
    haptic(10);
  } else if (kind === 'flip') {
    note(540, 0, 0.045, 'triangle', 0.05, 380);
  } else if (kind === 'combo_up') {
    const step = Math.min(8, Math.max(0, combo - 1));
    const base = 440 * Math.pow(1.06, step);
    note(base, 0, 0.09, 'triangle', 0.1);
    note(base * 1.25, 0.06, 0.11, 'triangle', 0.1);
    note(base * 1.5, 0.12, 0.18, 'triangle', 0.11);
    haptic(16);
  } else if (kind === 'boss_hit') {
    note(180, 0, 0.14, 'sawtooth', 0.09, 72);
    note(587.33, 0.04, 0.08, 'triangle', 0.1);
    note(880, 0.1, 0.18, 'triangle', 0.11);
    haptic([18, 25, 22]);
  } else if (kind === 'chest_open') {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => note(f, i * 0.07, 0.24, 'triangle', 0.1));
    haptic([15, 30, 30]);
  } else if (kind === 'level_up') {
    [523.25, 659.25, 783.99, 1046.5, 1174.66, 1567.98].forEach((f, i) => note(f, i * 0.08, 0.28, 'triangle', 0.11));
    haptic([20, 40, 35]);
  } else if (kind === 'perfect') {
    note(587.33, 0, 0.09, 'triangle', 0.1);
    note(739.99, 0.07, 0.09, 'triangle', 0.1);
    note(880, 0.14, 0.11, 'triangle', 0.11);
    note(1174.66, 0.22, 0.3, 'triangle', 0.12);
    haptic(20);
  }
}

/**
 * 彩色纸屑礼花爆发（不遮挡按钮，1.1s 自动清理 DOM）
 */
export function burstConfetti(count = 26) {
  if (reducedMotion() || typeof document === 'undefined') return;
  const wrap = document.createElement('div');
  wrap.className = 'v9-confetti-layer';
  const colors = ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600', '#A855F7', '#FF4B4B', '#10B981'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'v9-confetti-piece';
    const x = 15 + Math.random() * 70;
    const dx = (Math.random() - 0.5) * 180;
    const rot = Math.round((Math.random() - 0.5) * 540);
    const delay = (Math.random() * 0.18).toFixed(2);
    p.style.cssText = `left:${x}%;background:${colors[i % colors.length]};--dx:${dx}px;--rot:${rot}deg;animation-delay:${delay}s`;
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 1350);
}

/**
 * 上浮成就飘字（如 +15 XP / -25! / 🔥 连击 x3）
 */
export function floatBadge(text, tone = 'green') {
  if (reducedMotion() || typeof document === 'undefined') return;
  const el = document.createElement('div');
  el.className = `v9-float-badge tone-${tone}`;
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}
