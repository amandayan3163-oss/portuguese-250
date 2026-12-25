/**
 * Arara V16.0 — 1:1 复刻登录/绑定页 + 「我的」常驻同步卡 + 首关轻量引导弹窗
 * 视觉严格 1:1 对齐设计图：
 *   - 梦幻天蓝到暖米白对角渐变画布
 *   - 绿鹦鹉头标 + 彩色白描边 Arara 字标 + 「全球语言学习 · Learn Any Language」胶囊
 *   - 居中多语种气泡背包绿鹦鹉主插画
 *   - 「探索世界语言，从这里出发」+ 副标题
 *   - 3D 白色「使用 Google 账号登录 / Continue with Google」+ 3D 冰蓝「以游客身份体验 / Continue as Guest」
 *   - 「其他登录方式（邮箱/手机）」+ 「《服务条款》与《隐私政策》」
 */
import { getAuthConfig } from '../engine/auth-sync.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const GOOGLE_G_SVG = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
  <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
</svg>`;

const PASSPORT_SVG = `<svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="#3B6C91" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="5" y="3" width="18" height="22" rx="3" fill="rgba(59,108,145,0.08)"/>
  <circle cx="14" cy="12.2" r="4.3"/>
  <ellipse cx="14" cy="12.2" rx="2" ry="4.3"/>
  <path d="M9.7 12.2h8.6M10.4 19.6h7.2"/>
</svg>`;

const MAIL_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="#6B7E90" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.4l8 5.2 8-5.2V7H4zm16 10V9.7l-7.45 4.84a1 1 0 0 1-1.1 0L4 9.7V17h16z"/></svg>`;
const PHONE_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="#6B7E90" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.3"/><circle cx="12" cy="18.2" r="1.1" fill="#F8FAFC"/></svg>`;

const ARARA_WORDMARK_SVG = `
<svg class="auth-wordmark-svg" viewBox="0 0 182 54" width="154" height="46" aria-label="Arara">
  <defs>
    <filter id="araraShadow" x="-10%" y="-15%" width="120%" height="145%">
      <feDropShadow dx="0" dy="2.5" stdDeviation="1.6" flood-color="rgba(15,23,42,0.14)"/>
    </filter>
  </defs>
  <g filter="url(#araraShadow)" font-family="'Nunito','PingFang SC','Microsoft YaHei',sans-serif" font-weight="900" font-size="44" paint-order="stroke fill" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
    <text x="6"   y="42" fill="#2E83C9">A</text>
    <text x="42"  y="42" fill="#43A7E3">r</text>
    <text x="66"  y="42" fill="#F8BA2A">a</text>
    <text x="97"  y="42" fill="#EE6A5A">r</text>
    <text x="122" y="42" fill="#54B956">a</text>
  </g>
</svg>`;

/**
 * 1:1 复刻全屏登录 / 绑定页（支持一键 Google linkIdentity 无感转正 + 游客体验）
 */
export function renderAuthLoginPage(authState, { reason = 'manual', loading = false } = {}) {
  const isUpgradeHint = reason === 'profile' || reason === 'first_win';
  const shortGuest = String(authState?.userId || 'guest').slice(0, 14);
  return `
    <div class="auth-overlay" role="dialog" aria-modal="true" aria-label="Arara 登录与账号绑定">
      <div class="auth-phone-frame">
        <button class="auth-close-x" data-action="auth-close" aria-label="返回学习" title="返回继续学习">✕</button>

        <div class="auth-body">
          <!-- Brand Lockup: Arara Head + Colorful Wordmark + Pill -->
          <div class="auth-brand">
            <div class="auth-logo-row">
              <img class="auth-logo-head" src="./assets/auth/arara_logo_head.png" alt="Arara" width="52" height="52"/>
              ${ARARA_WORDMARK_SVG}
            </div>
            <div class="auth-brand-pill">全球语言学习 · Learn Any Language</div>
          </div>

          <!-- Centerpiece Multilingual Parrot Hero Illustration + Playful Speech Bubble -->
          <div class="auth-hero-wrap">
            <div class="auth-greet-bubble">Olá! 一起学葡语吧！</div>
            <img class="auth-hero-img" src="./assets/auth/arara_welcome_hero.png" alt="Arara 全球多语言探索" width="360" height="292"/>
          </div>

          <!-- Title & Subtitle -->
          <div class="auth-copy">
            <h1>探索世界语言，从这里出发</h1>
            <p>零基础轻松学葡语，天天有进步 · Learn Any Language</p>
            ${isUpgradeHint ? `
              <div class="auth-upgrade-badge">
                🔒 绑定后无损保留游客 <code>${esc(shortGuest)}</code> 全部进度与宝石
              </div>
            ` : ''}
          </div>

          <!-- Two 3D Action Buttons (Google White 3D + Energetic Green Guest 3D) -->
          <div class="auth-cta-stack">
            <button class="auth-btn-google" data-action="auth-google" ${loading ? 'disabled' : ''}>
              <span class="auth-btn-ico">${GOOGLE_G_SVG}</span>
              <span class="auth-btn-txt">
                <strong>${loading ? '正在跳转 Google 授权…' : '使用 Google 账号登录'}</strong>
                <small>Continue with Google</small>
              </span>
            </button>

            <button class="auth-btn-guest" data-action="auth-guest" ${loading ? 'disabled' : ''}>
              <span class="auth-btn-ico">${PASSPORT_SVG}</span>
              <span class="auth-btn-txt">
                <strong>游客直接开玩（免登录）</strong>
                <small>Continue as Guest</small>
              </span>
            </button>

            <div class="auth-save-hint">✨ 本地自动保存进度，随时可绑定账号</div>
          </div>

          <!-- Other Methods + Legal Footer -->
          <div class="auth-footer">
            <button class="auth-other-row" data-action="auth-other-tip">
              <span>其他登录方式</span>
              <span class="auth-other-icos">${MAIL_SVG}${PHONE_SVG}</span>
            </button>
            <div class="auth-legal">
              登录即代表您同意
              <button class="auth-legal-link" data-action="auth-terms">《用户协议》</button>
              和
              <button class="auth-legal-link" data-action="auth-privacy">《隐私政策》</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * 入口 1：「我的」页面顶部常驻 Google 绑定 / 云同步卡片
 */
export function renderProfileAuthCard(authState) {
  const isLinked = Boolean(authState?.isLinked);
  const shortId = String(authState?.userId || 'guest').slice(0, 14);
  if (isLinked) {
    const syncTime = authState.lastSyncedAt
      ? new Date(authState.lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : '刚刚';
    return `
      <div class="v16-sync-card linked">
        <div class="v16-sync-left">
          ${authState.avatarUrl
            ? `<img class="v16-sync-ava" src="${esc(authState.avatarUrl)}" alt="头像" width="42" height="42"/>`
            : `<span class="v16-sync-ava-fallback">${GOOGLE_G_SVG}</span>`}
          <div class="v16-sync-info">
            <div class="v16-sync-title">
              <strong>${esc(authState.displayName || 'Google 账号')}</strong>
              <span class="v16-sync-ok">✓ 云同步已开启</span>
            </div>
            <small>${esc(authState.email || `ID: ${shortId}`)} · 上次同步 ${syncTime}</small>
          </div>
        </div>
        <div class="v16-sync-btns">
          <button class="v16-mini-btn" data-action="auth-sync-now" title="立即同步到云端">🔄 同步</button>
          <button class="v16-mini-btn ghost" data-action="auth-signout" title="退出并返回游客">退出</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="v16-sync-card guest">
      <div class="v16-sync-left">
        <span class="v16-sync-g-badge">${GOOGLE_G_SVG}</span>
        <div class="v16-sync-info">
          <strong>绑定 Google 账号，防止进度丢失 / 跨设备同步</strong>
          <small>当前静默游客（${esc(shortId)}）· 一键无感转正，原进度与钻石 100% 保留</small>
        </div>
      </div>
      <button class="v16-bind-btn" data-action="auth-open-login" data-reason="profile">去绑定</button>
    </div>
  `;
}

/**
 * identity_already_exists 友好冲突处理弹窗
 */
export function renderIdentityConflictModal() {
  return `
    <div class="v16-nudge-card">
      <div class="v16-nudge-top">
        <img src="./assets/auth/arara_logo_head.png" alt="Arara" width="52" height="52"/>
        <div>
          <span class="v16-nudge-tag">🔄 账号已存在</span>
          <h3>该 Google 账号已注册过 Arara</h3>
        </div>
      </div>
      <p class="v16-nudge-desc">
        这个 Google 账号此前已经在其他设备绑定过学习记录。你可以直接<strong>切换登录到该 Google 账号</strong>（系统会自动合并保留你的本机学习进度与宝石），或者先取消留在当前游客账号。
      </p>
      <div class="v16-nudge-actions">
        <button class="d-btn d-btn-green d-btn-sm" style="width:100%" data-action="auth-switch-google">直接切换登录该 Google 账号 →</button>
        <button class="v16-nudge-skip" data-action="close-modal">取消，留在当前游客</button>
      </div>
    </div>
  `;
}

/**
 * 入口 2：打完第一关或领取首个奖励后的轻量绑定提示（允许一键跳过）
 */
export function renderFirstWinBindModal(authState, rewardText = '已完成首份学习成就') {
  return `
    <div class="v16-nudge-card">
      <div class="v16-nudge-top">
        <img src="./assets/auth/arara_logo_head.png" alt="Arara" width="54" height="54"/>
        <div>
          <span class="v16-nudge-tag">✨ 进度保护提醒</span>
          <h3>${esc(rewardText)}！</h3>
        </div>
      </div>
      <p class="v16-nudge-desc">
        你当前以<strong>静默游客</strong>身份学习，绑定 Google 账号即可将当前连胜、错题本、宝石与微课进度无损绑定至云端，换手机或电脑无缝续学！
      </p>
      <div class="v16-nudge-actions">
        <button class="auth-btn-google compact" data-action="auth-open-login" data-reason="first_win">
          <span class="auth-btn-ico">${GOOGLE_G_SVG}</span>
          <span class="auth-btn-txt">
            <strong>绑定 Google 账号，同步进度</strong>
            <small>原游客进度 100% 保留 · 零丢失</small>
          </span>
        </button>
        <button class="v16-nudge-skip" data-action="auth-nudge-skip">先跳过，继续以游客学习</button>
      </div>
    </div>
  `;
}

/**
 * 5 分钟零代码配置面板（当尚未填入 Supabase URL / Key 时弹出，支持直接粘贴生效）
 */
export function renderAuthSetupModal() {
  const cfg = getAuthConfig();
  const callbackUrl = cfg.redirectTo || 'https://amandayan3163-oss.github.io/portuguese-250/';
  return `
    <div class="v16-setup-box">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <strong style="font-size:17px;color:#0F172A">🔗 连接免费 Supabase + Google 登录</strong>
        <button class="v16-mini-btn ghost" data-action="close-modal">✕</button>
      </div>
      <p style="font-size:12.5px;color:#475569;line-height:1.5;margin:0 0 10px">
        登录与游客无感转正代码（<code>signInAnonymously</code> + <code>linkIdentity('google')</code>）已全部就绪！只需填入你免费的 Supabase 项目凭证（或在 Google Cloud Console 填好下方回调地址），即可正式激活跨设备同步：
      </p>
      <div class="v16-cb-box">
        <small>GitHub Pages 回调地址（填进 Supabase Redirect URLs）：</small>
        <code>${esc(callbackUrl)}</code>
      </div>
      <label class="v16-field">
        <span>Supabase Project URL</span>
        <input id="v16-sb-url" type="url" placeholder="https://xxxxxxxx.supabase.co" value="${esc(cfg.supabaseUrl)}"/>
      </label>
      <label class="v16-field">
        <span>Supabase Anon Public Key</span>
        <input id="v16-sb-key" type="text" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..." value="${esc(cfg.supabaseAnonKey)}"/>
      </label>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="d-btn d-btn-green d-btn-sm" style="flex:1" data-action="auth-save-config">保存并开启 Google 绑定</button>
        <button class="d-btn d-btn-ghost d-btn-sm" data-action="close-modal">先用本地游客</button>
      </div>
    </div>
  `;
}
