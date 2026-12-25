/**
 * Arara V16.2 — Supabase 匿名游客 + Google 登录（含 linkIdentity 无感转正）+ 全量云同步引擎
 *
 * 数据表对应：
 *  - public.user_profiles : 经验/钻石/连胜/最后学习日期 + user_state(jsonb) 完整无损状态镜像
 *  - public.user_progress : 关卡/视频课/通话/宝箱星级进度明细
 *  - public.mistake_book  : 错题本 / 查词回炉记录
 * 安全约束：
 *  - 仅使用公开 Publishable Key（绝不接触 service_role key）
 *  - 固定锁定 @supabase/supabase-js@2.49.4 版本
 */
import { DEFAULT_AUTH_CONFIG } from '../../data/auth-config.js';

const CFG_STORAGE_KEY = 'arara_supabase_cfg_v1';
const GUEST_ID_KEY = 'arara_guest_uid_v1';
const GUEST_ENTERED_KEY = 'arara_guest_entered_v1';
const LAST_SYNC_KEY = 'arara_last_sync_v1';

let supabaseClient = null;
let syncDebounceTimer = null;

function makeUuidV4() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

export function hasEnteredAsGuest() {
  try { return localStorage.getItem(GUEST_ENTERED_KEY) === '1'; } catch (_) { return false; }
}

export function markEnteredAsGuest() {
  try { localStorage.setItem(GUEST_ENTERED_KEY, '1'); } catch (_) {}
}

export function getAuthConfig() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(CFG_STORAGE_KEY) || '{}') || {}; } catch (_) {}
  const url = String(saved.supabaseUrl || DEFAULT_AUTH_CONFIG.supabaseUrl || '').trim().replace(/\/+$/, '');
  const anonKey = String(saved.supabaseAnonKey || DEFAULT_AUTH_CONFIG.supabaseAnonKey || '').trim();
  const redirectTo = String(
    saved.redirectTo ||
    DEFAULT_AUTH_CONFIG.redirectTo ||
    (typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : '')
  ).trim();
  return {
    supabaseUrl: url,
    supabaseAnonKey: anonKey,
    redirectTo,
    configured: Boolean(url && anonKey && /^https:\/\/.+\.supabase\.co$/i.test(url))
  };
}

export function saveAuthConfig({ supabaseUrl, supabaseAnonKey }) {
  const cleanUrl = String(supabaseUrl || '').trim().replace(/\/+$/, '');
  const cleanKey = String(supabaseAnonKey || '').trim();
  try {
    localStorage.setItem(CFG_STORAGE_KEY, JSON.stringify({ supabaseUrl: cleanUrl, supabaseAnonKey: cleanKey }));
  } catch (_) {}
  supabaseClient = null;
  return getAuthConfig();
}

export function getLocalGuestId() {
  try {
    let gid = localStorage.getItem(GUEST_ID_KEY);
    if (!gid) {
      gid = `guest_${makeUuidV4().slice(0, 8)}`;
      localStorage.setItem(GUEST_ID_KEY, gid);
    }
    return gid;
  } catch (_) {
    return 'guest_local';
  }
}

export function createInitialAuthState() {
  const cfg = getAuthConfig();
  return {
    ready: false,
    configured: cfg.configured,
    mode: 'guest',          // 'guest' | 'google'
    isLinked: false,
    isAnonymous: true,
    hasSupabaseSession: false,
    userId: getLocalGuestId(),
    email: '',
    displayName: '游客学习者',
    avatarUrl: '',
    lastSyncedAt: (typeof localStorage !== 'undefined' ? localStorage.getItem(LAST_SYNC_KEY) : '') || '',
    syncing: false,
    error: ''
  };
}

/**
 * 检测 OAuth 回调 URL 是否携带 identity_already_exists 错误（常见于 linkIdentity 遇到已注册的 Google 账号）
 */
export function detectOAuthCallbackError() {
  if (typeof window === 'undefined') return null;
  try {
    const search = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
    const errCode = search.get('error_code') || hash.get('error_code') || search.get('error') || hash.get('error') || '';
    const errDesc = search.get('error_description') || hash.get('error_description') || '';
    if (!errCode && !errDesc) return null;
    // 清理地址栏错误参数，避免刷新重复弹窗
    if (window.history?.replaceState) {
      const cleanUrl = `${window.location.origin}${window.location.pathname}`;
      window.history.replaceState({}, document.title, cleanUrl);
    }
    const low = `${errCode} ${errDesc}`.toLowerCase();
    return {
      code: errCode,
      description: errDesc,
      isIdentityConflict: low.includes('identity_already_exists') || low.includes('already linked') || low.includes('already registered')
    };
  } catch (_) {
    return null;
  }
}

async function ensureSupabaseClient() {
  const cfg = getAuthConfig();
  if (!cfg.configured) return null;
  if (supabaseClient) return supabaseClient;
  try {
    const mod = await import('https://esm.sh/@supabase/supabase-js@2.49.4');
    supabaseClient = mod.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce'
      }
    });
    return supabaseClient;
  } catch (err) {
    console.warn('[Arara Auth] Supabase client load skipped (offline or blocked):', err);
    return null;
  }
}

function userToAuthState(user, prev = createInitialAuthState()) {
  const cfg = getAuthConfig();
  if (!user) {
    return {
      ...prev,
      ready: true,
      configured: cfg.configured,
      mode: 'guest',
      isLinked: false,
      isAnonymous: true,
      hasSupabaseSession: false,
      userId: getLocalGuestId(),
      email: '',
      displayName: '游客学习者',
      avatarUrl: ''
    };
  }
  const identities = Array.isArray(user.identities) ? user.identities : [];
  const googleId = identities.find(id => id.provider === 'google');
  const isLinked = Boolean(googleId || (!user.is_anonymous && user.email));
  const meta = user.user_metadata || {};
  return {
    ...prev,
    ready: true,
    configured: cfg.configured,
    mode: isLinked ? 'google' : 'guest',
    isLinked,
    isAnonymous: !isLinked,
    hasSupabaseSession: true,
    userId: user.id || getLocalGuestId(),
    email: user.email || meta.email || '',
    displayName: meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : '游客学习者'),
    avatarUrl: meta.avatar_url || meta.picture || '',
    error: ''
  };
}

/**
 * 启动初始化认证状态：
 * - 若已有 Supabase 会话（游客或 Google）直接恢复并拉取云端进度；
 * - 若为老游客（已进入过或本地已有进度）且暂无云会话，后台静默执行 signInAnonymously() 并把本地进度合并上传。
 */
export async function initSilentAuth({ autoSignInGuest = true, onAuthChange, onCloudSnapshot } = {}) {
  let authState = createInitialAuthState();
  const sb = await ensureSupabaseClient();
  if (!sb) {
    authState.ready = true;
    return authState;
  }

  try {
    const { data: sessData } = await sb.auth.getSession();
    let user = sessData?.session?.user || null;

    if (!user && autoSignInGuest) {
      const { data: anonData, error: anonErr } = await sb.auth.signInAnonymously();
      if (!anonErr && anonData?.user) {
        user = anonData.user;
      } else if (anonErr) {
        console.warn('[Arara Auth] signInAnonymously fallback to local guest:', anonErr.message);
      }
    }

    authState = userToAuthState(user, authState);
    if (authState.isLinked) markEnteredAsGuest();

    sb.auth.onAuthStateChange(async (_event, session) => {
      const next = userToAuthState(session?.user || null, authState);
      authState = next;
      if (next.isLinked) markEnteredAsGuest();
      if (onAuthChange) onAuthChange(next);
      if (session?.user && onCloudSnapshot) {
        const snap = await pullCloudProgress(session.user.id);
        if (snap) onCloudSnapshot(snap);
      }
    });

    if (user && onCloudSnapshot) {
      const snap = await pullCloudProgress(user.id);
      if (snap) onCloudSnapshot(snap);
    }
  } catch (err) {
    console.warn('[Arara Auth] initSilentAuth fallback:', err);
    authState.ready = true;
  }
  return authState;
}

/**
 * 点击「游客直接开玩（免登录）」：显式调用 signInAnonymously() 并进入主界面
 */
export async function signInAsAnonymousGuest() {
  markEnteredAsGuest();
  const sb = await ensureSupabaseClient();
  if (!sb) return { ok: true, authState: createInitialAuthState(), localOnly: true };
  try {
    const { data: sessData } = await sb.auth.getSession();
    if (sessData?.session?.user) {
      return { ok: true, authState: userToAuthState(sessData.session.user) };
    }
    const { data, error } = await sb.auth.signInAnonymously();
    if (error) {
      // 若控制台尚未勾选开启 Anonymous Sign-Ins，仍允许平滑以本地游客进入，绝不阻断学习
      console.warn('[Arara Auth] Anonymous sign-in not enabled yet, continuing locally:', error.message);
      return { ok: true, authState: createInitialAuthState(), localOnly: true, note: error.message };
    }
    return { ok: true, authState: userToAuthState(data?.user || null) };
  } catch (err) {
    return { ok: true, authState: createInitialAuthState(), localOnly: true, note: err?.message };
  }
}

/**
 * 标准 Google OAuth 登录（未登录状态或冲突切换老账号时使用）
 */
export async function signInWithGoogleOAuth() {
  const cfg = getAuthConfig();
  if (!cfg.configured) return { ok: false, needsSetup: true };
  const sb = await ensureSupabaseClient();
  if (!sb) return { ok: false, error: '当前处于离线状态或无法连接 Supabase，请检查网络后重试' };
  try {
    const { data, error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: cfg.redirectTo,
        queryParams: { access_type: 'offline', prompt: 'select_account' }
      }
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true, method: 'signInWithOAuth', url: data?.url || '' };
  } catch (err) {
    return { ok: false, error: err?.message || 'Google 登录启动失败' };
  }
}

/**
 * 一键无感转正（核心）：
 * - 若当前为匿名游客账号（is_anonymous === true），调用 linkIdentity('google') 保持原 user_id 与数据不变；
 * - 若返回 identity_already_exists，返回 { identityConflict: true } 交由前端友好询问用户是否切换老账号！
 * - 若当前无会话（首次在登录页直接点 Google 登录），直接调用 signInWithOAuth('google')。
 */
export async function bindOrSignInWithGoogle({ preferLink = true } = {}) {
  const cfg = getAuthConfig();
  if (!cfg.configured) {
    return { ok: false, needsSetup: true, message: '请先填入 Supabase Project URL 与 Publishable Key' };
  }
  const sb = await ensureSupabaseClient();
  if (!sb) {
    return { ok: false, error: '当前处于离线状态或无法连接 Supabase，请检查网络后重试' };
  }

  const redirectTo = cfg.redirectTo;
  try {
    const { data: sessData } = await sb.auth.getSession();
    const curUser = sessData?.session?.user || null;

    if (preferLink && curUser && curUser.is_anonymous && typeof sb.auth.linkIdentity === 'function') {
      const { data, error } = await sb.auth.linkIdentity({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: { access_type: 'offline', prompt: 'select_account' }
        }
      });
      if (!error) {
        return { ok: true, method: 'linkIdentity', url: data?.url || '' };
      }
      const msg = String(error.message || '').toLowerCase();
      if (msg.includes('identity_already_exists') || msg.includes('already linked') || msg.includes('already registered') || msg.includes('already exists')) {
        return { ok: false, identityConflict: true, error: error.message };
      }
      // 若项目尚未勾选 Manual Linking，降级为标准 Google 登录（仍会在登录后合并本地进度）
      if (msg.includes('manual linking')) {
        return await signInWithGoogleOAuth();
      }
      return { ok: false, error: error.message };
    }

    return await signInWithGoogleOAuth();
  } catch (err) {
    return { ok: false, error: err?.message || 'Google 授权启动失败' };
  }
}

export async function signOutToGuest() {
  const sb = await ensureSupabaseClient();
  if (sb) {
    try {
      await sb.auth.signOut();
      const { data } = await sb.auth.signInAnonymously();
      return userToAuthState(data?.user || null);
    } catch (_) {}
  }
  return createInitialAuthState();
}

/**
 * 从 Supabase public.user_profiles 拉取最新云端快照（零损耗恢复）
 */
export async function pullCloudProgress(userId) {
  const sb = await ensureSupabaseClient();
  if (!sb || !userId || String(userId).startsWith('guest_')) return null;
  try {
    const { data, error } = await sb
      .from('user_profiles')
      .select('xp, today_xp, gems, hearts, streak_days, best_streak, last_study_date, active_course, lessons_completed, calls_completed, user_state, updated_at')
      .eq('user_id', userId)
      .maybeSingle();
    if (error || !data) return null;
    const st = data.user_state && typeof data.user_state === 'object' ? data.user_state : {};
    const profileFromCols = {
      xp: data.xp || 0,
      today_xp: data.today_xp || 0,
      gems: data.gems ?? 60,
      hearts: data.hearts ?? 5,
      streak_days: data.streak_days || 0,
      best_streak: data.best_streak || 0,
      last_study_date: data.last_study_date || null,
      lessons_completed: data.lessons_completed || 0,
      calls_completed: data.calls_completed || 0
    };
    return {
      payload: {
        ...st,
        profile: { ...profileFromCols, ...(st.profile || {}) }
      },
      updatedAt: data.updated_at
    };
  } catch (_) {
    return null;
  }
}

export function scheduleCloudSync(authState, buildSnapshotFn, onSynced) {
  if (!authState?.configured || !authState?.hasSupabaseSession || !authState?.userId || String(authState.userId).startsWith('guest_')) return;
  clearTimeout(syncDebounceTimer);
  syncDebounceTimer = setTimeout(async () => {
    await pushCloudProgressNow(authState, buildSnapshotFn(), onSynced);
  }, 1600);
}

/**
 * 将本地完整进度同步写入 user_profiles + user_progress + mistake_book（防抖异步，绝不阻塞 UI）
 */
export async function pushCloudProgressNow(authState, snapshot, onSynced) {
  const sb = await ensureSupabaseClient();
  if (!sb || !authState?.hasSupabaseSession || !authState?.userId || String(authState.userId).startsWith('guest_')) {
    return { ok: false, localOnly: true };
  }
  try {
    const nowIso = new Date().toISOString();
    const p = snapshot?.profile || {};
    const uid = authState.userId;

    // 1. 主表 user_profiles + user_state(jsonb) 全量零损耗镜像
    const { error: profErr } = await sb
      .from('user_profiles')
      .upsert({
        user_id: uid,
        display_name: authState.displayName || '游客学习者',
        avatar_url: authState.avatarUrl || '',
        is_anonymous: !authState.isLinked,
        active_course: snapshot?.activeCourse || 'pt-BR',
        xp: Math.max(0, Number(p.xp) || 0),
        today_xp: Math.max(0, Number(p.today_xp) || 0),
        gems: Math.max(0, Number(p.gems) || 0),
        hearts: Math.max(0, Number(p.hearts ?? 5)),
        streak_days: Math.max(0, Number(p.streak_days) || 0),
        best_streak: Math.max(0, Number(p.best_streak) || 0),
        last_study_date: p.last_study_date || null,
        lessons_completed: Math.max(0, Number(p.lessons_completed) || 0),
        calls_completed: Math.max(0, Number(p.calls_completed) || 0),
        user_state: snapshot || {},
        updated_at: nowIso
      }, { onConflict: 'user_id' });

    if (profErr) return { ok: false, error: profErr.message };

    // 2. 同步关卡/视频课星级到 user_progress（取最近活跃最多 60 条，轻量不臃肿）
    const progRows = [];
    for (const [k, stars] of Object.entries(p.node_stars || {}).slice(-40)) {
      progRows.push({
        user_id: uid, course_id: 'pt-BR', lesson_key: String(k),
        kind: 'lesson', stars: Math.max(0, Math.min(3, Number(stars) || 0)), updated_at: nowIso
      });
    }
    for (const [vk, done] of Object.entries(p.video_lessons_done || {}).slice(-20)) {
      if (!done) continue;
      progRows.push({
        user_id: uid, course_id: snapshot?.activeCourse || 'pt-BR', lesson_key: String(vk),
        kind: 'video', stars: 3, updated_at: nowIso
      });
    }
    if (progRows.length) {
      sb.from('user_progress').upsert(progRows, { onConflict: 'user_id,course_id,lesson_key' }).then(() => {});
    }

    // 3. 同步错题本记录到 mistake_book（最多取最近 50 条错题）
    const mistakeRows = (snapshot?.mistakes || []).slice(0, 50).map(m => ({
      user_id: uid,
      course_id: m.courseId || snapshot?.activeCourse || 'pt-BR',
      item_id: String(m.id),
      kind: m.kind === 'vocab' ? 'vocab' : m.kind === 'lookup' ? 'lookup' : 'sentence',
      prompt_text: String(m.pt || '').slice(0, 240),
      zh_text: String(m.zh || '').slice(0, 240),
      wrong_count: Math.max(1, Number(m.wrongCount) || 1),
      mastered: Boolean(m.mastered),
      updated_at: nowIso
    }));
    if (mistakeRows.length) {
      sb.from('mistake_book').upsert(mistakeRows, { onConflict: 'user_id,course_id,item_id' }).then(() => {});
    }

    try { localStorage.setItem(LAST_SYNC_KEY, nowIso); } catch (_) {}
    if (onSynced) onSynced(nowIso);
    return { ok: true, syncedAt: nowIso };
  } catch (err) {
    return { ok: false, error: err?.message || '云同步失败' };
  }
}

/**
 * 智能无损合并云端与本地学习数据（保留最高值与并集，绝不覆盖清零）
 */
export function mergeCloudProfile(localProfile, cloudProfile) {
  if (!cloudProfile || typeof cloudProfile !== 'object') return localProfile;
  const merged = { ...localProfile };
  merged.xp = Math.max(localProfile.xp || 0, cloudProfile.xp || 0);
  merged.today_xp = Math.max(localProfile.today_xp || 0, cloudProfile.today_xp || 0);
  merged.gems = Math.max(localProfile.gems || 0, cloudProfile.gems || 0);
  merged.streak_days = Math.max(localProfile.streak_days || 0, cloudProfile.streak_days || 0);
  merged.best_streak = Math.max(localProfile.best_streak || 0, cloudProfile.best_streak || 0);
  merged.lessons_completed = Math.max(localProfile.lessons_completed || 0, cloudProfile.lessons_completed || 0);
  merged.calls_completed = Math.max(localProfile.calls_completed || 0, cloudProfile.calls_completed || 0);
  merged.boss_wins = Math.max(localProfile.boss_wins || 0, cloudProfile.boss_wins || 0);
  merged.match_best = Math.max(localProfile.match_best || 0, cloudProfile.match_best || 0);
  merged.node_stars = { ...(cloudProfile.node_stars || {}), ...(localProfile.node_stars || {}) };
  for (const [k, v] of Object.entries(cloudProfile.node_stars || {})) {
    merged.node_stars[k] = Math.max(merged.node_stars[k] || 0, Number(v) || 0);
  }
  merged.unit_chests = { ...(cloudProfile.unit_chests || {}), ...(localProfile.unit_chests || {}) };
  merged.video_lessons_done = { ...(cloudProfile.video_lessons_done || {}), ...(localProfile.video_lessons_done || {}) };
  merged.starred_ids = Array.from(new Set([...(localProfile.starred_ids || []), ...(cloudProfile.starred_ids || [])]));
  return merged;
}
