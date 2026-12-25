/**
 * Arara V17.3 — 零变形三层真分离实景视频课动画引擎 (3-Layer Rigid-Body + Frame-Swap Speech Engine)
 * 设计原则（彻底杜绝整图像素扭曲）：
 *  1. Layer 1 背景层 (bg)      ：100% 静止稳固，绝不做任何像素网格扭曲或墙体变形；
 *  2. Layer 2 独立人物层 (char)：透明无白边半身 Arara 独立图层，仅做纯刚体 GPU 变换（呼吸/点头/歪头/聆听前倾/欢呼弹跳），
 *                               说话时实时挂接语音逐词节拍 (onboundary + 音节停顿表) 自动切换真实手绘「闭嘴微笑帧 / 张嘴说话帧」；
 *  3. Layer 3 前景吧台层 (fg)  ：固定在人物胸口之前，人物在吧台后方上下起伏自然遮挡，形成纯正 2.5D 景深！
 *  4. 同步驱动 9 柱实时声浪均衡器、通话计时器与场景氛围粒子，全端 60fps 丝滑流畅。
 */
import { onSpeechSignal } from '../engine/audio-eval.js';

// 根据实际朗读文本与语速生成音节开合时间表（兼顾无 onboundary 的移动端浏览器）
function buildSyllableSchedule(text = '', rate = 1.0) {
  const clean = String(text || '').trim();
  if (!clean) return [];
  const stepMs = 150 / Math.max(0.65, Math.min(1.35, rate || 1.0));
  const events = [];
  let cursor = 0;
  const chunks = clean.split(/([,，.。!！?？;；:：、\n]+)/);
  for (const part of chunks) {
    if (!part) continue;
    if (/^[,，;；:：、\s]+$/.test(part)) {
      events.push({ t: cursor, peak: 0.0, dur: stepMs * 1.0, pause: true });
      cursor += stepMs * 1.1;
      continue;
    }
    if (/^[.。!！?？\n]+$/.test(part)) {
      if (/[!！?？]/.test(part) && events.length) events[events.length - 1].peak = 1.0;
      events.push({ t: cursor, peak: 0.0, dur: stepMs * 1.6, pause: true });
      cursor += stepMs * 1.7;
      continue;
    }
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    for (const tok of tokens) {
      const cjk = (tok.match(/[\u3040-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g) || []).length;
      const sylCount = cjk > 0
        ? Math.max(1, cjk)
        : Math.max(1, Math.min(5, Math.ceil(tok.replace(/[^a-zA-Záéíóúâêôãõçàèìòùñäöüß]/gi, '').length / 3)));
      for (let s = 0; s < sylCount; s++) {
        const amp = s === 0 ? 0.92 : (s === sylCount - 1 ? 0.65 : 0.80);
        events.push({ t: cursor, peak: amp, dur: stepMs * 0.86, pause: false });
        cursor += stepMs;
      }
      cursor += stepMs * 0.2;
    }
  }
  return events;
}

class VideoLiveMotionController {
  constructor() {
    this.stageEl = null;
    this.charWrap = null;
    this.talkImg = null;
    this.idleImg = null;
    this.waveBars = null;
    this.clockEl = null;
    this.rafId = null;
    this.unsubSpeech = null;

    this.speaking = false;
    this.listening = false;
    this.speechActive = false;
    this.speechStartTs = 0;
    this.lastBoundaryTs = 0;
    this.boundaryImpulse = 0;
    this.pauseUntilTs = 0;
    this.schedule = [];
    this.callStartTs = performance.now();
    this.lastFrameTs = performance.now();
    this.lastClockSec = -1;

    // Pure rigid-body spring physics (ZERO pixel warping!)
    this.energy = 0;
    this.mouth = 0;
    this.mouthOpen = false;
    this.y = 0;
    this.rot = 0;
    this.rotTarget = 0;
    this.nextRotTs = 0;
    this.scale = 1;
    this.joy = 0;
    this.joyVel = 0;
  }

  mount(stageEl, _imgUrl = '', { speaking = false, listening = false, resetClock = false } = {}) {
    if (!stageEl) return;
    this.stageEl = stageEl;
    this.charWrap = stageEl.querySelector('.vl-char-wrap');
    this.idleImg = stageEl.querySelector('.vl-char-idle');
    this.talkImg = stageEl.querySelector('.vl-char-talk');
    this.waveBars = stageEl.querySelectorAll('.vl-live-wave span');
    this.clockEl = stageEl.closest('.vl-shell')?.querySelector('.vl-call-clock') || null;
    this.speaking = Boolean(speaking);
    this.listening = Boolean(listening);

    if (resetClock) {
      this.callStartTs = performance.now();
      this.lastClockSec = -1;
    }

    if (!this.unsubSpeech) {
      this.unsubSpeech = onSpeechSignal((ev) => this.handleSpeechSignal(ev));
    }
    if (!this.rafId) {
      this.lastFrameTs = performance.now();
      this.rafId = requestAnimationFrame((ts) => this.tick(ts));
    }
  }

  setMode({ speaking, listening } = {}) {
    if (typeof speaking === 'boolean') {
      this.speaking = speaking;
      if (!speaking) {
        this.speechActive = false;
        this.schedule = [];
      }
    }
    if (typeof listening === 'boolean') {
      this.listening = listening;
    }
  }

  startUtterance(text = '', rate = 1.0) {
    const now = performance.now();
    this.speaking = true;
    this.speechActive = true;
    this.speechStartTs = now;
    this.pauseUntilTs = 0;
    this.lastBoundaryTs = 0;
    this.boundaryImpulse = 0.92;
    this.schedule = buildSyllableSchedule(text, rate || 1.0);
    this.rotTarget = (Math.random() > 0.5 ? 1 : -1) * (1.8 + Math.random() * 1.8);
  }

  triggerPraise() {
    this.joyVel = 135;
    this.rotTarget = (Math.random() > 0.5 ? 1 : -1) * 3.4;
  }

  handleSpeechSignal(ev) {
    const now = performance.now();
    if (ev.type === 'start') {
      this.speechActive = true;
      this.speechStartTs = now;
      this.pauseUntilTs = 0;
      this.lastBoundaryTs = 0;
      this.boundaryImpulse = 0.88;
      this.schedule = buildSyllableSchedule(ev.text, ev.rate || 1.0);
      this.rotTarget = (Math.random() > 0.5 ? 1 : -1) * (1.5 + Math.random() * 1.6);
    } else if (ev.type === 'boundary') {
      this.speechActive = true;
      this.lastBoundaryTs = now;
      this.boundaryImpulse = 0.75 + Math.random() * 0.25;
      if (Math.random() < 0.38) {
        this.rotTarget = (Math.random() - 0.5) * 5.2;
      }
    } else if (ev.type === 'end') {
      this.speechActive = false;
      this.boundaryImpulse = 0;
      this.schedule = [];
      this.pauseUntilTs = now + 380;
    }
  }

  sampleSpeechTarget(now) {
    if (!this.speaking && !this.speechActive) return 0;
    if (!this.speechActive && now < this.pauseUntilTs) return 0;
    const sinceBound = now - this.lastBoundaryTs;
    if (this.lastBoundaryTs > 0 && sinceBound < 240) {
      return Math.max(0.08, this.boundaryImpulse * Math.sin(Math.min(1, sinceBound / 210) * Math.PI));
    }
    if (this.schedule.length) {
      const elapsed = now - this.speechStartTs;
      const last = this.schedule[this.schedule.length - 1];
      const totalDur = Math.max(380, last.t + last.dur);
      const t = elapsed % (totalDur + 240);
      for (let i = 0; i < this.schedule.length; i++) {
        const s = this.schedule[i];
        if (t >= s.t && t <= s.t + s.dur) {
          if (s.pause) return 0;
          return s.peak * Math.sin(((t - s.t) / Math.max(1, s.dur)) * Math.PI);
        }
      }
      return 0.04;
    }
    const t = now * 0.001;
    const phrase = Math.max(0, Math.sin(t * 2.2) * 0.5 + 0.55);
    const syl = Math.pow(Math.abs(Math.sin(t * 10.5)), 1.3);
    return Math.min(1, phrase * syl * 0.95);
  }

  tick(now) {
    if (!this.stageEl || !this.stageEl.isConnected) {
      this.unmount();
      return;
    }
    const dt = Math.min(0.05, Math.max(0.008, (now - this.lastFrameTs) / 1000));
    this.lastFrameTs = now;
    const t = now * 0.001;

    // 1. Live call clock
    if (this.clockEl && this.clockEl.isConnected) {
      const sec = Math.max(0, Math.floor((now - this.callStartTs) / 1000));
      if (sec !== this.lastClockSec) {
        this.lastClockSec = sec;
        const mm = String(Math.floor(sec / 60)).padStart(2, '0');
        const ss = String(sec % 60).padStart(2, '0');
        this.clockEl.textContent = `${mm}:${ss}`;
      }
    }

    // 2. Speech syllable & rigid-body motion
    const targetMouth = this.sampleSpeechTarget(now);
    const isTalk = targetMouth > 0.05 || this.speaking;
    this.mouth += (targetMouth - this.mouth) * Math.min(1, dt * 26);
    const targetEnergy = this.listening
      ? (0.28 + 0.22 * Math.sin(t * 6.4) * Math.sin(t * 2.8))
      : this.mouth;
    this.energy += (targetEnergy - this.energy) * Math.min(1, dt * 16);

    // Real 2-frame hand-painted mouth swap (closed smile <-> open talking beak, ZERO distortion!)
    const nextOpen = this.mouth > 0.34;
    if (this.talkImg && nextOpen !== this.mouthOpen) {
      this.mouthOpen = nextOpen;
      this.talkImg.style.opacity = nextOpen ? '1' : '0';
      if (this.idleImg) this.idleImg.style.opacity = nextOpen ? '0' : '1';
    }

    // Springy joy jump when praising user
    this.joyVel += (-58 * this.joy - 8.8 * this.joyVel) * dt;
    this.joy += this.joyVel * dt;
    if (Math.abs(this.joy) < 0.05 && Math.abs(this.joyVel) < 0.05) { this.joy = 0; this.joyVel = 0; }

    // Playful tilt & speaking bounce (rigid-body only on separate transparent character!)
    if (this.listening) {
      this.rotTarget = 3.2 + Math.sin(t * 1.5) * 0.7;
    } else if (now > this.nextRotTs) {
      this.nextRotTs = now + (isTalk ? 1100 + Math.random() * 1200 : 2600 + Math.random() * 2000);
      this.rotTarget = isTalk
        ? (Math.random() - 0.5) * 5.6
        : (Math.random() - 0.5) * 1.8;
    }
    this.rot += (this.rotTarget - this.rot) * Math.min(1, dt * (isTalk ? 5.5 : 2.4));

    const breathY = Math.sin(t * 2.1) * 2.4;
    const talkBounceY = isTalk ? (-this.mouth * 6.5 - Math.abs(Math.sin(t * 6.0)) * 2.2) : 0;
    const targetY = breathY + talkBounceY + (this.listening ? -4.0 : 0) - Math.max(-6, this.joy);
    this.y += (targetY - this.y) * Math.min(1, dt * 18);

    const targetScale = this.listening
      ? 1.045
      : (isTalk ? (1.012 + this.mouth * 0.022) : (1.0 + Math.sin(t * 2.1) * 0.008));
    this.scale += (targetScale - this.scale) * Math.min(1, dt * 10);

    // Apply PURE GPU rigid transform to the SEPARATED character layer (background moves 0px!)
    if (this.charWrap && this.charWrap.isConnected) {
      this.charWrap.style.transform = `translate3d(-50%, ${this.y.toFixed(2)}px, 0) rotate(${this.rot.toFixed(2)}deg) scale(${this.scale.toFixed(4)})`;
    }

    // 3. Drive 9-bar real-time speech waveform
    if (this.waveBars && this.waveBars.length) {
      const n = this.waveBars.length;
      const activeAmp = (isTalk || this.listening) ? Math.max(0.18, this.energy) : 0.08;
      for (let i = 0; i < n; i++) {
        const centerWeight = 1 - Math.abs(i - (n - 1) / 2) / ((n + 1) / 2);
        const ripple = 0.55 + 0.45 * Math.sin(t * 14.0 + i * 0.92);
        const h = Math.max(0.16, Math.min(1.0, activeAmp * (0.45 + 0.78 * centerWeight) * ripple));
        this.waveBars[i].style.transform = `scaleY(${h.toFixed(3)})`;
      }
    }

    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  unmount() {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this.unsubSpeech) { this.unsubSpeech(); this.unsubSpeech = null; }
    this.stageEl = null;
    this.charWrap = null;
    this.talkImg = null;
    this.idleImg = null;
    this.waveBars = null;
    this.clockEl = null;
    this.speaking = false;
    this.listening = false;
    this.speechActive = false;
    this.schedule = [];
    this.mouthOpen = false;
  }
}

export const videoLiveMotion = new VideoLiveMotionController();
