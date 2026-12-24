/**
 * Arara V16.0 — 「默认静默游客 + Google 一键无感转正（linkIdentity）」认证与云同步引擎
 *
 * 三段极简逻辑：
 *  1. 默认静默进游客：打开网页直接学习，零登录墙；后台自动分配持久匿名账号（Supabase signInAnonymously / 本地兜底 UUID）；
 *  2. 两个轻量绑定入口：「我的」顶部常驻绑定卡 + 首关/首奖轻量弹窗（允许跳过）；
 *  3. 一键无感转正：授权 Google 后优先调用 supabase.auth.linkIdentity({ provider: 'google' })，
 *     保持原匿名 user_id 不变，关卡进度、连胜天数、错题本与钻石 100% 原封不动保留并实时云同步！
 *     （若该 Google 账号已在其他设备绑定过，自动平滑降级为 signInWithOAuth 并合并进度，绝不报错卡死。）
 *  未来打包上架 App Store 时，在同一 Supabase Auth 框架下只需勾选启用 Apple Provider 即可，无需推翻重来。
 */
import { DEFAULT_AUTH_CONFIG } from '../../data/auth-config.js';

const CFG_STORAGE_KEY = 'arara_supabase_cfg_v1';
const GUEST_ID_KEY = 'arara_guest_uid_v1';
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

export function clearAuthConfig() {
  try { localStorage.removeItem(CFG_STORAGE_KEY); } catch (_) {}
  supabaseClient = null;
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
    userId: getLocalGuestId(),
    email: '',
    displayName: '游客学习者',
    avatarUrl: '',
    lastSyncedAt: localStorage.getItem(LAST_SYNC_KEY) || '',
    syncing: false,
    error: ''
  };
}

async function ensureSupabaseClient() {
  const cfg = getAuthConfig();
  if (!cfg.configured) return null;
  if (supabaseClient) return supabaseClient;
  try {
    const mod = await import('https://esm.sh/@supabase/supabase-js@2');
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
    userId: user.id || getLocalGuestId(),
    email: user.email || meta.email || '',
    displayName: meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : '游客学习者'),
    avatarUrl: meta.avatar_url || meta.picture || '',
    error: ''
  };
}

/**
 * 1. 应用启动时静默初始化：永不弹登录墙，自动确保游客拥有持久匿名账号
 */
export async function initSilentAuth({ onAuthChange, onCloudSnapshot } = {}) {
  let authState = createInitialAuthState();
  const sb = await ensureSupabaseClient();
  if (!sb) {
    authState.ready = true;
    return authState;
  }

  try {
    const { data: sessData } = await sb.auth.getSession();
    let user = sessData?.session?.user || null;

    // 无会话时后台静默分配 Supabase 匿名账号，用户零感知直接进首页
    if (!user) {
      const { data: anonData, error: anonErr } = await sb.auth.signInAnonymously();
      if (!anonErr && anonData?.user) {
        user = anonData.user;
      } else if (anonErr) {
        console.warn('[Arara Auth] signInAnonymously fallback to local guest:', anonErr.message);
      }
    }

    authState = userToAuthState(user, authState);

    // 监听 OAuth 回调 / linkIdentity 绑定完成事件
    sb.auth.onAuthStateChange(async (_event, session) => {
      const next = userToAuthState(session?.user || null, authState);
      authState = next;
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
 * 2. 一键无感转正：优先 linkIdentity('google') 保持原匿名 user_id 与全部学习数据不变！
 */
export async function bindOrSignInWithGoogle() {
  const cfg = getAuthConfig();
  if (!cfg.configured) {
    return { ok: false, needsSetup: true, message: '请先填入你的免费 Supabase 项目 URL 与 Anon Key（5 分钟配好即可上线）' };
  }
  const sb = await ensureSupabaseClient();
  if (!sb) {
    return { ok: false, error: '当前处于离线状态或无法连接 Supabase，请检查网络后重试' };
  }

  const redirectTo = cfg.redirectTo;
  try {
    const { data: sessData } = await sb.auth.getSession();
    const curUser = sessData?.session?.user || null;

    // 如果当前是匿名游客账号，优先调用 linkIdentity 保持 user_id 100% 不变！
    if (curUser && curUser.is_anonymous && typeof sb.auth.linkIdentity === 'function') {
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
      // 若该 Google 账号已在其他手机绑定过，自动优雅切换为 signInWithOAuth 登录并合并云端进度
      const msg = String(error.message || '').toLowerCase();
      if (!msg.includes('already') && !msg.includes('exists') && !msg.includes('manual linking')) {
        return { ok: false, error: error.message };
      }
    }

    // 标准 Google OAuth 登录（老用户换机 / 未开 Manual Linking 时的平滑路径）
    const { data, error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: { access_type: 'offline', prompt: 'select_account' }
      }
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true, method: 'signInWithOAuth', url: data?.url || '' };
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
 * 3. 云端进度实时同步（Supabase user_progress 表：关卡进度、连胜天数、错题本、钻石、视频通关）
 */
export async function pullCloudProgress(userId) {
  const sb = await ensureSupabaseClient();
  if (!sb || !userId || String(userId).startsWith('guest_')) return null;
  try {
    const { data, error } = await sb
      .from('user_progress')
      .select('payload, updated_at')
      .eq('user_id', userId)
      .maybeSingle();
    if (error || !data?.payload) return null;
    return { payload: data.payload, updatedAt: data.updated_at };
  } catch (_) {
    return null;
  }
}

export function scheduleCloudSync(authState, buildSnapshotFn, onSynced) {
  if (!authState?.configured || !authState?.userId || String(authState.userId).startsWith('guest_')) return;
  clearTimeout(syncDebounceTimer);
  syncDebounceTimer = setTimeout(async () => {
    await pushCloudProgressNow(authState, buildSnapshotFn(), onSynced);
  }, 1800);
}

export async function pushCloudProgressNow(authState, snapshot, onSynced) {
  const sb = await ensureSupabaseClient();
  if (!sb || !authState?.userId || String(authState.userId).startsWith('guest_')) {
    return { ok: false, localOnly: true };
  }
  try {
    const nowIso = new Date().toISOString();
    const { error } = await sb
      .from('user_progress')
      .upsert({
        user_id: authState.userId,
        payload: snapshot,
        updated_at: nowIso
      }, { onConflict: 'user_id' });
    if (error) return { ok: false, error: error.message };
    try { localStorage.setItem(LAST_SYNC_KEY, nowIso); } catch (_) {}
    if (onSynced) onSynced(nowIso);
    return { ok: true, syncedAt: nowIso };
  } catch (err) {
    return { ok: false, error: err?.message || '云同步失败' };
  }
}

/**
 * 智能无损合并云端与本地学习数据（防覆盖丢失）
 */
export function mergeCloudProfile(localProfile, cloudProfile) {
  if (!cloudProfile || typeof cloudProfile !== 'object') return localProfile;
  const merged = { ...localProfile };
  merged.xp = Math.max(localProfile.xp || 0, cloudProfile.xp || 0);
  merged.today_xp = Math.max(localProfile.today_xp || 0, cloudProfile.today_xp || 0);
  merged.gems = Math.max(localProfile.gems || 0, cloudProfile.gems || 0);
  merged.streak_days = Math.max(localProfile.streak_days || 0, cloudProfile.streak_days || 0);
  merged.best_streak = Math.max(localProfile.best_streak || 0, cloudProfile.best_streak || 0);
  merged.calls_completed = Math.max(localProfile.calls_completed || 0, cloudProfile.calls_completed || 0);
  merged.boss_wins = Math.max(localProfile.boss_wins || 0, cloudProfile.boss_wins || 0);
  merged.match_best = Math.max(localProfile.match_best || 0, cloudProfile.match_best || 0);
  merged.node_stars = { ...(cloudProfile.node_stars || {}), ...(localProfile.node_stars || {}) };
  for (const [k, v] of Object.entries(cloudProfile.node_stars || {})) {
    merged.node_stars[k] = Math.max(merged.node_stars[k] || 0, Number(v) || 0);
  }
  merged.unit_chests = { ...(cloudProfile.unit_chests || {}), ...(localProfile.unit_chests || {}) };
  merged.video_lessons_done = { ...(cloudProfile.video_lessons_done || {}), ...(localProfile.video_lessons_done || {}) };
  return merged;
}
