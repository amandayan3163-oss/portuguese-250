/**
 * Arara V15.1 — 全课程实景互动视频通话视图层（11 语言 × 全 3 年每周微课）
 * 三段式完整流程：
 *   Stage 1 (live):
 *     - phase = 'prompt'     : Arara 发问 + 中文语音教练提示怎么说 + 慢速示范 -> 用户开口 / 快捷跟读
 *     - phase = 'coach_echo' : 用户说完后，Arara 中文点评 + 慢速/常速再示范两遍标准表达 + 一键「再听再读巩固」循环
 *   Stage 2 (feedback): 「刚刚的通话感觉如何？」三档难度自适应评估
 *   Stage 3 (review):   「回顾对话内容」全 6 轮 13 气泡复盘（点击任意气泡即时听地道发音）
 */
import { buildWeeklyVideoLesson, getVideoSceneVisual } from '../../data/courses/video-course-engine.js';
import { renderKineticBar } from './progress-fx.js';
import { getSceneRig } from './video-live-motion.js';

export { buildWeeklyVideoLesson, getVideoSceneVisual };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function createVideoLessonState(lessonScript, courseId = 'pt-BR', zhCoachOn = true) {
  const first = lessonScript.turns[0];
  return {
    script: lessonScript,
    courseId,
    lang: lessonScript.ttsLang || 'pt-BR',
    stage: 'live',          // 'live' | 'feedback' | 'review'
    phase: 'prompt',        // 'prompt' | 'coach_echo'
    turnIdx: 0,
    ccMode: 'bilingual',    // 默认双语：'orig' | 'bilingual' | 'off'
    zhCoachOn: Boolean(zhCoachOn),
    isSpeaking: true,
    speakLabel: '正在播放台词…',
    isListening: false,
    showQuickPanel: false,
    liveDraft: '',
    lastUserReply: '',
    drillCount: 1,
    audioSeqId: 0,
    feedbackChoice: 'just_right',
    history: [
      { who: 'arara', text: first.araraDisplay, speakText: first.araraSpeak, zh: first.araraZh }
    ]
  };
}

export function matchVideoSpokenReply(spoken, turn) {
  if (!spoken || !turn) return false;
  const norm = spoken.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const kws = turn.keywords || [];
  if (!kws.length) return norm.trim().length >= 2;
  return kws.some(k => {
    const nk = k.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return norm.includes(nk);
  });
}

const ICON_CLOSE = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const ICON_REPLAY = `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`;
const ICON_MIC = `<svg viewBox="0 0 24 24" width="20" height="20" fill="#FFFFFF" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/><path d="M12 18v3.5M8.5 21.5h7" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/></svg>`;
const ICON_CHECK = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1CB0F6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

export function renderVideoLessonOverlay(vl, canMic = true) {
  if (!vl) return '';
  const {
    script, stage, phase, turnIdx, ccMode, zhCoachOn,
    isSpeaking, speakLabel, isListening, showQuickPanel, liveDraft,
    drillCount, feedbackChoice, history
  } = vl;

  // === STAGE 2: 刚刚的通话感觉如何？（1:1 复刻）===
  if (stage === 'feedback') {
    const opts = [
      { id: 'too_easy',   label: '太简单了' },
      { id: 'just_right', label: '难度刚刚好' },
      { id: 'too_hard',   label: '太难了' }
    ];
    return `
      <div class="vl-backdrop vl-white-mode" role="dialog" aria-modal="true" aria-label="通话难度反馈">
        <div class="vl-shell vl-white-shell">
          <div class="vl-white-top">
            <button class="vl-close-plain" data-action="vl-close" aria-label="关闭">${ICON_CLOSE}</button>
          </div>
          <div class="vl-fb-body">
            <h1 class="vl-fb-title">刚刚的通话感觉如何？</h1>
            <div class="vl-fb-list">
              ${opts.map(o => {
                const active = feedbackChoice === o.id;
                return `
                  <button class="vl-fb-opt ${active ? 'active' : ''}" data-action="vl-pick-fb" data-val="${o.id}">
                    <span>${esc(o.label)}</span>
                    ${active ? `<span class="vl-fb-chk">${ICON_CHECK}</span>` : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          <div class="vl-white-foot">
            <button class="vl-sky-cta" data-action="vl-to-review">继续</button>
          </div>
        </div>
      </div>
    `;
  }

  // === STAGE 3: 回顾对话内容（全 6 轮 13 气泡点读复盘）===
  if (stage === 'review') {
    return `
      <div class="vl-backdrop vl-white-mode" role="dialog" aria-modal="true" aria-label="回顾对话内容">
        <div class="vl-shell vl-white-shell">
          <div class="vl-rev-head">
            <h1 class="vl-rev-title">回顾对话内容</h1>
            <div class="vl-rev-pill">${esc(script.badge)}</div>
            <div class="vl-rev-sub">点击任意对话气泡即可重听地道发音 🔊</div>
          </div>
          <div class="vl-rev-chat">
            ${history.map((msg, idx) => {
              const isArara = msg.who === 'arara';
              const speakTxt = msg.speakText || msg.text;
              if (isArara) {
                return `
                  <div class="vl-chat-row left">
                    <div class="vl-chat-ava arara">
                      <img src="${script.thumbImg || script.partnerImg}" class="${script.isNativeScene ? 'vl-ava-native' : ''}" alt="Arara" width="44" height="44"/>
                    </div>
                    <button class="vl-bubble left" data-action="vl-speak-line" data-idx="${idx}" data-text="${esc(speakTxt)}" title="点击重听发音">
                      <span>${esc(msg.text)}</span>
                      ${msg.coachNote ? `<small class="vl-bubble-note">✨ ${esc(msg.coachNote)}</small>` : ''}
                    </button>
                  </div>
                `;
              }
              return `
                <div class="vl-chat-row right">
                  <button class="vl-bubble right" data-action="vl-speak-line" data-idx="${idx}" data-text="${esc(speakTxt)}" title="点击重听发音">
                    <span>${esc(msg.text)}</span>
                  </button>
                  <div class="vl-chat-ava user">
                    <img src="${script.userImg}" alt="我" width="44" height="44"/>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="vl-white-foot">
            <button class="vl-sky-cta" data-action="vl-finish">继续</button>
          </div>
        </div>
      </div>
    `;
  }

  // === STAGE 1: 全屏 2.5D 沉浸式实景视频对话 ===
  const turn = script.turns[turnIdx] || script.turns[0];
  const totalInteractive = Math.max(1, script.turns.length - 1);
  const isClosing = Boolean(turn.isClosing);
  const progressPct = isClosing
    ? 100
    : Math.min(98, Math.round(((turnIdx + (phase === 'coach_echo' ? 0.85 : 0.35)) / totalInteractive) * 100));
  const isEcho = phase === 'coach_echo' && !isClosing;
  const standardLine = turn.politeUpgrade || turn.modelReply || '';
  const standardTip = turn.politeZh || turn.modelZh || '';

  return `
    <div class="vl-backdrop" role="dialog" aria-modal="true" aria-label="Arara 实景视频通话课">
      <div class="vl-shell">
        <!-- Top Overlay: Close X + Progress Bar + Chinese Voice Coach Toggle -->
        <div class="vl-stage-top">
          <button class="vl-close-stage" data-action="vl-close" aria-label="退出视频课">${ICON_CLOSE}</button>
          ${renderKineticBar({
            id: 'video-top',
            pct: progressPct,
            theme: isClosing ? 'gold' : 'green',
            rewardFull: isClosing,
            size: 'md',
            railCls: 'vl-prog-track',
            railStyle: 'flex:1'
          })}
          <button class="vl-coach-toggle ${zhCoachOn ? 'on' : ''}" data-action="vl-toggle-zh" title="开启/关闭中文语音引导与跟读示范">
            ${zhCoachOn ? '🔊 中文引导' : '🔇 纯外语'}
          </button>
          <button class="vl-coach-toggle" data-action="vl-voice-modal" title="挑选更圆润的中文真人/神经音色" style="padding:5px 8px">🎙️</button>
        </div>

        <!-- Subtle Round Counter & Live Call Status -->
        <div class="vl-round-badge">
          <span><i class="vl-rec-dot" aria-hidden="true"></i> <b class="vl-call-clock">00:00</b> · ${isClosing ? '🎉 通话总结' : `第 ${turnIdx + 1}/${totalInteractive} 轮 · ${esc(script.sceneLabel || '实景对话')}`}</span>
          <em class="vl-live-pill ${isListening ? 'listening' : ''}" style="${(isSpeaking || isListening) ? '' : 'display:none'}">● ${esc(isListening ? '正在认真听你说…' : (speakLabel || '示范中'))}</em>
        </div>

        <!-- Live2D Speech-Reactive Animated Video Call Stage -->
        ${(() => {
          const rig = getSceneRig(script.bgImg);
          const atmoHtml = rig.atmo === 'steam'
            ? `<div class="vl-atmo atmo-steam" aria-hidden="true"><span></span><span></span><span></span></div>`
            : rig.atmo === 'sunset'
              ? `<div class="vl-atmo atmo-sunset" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>`
              : `<div class="vl-atmo atmo-sunlight" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>`;
          return `<div class="vl-stage ${script.isNativeScene ? 'native-scene' : ''} ${isSpeaking ? 'speaking' : ''} ${isListening ? 'listening' : ''} ${isEcho ? 'praising' : ''}" data-bg="${esc(script.bgImg)}">
          <!-- Layer 1: Instant poster image (also graceful CSS-animated fallback if WebGL is unavailable) -->
          <img src="${script.bgImg}" alt="实景背景" class="vl-bg-img ${script.isNativeScene ? 'vl-native-art' : ''}" decoding="async"/>
          <!-- Layer 1B: WebGL Live2D real-time beak/blink/nod/tilt/breath canvas -->
          ${script.isNativeScene ? `<div class="vl-live-canvas-host" aria-hidden="true"></div>` : ''}
          <!-- Layer 1C: Scene-matched ambient atmosphere particles -->
          ${script.isNativeScene ? atmoHtml : ''}
          <!-- Layer 1D: Floating speech notes & praise sparkles -->
          ${script.isNativeScene ? `
            <div class="vl-talk-sparks" aria-hidden="true">
              <span>♪</span><span>✦</span><span>♫</span><span>✨</span>
            </div>
            <div class="vl-live-wave ${isListening ? 'listening' : ''}" style="${(isSpeaking || isListening) ? '' : 'display:none'}" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
          ` : `
            <!-- Layer 2: Animated Arara Character -->
            <div class="vl-char-wrap ${script.openStage ? 'open-stage' : ''} ${isSpeaking ? 'talking' : isListening ? 'listening' : 'idle'}">
              ${script.bd === 'cafe' ? `
                <svg class="vl-steam-svg" viewBox="0 0 60 70" fill="none" aria-hidden="true">
                  <path class="vl-st1" d="M20 62 C14 48, 26 36, 18 18" stroke="rgba(255,255,255,0.72)" stroke-width="4" stroke-linecap="round"/>
                  <path class="vl-st2" d="M36 60 C42 46, 30 34, 38 14" stroke="rgba(255,255,255,0.58)" stroke-width="3.2" stroke-linecap="round"/>
                </svg>
              ` : ''}
              <img src="${script.partnerImg}" alt="${esc(script.partnerName)}" class="vl-char-img" decoding="async"/>
              <div class="vl-speak-eq" style="${isSpeaking ? '' : 'display:none'}" aria-hidden="true">
                <span></span><span></span><span></span><span></span>
              </div>
            </div>

            <!-- Layer 3: Foreground Counter Overlay (2.5D depth!) -->
            ${script.counterFgImg ? `<img src="${script.counterFgImg}" alt="" class="vl-counter-fg" aria-hidden="true"/>` : ''}
          `}`;
        })()}

          <!-- Phase B: Coach Consolidation Echo Card (用户说完后，Arara 再说一遍标准表达 + 巩固多读几遍！) -->
          ${isEcho ? `
            <div class="vl-coach-card">
              <div class="vl-coach-head">
                <span class="vl-coach-tag">🎓 标准表达示范 · 巩固跟读</span>
                <span class="vl-drill-pill">🔁 已跟读 ${drillCount} 遍</span>
              </div>
              <button class="vl-coach-model" data-action="vl-play-model" title="点击慢速 + 自然语速各听一遍">
                <strong>${esc(standardLine)}</strong>
                <span class="vl-model-spk">🔊 听示范</span>
              </button>
              <div class="vl-coach-tip">${esc(standardTip)}</div>
              <div class="vl-coach-actions">
                <button class="vl-coach-btn drill" data-action="vl-drill-again">
                  🔁 再听再读一遍
                </button>
                <button class="vl-coach-btn next" data-action="vl-next-turn">
                  ➡️ ${turnIdx + 1 >= totalInteractive ? '听道别收尾' : '下一轮对话'}
                </button>
              </div>
            </div>
          ` : ''}

          <!-- Phase A: Guided Reply Tray (when user taps mic or asks for guide) -->
          ${!isClosing && !isEcho && (showQuickPanel || isListening) ? `
            <div class="vl-quick-tray">
              <div class="vl-quick-head">
                <span>${isListening ? '🎙️ 正在聆听，请开口跟读（或点下方句芯片）：' : '💡 试着这样开口（点一下即可跟读回复）：'}</span>
                ${liveDraft ? `<em class="vl-draft-txt">“${esc(liveDraft)}”</em>` : ''}
              </div>
              <div class="vl-quick-list">
                ${(turn.quickReplies || []).map((qr, qi) => `
                  <button class="vl-quick-chip" data-action="vl-quick-reply" data-idx="${qi}">
                    <strong>${esc(qr.text)}</strong>
                    <small>${esc(qr.zh)}</small>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Layer 4: Floating Dark Translucent Subtitle Pill -->
          ${ccMode !== 'off' && !isEcho ? `
            <button class="vl-subtitle-pill" data-action="vl-cc" title="点击切换双语 / 原语 / 隐藏字幕">
              <span class="vl-sub-main">${esc(turn.araraDisplay)}</span>
              ${ccMode === 'bilingual' && turn.araraZh ? `<span class="vl-sub-zh">${esc(turn.araraZh)}</span>` : ''}
              ${ccMode === 'bilingual' && !isClosing && turn.modelReply ? `<span class="vl-sub-hint">💬 试着说：${esc(turn.modelReply)}（${esc(turn.modelZh || '')}）</span>` : ''}
            </button>
          ` : ''}
        </div>

        <!-- Bottom Deep-Slate Control Dock -->
        <div class="vl-dock">
          <button class="vl-dock-round" data-action="vl-replay" title="重播当前示范与中文提示" aria-label="重播">
            ${ICON_REPLAY}
          </button>

          ${isClosing ? `
            <button class="vl-dock-mic closing" data-action="vl-to-feedback">
              <span>✨ 完成通话 · 去评价</span>
            </button>
          ` : isEcho ? `
            <button class="vl-dock-mic ${isListening ? 'recording' : 'closing'}" data-action="vl-next-turn">
              <span>➡️ 巩固完成 · 下一轮</span>
            </button>
          ` : `
            <button class="vl-dock-mic ${isListening ? 'recording' : ''}" data-action="vl-mic">
              ${ICON_MIC}
              <span>${isListening ? '正在聆听…点此完成' : (canMic ? '轻点后开始说' : '轻点选择开口')}</span>
            </button>
          `}

          <button class="vl-dock-cc ${ccMode === 'off' ? 'muted' : ccMode === 'bilingual' ? 'bilingual' : ''}" data-action="vl-cc" title="切换字幕：双语 / 原语 / 隐藏" aria-label="字幕开关">
            <span>CC</span>
          </button>
        </div>
      </div>
    </div>
  `;
}
