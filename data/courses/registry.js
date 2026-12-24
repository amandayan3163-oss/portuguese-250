/**
 * Arara V7.0 11 门语言统一课程注册中心
 * - 旗舰语言：pt-BR（23,333 句 + 289 字典 + 40 通话 + 39 入籍）
 * - 10 门拓展语言：en-US / pt-PT / es-ES / fr-FR / it-IT / de-DE / ja-JP / ko-KR / th-TH / ms-MY
 *   每门语言 = 40 细场景 × 512 = 20,480 句（160 节 20 分钟微课 = 3 年+）
 * - 11 门语言总句库容量 = 23,333 + 10 × 20,480 = 228,133 句！
 */
import { EN_PACK, PTPT_PACK, DE_PACK, MS_PACK, PTPT_VOCAB_PAIRS, PTPT_GRAMMAR_TIPS } from './packs/germanic-sea-pack.js';
import { ES_PACK, FR_PACK, IT_PACK } from './packs/romance-pack.js';
import { JA_PACK, KO_PACK, TH_PACK } from './packs/asian-pack.js';
import {
  POLYGLOT_TIERS,
  POLYGLOT_SCENES,
  POLYGLOT_TOTAL_PER_LANG,
  getPolyglotLessonSlice,
  getPolyglotProgressiveDaySlice,
  getPolyglotBatch,
  getPolyglotSentenceAt
} from './polyglot-engine.js';

export {
  POLYGLOT_TIERS,
  POLYGLOT_SCENES,
  POLYGLOT_TOTAL_PER_LANG,
  getPolyglotLessonSlice,
  getPolyglotProgressiveDaySlice,
  getPolyglotBatch,
  getPolyglotSentenceAt,
  PTPT_VOCAB_PAIRS,
  PTPT_GRAMMAR_TIPS
};

const F = (inner) => `<svg class="br-flag" viewBox="0 0 28 20" width="22" height="16" aria-hidden="true">${inner}</svg>`;

export const FLAGS_SVG = {
  'pt-BR': F('<rect width="28" height="20" rx="3.5" fill="#009C3B"/><polygon points="14,2.4 25.2,10 14,17.6 2.8,10" fill="#FFDF00"/><circle cx="14" cy="10" r="4.6" fill="#002776"/><path d="M9.6 9.2C11.8 7.9 15.8 8.3 18.4 10.6" stroke="#FFFFFF" stroke-width="1.25" fill="none" stroke-linecap="round"/>'),
  'en-US': F('<rect width="28" height="20" rx="3.5" fill="#FFFFFF"/><rect y="0" width="28" height="2.8" fill="#B22234"/><rect y="5.6" width="28" height="2.8" fill="#B22234"/><rect y="11.2" width="28" height="2.8" fill="#B22234"/><rect y="16.8" width="28" height="3.2" fill="#B22234"/><rect width="12.5" height="11" rx="1.5" fill="#3C3B6E"/><circle cx="3.2" cy="3.1" r="0.85" fill="#FFF"/><circle cx="6.4" cy="3.1" r="0.85" fill="#FFF"/><circle cx="9.6" cy="3.1" r="0.85" fill="#FFF"/><circle cx="4.8" cy="5.7" r="0.85" fill="#FFF"/><circle cx="8" cy="5.7" r="0.85" fill="#FFF"/><circle cx="3.2" cy="8.3" r="0.85" fill="#FFF"/><circle cx="6.4" cy="8.3" r="0.85" fill="#FFF"/><circle cx="9.6" cy="8.3" r="0.85" fill="#FFF"/>'),
  'pt-PT': F('<rect width="11" height="20" rx="2.5" fill="#006600"/><rect x="9.5" width="18.5" height="20" rx="2.5" fill="#DA291C"/><circle cx="10.5" cy="10" r="3.8" fill="#FFCC00"/><circle cx="10.5" cy="10" r="2.2" fill="#FFFFFF" stroke="#003399" stroke-width="0.9"/>'),
  'es-ES': F('<rect width="28" height="20" rx="3.5" fill="#AA151B"/><rect y="5" width="28" height="10" fill="#F1BF00"/><circle cx="9" cy="10" r="2.4" fill="#AA151B"/>'),
  'fr-FR': F('<rect width="9.5" height="20" rx="2.5" fill="#0055A4"/><rect x="9.2" width="9.6" height="20" fill="#FFFFFF"/><rect x="18.5" width="9.5" height="20" rx="2.5" fill="#EF4135"/>'),
  'it-IT': F('<rect width="9.5" height="20" rx="2.5" fill="#009246"/><rect x="9.2" width="9.6" height="20" fill="#FFFFFF"/><rect x="18.5" width="9.5" height="20" rx="2.5" fill="#CE2B37"/>'),
  'de-DE': F('<rect width="28" height="7" rx="2.5" fill="#222222"/><rect y="6.6" width="28" height="6.8" fill="#DD0000"/><rect y="13.2" width="28" height="6.8" rx="2.5" fill="#FFCE00"/>'),
  'ja-JP': F('<rect width="28" height="20" rx="3.5" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="0.8"/><circle cx="14" cy="10" r="5" fill="#BC002D"/>'),
  'ko-KR': F('<rect width="28" height="20" rx="3.5" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="0.8"/><path d="M14 5.5A4.5 4.5 0 0 1 18.5 10A2.25 2.25 0 0 1 14 10A2.25 2.25 0 0 0 9.5 10A4.5 4.5 0 0 1 14 5.5Z" fill="#CD2E3A"/><path d="M14 14.5A4.5 4.5 0 0 1 9.5 10A2.25 2.25 0 0 1 14 10A2.25 2.25 0 0 0 18.5 10A4.5 4.5 0 0 1 14 14.5Z" fill="#0047A0"/><rect x="5" y="4.5" width="3" height="1.2" transform="rotate(-35 6.5 5)" fill="#222"/><rect x="20" y="14" width="3" height="1.2" transform="rotate(-35 21.5 14.5)" fill="#222"/>'),
  'th-TH': F('<rect width="28" height="20" rx="3.5" fill="#A51931"/><rect y="3.3" width="28" height="13.4" fill="#F4F5F8"/><rect y="6.6" width="28" height="6.8" fill="#2D2A4A"/>'),
  'ms-MY': F('<rect width="28" height="20" rx="3.5" fill="#CC0001"/><rect y="2.8" width="28" height="2.4" fill="#FFF"/><rect y="7.6" width="28" height="2.4" fill="#FFF"/><rect y="12.4" width="28" height="2.4" fill="#FFF"/><rect y="17.2" width="28" height="2.8" fill="#FFF"/><rect width="13" height="11" rx="1.8" fill="#010066"/><circle cx="6.2" cy="5.5" r="3" fill="#FFCC00"/><circle cx="7.2" cy="5.5" r="2.4" fill="#010066"/>')
};

export const POLYGLOT_PACKS = {
  'en-US': EN_PACK,
  'pt-PT': PTPT_PACK,
  'es-ES': ES_PACK,
  'fr-FR': FR_PACK,
  'it-IT': IT_PACK,
  'de-DE': DE_PACK,
  'ja-JP': JA_PACK,
  'ko-KR': KO_PACK,
  'th-TH': TH_PACK,
  'ms-MY': MS_PACK
};

export const ALL_COURSE_IDS = [
  'pt-BR', 'en-US', 'pt-PT', 'es-ES', 'fr-FR',
  'it-IT', 'de-DE', 'ja-JP', 'ko-KR', 'th-TH', 'ms-MY'
];

export const COURSE_NAV_LIST = [
  { id: 'pt-BR', short: '巴葡', full: '巴西葡语' },
  { id: 'en-US', short: '英语', full: '实用英语' },
  { id: 'pt-PT', short: '欧葡', full: '欧洲葡语' },
  { id: 'es-ES', short: '西语', full: '西班牙语' },
  { id: 'fr-FR', short: '法语', full: '法语' },
  { id: 'it-IT', short: '意语', full: '意大利语' },
  { id: 'de-DE', short: '德语', full: '德语' },
  { id: 'ja-JP', short: '日语', full: '日语' },
  { id: 'ko-KR', short: '韩语', full: '韩语' },
  { id: 'th-TH', short: '泰语', full: '泰语' },
  { id: 'ms-MY', short: '马语', full: '马来语' }
];

export function getPolyglotPack(id) {
  return POLYGLOT_PACKS[id] || null;
}
