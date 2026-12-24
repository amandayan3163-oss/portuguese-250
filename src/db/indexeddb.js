/**
 * IndexedDB 状态机与本地持久化层 (pt250_db v3 · V3 完整版)
 * - 无损向后兼容 v1 / v2 进度与 JSON 备份
 * - 新增：星级复习 (starred_ids / node_stars)、通话计数、双小游戏累计积分/最高分、手动音色、3年计划进度
 */

const DB_NAME = 'pt250_db';
const DB_VERSION = 2; // V3 复用 v2 五张表结构（新字段保存在 profile 对象内），避免旧标签页锁表阻塞升级！
const BACKUP_SCHEMA_VERSION = '3.0.0';

const DEFAULT_PROFILE = {
  key: 'profile',
  xp: 0,
  gems: 60,
  hearts: 5,
  streak_days: 0,
  best_streak: 0,
  last_study_date: null,
  start_date: todayStr(),
  daily_goal_xp: 60,
  today_xp: 0,
  today_calls: 0,
  today_games: 0,
  today_date: todayStr(),
  quest_claimed: [],
  locale: 'pt-BR',
  speed_challenge: true,
  default_rate: 1.0,
  preferred_voice: '',
  sound_fx: true,
  show_ipa: true,
  active_tier: 'T1',
  lessons_completed: 0,
  calls_completed: 0,
  total_stars: 0,
  starred_ids: [],
  node_stars: {}, // { "T1_0": 3, ... }
  match_best: 0,
  match_total: 0,
  bubble_best: 0,
  bubble_total: 0,
  flash_best: 0,
  flash_total: 0,
  memory_best: 0,
  memory_total: 0,
  cloze_best: 0,
  cloze_total: 0,
  active_card_back: 'back_wechat',
  migrated_from_ls: false,
  created_at: Date.now()
};

const DEFAULT_ITEMS = {
  key: 'items',
  blind_boxes: 2,
  streak_shields: 2,
  soul_shards: 10,
  furnace_smelted: 0,
  pity_counter: 0
};

const DEFAULT_CARDS = {
  key: 'cards',
  collected: [],
  card_backs: ['back_wechat']
};

const DEFAULT_CITIZENSHIP = {
  key: 'citizenship_progress',
  oral: [],
  topics: [],
  writing: [],
  listening: []
};

export function todayStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getJourneyDay(profile) {
  if (!profile?.start_date) return 1;
  const a = new Date(profile.start_date + 'T00:00:00');
  const b = new Date(todayStr() + 'T00:00:00');
  return Math.max(1, Math.min(1095, Math.floor((b - a) / 86400000) + 1));
}

export function computeChecksum(obj) {
  const str = JSON.stringify(obj);
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

class MemoryStore {
  constructor() {
    this.tables = {
      sentences_meta: new Map(),
      vocab_meta: new Map(),
      review_logs: [],
      inventory: new Map(),
      packs_cache: new Map()
    };
  }
  getAll(store) {
    if (store === 'review_logs') return [...this.tables.review_logs];
    return [...(this.tables[store]?.values() || [])];
  }
  get(store, key) {
    if (store === 'review_logs') return this.tables.review_logs.find(x => x.log_id === key);
    return this.tables[store]?.get(key) || null;
  }
  put(store, value) {
    if (store === 'review_logs') {
      const rec = { ...value, log_id: value.log_id ?? (this.tables.review_logs.length + 1) };
      this.tables.review_logs.push(rec);
      return rec;
    }
    const k = (store === 'sentences_meta' || store === 'vocab_meta') ? value.id : store === 'inventory' ? value.key : value.pack_id;
    this.tables[store].set(k, value);
    return value;
  }
  clear(store) {
    if (store === 'review_logs') this.tables.review_logs = [];
    else this.tables[store]?.clear();
  }
}

class PT250Database {
  constructor() {
    this.db = null;
    this.mem = null;
    this.ready = false;
  }

  async init() {
    if (this.ready) return this;
    try {
      this.db = await this._openIndexedDB();
    } catch (_) {
      this.mem = new MemoryStore();
    }
    this.ready = true;
    await this._ensureDefaults();
    return this;
  }

  _openIndexedDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { reject(new Error('No indexedDB')); return; }
      let settled = false;
      const done = (fn, val) => { if (!settled) { settled = true; clearTimeout(timer); fn(val); } };
      // 严禁在被阻塞的 open() 后再调用 open()（会 FIFO 死锁）；超时直接降级内存/本地存储！
      const timer = setTimeout(() => {
        done(reject, new Error('IndexedDB open timeout'));
      }, 1000);

      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('sentences_meta')) {
          const s = db.createObjectStore('sentences_meta', { keyPath: 'id' });
          s.createIndex('stage', 'stage', { unique: false });
          s.createIndex('next_review_at', 'next_review_at', { unique: false });
        }
        if (!db.objectStoreNames.contains('vocab_meta')) {
          const v = db.createObjectStore('vocab_meta', { keyPath: 'id' });
          v.createIndex('status', 'status', { unique: false });
        }
        if (!db.objectStoreNames.contains('review_logs')) {
          const s = db.createObjectStore('review_logs', { keyPath: 'log_id', autoIncrement: true });
          s.createIndex('ts', 'ts', { unique: false });
        }
        if (!db.objectStoreNames.contains('inventory')) {
          db.createObjectStore('inventory', { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains('packs_cache')) {
          db.createObjectStore('packs_cache', { keyPath: 'pack_id' });
        }
      };
      req.onblocked = () => {
        done(reject, new Error('IndexedDB blocked by another tab'));
      };
      req.onsuccess = () => {
        const d = req.result;
        d.onversionchange = () => d.close();
        if (settled) { try { d.close(); } catch (_) {} return; }
        done(resolve, d);
      };
      req.onerror = () => done(reject, req.error);
    });
  }

  _tx(name, mode = 'readonly') { return this.db.transaction(name, mode).objectStore(name); }

  async getAll(name) {
    if (this.mem) return this.mem.getAll(name);
    return new Promise((res, rej) => {
      const r = this._tx(name).getAll();
      r.onsuccess = () => res(r.result || []);
      r.onerror = () => rej(r.error);
    });
  }

  async get(name, key) {
    if (this.mem) return this.mem.get(name, key);
    return new Promise((res, rej) => {
      const r = this._tx(name).get(key);
      r.onsuccess = () => res(r.result || null);
      r.onerror = () => rej(r.error);
    });
  }

  async put(name, val) {
    if (this.mem) return this.mem.put(name, val);
    return new Promise((res, rej) => {
      const r = this._tx(name, 'readwrite').put(val);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }

  async bulkPut(name, vals) {
    if (!vals?.length) return;
    if (this.mem) { vals.forEach(v => this.mem.put(name, v)); return; }
    return new Promise((res, rej) => {
      const tx = this.db.transaction(name, 'readwrite');
      const s = tx.objectStore(name);
      for (const v of vals) s.put(v);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  }

  async clear(name) {
    if (this.mem) return this.mem.clear(name);
    return new Promise((res, rej) => {
      const r = this._tx(name, 'readwrite').clear();
      r.onsuccess = () => res();
      r.onerror = () => rej(r.error);
    });
  }

  async _ensureDefaults() {
    const p = await this.get('inventory', 'profile');
    if (!p) await this.put('inventory', { ...DEFAULT_PROFILE });
    else {
      const merged = { ...DEFAULT_PROFILE, ...p, locale: 'pt-BR' };
      merged.starred_ids = Array.isArray(p.starred_ids) ? p.starred_ids : [];
      merged.node_stars = p.node_stars || {};
      merged.quest_claimed = Array.isArray(p.quest_claimed) ? p.quest_claimed : [];
      await this.put('inventory', merged);
    }
    if (!(await this.get('inventory', 'items'))) await this.put('inventory', { ...DEFAULT_ITEMS });
    if (!(await this.get('inventory', 'cards'))) await this.put('inventory', { ...DEFAULT_CARDS });
    const cit = await this.get('inventory', 'citizenship_progress');
    if (!cit) await this.put('inventory', { ...DEFAULT_CITIZENSHIP });
    else {
      await this.put('inventory', {
        ...DEFAULT_CITIZENSHIP,
        ...cit,
        oral: Array.isArray(cit.oral) ? cit.oral : [],
        topics: Array.isArray(cit.topics) ? cit.topics : [],
        writing: Array.isArray(cit.writing) ? cit.writing : [],
        listening: Array.isArray(cit.listening) ? cit.listening : []
      });
    }
  }

  async getStateSnapshot() {
    const [profile, items, cards, citizenship, metaList, vocabList, packs] = await Promise.all([
      this.get('inventory', 'profile'),
      this.get('inventory', 'items'),
      this.get('inventory', 'cards'),
      this.get('inventory', 'citizenship_progress'),
      this.getAll('sentences_meta'),
      this.getAll('vocab_meta'),
      this.getAll('packs_cache')
    ]);
    const safeProfile = { ...DEFAULT_PROFILE, ...(profile || {}), locale: 'pt-BR' };
    const t = todayStr();
    if (safeProfile.today_date !== t) {
      safeProfile.today_date = t;
      safeProfile.today_xp = 0;
      safeProfile.today_calls = 0;
      safeProfile.today_games = 0;
      safeProfile.quest_claimed = [];
      safeProfile.hearts = Math.max(safeProfile.hearts || 0, 5);
      await this.put('inventory', safeProfile);
    }
    const metaMap = new Map();
    for (const m of metaList) metaMap.set(m.id, m);
    const vocabMetaMap = new Map();
    for (const v of vocabList) vocabMetaMap.set(v.id, v);
    return {
      profile: safeProfile,
      items: { ...DEFAULT_ITEMS, ...(items || {}) },
      cards: { ...DEFAULT_CARDS, ...(cards || {}) },
      citizenship: {
        ...DEFAULT_CITIZENSHIP,
        ...(citizenship || {}),
        oral: Array.isArray(citizenship?.oral) ? citizenship.oral : [],
        topics: Array.isArray(citizenship?.topics) ? citizenship.topics : [],
        writing: Array.isArray(citizenship?.writing) ? citizenship.writing : [],
        listening: Array.isArray(citizenship?.listening) ? citizenship.listening : []
      },
      metaMap,
      vocabMetaMap,
      packs
    };
  }

  async saveProfile(p) { await this.put('inventory', { ...p, key: 'profile', locale: 'pt-BR' }); }
  async saveItems(i) { await this.put('inventory', { ...i, key: 'items' }); }
  async saveCards(c) { await this.put('inventory', { ...c, key: 'cards' }); }
  async saveCitizenship(c) { await this.put('inventory', { ...DEFAULT_CITIZENSHIP, ...c, key: 'citizenship_progress' }); }
  async saveVocabMeta(v) { await this.put('vocab_meta', v); }
  async logReview(e) { return this.put('review_logs', { ts: Date.now(), locale: 'pt-BR', ...e }); }
  async cachePackMeta(s) {
    await this.put('packs_cache', { pack_id: s.id, tier: s.tier, version: s.version, hash: s.hash, sentence_count: s.count, cached_at: Date.now() });
  }

  async migrateLegacyLocalStorage(force = false) {
    const profile = await this.get('inventory', 'profile');
    if (profile?.migrated_from_ls && !force) return { migrated: 0, found: false };
    const keys = ['pt250_progress', 'portuguese250_progress', 'pt250_state', 'pt250_data'];
    let raw = null, keyFound = null;
    for (const k of keys) {
      try { const v = localStorage.getItem(k); if (v) { raw = v; keyFound = k; break; } } catch (_) {}
    }
    if (!raw) return { migrated: 0, found: false };
    try {
      const legacy = JSON.parse(raw);
      const mapObj = legacy.sentences || legacy.progress || legacy.meta || legacy;
      const toPut = [];
      let migrated = 0;
      if (mapObj && typeof mapObj === 'object') {
        for (const [id, rec] of Object.entries(mapObj)) {
          if (!/^t[1-6]_\d{4}$/.test(id)) continue;
          if ((await this.get('sentences_meta', id)) && !force) continue;
          const sc = typeof rec === 'number' ? rec : (rec?.mastery ?? rec?.score ?? 0);
          const passed = sc >= 70 || rec?.done === true;
          toPut.push({
            id,
            modals: {
              listen: { attempts: passed ? 1 : 0, best: sc, passed, last_at: Date.now() },
              read: { attempts: 0, best: 0, passed: false, last_at: 0 },
              write: { attempts: 0, best: 0, passed: false, last_at: 0 },
              speak: { attempts: 0, best: 0, passed: false, last_at: 0 }
            },
            consecutive_pass: passed ? 1 : 0,
            stage: passed ? 'learning' : 'new',
            weak_tags: [],
            in_furnace: false,
            ease_factor: 2.5,
            interval_days: passed ? 1 : 0,
            reps: passed ? 1 : 0,
            lapses: 0,
            last_modal: passed ? 'listen' : null,
            last_review_at: Date.now(),
            next_review_at: Date.now() + (passed ? 86400000 : 0)
          });
          migrated++;
        }
      }
      if (toPut.length) await this.bulkPut('sentences_meta', toPut);
      await this.saveProfile({ ...DEFAULT_PROFILE, ...(profile || {}), migrated_from_ls: true });
      return { migrated, found: true, key: keyFound };
    } catch (err) {
      return { migrated: 0, found: true, error: err.message };
    }
  }

  async exportBackup() {
    const [sentences_meta, vocab_meta, review_logs, inventory, packs_cache] = await Promise.all([
      this.getAll('sentences_meta'),
      this.getAll('vocab_meta'),
      this.getAll('review_logs'),
      this.getAll('inventory'),
      this.getAll('packs_cache')
    ]);
    const payload = { sentences_meta, vocab_meta, review_logs: review_logs.slice(-3000), inventory, packs_cache };
    return {
      app: 'pt250',
      locale: 'pt-BR',
      schema_version: BACKUP_SCHEMA_VERSION,
      db_version: DB_VERSION,
      exported_at: new Date().toISOString(),
      checksum: computeChecksum(payload),
      stats: { sentences_tracked: sentences_meta.length, vocab_tracked: vocab_meta.length, review_logs_count: payload.review_logs.length },
      data: payload
    };
  }

  async importBackup(jsonText) {
    let parsed;
    try { parsed = typeof jsonText === 'string' ? JSON.parse(jsonText) : jsonText; }
    catch (_) { throw new Error('JSON 格式解析失败，请确认文件完整。'); }
    if (!parsed || parsed.app !== 'pt250' || !parsed.data) throw new Error('不是有效的「Arara」备份文件。');
    if (parsed.checksum && parsed.checksum !== computeChecksum(parsed.data)) throw new Error('备份文件校验和不匹配。');
    const { sentences_meta = [], vocab_meta = [], review_logs = [], inventory = [], packs_cache = [] } = parsed.data;
    await Promise.all([this.clear('sentences_meta'), this.clear('vocab_meta'), this.clear('review_logs'), this.clear('inventory'), this.clear('packs_cache')]);
    await Promise.all([this.bulkPut('sentences_meta', sentences_meta), this.bulkPut('vocab_meta', vocab_meta), this.bulkPut('review_logs', review_logs), this.bulkPut('inventory', inventory), this.bulkPut('packs_cache', packs_cache)]);
    await this._ensureDefaults();
    return { sentences: sentences_meta.length, vocab: vocab_meta.length, logs: review_logs.length, schema_version: parsed.schema_version || '1.0.0' };
  }

  async resetAllProgress() {
    await Promise.all([this.clear('sentences_meta'), this.clear('vocab_meta'), this.clear('review_logs'), this.clear('inventory'), this.clear('packs_cache')]);
    await this._ensureDefaults();
  }
}

export const db = new PT250Database();
