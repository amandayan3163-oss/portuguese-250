/**
 * Arara V15.0 — 实景互动视频通话课程模块（100% 免费极简 MVP · 零付费 API）
 * 1:1 复刻三段式沉浸视频课流程：
 *   Stage 1 (live):     全屏 2.5D 咖啡馆实景 + 呼吸/说话动画咖啡师 Arara + CC 字幕 + Web Speech 开口识别 + 零卡顿快捷开口
 *   Stage 2 (feedback): 「刚刚的通话感觉如何？」三档难度自适应评估
 *   Stage 3 (review):   「回顾对话内容」全对话双气泡复盘（点击任意气泡即时听原生发音）
 */

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const VIDEO_SCRIPTS_BY_LANG = {
  'pt-BR': {
    id: 'vid_w1_cafe',
    badge: '☕ 咖啡馆早间点单 · 第1段',
    title: '咖啡馆早间点单',
    partnerName: '卡洛斯（咖啡师 Arara）',
    bgImg: './assets/video/cafe_stage_bg.jpg',
    counterFgImg: './assets/video/cafe_counter_fg.png',
    partnerImg: './assets/video/barista_stage.png',
    userImg: './assets/video/user_avatar_blue.png',
    ttsLang: 'pt-BR',
    turns: [
      {
        araraDisplay: 'Olá! Bom dia! O que você vai pedir?',
        araraSpeak: 'Olá! Bom dia! O que você vai pedir?',
        araraZh: '你好！早上好！请问今天要点点什么？',
        expectedReply: 'Olá, bom dia!',
        expectedZh: '你好，早上好！',
        keywords: ['ola', 'olá', 'oi', 'bom', 'dia'],
        quickReplies: [
          { text: 'Olá, bom dia!', zh: '你好，早上好！' },
          { text: 'Bom dia! Tudo bem?', zh: '早上好！你好吗？' }
        ]
      },
      {
        araraDisplay: 'Tudo bem! 试着点一杯拿铁咖啡吧？',
        araraSpeak: 'Tudo bem! O que você vai pedir hoje?',
        araraZh: '很好！试着用葡语点一杯拿铁咖啡（um café com leite）吧！',
        expectedReply: 'Eu quero um café com leite.',
        expectedZh: '我想要一杯拿铁咖啡。',
        keywords: ['cafe', 'café', 'leite', 'quero', 'gostaria', 'pedir', 'um'],
        quickReplies: [
          { text: 'Eu quero um café com leite.', zh: '我想要一杯拿铁咖啡。' },
          { text: 'Um café com leite, por favor.', zh: '请来一杯拿铁咖啡。' }
        ]
      },
      {
        araraDisplay: 'Muito bem! 也可以更礼貌地说：Eu gostaria de um café com leite.',
        araraSpeak: 'Muito bem! Você também pode dizer: Eu gostaria de um café com leite.',
        araraZh: '太棒了！想更礼貌时可以说「Eu gostaria de um café com leite」。回一句感谢吧！',
        expectedReply: 'Obrigado!',
        expectedZh: '谢谢！',
        keywords: ['obrigado', 'obrigada', 'brigad', 'valeu', 'muito', 'gostaria'],
        quickReplies: [
          { text: 'Obrigado!', zh: '谢谢！（男生常用）' },
          { text: 'Obrigada!', zh: '谢谢！（女生常用）' },
          { text: 'Eu gostaria de um café com leite, obrigado!', zh: '我想要一杯拿铁，谢谢！' }
        ]
      },
      {
        araraDisplay: 'De nada! 明天见！',
        araraSpeak: 'De nada! Até amanhã!',
        araraZh: '不客气！明天见！',
        isClosing: true
      }
    ]
  },
  'en-US': {
    id: 'vid_w1_cafe',
    badge: '☕ 咖啡馆早间点单 · 第1段',
    title: 'Morning Coffee Order',
    partnerName: 'Carlos (Barista Arara)',
    bgImg: './assets/video/cafe_stage_bg.jpg',
    counterFgImg: './assets/video/cafe_counter_fg.png',
    partnerImg: './assets/video/barista_stage.png',
    userImg: './assets/video/user_avatar_blue.png',
    ttsLang: 'en-US',
    turns: [
      {
        araraDisplay: 'Hi! Good morning! What can I get for you?',
        araraSpeak: 'Hi! Good morning! What can I get for you?',
        araraZh: '你好！早上好！请问想喝点什么？',
        expectedReply: 'Hi, good morning!',
        expectedZh: '你好，早上好！',
        keywords: ['hi', 'hello', 'good', 'morning'],
        quickReplies: [
          { text: 'Hi, good morning!', zh: '你好，早上好！' },
          { text: 'Good morning! How are you?', zh: '早上好！你好吗？' }
        ]
      },
      {
        araraDisplay: 'Great! 试着用英语点一杯拿铁咖啡吧？',
        araraSpeak: 'Great! Would you like a latte today?',
        araraZh: '太好了！试着用英语点一杯拿铁咖啡（a café latte）吧！',
        expectedReply: 'I want a latte, please.',
        expectedZh: '请给我来一杯拿铁。',
        keywords: ['latte', 'coffee', 'want', 'like', 'please', 'have'],
        quickReplies: [
          { text: 'I want a latte, please.', zh: '我想要一杯拿铁。' },
          { text: 'Can I get a hot latte?', zh: '能给我来杯热拿铁吗？' }
        ]
      },
      {
        araraDisplay: 'Awesome! 也可以更地道地说：I’d like a latte, please.',
        araraSpeak: 'Awesome! You can also say: I would like a latte, please.',
        araraZh: '很棒！用 I’d like... 会更自然礼貌。最后道声谢吧！',
        expectedReply: 'Thank you!',
        expectedZh: '谢谢！',
        keywords: ['thank', 'thanks', 'appreciate', 'like'],
        quickReplies: [
          { text: 'Thank you!', zh: '谢谢！' },
          { text: 'Thanks so much!', zh: '非常感谢！' }
        ]
      },
      {
        araraDisplay: 'You’re welcome! 明天见！',
        araraSpeak: 'You are welcome! See you tomorrow!',
        araraZh: '不客气！明天见！',
        isClosing: true
      }
    ]
  }
};

export function getVideoLessonForCourse(course) {
  const cid = course?.id || 'pt-BR';
  if (VIDEO_SCRIPTS_BY_LANG[cid]) return VIDEO_SCRIPTS_BY_LANG[cid];
  const base = cid.startsWith('pt-') ? VIDEO_SCRIPTS_BY_LANG['pt-BR'] : VIDEO_SCRIPTS_BY_LANG['en-US'];
  return {
    ...base,
    badge: `☕ 咖啡馆早间点单 · 第1段（${course?.shortLabel || cid}）`,
    ttsLang: course?.ttsLang || base.ttsLang
  };
}

export function createVideoLessonState(course) {
  const script = getVideoLessonForCourse(course);
  const first = script.turns[0];
  return {
    script,
    courseId: course?.id || 'pt-BR',
    lang: script.ttsLang,
    stage: 'live',          // 'live' | 'feedback' | 'review'
    turnIdx: 0,
    ccMode: 'orig',         // 'orig' | 'bilingual' | 'off'
    isSpeaking: true,
    isListening: false,
    showQuickPanel: false,
    liveDraft: '',
    feedbackChoice: 'just_right', // 'too_easy' | 'just_right' | 'too_hard'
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
  const { script, stage, turnIdx, ccMode, isSpeaking, isListening, showQuickPanel, liveDraft, feedbackChoice, history } = vl;

  // === STAGE 2: 刚刚的通话感觉如何？（1:1 复刻参考图 2）===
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

  // === STAGE 3: 回顾对话内容（1:1 复刻参考图 3）===
  if (stage === 'review') {
    return `
      <div class="vl-backdrop vl-white-mode" role="dialog" aria-modal="true" aria-label="回顾对话内容">
        <div class="vl-shell vl-white-shell">
          <div class="vl-rev-head">
            <h1 class="vl-rev-title">回顾对话内容</h1>
            <div class="vl-rev-pill">${esc(script.badge)}</div>
          </div>
          <div class="vl-rev-chat">
            ${history.map((msg, idx) => {
              const isArara = msg.who === 'arara';
              const speakTxt = msg.speakText || msg.text;
              if (isArara) {
                return `
                  <div class="vl-chat-row left">
                    <div class="vl-chat-ava arara">
                      <img src="${script.partnerImg}" alt="Arara" width="44" height="44"/>
                    </div>
                    <button class="vl-bubble left" data-action="vl-speak-line" data-idx="${idx}" data-text="${esc(speakTxt)}" title="点击重听发音">
                      <span>${esc(msg.text)}</span>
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

  // === STAGE 1: 全屏沉浸式实景视频通话（1:1 复刻参考图 1）===
  const turn = script.turns[turnIdx] || script.turns[0];
  const totalInteractive = Math.max(1, script.turns.length);
  const progressPct = Math.min(100, Math.round(((turnIdx + 1) / totalInteractive) * 100));
  const isClosing = Boolean(turn.isClosing);

  return `
    <div class="vl-backdrop" role="dialog" aria-modal="true" aria-label="Arara 实景视频通话课">
      <div class="vl-shell">
        <!-- Top Overlay: Close X + Duolingo Green Progress Bar -->
        <div class="vl-stage-top">
          <button class="vl-close-stage" data-action="vl-close" aria-label="退出视频课">${ICON_CLOSE}</button>
          <div class="vl-prog-track" role="progressbar" aria-valuenow="${progressPct}" aria-valuemin="0" aria-valuemax="100">
            <div class="vl-prog-fill" style="width:${progressPct}%"></div>
          </div>
        </div>

        <!-- 2.5D Animated Video Call Stage -->
        <div class="vl-stage ${isSpeaking ? 'speaking' : ''} ${isListening ? 'listening' : ''}">
          <!-- Layer 1: Warm Sunlit Cafe Backdrop -->
          <img src="${script.bgImg}" alt="咖啡馆实景" class="vl-bg-img"/>
          <div class="vl-sun-motes" aria-hidden="true">
            <span class="m1"></span><span class="m2"></span><span class="m3"></span><span class="m4"></span>
          </div>

          <!-- Layer 2: Animated Barista Arara standing behind the wooden counter -->
          <div class="vl-char-wrap ${isSpeaking ? 'talking' : isListening ? 'listening' : 'idle'}">
            <!-- Rising Coffee Steam Animation -->
            <svg class="vl-steam-svg" viewBox="0 0 60 70" fill="none" aria-hidden="true">
              <path class="vl-st1" d="M20 62 C14 48, 26 36, 18 18" stroke="rgba(255,255,255,0.72)" stroke-width="4" stroke-linecap="round"/>
              <path class="vl-st2" d="M36 60 C42 46, 30 34, 38 14" stroke="rgba(255,255,255,0.58)" stroke-width="3.2" stroke-linecap="round"/>
            </svg>
            <img src="${script.partnerImg}" alt="${esc(script.partnerName)}" class="vl-char-img"/>
            ${isSpeaking ? `
              <div class="vl-speak-eq" aria-hidden="true">
                <span></span><span></span><span></span><span></span>
              </div>
            ` : ''}
          </div>

          <!-- Layer 3: Foreground Wooden Counter Overlay (seamless 2.5D depth!) -->
          <img src="${script.counterFgImg}" alt="" class="vl-counter-fg" aria-hidden="true"/>

          <!-- Optional Guided Reply Tray (only appears when listening or user taps helper) -->
          ${!isClosing && (showQuickPanel || isListening) ? `
            <div class="vl-quick-tray">
              <div class="vl-quick-head">
                <span>${isListening ? '🎙️ 正在聆听，请开口说（或直接点击下方跟读）' : '💡 试着这样开口（点一下即可跟读回复）：'}</span>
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

          <!-- Layer 4: Floating Dark Translucent Subtitle Pill (1:1 match to screenshot 1!) -->
          ${ccMode !== 'off' ? `
            <button class="vl-subtitle-pill" data-action="vl-cc" title="点击切换原语 / 双语 / 隐藏字幕">
              <span class="vl-sub-main">${esc(turn.araraDisplay)}</span>
              ${ccMode === 'bilingual' && turn.araraZh ? `<span class="vl-sub-zh">${esc(turn.araraZh)}</span>` : ''}
            </button>
          ` : ''}
        </div>

        <!-- Bottom Deep-Slate Control Dock (1:1 match to screenshot 1!) -->
        <div class="vl-dock">
          <button class="vl-dock-round" data-action="vl-replay" title="重播这一句" aria-label="重播">
            ${ICON_REPLAY}
          </button>

          ${isClosing ? `
            <button class="vl-dock-mic closing" data-action="vl-to-feedback">
              <span>✨ 完成通话 · 去评价</span>
            </button>
          ` : `
            <button class="vl-dock-mic ${isListening ? 'recording' : ''}" data-action="vl-mic">
              ${ICON_MIC}
              <span>${isListening ? '正在聆听…点此完成' : (canMic ? '轻点后开始说' : '轻点选择开口')}</span>
            </button>
          `}

          <button class="vl-dock-cc ${ccMode === 'off' ? 'muted' : ccMode === 'bilingual' ? 'bilingual' : ''}" data-action="vl-cc" title="切换字幕：原语 / 双语 / 隐藏" aria-label="字幕开关">
            <span>CC</span>
          </button>
        </div>
      </div>
    </div>
  `;
}
