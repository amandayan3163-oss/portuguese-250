/**
 * Arara V8.0 — 91 页参考设计语言模块化视图与街机实验室引擎
 * 全部使用纯静态 HTML/CSS/SVG + 本地真实 Web API（零后端 / 零虚假数据）
 */
import { renderCharacter } from './mascots.js';
import {
  PRON_GUIDES,
  GRAMMAR_FLIP_CARDS,
  WORD_BREAKDOWN_DICT
} from '../../data/v8/grammar-arcade-data.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function renderClickableWords(text, lang = 'pt-BR') {
  if (!text || lang === 'ja-JP' || lang === 'th-TH') return esc(text);
  return text.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const clean = tok.replace(/[?!.,;:()"]/g, '').toLowerCase();
    return `<span class="dot-word" data-action="v8-word-break" data-word="${esc(clean)}" data-raw="${esc(tok)}" title="点击查看拆解与发音">${esc(tok)}</span>`;
  }).join('');
}

export function renderV8ArcadeHub(course) {
  const items = [
    { id: 'boss', ico: '⚔️', name: 'VS Boss 战', sub: '血条对决不规则动词', bg: '#FFF5E8', bd: '#F7DEC1', lip: '#DFAC69', ink: '#6E3D0F' },
    { id: 'cat_bubble', ico: '🫧', name: '词义泡泡消消乐', sub: '11语言单字分类点泡', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#1B5E86' },
    { id: 'particle_bubble', ico: '💠', name: '虚词/助词泡泡', sub: '带括注区分代词助词', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#0369A1' },
    { id: 'flashcard', ico: '🃏', name: '翻转记忆闪卡', sub: '叠层卡片·没记住入回炉', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#256430' },
    { id: 'spell', ico: '✏️', name: '逐字母缺口拼写', sub: '听音补齐元音与词尾', bg: '#FFF7E3', bd: '#F5DFAA', lip: '#DEC06A', ink: '#7A5408' },
    { id: 'false_friend', ico: '⚡', name: '极速正误判', sub: '小心假朋友词陷阱！', bg: '#FFF0F0', bd: '#F6CECE', lip: '#DF9595', ink: '#7D2C2C' },
    { id: 'pic_quiz', ico: '🖼️', name: '看图选词', sub: '2×2 点卡发声直连语义', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#1B665A' },
    { id: 'price_listen', ico: '💵', name: '听音选金额价格', sub: 'R$ / $ / € / ¥ / ฿ 小票', bg: '#EFF8E8', bd: '#CCE6B8', lip: '#8CC068', ink: '#32631F' },
    { id: 'mini_story', ico: '📖', name: '迷你故事填空', sub: '通话剧本改编阅读流', bg: '#FFF4E6', bd: '#F7DEC1', lip: '#DFB178', ink: '#8C4F16' },
    { id: 'gender_basket', ico: '🧺', name: '冠词双篮子分类', sub: 'o/a · el/la · le/la', bg: '#FDF0F6', bd: '#F3CCE0', lip: '#DC9FBF', ink: '#8E3762' },
    { id: 'timeline', ico: '🕒', name: '时态三色时间轴', sub: '过去 / 现在 / 将来轨道', bg: '#EBF2FC', bd: '#C4D7F5', lip: '#86AEE3', ink: '#1E4687' },
    { id: 'contraction', ico: '🧩', name: '介词缩合公式', sub: 'em + o = no · de + a', bg: '#E8F6FE', bd: '#BCE2FA', lip: '#74BFEA', ink: '#1B5E86' },
    { id: 'balance', ico: '⚖️', name: '性数一致平衡天平', sub: '词尾配平 & 被动 se', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#256430' },
    { id: 'spot_error', ico: '🔎', name: '句子找茬改错', sub: '点出错误变位或搭配', bg: '#FFF0F0', bd: '#F6CECE', lip: '#DF9595', ink: '#7D2C2C' },
    { id: 'maze', ico: '🏆', name: 'SVG 路径迷宫', sub: '找出正确出口连线通关', bg: '#FFF7E3', bd: '#F5DFAA', lip: '#DEC06A', ink: '#92400E' },
    { id: 'hex_conj', ico: '🐝', name: '蜂巢不规则变位', sub: '六边形攻克 ir / ser', bg: '#FFF4E6', bd: '#F7DEC1', lip: '#DFAC69', ink: '#9A3412' },
    { id: 'conj_lab', ico: '🧪', name: '动词变位实验室', sub: '词尾/反转/双胞胎/陷阱', bg: '#EBF6FD', bd: '#C6E4F7', lip: '#7EBDE4', ink: '#0369A1' },
    { id: 'gram_flip', ico: '🗂️', name: '语法规则翻牌表', sub: '2×2 冠词/缩合/词尾卡', bg: '#EDF9E7', bd: '#C4E8B6', lip: '#8CD170', ink: '#166534' },
    { id: 'rhythm', ico: '🎵', name: '110 BPM 节拍跟读', sub: 'Web Audio 真合成节拍', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#0F766E' },
    { id: 'verb_matrix', ico: '🔲', name: '3×3 变位矩阵', sub: '一屏紧凑过去时配对', bg: '#EAF8F5', bd: '#C0E7DF', lip: '#73C4B5', ink: '#1B665A' }
  ];
  return `
    <div class="v8-arcade-section">
      <div class="v8-arcade-head">
        <div>
          <strong style="font-size:17px;display:block">🚀 语法实验室 & 街机新品（20 种玩法）</strong>
          <span style="font-size:12px;color:var(--ink-500);font-weight:700">当前语种：${esc(course.fullLabel)} · 全部纯离线运行、零门槛点击即玩</span>
        </div>
        <button class="f-chip active" data-action="v8-open-pron">📘 ${esc(course.shortLabel)}发音指南</button>
      </div>
      <div class="v8-arcade-grid">
        ${items.map(it => `
          <button class="v8-lab-tile" style="--tile-bg:${it.bg};--tile-bd:${it.bd};--tile-lip:${it.lip};--tile-ink:${it.ink}" data-action="v8-start-lab" data-mode="${it.id}">
            <span class="v8-lab-ico">${it.ico}</span>
            <strong>${it.name}</strong>
            <small>${it.sub}</small>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderV8StreakChainCard({ streak = 0, freezes = 0, gems = 0, weekCheckins = [] }) {
  const days = ['一', '二', '三', '四', '五', '六', '日'];
  const dow = (new Date().getDay() + 6) % 7; // 0=Mon..6=Sun
  const set = new Set(weekCheckins);
  return `
    <div class="w-card" style="margin-bottom:14px;background:linear-gradient(180deg,#FFF8EB 0%,#FFFFFF 65%);border:1.5px solid #F7DFB3">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <strong style="font-size:15.5px;color:#9A4E04">🔥 本周连胜打卡链 · ${streak} 天</strong>
        <button class="f-chip" style="background:#FFFFFF;border-color:#F5D194;color:#8C4F16" data-action="v8-buy-freeze">🛡️ 守护卡 (${freezes}) · 💎200</button>
      </div>
      <div class="streak-chain">
        ${days.map((d, i) => {
          const isLit = set.has(i) || (streak > 0 && i === dow);
          const isToday = i === dow;
          return `<div class="sc-day">
            <span>周${d}</span>
            <div class="sc-orb ${isLit ? 'lit' : ''} ${isToday ? 'today' : ''}">🔥</div>
            <span style="font-size:9.5px;color:${isLit ? '#B45309' : '#94A3B8'}">${isToday ? '今日' : (isLit ? '✓' : '待签')}</span>
          </div>`;
        }).join('')}
      </div>
      <div style="font-size:11.5px;color:#78716C;font-weight:700">守护卡可在漏签 1 天时自动保住连胜 · 当前宝石：💎 ${gems}</div>
    </div>
  `;
}

export function renderV8Modal(modal, ctx) {
  const { type, payload } = modal;

  if (type === 'v8_scene_preview') {
    const { title, kicker, sentences, starsMap, courseLang, launchAttrs, theme } = payload;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:480px">
      <div style="background:${theme.bg};border:1.5px solid ${theme.bd};border-radius:18px;padding:13px 15px;margin-bottom:12px;color:${theme.ink}">
        <span style="font-size:11px;font-weight:900;opacity:0.85">${esc(kicker)}</span>
        <h3 style="margin:3px 0 2px;font-size:19px">${esc(title)}</h3>
        <div style="font-size:12px;font-weight:700">共 ${sentences.length} 句核心闯关 · 达成 80%+ 即可点亮星星</div>
      </div>
      <div style="margin-bottom:12px">
        ${sentences.map((s, i) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 10px;border-bottom:1.5px solid #F1F5F9">
            <div style="min-width:0;flex:1">
              <div style="font-size:13.5px;font-weight:900">${i + 1}. ${esc(s.pt_br)}</div>
              <div style="font-size:11.5px;color:#64748B;font-weight:700">${esc(s.zh)}</div>
            </div>
            <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(courseLang)}" data-text="${esc(s.pt_br)}" title="朗读">🔊</button>
            <span class="c-tag" style="background:${starsMap[s.id] ? '#DCFCE7' : '#FEF3C7'};color:${starsMap[s.id] ? '#166534' : '#92400E'}">${starsMap[s.id] ? '✓ 已练' : '待解锁'}</span>
          </div>
        `).join('')}
      </div>
      <div class="w-card" style="background:#F8FAFC;padding:10px 12px;margin-bottom:12px;font-size:12px;font-weight:800;color:#475569">
        🏆 通关奖励：<b>+${theme.xp || 15} XP</b> &nbsp;|&nbsp; 🔥 连胜 +1 天 &nbsp;|&nbsp; 🎁 满 2 课解锁单元宝箱
      </div>
      <button class="d-btn d-btn-green" style="width:100%" ${launchAttrs}>
        开始挑战 · 闯关第 1 句 🚀
        <span class="cta-sub">即将学习「${esc((sentences[0]?.pt_br || '').slice(0, 26))}」</span>
      </button>
      <button class="d-btn d-btn-ghost d-btn-sm" style="width:100%;margin-top:8px" data-action="close-modal">先逛逛</button>
    </div></div>`;
  }

  if (type === 'v8_word_break') {
    const { clean, raw, dictHit, examples, lang } = payload;
    const hit = WORD_BREAKDOWN_DICT[clean] || dictHit;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:440px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <div>
          <span class="c-tag" style="background:#E8F6FE;color:#0369A1">${esc(hit?.pos || '单词拆解')}</span>
          <h2 style="margin:4px 0 0;font-size:24px">${esc(raw || clean)}</h2>
        </div>
        <button class="slow-pill-btn" data-action="speak-text" data-lang="${esc(lang)}" data-text="${esc(clean)}">🔊 朗读</button>
      </div>
      <div class="w-card" style="background:#F4FEF7;border-color:#CBEAD6;margin-bottom:10px">
        <div style="font-size:15px;font-weight:900;color:#166534">${esc(hit?.zh || '点击「词库」查看完整释义')}</div>
        ${hit?.lemma ? `<div style="font-size:12px;color:#475569;margin-top:3px">词根 / 原形：<b>${esc(hit.lemma)}</b></div>` : ''}
        <div style="font-size:12.5px;color:#1F3D2B;margin-top:4px;line-height:1.45">${esc(hit?.note || hit?.usage || '结合例句多跟读两遍即可自然记住用法！')}</div>
      </div>
      ${examples.length ? `<strong style="font-size:13px;display:block;margin-bottom:6px">常用拓展场景句</strong>
        ${examples.map(ex => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px">
          <div><strong>${esc(ex.pt_br)}</strong><div style="color:#64748B">${esc(ex.zh)}</div></div>
          <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(lang)}" data-text="${esc(ex.pt_br)}">🔊</button>
        </div>`).join('')}` : ''}
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="d-btn d-btn-orange d-btn-sm" style="flex:1" data-action="v8-add-word-furnace" data-word="${esc(clean)}" data-zh="${esc(hit?.zh || '')}">🔥 加入回炉</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="flex:1" data-action="close-modal">关闭</button>
      </div>
    </div></div>`;
  }

  if (type === 'v8_pron_guide') {
    const lang = payload.lang || 'pt-BR';
    const guide = PRON_GUIDES[lang] || PRON_GUIDES['pt-BR'];
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="max-width:480px">
      <div style="background:#EDF9E7;border:1.5px solid #C4E8B6;border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:10px;margin-bottom:12px">
        <img src="./assets/avatars/parrot_teacher.png" alt="Arara 发音导师" width="76" height="76" style="width:76px;height:76px;object-fit:contain;flex-shrink:0"/>
        <div>
          <strong style="font-size:17px;color:#166534">${esc(payload.label || lang)} · 发音指南</strong>
          <div style="font-size:12px;color:#4D7C0F;font-weight:700">零基础必看 · 点击每个例词直接听原生发音</div>
        </div>
      </div>
      ${guide.map(g => `
        <div class="pron-card">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <span class="c-tag" style="background:${g.color};color:#FFFFFF">${esc(g.badge)}</span>
            <strong style="font-size:14px">${esc(g.title)}</strong>
          </div>
          <div style="font-size:12px;color:#475569;line-height:1.45">${esc(g.desc)}</div>
          <div class="pron-words">
            ${g.words.map(w => `<button class="pron-word-pill" data-action="speak-text" data-lang="${esc(lang)}" data-text="${esc(w.w)}">
              <span><b>${esc(w.w)}</b> <small style="color:#64748B">${esc(w.ipa)} · ${esc(w.zh)}</small></span> <span>🔊</span>
            </button>`).join('')}
          </div>
        </div>
      `).join('')}
      <button class="d-btn d-btn-green" style="width:100%" data-action="close-modal">学会啦，回去实践 →</button>
    </div></div>`;
  }

  if (type === 'v8_mic_test') {
    const { db = 32, level = 0, running = false, error = '' } = payload;
    const barH = (m) => Math.max(8, Math.round(8 + level * m * 30));
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="text-align:center">
      <h3 style="margin:0 0 6px;font-size:19px">🎙️ 麦克风测试与噪声自检</h3>
      <div class="w-card" style="background:#F8FAFC;padding:10px;margin-bottom:8px">
        <div style="font-size:18px;font-weight:900;color:#166534">"Olá! Tudo bem?"</div>
        <div style="font-size:12px;color:#64748B">对着麦克风读一句，看外圈绿环与声波跳动！</div>
      </div>
      <div class="mic-ring-wrap ${running ? 'active' : ''}" style="--lvl:${level.toFixed(2)}">
        <div class="mic-bars">
          <span style="height:${barH(0.5)}px"></span><span style="height:${barH(0.9)}px"></span>
          <span style="height:${barH(1.1)}px"></span><span style="height:${barH(0.8)}px"></span>
          <span style="height:${barH(0.6)}px"></span>
        </div>
        <div style="font-size:12px;font-weight:900;color:${running ? '#15803D' : '#64748B'}">${error ? '未授权' : (running ? '实时检测中' : '等待启动')}</div>
      </div>
      <div class="c-tag" style="background:${error ? '#FEE2E2' : '#DCFCE7'};color:${error ? '#991B1B' : '#166534'};font-size:12.5px;padding:6px 12px;margin-bottom:12px">
        ${error ? esc(error) : `🟢 环境音量估算：${db} dB · ${level > 0.12 ? '收音清晰充足 ✓' : '轻声测试中…'}`}
      </div>
      <div style="display:flex;gap:8px">
        <button class="d-btn d-btn-blue d-btn-sm" style="flex:1" data-action="v8-mic-restart">🔄 重新检测</button>
        <button class="d-btn d-btn-green d-btn-sm" style="flex:1" data-action="v8-mic-close">测试完成 →</button>
      </div>
    </div></div>`;
  }

  if (type === 'v8_storage_mgr') {
    const { usageMb = 0, quotaMb = 0, cacheKeys = [] } = payload;
    const pct = quotaMb > 0 ? Math.min(100, Math.max(2, Math.round((usageMb / quotaMb) * 100))) : 5;
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card">
      <h3 style="margin:0 0 8px;font-size:19px">💾 离线缓存与存储空间</h3>
      <div class="w-card" style="background:#F0F9FF;border-color:#BAE6FD;margin-bottom:10px">
        <div style="font-size:20px;font-weight:900;color:#0369A1">已使用 ${usageMb} MB ${quotaMb ? `/ 约 ${quotaMb} MB` : ''}</div>
        <div class="p-rail" style="margin:8px 0 4px"><div class="p-fill" style="width:${pct}%;background:#1CB0F6"></div></div>
        <div style="font-size:11.5px;color:#475569">当前离线缓存槽位：${cacheKeys.length} 个（IndexedDB 进度独立保存）</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
        <button class="d-btn d-btn-blue d-btn-sm" data-action="v8-clear-audio-cache">🧹 仅清除离线音频缓存（保留全部学习记录）</button>
        <button class="d-btn d-btn-ghost d-btn-sm" data-action="v8-clear-rec-clip">🗑️ 清除本地临时录音回放</button>
      </div>
      <button class="d-btn d-btn-green d-btn-sm" style="width:100%" data-action="close-modal">完成</button>
    </div></div>`;
  }

  if (type === 'v8_share_poster') {
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card" style="text-align:center">
      <h3 style="margin:0 0 6px;font-size:19px">🎉 分享我的学习战报</h3>
      <img id="v8-poster-img" class="poster-preview" src="${payload.dataUrl}" alt="Arara 学习战报" />
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="d-btn d-btn-green d-btn-sm" style="flex:2;white-space:nowrap" data-action="v8-poster-save">保存 / 分享海报 📲</button>
        <button class="d-btn d-btn-ghost d-btn-sm" style="flex:1;white-space:nowrap" data-action="close-modal">关闭</button>
      </div>
    </div></div>`;
  }

  if (type === 'v8_voice_prefs') {
    const { rate = 1.0, gender = 'female', ttsLang = 'pt-BR' } = payload;
    const speeds = [0.5, 0.75, 1.0, 1.25, 1.5];
    const lbls = ['极慢', '慢速', '正常', '快速', '原生'];
    return `<div class="modal-bg" data-action="close-modal-bg"><div class="modal-card">
      <h3 style="margin:0 0 8px;font-size:19px">🎚️ 发音语速与声音偏好</h3>
      <div class="w-card" style="margin-bottom:10px">
        <strong style="font-size:13.5px;display:block;margin-bottom:8px">5 档语速（当前 ${rate}x）</strong>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">
          ${speeds.map((sp, i) => `<button class="f-chip ${Math.abs(rate - sp) < 0.04 ? 'active' : ''}" style="padding:7px 2px;font-size:11.5px;text-align:center" data-action="v8-set-speed" data-rate="${sp}">${sp}x<br/><small>${lbls[i]}</small></button>`).join('')}
        </div>
        <button class="d-btn d-btn-ghost d-btn-sm" style="width:100%;margin-top:8px" data-action="speak-text" data-lang="${esc(ttsLang)}" data-text="${ttsLang === 'pt-BR' ? 'Oi, tudo bem com você?' : ttsLang === 'ja-JP' ? 'こんにちは、お元気ですか？' : 'Hello, how are you today?'}">🔊 试听当前语速</button>
      </div>
      <div class="w-card" style="margin-bottom:12px">
        <strong style="font-size:13.5px;display:block;margin-bottom:8px">播报声音性别偏好</strong>
        <div class="grid-2">
          <button class="f-chip ${gender === 'female' ? 'active' : ''}" style="padding:9px;text-align:center" data-action="v8-set-gender" data-val="female">👩 女声播报（默认）</button>
          <button class="f-chip ${gender === 'male' ? 'active' : ''}" style="padding:9px;text-align:center" data-action="v8-set-gender" data-val="male">👨 男声播报</button>
        </div>
      </div>
      <button class="d-btn d-btn-green" style="width:100%" data-action="close-modal">保存并返回 ✓</button>
    </div></div>`;
  }

  return '';
}

export function renderV8LabOverlay(lab, course) {
  const pct = lab.total > 0 ? Math.min(100, Math.round(((lab.idx + (lab.done ? 1 : 0)) / lab.total) * 100)) : 100;
  let body = '';

  if (lab.done) {
    body = `
      <div class="v9-victory-card" style="margin:auto 0">
        <div class="v9-sunburst-bg"></div>
        <div class="v9-ribbon-pill" style="margin-bottom:8px">🏆 DESAFIO CONCLUÍDO · 挑战达成</div>
        <div style="position:relative;z-index:2;margin:6px 0">
          <img src="./assets/avatars/parrot_trophy.png" alt="Arara 冠军" width="122" height="122" style="width:122px;height:122px;object-fit:contain"/>
        </div>
        <h2 style="position:relative;z-index:2;margin:4px 0 10px;font-size:24px;color:#0F172A">挑战完成！太棒啦！</h2>
        <div class="profile-kpi-grid" style="position:relative;z-index:2;margin:0 0 12px">
          <div class="kpi-card" style="background:#EFF8FF;border-color:#BAE6FD;justify-content:center"><div><strong style="color:#0284C7">⚡ +${lab.xpEarned} XP</strong><span>获得经验</span></div></div>
          <div class="kpi-card" style="background:#FFFBEB;border-color:#FDE68A;justify-content:center"><div><strong style="color:#D97706">💎 +${lab.gemsEarned}</strong><span>宝石奖励</span></div></div>
        </div>
        <div style="position:relative;z-index:2;font-size:12.5px;font-weight:800;color:#475569;margin-bottom:14px">本次答对 / 完成：<b>${lab.score} 题</b></div>
        <button class="d-btn d-btn-green" style="position:relative;z-index:2;width:100%" data-action="v8-close-lab">收下奖励并返回 →</button>
      </div>`;
  } else if (lab.mode === 'flashcard') {
    const item = lab.items[lab.idx];
    body = `
      <div class="flip-stack">
        <div class="flip-card ${lab.flipped ? 'back' : ''}" data-action="v8-lab-flip">
          <span class="c-tag" style="background:#EDF9E7;color:#166534">${esc(item.pos || course.shortLabel)}</span>
          ${!lab.flipped ? `
            <div style="font-size:28px;font-weight:900;color:#0F172A">${esc(item.word)}</div>
            <div style="font-size:12.5px;color:#64748B;font-weight:700">点击卡片翻转查看释义与用法 🔄</div>
            <button class="slow-pill-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.word)}">🔊 听发音</button>
          ` : `
            <div style="font-size:22px;font-weight:900;color:#166534">${esc(item.zh)}</div>
            <div style="font-size:12.5px;color:#475569;line-height:1.5">${esc(item.usage || '')}</div>
            ${item.example_pt ? `<div style="font-size:13px;font-weight:800;color:#0369A1">${esc(item.example_pt)}</div>` : ''}
          `}
        </div>
      </div>
      <div class="grid-2" style="margin-top:16px">
        <button class="d-btn d-btn-red" data-action="v8-flash-mark" data-ok="0">没记住 · 入回炉 ×</button>
        <button class="d-btn d-btn-green" data-action="v8-flash-mark" data-ok="1">记住了 · 继续 ✓</button>
      </div>`;
  } else if (lab.mode === 'gram_flip') {
    const g = GRAMMAR_FLIP_CARDS[lab.idx % GRAMMAR_FLIP_CARDS.length];
    const rows = lab.flipped ? g.backRows : g.rows;
    body = `
      <div class="flip-stack">
        <div class="flip-card ${lab.flipped ? 'back' : ''}" data-action="v8-lab-flip">
          <span class="c-tag" style="background:#E8F6FE;color:#0369A1">${esc(lab.flipped ? g.backTitle : g.frontTitle)}</span>
          <table class="gram-table"><tbody>
            ${rows.map(r => `<tr><th>${esc(r[0])}</th><td><b>${esc(r[1])}</b></td><td>${esc(r[2])}</td></tr>`).join('')}
          </tbody></table>
          <div style="font-size:12px;color:#475569;font-weight:700">${esc(lab.flipped ? g.backTip : g.frontTip)}（点击翻面 🔄）</div>
        </div>
      </div>
      <div class="grid-2" style="margin-top:14px">
        <button class="d-btn d-btn-ghost" data-action="v8-lab-prev">← 上一张</button>
        <button class="d-btn d-btn-green" data-action="v8-lab-next">记住了，下一张 →</button>
      </div>`;
  } else if (lab.mode === 'cat_bubble') {
    const r = lab.items[lab.idx];
    body = `
      <div class="w-card" style="text-align:center;border-color:#93D5FB;background:#F0FAFF">
        <span class="c-tag" style="background:#1CB0F6;color:#fff">词义泡泡消消乐 · ${esc(r.sub)}</span>
        <h3 style="margin:6px 0 4px;font-size:20px">点击所有「${esc(r.cat)}」泡泡</h3>
        <div style="font-size:12.5px;color:#0369A1;font-weight:800">已消除 ${lab.popped.length} / ${r.targets.length}</div>
      </div>
      <div class="cat-b-pool">
        ${r.pool.map(b => `<button class="cat-b-btn ${lab.popped.includes(b.w) ? 'popped' : ''}" style="--cb-col:${b.c}" data-action="v8-cat-pop" data-word="${esc(b.w)}">
          <span style="font-size:22px">${b.ico}</span><span>${esc(b.w)}</span>
        </button>`).join('')}
      </div>`;
  } else if (lab.mode === 'particle_bubble') {
    const p = lab.items[0];
    body = `
      <div class="w-card" style="text-align:center">
        <span class="c-tag" style="background:#E8F6FE;color:#0369A1">${esc(p.title)}</span>
        <h2 style="margin:10px 0 4px">${esc(p.sent)}</h2>
        <div style="color:#64748B;font-size:13px;font-weight:700">${esc(p.zh)}</div>
      </div>
      <div class="cat-b-pool">
        ${p.bubbles.map(b => `<button class="cat-b-btn" style="--cb-col:${b.c}" data-action="v8-part-pick" data-word="${esc(b.w)}">
          <span style="font-size:20px">${esc(b.w)}</span><small>${esc(b.zh)}</small>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">完成 →</button>` : ''}`;
  } else if (lab.mode === 'false_friend') {
    const item = lab.items[lab.idx];
    body = `
      <div class="flip-stack">
        <div class="flip-card">
          <span class="c-tag" style="background:#FEF3C7;color:#92400E">⚠️ 小心假朋友词！</span>
          <div style="font-size:36px">${item.icon}</div>
          <div style="font-size:28px;font-weight:900">${esc(item.word)}</div>
          <div style="font-size:13px;color:#64748B;font-weight:800">意思是</div>
          <div style="font-size:22px;font-weight:900;color:#0369A1">${esc(item.claim)}</div>
          <button class="slow-pill-btn" data-action="speak-text" data-lang="${esc(item.lang || 'pt-BR')}" data-text="${esc(item.word)}">🔊 听发音</button>
        </div>
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin:10px 0;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">下一题 →</button>` : `
      <div class="grid-2" style="margin-top:14px">
        <button class="d-btn d-btn-red" data-action="v8-ff-pick" data-val="0">← 错误 ×</button>
        <button class="d-btn d-btn-green" data-action="v8-ff-pick" data-val="1">正确 ✓ →</button>
      </div>`}`;
  } else if (lab.mode === 'pic_quiz') {
    const item = lab.items[lab.idx];
    body = `
      <h2 style="text-align:center;margin:6px 0 4px">哪个是「${esc(item.targetZh)}」？</h2>
      <div style="text-align:center;font-size:12px;color:#64748B;margin-bottom:10px">点击卡片发声并选择</div>
      <div class="grid-2">
        ${item.opts.map(o => `<button class="w-card" style="text-align:center;padding:18px 8px;border:${lab.picked === o.w ? '2.5px solid #1CB0F6' : '2px solid #E5E7EB'};background:${lab.picked === o.w ? '#E8F6FE' : '#FFF'}" data-action="v8-pic-pick" data-word="${esc(o.w)}">
          <div style="font-size:44px;margin-bottom:6px">${o.icon}</div>
          <div style="font-size:16px;font-weight:900">🔊 ${esc(o.w)}</div>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:12px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'price_listen') {
    const item = lab.items[lab.idx];
    body = `
      <div class="w-card" style="text-align:center">
        <div style="font-size:36px">🧾💵</div>
        <div style="font-size:14px;color:#475569;font-weight:800;margin:6px 0">${esc(item.zh)}</div>
        <button class="norm-pill-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.spoken)}">🔊 播放价格录音</button>
      </div>
      <div class="grid-2" style="margin-top:12px">
        ${item.opts.map(o => `<button class="opt-card" style="flex-direction:column;text-align:center" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
          <strong style="font-size:20px">${esc(o.v)}</strong><small style="color:#64748B">${esc(o.s)}</small>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:12px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'spell') {
    const item = lab.items[lab.idx];
    body = `
      <div class="w-card" style="text-align:center">
        <div style="font-size:14px;color:#475569;font-weight:800;margin-bottom:6px">听录音，补全单词拼写：<b>「${esc(item.zh)}」</b></div>
        <button class="norm-pill-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.word)}">🔊 播放单词</button>
        <button class="slow-pill-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.word)}">🐢 慢速</button>
      </div>
      <div class="spell-slots">
        ${item.word.split('').map((ch, i) => {
          const isBlank = item.blanks.includes(i);
          const fillVal = lab.spellFilled[i];
          return `<div class="spell-cell ${isBlank ? (fillVal ? 'filled' : 'blank') : ''}">${isBlank ? (fillVal || '_') : esc(ch)}</div>`;
        }).join('')}
      </div>
      <div class="w-bank">
        ${item.keys.map((k, ki) => `<button class="w-tile" data-action="v8-spell-key" data-ch="${esc(k)}">${esc(k)}</button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:12px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : `<button class="d-btn d-btn-ghost d-btn-sm" style="width:100%;margin-top:10px" data-action="v8-spell-reset">清空重填</button>`}`;
  } else if (lab.mode === 'gender_basket') {
    const item = lab.items[lab.idx];
    body = `
      <div class="w-card" style="text-align:center;background:#F8FAFC">
        <div style="font-size:12px;font-weight:800;color:#475569;margin-bottom:8px">💡 ${esc(lab.tip)}</div>
        <div style="font-size:44px">${item.icon}</div>
        <div style="font-size:26px;font-weight:900">${esc(item.w)} <button class="spk-flat-btn" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.w)}">🔊</button></div>
        <div style="font-size:13px;color:#64748B;font-weight:700">${esc(item.zh)}</div>
      </div>
      <div class="basket-row">
        ${lab.bins.map(b => `<button class="basket-btn" style="--b-col:${b.color};--b-bg:${b.bg}" data-action="v8-bin-pick" data-bin="${b.id}">
          <span class="basket-circle">${esc(b.badge)}</span>
          <strong>${esc(b.label)}</strong>
          <div class="basket-chips">${(lab.binItems[b.id] || []).map(x => `<span class="basket-chip">${esc(x)}</span>`).join('')}</div>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'timeline') {
    const item = lab.items[lab.idx];
    const tracks = [
      { id: 'past', ico: '⏮️', title: '过去 Passado', sub: '昨天、以前发生的事', col: '#0284C7', bg: '#E8F6FE', bd: '#93D5FB', ink: '#0369A1' },
      { id: 'present', ico: '▶️', title: '现在 Presente', sub: '现在、经常发生的事', col: '#58CC02', bg: '#EDF9E7', bd: '#BBF7D0', ink: '#166534' },
      { id: 'future', ico: '⏭️', title: '将来 Futuro', sub: '明天、未来计划的事', col: '#F59E0B', bg: '#FFFBEB', bd: '#FDE68A', ink: '#92400E' }
    ];
    body = `
      <div class="w-card" style="text-align:center">
        <span class="c-tag" style="background:#FFF4E3;color:#9A4E04">时态时间轴挑战</span>
        <h2 style="margin:8px 0 4px">${esc(item.pt)}</h2>
        <div style="font-size:13px;color:#64748B;font-weight:700">${esc(item.zh)}</div>
      </div>
      <div class="timeline-tracks">
        ${tracks.map(t => `<button class="tl-track" style="--tl-col:${t.col};--tl-bg:${t.bg};--tl-bd:${t.bd};--tl-ink:${t.ink}" data-action="v8-mcq-pick" data-val="${t.id}">
          <span class="tl-badge">${t.ico}</span><div><div>${t.title}</div><small style="opacity:.8">${t.sub}</small></div>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'boss') {
    const q = lab.items[lab.idx];
    const bossPct = Math.max(0, Math.round((lab.bossHp / 100) * 100));
    body = `
      <div class="boss-stage">
        <div class="boss-side">
          <img src="./assets/avatars/parrot_champ_leap.png" alt="Arara 出击" width="84" height="84" style="width:84px;height:84px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(15,23,42,0.14))"/>
          <div style="font-size:12px;font-weight:900;color:#DC2626">${'❤️'.repeat(Math.max(0, lab.playerHp))}</div>
        </div>
        <div class="boss-vs">VS</div>
        <div class="boss-side">
          <img src="./assets/avatars/parrot_boss_robot.png" alt="紫冠齿轮 Boss" width="84" height="84" style="width:84px;height:84px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(109,40,217,0.22))"/>
          <div class="boss-hp-bar"><div class="boss-hp-fill" style="width:${bossPct}%"></div></div>
          <div style="font-size:11px;font-weight:900;color:#DC2626">BOSS ${lab.bossHp}/100 ${lab.lastDmg ? `<span class="boss-dmg">-${lab.lastDmg}!</span>` : ''}</div>
        </div>
      </div>
      <div class="w-card" style="text-align:center;margin-bottom:10px">
        <div style="font-size:13px;color:#64748B;font-weight:700">快速作答，发动攻击！</div>
        <h3 style="margin:4px 0">「${esc(q.zh)}」</h3>
        <div style="font-size:15px;font-weight:900;color:#0369A1">${esc(q.prompt)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${q.opts.map(o => `<button class="opt-card" data-action="v8-boss-pick" data-val="${esc(o.v)}"><strong>${esc(o.v)}</strong><span class="opt-sub-tag">${esc(o.s)}</span></button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">继续出击 ⚡</button>` : ''}`;
  } else if (lab.mode === 'contraction') {
    const item = lab.items[lab.idx];
    body = `
      <div class="formula-box">
        <span class="f-chip-block">${esc(item.a)}<small style="display:block;font-size:11px">${esc(item.az)}</small></span>
        <strong style="font-size:26px">+</strong>
        <span class="f-chip-block b">${esc(item.b)}<small style="display:block;font-size:11px">${esc(item.bz)}</small></span>
        <strong style="font-size:26px">=</strong>
        <span class="f-chip-block q">${esc(lab.feedback ? item.ans : '?')}</span>
      </div>
      <div class="c-tag" style="margin-bottom:8px;background:${item.scope === 'pt-PT' ? '#FEE2E2' : '#DCFCE7'};color:${item.scope === 'pt-PT' ? '#991B1B' : '#166534'}">${item.scope === 'pt-PT' ? '🇵🇹 欧葡/书面高阶' : '🇧🇷 巴西常用缩合'}</div>
      <div class="grid-2">
        ${item.opts.map(o => `<button class="opt-card" style="flex-direction:column;text-align:center" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
          <strong style="font-size:20px">${esc(o.v)}</strong><small style="color:#64748B">${esc(o.s)}</small>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'balance') {
    const item = lab.items[lab.idx];
    body = `
      <div class="scale-stage">
        <span class="c-tag" style="background:#EDF9E7;color:#166534">${esc(item.tag)}</span>
        <div class="scale-beam ${lab.feedback?.ok ? 'balanced' : ''}">
          <div class="scale-pan"><div>${esc(item.left)}</div><small style="color:#64748B">${esc(item.leftSub)}</small></div>
          <div class="scale-pan target ${lab.feedback?.ok ? 'ok' : ''}">${esc(lab.feedback?.ok ? item.ans : '?')}<small style="display:block;font-size:10px">${esc(item.rightHint)}</small></div>
        </div>
        <div class="scale-pivot">⚖️</div>
      </div>
      <div class="grid-3">
        ${item.opts.map(o => `<button class="opt-card" style="flex-direction:column;text-align:center;padding:12px 6px" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
          <strong>${esc(o.v)}</strong><small style="color:#64748B">${esc(o.s)}</small>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'spot_error') {
    const item = lab.items[lab.idx];
    body = `
      <h2 style="text-align:center;margin:4px 0 4px;font-size:20px;color:#0F172A">找出并点击句子中错误的一个词</h2>
      <div style="text-align:center;font-size:13px;color:#64748B;font-weight:800;margin-bottom:10px">中文原意：「${esc(item.zh)}」</div>
      <div style="display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:12px">
        <img src="./assets/avatars/parrot_s8_doctor.png" alt="诊断绿鹦鹉" width="70" height="70" style="width:70px;height:70px;object-fit:contain"/>
        <div class="w-card" style="padding:10px 13px;font-size:13px;font-weight:900;color:#1E293B">火眼金睛！注意动词变位和搭配哦~</div>
      </div>
      <div class="w-bank" style="margin:14px 0">
        ${item.tokens.map((t, i) => `<button class="w-tile ${lab.picked === i ? (i === item.badIdx ? 'placed' : '') : ''}" style="${lab.picked === i && i === item.badIdx ? 'background:#FEE2E2;border-color:#EF4444;color:#991B1B' : ''}" data-action="v8-spot-pick" data-idx="${i}">${esc(t)}</button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:12px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'maze') {
    const item = lab.items[lab.idx];
    body = `
      <div style="text-align:center;margin-bottom:8px"><span class="c-tag" style="background:#FFF7E3;color:#92400E">${esc(item.tag)}</span></div>
      <div class="maze-box">
        <div class="maze-node">${renderCharacter('arara', 'happy', 44)}<div>${esc(item.start)}</div></div>
        <div class="maze-paths">
          ${item.paths.map(p => `<button class="maze-path-btn ${lab.feedback ? (p === item.ans ? 'good' : 'bad') : ''}" data-action="v8-mcq-pick" data-val="${esc(p)}">${esc(p)} ${lab.feedback ? (p === item.ans ? '✓' : '×') : ''}</button>`).join('')}
        </div>
        <div class="maze-node" style="border-color:#F59E0B">🏆<div>${esc(item.goal)}</div></div>
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">冲出迷宫 →</button>` : ''}`;
  } else if (lab.mode === 'hex_conj' || lab.mode === 'verb_matrix') {
    const curSet = lab.items[lab.idx];
    const isHex = lab.mode === 'hex_conj';
    body = `
      <div style="text-align:center"><span class="c-tag" style="background:#FFF7E3;color:#7A5408">${esc(curSet.title)}</span><div style="font-size:12px;color:#64748B;margin-top:4px">${esc(curSet.tip)}</div></div>
      <div class="${isHex ? 'hex-grid' : 'grid-3'}" style="${isHex ? '' : 'margin:16px 0'}">
        ${lab.tiles.map(t => `<button class="${isHex ? 'hex-btn' : 'match-card'} ${t.side === 'L' ? 'pron' : ''} ${lab.selUid === t.uid ? 'selected' : ''} ${lab.matched.includes(t.uid) ? 'matched' : ''}" data-action="v8-pair-tap" data-uid="${t.uid}">${esc(t.text)}</button>`).join('')}
      </div>
      ${lab.matched.length === lab.tiles.length ? `<button class="d-btn d-btn-green" style="width:100%" data-action="v8-lab-next">全部配对完成 →</button>` : ''}`;
  } else if (lab.mode === 'conj_lab') {
    const q = lab.items[lab.idx];
    body = `
      <div class="w-card" style="text-align:center;margin-bottom:10px">
        <span class="c-tag" style="background:#E8F6FE;color:#0369A1">${esc(q.tag)}</span>
        <h2 style="margin:8px 0 4px">${esc(q.prompt)}</h2>
        <div style="font-size:12.5px;color:#B45309;font-weight:800">${esc(q.stemHint)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${q.opts.map(o => `<button class="opt-card" data-action="v8-mcq-pick" data-val="${esc(o.v)}">
          <strong style="font-size:17px">${esc(o.v)}</strong>
          <span class="opt-sub-tag ${o.wrongForm ? 'is-wrong-form' : ''}">${esc(o.s)}</span>
        </button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">下一题 →</button>` : ''}`;
  } else if (lab.mode === 'mini_story') {
    const st = lab.items[lab.idx];
    body = `
      <div class="w-card" style="background:#FFF8DC;border-color:#F5DFAA;margin-bottom:10px">
        <strong style="font-size:15px">📖 迷你故事 · ${esc(st.title)}</strong>
        <div style="font-size:12px;color:#7A5408">根据对话上下文，补全空白处的表达！</div>
      </div>
      ${st.lines.map(l => `<div class="w-card" style="padding:10px 12px;margin-bottom:8px">
        <div style="font-size:11px;font-weight:900;color:#64748B">${esc(l.who)}</div>
        <div style="font-size:15px;font-weight:900;margin:2px 0">${l.blank ? esc(l.before) + `<span class="inline-blank">${esc(lab.feedback?.ok ? st.ans : '?')}</span>` + esc(l.after) : esc(l.pt)}</div>
        <div style="font-size:12px;color:#64748B">${esc(l.zh)}</div>
      </div>`).join('')}
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
        ${st.opts.map(o => `<button class="opt-card" data-action="v8-mcq-pick" data-val="${esc(o)}"><strong>${esc(o)}</strong></button>`).join('')}
      </div>
      ${lab.feedback ? `<div class="w-card" style="background:${lab.feedback.ok ? '#EDF9E7' : '#FFEEEE'};margin-top:10px;font-weight:800">${esc(lab.feedback.msg)}</div><button class="d-btn d-btn-green" style="width:100%;margin-top:8px" data-action="v8-lab-next">继续故事 →</button>` : ''}`;
  } else if (lab.mode === 'rhythm') {
    const item = lab.items[lab.idx];
    const colors = ['#58CC02', '#1CB0F6', '#FF9600', '#10B981'];
    body = `
      <div class="w-card" style="text-align:center">
        <span class="c-tag" style="background:#EAF8F5;color:#0F766E">🎵 节拍节奏挑战 · ${lab.bpm} BPM</span>
        <h2 style="margin:10px 0 4px">${esc(item.pt_br)}</h2>
        <div style="font-size:13px;color:#64748B">${esc(item.zh)}</div>
        <div class="rhythm-beats">
          ${[0, 1, 2, 3].map(b => `<div class="r-beat ${lab.beat === b ? 'on' : ''}" style="--rb-col:${colors[b]}">${b + 1}</div>`).join('')}
        </div>
        <div class="dual-speed-row" style="justify-content:center">
          <button class="norm-pill-btn" data-action="v8-rhythm-bpm" data-bpm="85">0.75x 慢速</button>
          <button class="slow-pill-btn" data-action="v8-rhythm-bpm" data-bpm="110">1.0x 正常</button>
          <button class="f-chip" data-action="v8-rhythm-bpm" data-bpm="138">1.25x 快语</button>
        </div>
      </div>
      <div class="grid-2" style="margin-top:12px">
        <button class="d-btn d-btn-orange" data-action="v8-rhythm-toggle">${lab.running ? '⏸ 暂停节拍' : '▶ 开始节拍'}</button>
        <button class="d-btn d-btn-blue" data-action="speak-text" data-lang="${esc(course.ttsLang)}" data-text="${esc(item.pt_br)}">🔊 示范朗读</button>
      </div>
      <button class="d-btn d-btn-green" style="width:100%;margin-top:10px" data-action="v8-lab-next">跟读完成，下一句 →</button>`;
  }

  return `
    <div class="lesson-overlay" style="background:#FFFFFF">
      <div class="lesson-frame">
        <div class="v10-overlay-top">
          <button class="v10-close-btn" data-action="v8-close-lab" aria-label="退出">✕</button>
          <div class="v10-prog-wrap">
            <div class="p-rail" style="flex:1"><div class="p-fill" style="width:${pct}%;background:#58CC02"></div></div>
            <span class="v10-prog-pill">⭐ ${Math.min(lab.idx + 1, lab.total)}/${lab.total}</span>
          </div>
          <span style="font-size:12.5px;font-weight:900;color:#0284C7;white-space:nowrap">⚡ ${lab.score * 10}</span>
        </div>
        <div class="lesson-body" style="padding-bottom:28px">${body}</div>
      </div>
    </div>
  `;
}
