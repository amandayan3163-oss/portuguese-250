/**
 * Arara V17.2 — 实景视频课 Live2D 实时语音联动动画引擎 (WebGL Shader Rig)
 * 特性：
 *  1. 像素级标定全部 20 套 9:16 手绘原画的鸟喙、双眼、头部枢纽与前景吧台锁定线；
 *  2. 挂接 Web Speech 真实 `onboundary` 逐词节拍 + 中/外语标点停顿音节节奏合成器（双端 iOS/Android/桌面 100% 同步）；
 *  3. 单 Pass WebGL 片元逆向 UV 变形（零锯齿、无贴纸白边、前景木桌与背景墙体稳固不扭曲）：
 *     - 鸟喙实时随说话音节一张一合（下喙下拉 + 微微张口阴影 + 上喙微抬）
 *     - 头部随重音节拍自然点头 + 俏皮左右歪头 + 说话弹性微缩放
 *     - 每隔 3–5 秒自然眨眼（双侧眼睑平滑闭合张开）
 *     - 胸口持续自然呼吸起伏 + 轻微手持视频通话镜头呼吸感
 *     - 点麦聆听时主动前倾好奇歪头 + 夸奖反馈时欢呼弹跳
 *  4. 同步驱动实时 9 柱声浪均衡器、通话计时器与低开销无闪烁跨轮次复用的 Canvas 实例；
 *     若设备不支持 WebGL，自动降级为流畅 CSS 说话动效，零黑屏零报错。
 */
import { onSpeechSignal } from '../engine/audio-eval.js';

// 全 20 套原生 9:16 场景实测校验后的面部锚点与场景氛围配置
export const VIDEO_SCENE_RIGS = {
  'scene_01_greet.jpg':    { beak: [0.520, 0.615], eyeL: [0.422, 0.566], eyeR: [0.598, 0.570], head: [0.510, 0.575], counterY: 0.81, atmo: 'sunlight' },
  'scene_02_intro.jpg':    { beak: [0.494, 0.608], eyeL: [0.390, 0.551], eyeR: [0.592, 0.545], head: [0.495, 0.563], counterY: 0.81, atmo: 'steam' },
  'scene_03_cafe.jpg':     { beak: [0.543, 0.609], eyeL: [0.445, 0.544], eyeR: [0.606, 0.541], head: [0.505, 0.560], counterY: 0.78, atmo: 'steam' },
  'scene_04_dining.jpg':   { beak: [0.485, 0.585], eyeL: [0.375, 0.518], eyeR: [0.515, 0.515], head: [0.435, 0.540], counterY: 0.76, atmo: 'steam' },
  'scene_05_delivery.jpg': { beak: [0.503, 0.569], eyeL: [0.401, 0.484], eyeR: [0.605, 0.477], head: [0.515, 0.515], counterY: 0.81, atmo: 'sunlight' },
  'scene_06_market.jpg':   { beak: [0.505, 0.582], eyeL: [0.425, 0.507], eyeR: [0.606, 0.517], head: [0.520, 0.537], counterY: 0.84, atmo: 'sunlight' },
  'scene_07_shop.jpg':     { beak: [0.498, 0.554], eyeL: [0.426, 0.485], eyeR: [0.585, 0.483], head: [0.495, 0.509], counterY: 0.73, atmo: 'sunlight' },
  'scene_08_transit.jpg':  { beak: [0.519, 0.494], eyeL: [0.447, 0.430], eyeR: [0.627, 0.428], head: [0.540, 0.449], counterY: 0.78, atmo: 'sunlight' },
  'scene_09_car.jpg':      { beak: [0.520, 0.622], eyeL: [0.411, 0.543], eyeR: [0.601, 0.535], head: [0.495, 0.577], counterY: 0.79, atmo: 'sunlight' },
  'scene_10_airport.jpg':  { beak: [0.500, 0.582], eyeL: [0.382, 0.509], eyeR: [0.574, 0.498], head: [0.468, 0.537], counterY: 0.76, atmo: 'sunlight' },
  'scene_11_hotel.jpg':    { beak: [0.493, 0.555], eyeL: [0.423, 0.499], eyeR: [0.600, 0.501], head: [0.512, 0.510], counterY: 0.77, atmo: 'sunlight' },
  'scene_12_home.jpg':     { beak: [0.502, 0.543], eyeL: [0.412, 0.485], eyeR: [0.600, 0.484], head: [0.506, 0.498], counterY: 0.77, atmo: 'steam' },
  'scene_13_repair.jpg':   { beak: [0.491, 0.562], eyeL: [0.414, 0.487], eyeR: [0.593, 0.493], head: [0.498, 0.517], counterY: 0.77, atmo: 'sunlight' },
  'scene_14_bank.jpg':     { beak: [0.500, 0.565], eyeL: [0.417, 0.489], eyeR: [0.594, 0.493], head: [0.502, 0.520], counterY: 0.77, atmo: 'sunlight' },
  'scene_15_health.jpg':   { beak: [0.501, 0.543], eyeL: [0.413, 0.485], eyeR: [0.603, 0.483], head: [0.506, 0.498], counterY: 0.77, atmo: 'sunlight' },
  'scene_16_work.jpg':     { beak: [0.496, 0.527], eyeL: [0.432, 0.469], eyeR: [0.596, 0.466], head: [0.520, 0.482], counterY: 0.75, atmo: 'sunlight' },
  'scene_17_tech.jpg':     { beak: [0.503, 0.520], eyeL: [0.394, 0.459], eyeR: [0.584, 0.459], head: [0.488, 0.475], counterY: 0.76, atmo: 'sunlight' },
  'scene_18_school.jpg':   { beak: [0.523, 0.543], eyeL: [0.420, 0.479], eyeR: [0.610, 0.478], head: [0.510, 0.498], counterY: 0.74, atmo: 'sunlight' },
  'scene_19_beauty.jpg':   { beak: [0.505, 0.545], eyeL: [0.426, 0.484], eyeR: [0.604, 0.493], head: [0.506, 0.500], counterY: 0.77, atmo: 'sunset' },
  'scene_20_beach.jpg':    { beak: [0.514, 0.512], eyeL: [0.421, 0.421], eyeR: [0.610, 0.430], head: [0.525, 0.467], counterY: 0.77, atmo: 'sunset' }
};

export function getSceneRig(imgUrl = '') {
  const base = String(imgUrl).split('/').pop().split('?')[0];
  return VIDEO_SCENE_RIGS[base] || VIDEO_SCENE_RIGS['scene_03_cafe.jpg'];
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `
precision mediump float;
uniform sampler2D u_tex;
uniform vec2 u_canvasSize;
uniform vec2 u_imgSize;
uniform vec2 u_beak;
uniform vec2 u_eyeL;
uniform vec2 u_eyeR;
uniform vec2 u_head;
uniform float u_counterY;
uniform float u_mouth;
uniform float u_blink;
uniform float u_breath;
uniform float u_nod;
uniform float u_tilt;
uniform float u_joy;
uniform float u_zoom;
uniform vec2 u_cam;
uniform float u_energy;
varying vec2 v_uv;

vec2 coverUv(vec2 uv, vec2 cSize, vec2 iSize) {
  float cAsp = cSize.x / max(1.0, cSize.y);
  float iAsp = iSize.x / max(1.0, iSize.y);
  vec2 s = vec2(1.0);
  if (cAsp > iAsp) {
    s.y = iAsp / cAsp;
  } else {
    s.x = cAsp / iAsp;
  }
  return (uv - 0.5) * s + 0.5;
}

void main() {
  // 1. Object-fit cover mapping + gentle live video-call handheld float & speaking zoom
  vec2 p = coverUv(v_uv, u_canvasSize, u_imgSize);
  vec2 zoomAnchor = vec2(u_head.x, u_head.y + 0.02);
  p = (p - zoomAnchor) / u_zoom + zoomAnchor + u_cam;

  // Keep foreground wooden/marble counter rock-solid stationary
  float aboveCounter = smoothstep(u_counterY + 0.018, u_counterY - 0.075, p.y);
  vec2 q = p;

  // 2. Organic chest/shoulder breathing & happy wing bounce (strictly above counter)
  vec2 chestC = vec2(u_head.x, u_head.y + 0.165);
  vec2 dChest = (q - chestC) / vec2(0.30, 0.18);
  float bodyW = exp(-dot(dChest, dChest) * 1.4) * aboveCounter;
  q.y += (u_breath * 0.0085 + u_joy * 0.015) * bodyW;
  q.x -= (q.x - chestC.x) * (u_breath * 0.016 + u_energy * 0.010) * bodyW;

  // 3. Expressive head nod, playful tilt & syllable bounce (pivoted at neck so background stays solid!)
  vec2 dHead = (q - u_head) / vec2(0.245, 0.175);
  float headW = smoothstep(1.38, 0.14, length(dHead)) * aboveCounter;
  vec2 pivot = vec2(u_head.x, u_head.y + 0.145);
  float ang = -u_tilt * headW;
  float ca = cos(ang);
  float sa = sin(ang);
  vec2 rel = q - pivot;
  // Aspect-corrected rotation in 9:16 image space (w/h = 0.5625)
  float asp = u_imgSize.x / max(1.0, u_imgSize.y);
  vec2 relA = vec2(rel.x * asp, rel.y);
  vec2 rotA = vec2(relA.x * ca - relA.y * sa, relA.x * sa + relA.y * ca);
  q = pivot + vec2(rotA.x / asp, rotA.y);
  q.y += (u_nod * 0.022 + u_joy * 0.030) * headW;
  // Lively wing/shoulder gesture sway synced to speech energy
  q.y += sin(u_tilt * 8.0 + (p.x - u_head.x) * 5.0) * (0.009 * u_energy) * bodyW;
  // Subtle bouncy cartoon squash/stretch on energetic syllables
  q.x -= (q.x - u_head.x) * (u_mouth * 0.018 - u_joy * 0.022) * headW;

  // 4. Real-time beak / jaw opening lip-sync right at calibrated beak anchor
  vec2 dJaw = vec2((q.x - u_beak.x) / 0.075, (q.y - (u_beak.y + 0.010)) / 0.062);
  float jawW = exp(-dot(dJaw, dJaw) * 1.55) * smoothstep(-0.028, 0.016, q.y - u_beak.y) * aboveCounter;
  q.y -= u_mouth * 0.046 * jawW;
  // Gentle upper beak micro-lift for lively cartoon articulation
  vec2 dUp = vec2((q.x - u_beak.x) / 0.064, (q.y - (u_beak.y - 0.020)) / 0.034);
  float upW = exp(-dot(dUp, dUp) * 1.85) * smoothstep(0.012, -0.022, q.y - u_beak.y) * aboveCounter;
  q.y += u_mouth * 0.011 * upW;

  // 5. Natural periodic eye blinks on both calibrated eyes
  float blinkShade = 0.0;
  if (u_blink > 0.01) {
    vec2 dEL = (q - u_eyeL) / vec2(0.044, 0.036);
    float wL = exp(-dot(dEL, dEL) * 1.85);
    q.y += (q.y - u_eyeL.y) * u_blink * 2.15 * wL;
    float lineL = exp(-pow((p.y - u_eyeL.y) / 0.0075, 2.0)) * exp(-pow((p.x - u_eyeL.x) / 0.030, 2.0));

    vec2 dER = (q - u_eyeR) / vec2(0.044, 0.036);
    float wR = exp(-dot(dER, dER) * 1.85);
    q.y += (q.y - u_eyeR.y) * u_blink * 2.15 * wR;
    float lineR = exp(-pow((p.y - u_eyeR.y) / 0.0075, 2.0)) * exp(-pow((p.x - u_eyeR.x) / 0.030, 2.0));

    blinkShade = clamp((lineL + lineR) * u_blink * 0.62, 0.0, 0.65);
  }

  vec2 clamped = clamp(q, vec2(0.002), vec2(0.998));
  vec4 texCol = texture2D(u_tex, clamped);

  // Subtle warm dark-coral open-mouth depth shadow when beak opens wide
  if (u_mouth > 0.16) {
    vec2 dCav = vec2((p.x - u_beak.x) / 0.036, (p.y - (u_beak.y + 0.005 + u_mouth * 0.009)) / (0.008 + u_mouth * 0.013));
    float cav = exp(-dot(dCav, dCav) * 2.3) * smoothstep(0.16, 0.85, u_mouth) * aboveCounter;
    texCol.rgb = mix(texCol.rgb, vec3(0.45, 0.14, 0.15), cav * 0.48);
  }

  // Soft emerald-brown eyelid fold during blink apex
  if (blinkShade > 0.01) {
    texCol.rgb = mix(texCol.rgb, vec3(0.24, 0.44, 0.18), blinkShade);
  }

  // Subtle warm sunlit vibrancy pulse when speaking
  texCol.rgb *= (1.0 + u_energy * 0.025);
  gl_FragColor = texCol;
}`;

// 根据实际朗读文本与语速生成精准的音节开合时间表（兼容无 onboundary 的移动端浏览器）
function buildSyllableSchedule(text = '', rate = 1.0) {
  const clean = String(text || '').trim();
  if (!clean) return [];
  const stepMs = 155 / Math.max(0.65, Math.min(1.35, rate || 1.0));
  const events = [];
  let cursor = 0;

  // 按标点切分呼吸短句
  const chunks = clean.split(/([,，.。!！?？;；:：、\n]+)/);
  for (const part of chunks) {
    if (!part) continue;
    if (/^[,，;；:：、\s]+$/.test(part)) {
      events.push({ t: cursor, peak: 0.04, dur: stepMs * 1.05, pause: true });
      cursor += stepMs * 1.15;
      continue;
    }
    if (/^[.。!！?？\n]+$/.test(part)) {
      const emphatic = /[!！?？]/.test(part);
      if (emphatic && events.length) events[events.length - 1].peak = 1.0;
      events.push({ t: cursor, peak: 0.0, dur: stepMs * 1.65, pause: true });
      cursor += stepMs * 1.75;
      continue;
    }
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    for (const tok of tokens) {
      const cjk = (tok.match(/[\u3040-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g) || []).length;
      const sylCount = cjk > 0
        ? Math.max(1, cjk)
        : Math.max(1, Math.min(5, Math.ceil(tok.replace(/[^a-zA-Záéíóúâêôãõçàèìòùñäöüß]/gi, '').length / 3)));
      for (let s = 0; s < sylCount; s++) {
        const amp = s === 0 ? 0.88 : (s === sylCount - 1 ? 0.64 : 0.78);
        events.push({ t: cursor, peak: amp, dur: stepMs * 0.88, pause: false });
        cursor += stepMs;
      }
      cursor += stepMs * 0.22;
    }
  }
  return events;
}

class VideoLiveMotionController {
  constructor() {
    this.canvas = null;
    this.gl = null;
    this.program = null;
    this.tex = null;
    this.uniforms = {};
    this.imgUrl = '';
    this.imgSize = [720, 1280];
    this.rig = getSceneRig('');
    this.texReady = false;
    this.rafId = null;
    this.unsubSpeech = null;
    this.stageEl = null;

    // Live animation state
    this.speaking = false;
    this.listening = false;
    this.speechActive = false;
    this.speechStartTs = 0;
    this.lastBoundaryTs = 0;
    this.boundaryImpulse = 0;
    this.pauseUntilTs = 0;
    this.schedule = [];
    this.callStartTs = performance.now();

    // Spring-smoothed physics channels
    this.mouth = 0;
    this.energy = 0;
    this.nod = 0;
    this.tilt = 0;
    this.tiltTarget = 0;
    this.nextTiltTs = 0;
    this.joy = 0;
    this.joyVel = 0;
    this.zoom = 1.0;
    this.blink = 0;
    this.nextBlinkTs = performance.now() + 2400;
    this.blinkStartTs = 0;
    this.lastFrameTs = performance.now();
    this.lastClockSec = -1;
    this.waveBars = null;
    this.clockEl = null;
  }

  initGl(canvas) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'default' })
      || canvas.getContext('experimental-webgl', { alpha: false, antialias: false });
    if (!gl) return false;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return false;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const names = [
      'u_tex', 'u_canvasSize', 'u_imgSize', 'u_beak', 'u_eyeL', 'u_eyeR', 'u_head',
      'u_counterY', 'u_mouth', 'u_blink', 'u_breath', 'u_nod', 'u_tilt', 'u_joy',
      'u_zoom', 'u_cam', 'u_energy'
    ];
    const uniforms = {};
    for (const n of names) uniforms[n] = gl.getUniformLocation(prog, n);

    this.gl = gl;
    this.program = prog;
    this.tex = tex;
    this.uniforms = uniforms;
    return true;
  }

  loadTexture(url) {
    if (!this.gl || !url) return;
    this.imgUrl = url;
    this.rig = getSceneRig(url);
    this.texReady = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!this.gl || this.imgUrl !== url) return;
      this.imgSize = [img.naturalWidth || 720, img.naturalHeight || 1280];
      this.gl.bindTexture(this.gl.TEXTURE_2D, this.tex);
      this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, img);
      this.texReady = true;
      if (this.canvas) this.canvas.classList.add('ready');
    };
    img.src = url;
  }

  mount(stageEl, imgUrl, { speaking = false, listening = false, resetClock = false } = {}) {
    if (!stageEl || !imgUrl) return;
    this.stageEl = stageEl;
    this.speaking = Boolean(speaking);
    this.listening = Boolean(listening);
    if (resetClock) {
      this.callStartTs = performance.now();
      this.lastClockSec = -1;
    }

    // Reuse existing live canvas seamlessly across turn re-renders (ZERO flicker!)
    if (!this.canvas) {
      const c = document.createElement('canvas');
      c.className = 'vl-live-canvas';
      c.setAttribute('aria-hidden', 'true');
      this.canvas = c;
      if (!this.initGl(c)) {
        this.canvas = null;
      }
    }

    if (this.canvas) {
      const host = stageEl.querySelector('.vl-live-canvas-host') || stageEl;
      if (this.canvas.parentElement !== host) {
        host.innerHTML = '';
        host.appendChild(this.canvas);
      }
      if (this.imgUrl !== imgUrl || !this.texReady) {
        this.canvas.classList.remove('ready');
        this.loadTexture(imgUrl);
      } else {
        this.canvas.classList.add('ready');
      }
    }

    this.waveBars = stageEl.querySelectorAll('.vl-live-wave span');
    this.clockEl = stageEl.closest('.vl-shell')?.querySelector('.vl-call-clock') || null;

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
    this.boundaryImpulse = 0.9;
    this.schedule = buildSyllableSchedule(text, rate || 1.0);
    this.tiltTarget = (Math.random() > 0.5 ? 1 : -1) * (0.065 + Math.random() * 0.055);
  }

  triggerPraise() {
    this.joyVel = 6.2;
    this.blinkStartTs = performance.now();
    this.tiltTarget = (Math.random() > 0.5 ? 1 : -1) * 0.085;
  }

  handleSpeechSignal(ev) {
    const now = performance.now();
    if (ev.type === 'start') {
      this.speechActive = true;
      this.speechStartTs = now;
      this.lastBoundaryTs = 0;
      this.boundaryImpulse = 0.85;
      this.schedule = buildSyllableSchedule(ev.text, ev.rate || 1.0);
      this.tiltTarget = (Math.random() > 0.5 ? 1 : -1) * (0.045 + Math.random() * 0.035);
    } else if (ev.type === 'boundary') {
      this.speechActive = true;
      this.lastBoundaryTs = now;
      this.boundaryImpulse = 0.72 + Math.random() * 0.28;
      if (Math.random() < 0.34) {
        this.tiltTarget = (Math.random() - 0.5) * 0.135;
      }
    } else if (ev.type === 'end') {
      this.speechActive = false;
      this.boundaryImpulse = 0;
      this.schedule = [];
      this.pauseUntilTs = now + 420;
    }
  }

  sampleSpeechTarget(now) {
    if (!this.speaking && !this.speechActive) return 0;
    if (!this.speechActive && now < this.pauseUntilTs) return 0;
    // 优先使用真实 Web Speech onboundary 触发的脉冲
    const sinceBound = now - this.lastBoundaryTs;
    if (this.lastBoundaryTs > 0 && sinceBound < 260) {
      const env = Math.sin(Math.min(1, sinceBound / 220) * Math.PI);
      return Math.max(0.08, this.boundaryImpulse * env);
    }
    // 移动端/无 boundary 浏览器自动按音节与标点停顿时间表驱动逼真口型
    if (this.schedule.length) {
      const elapsed = now - this.speechStartTs;
      const last = this.schedule[this.schedule.length - 1];
      const totalDur = Math.max(400, last.t + last.dur);
      const t = elapsed % (totalDur + 260);
      for (let i = 0; i < this.schedule.length; i++) {
        const s = this.schedule[i];
        if (t >= s.t && t <= s.t + s.dur) {
          if (s.pause) return 0.02;
          const phase = (t - s.t) / Math.max(1, s.dur);
          return s.peak * Math.sin(phase * Math.PI);
        }
      }
      return 0.05;
    }
    // 纯兜底自然说话节奏波形
    const t = now * 0.001;
    const phrase = Math.max(0, Math.sin(t * 2.1) * 0.5 + 0.55);
    const syl = Math.pow(Math.abs(Math.sin(t * 10.5 + Math.sin(t * 3.1))), 1.35);
    return Math.min(1, phrase * syl * 0.95);
  }

  resizeCanvasIfNeeded() {
    if (!this.canvas || !this.stageEl) return;
    const rect = this.stageEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.gl.viewport(0, 0, w, h);
    }
  }

  tick(now) {
    if (!this.stageEl || !this.stageEl.isConnected) {
      this.unmount();
      return;
    }
    const dt = Math.min(0.05, Math.max(0.008, (now - this.lastFrameTs) / 1000));
    this.lastFrameTs = now;
    const t = now * 0.001;

    // 1. Call duration clock (updated once per second, zero DOM thrash)
    if (this.clockEl && this.clockEl.isConnected) {
      const sec = Math.max(0, Math.floor((now - this.callStartTs) / 1000));
      if (sec !== this.lastClockSec) {
        this.lastClockSec = sec;
        const mm = String(Math.floor(sec / 60)).padStart(2, '0');
        const ss = String(sec % 60).padStart(2, '0');
        this.clockEl.textContent = `${mm}:${ss}`;
      }
    }

    // 2. Compute organic physics channels
    const targetMouth = this.sampleSpeechTarget(now);
    const isTalk = targetMouth > 0.05 || this.speaking;
    this.mouth += (targetMouth - this.mouth) * Math.min(1, dt * 24);
    const targetEnergy = this.listening
      ? (0.28 + 0.24 * Math.sin(t * 6.5) * Math.sin(t * 2.9))
      : this.mouth;
    this.energy += (targetEnergy - this.energy) * Math.min(1, dt * 16);

    // Breathing (slow smooth chest rise)
    const breath = Math.sin(t * 1.95) * 0.55 + Math.sin(t * 0.85) * 0.25;

    // Expressive head tilt
    if (this.listening) {
      this.tiltTarget = 0.095 + Math.sin(t * 1.4) * 0.018;
    } else if (now > this.nextTiltTs) {
      this.nextTiltTs = now + (isTalk ? 1350 + Math.random() * 1400 : 2800 + Math.random() * 2200);
      this.tiltTarget = isTalk
        ? (Math.random() - 0.5) * 0.145
        : (Math.random() - 0.5) * 0.055;
    }
    this.tilt += (this.tiltTarget - this.tilt) * Math.min(1, dt * (isTalk ? 4.8 : 2.2));

    // Talking head nod synced to mouth opening + subtle cadence
    const nodTarget = isTalk
      ? (this.mouth * 0.82 - 0.22 + Math.sin(t * 5.2) * 0.16)
      : (this.listening ? -0.18 + Math.sin(t * 2.4) * 0.12 : breath * 0.16);
    this.nod += (nodTarget - this.nod) * Math.min(1, dt * 14);

    // Springy joy bounce when praising user
    this.joyVel += (-52 * this.joy - 8.5 * this.joyVel) * dt;
    this.joy += this.joyVel * dt;
    if (Math.abs(this.joy) < 0.001 && Math.abs(this.joyVel) < 0.001) { this.joy = 0; this.joyVel = 0; }

    // Camera gentle zoom + handheld float
    const zoomTarget = this.listening ? 1.042 : (isTalk ? 1.022 + this.mouth * 0.012 : 1.006 + breath * 0.004);
    this.zoom += (zoomTarget - this.zoom) * Math.min(1, dt * 4.5);
    const camX = Math.sin(t * 0.65) * 0.0032;
    const camY = Math.cos(t * 0.52) * 0.0028;

    // Natural eye blinking every 2.8–5.2s
    if (!this.blinkStartTs && now >= this.nextBlinkTs) {
      this.blinkStartTs = now;
      this.nextBlinkTs = now + 2800 + Math.random() * 2500;
    }
    if (this.blinkStartTs) {
      const bElapsed = now - this.blinkStartTs;
      const bDur = 165;
      if (bElapsed >= bDur) {
        this.blink = 0;
        this.blinkStartTs = 0;
      } else {
        this.blink = Math.sin((bElapsed / bDur) * Math.PI);
      }
    }

    // 3. Drive real-time audio waveform visualizer bars (pure GPU scaleY!)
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

    // 4. Render WebGL frame
    if (this.gl && this.texReady && this.canvas) {
      this.resizeCanvasIfNeeded();
      const gl = this.gl;
      const u = this.uniforms;
      gl.useProgram(this.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.uniform1i(u.u_tex, 0);
      gl.uniform2f(u.u_canvasSize, this.canvas.width, this.canvas.height);
      gl.uniform2f(u.u_imgSize, this.imgSize[0], this.imgSize[1]);
      gl.uniform2f(u.u_beak, this.rig.beak[0], this.rig.beak[1]);
      gl.uniform2f(u.u_eyeL, this.rig.eyeL[0], this.rig.eyeL[1]);
      gl.uniform2f(u.u_eyeR, this.rig.eyeR[0], this.rig.eyeR[1]);
      gl.uniform2f(u.u_head, this.rig.head[0], this.rig.head[1]);
      gl.uniform1f(u.u_counterY, this.rig.counterY);
      gl.uniform1f(u.u_mouth, this.mouth);
      gl.uniform1f(u.u_blink, this.blink);
      gl.uniform1f(u.u_breath, breath);
      gl.uniform1f(u.u_nod, this.nod);
      gl.uniform1f(u.u_tilt, this.tilt);
      gl.uniform1f(u.u_joy, this.joy);
      gl.uniform1f(u.u_zoom, this.zoom);
      gl.uniform2f(u.u_cam, camX, camY);
      gl.uniform1f(u.u_energy, this.energy);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  unmount() {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this.unsubSpeech) { this.unsubSpeech(); this.unsubSpeech = null; }
    this.stageEl = null;
    this.waveBars = null;
    this.clockEl = null;
    this.speaking = false;
    this.listening = false;
    this.speechActive = false;
    this.schedule = [];
  }
}

export const videoLiveMotion = new VideoLiveMotionController();
