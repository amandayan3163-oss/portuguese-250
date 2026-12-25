/**
 * Arara V14.0 — 11 国风主题个人中心头图 & 周打卡视觉主题包
 * 学哪国语言，个人中心顶部大图、国风称号、进度球图标、周打卡场景条实时切换！
 * - 全 11 门语言均配备专属手绘水彩风高清横幅 JPG（960×540）！
 */

export const COUNTRY_HERO_META = {
  'pt-BR': {
    titlePrefix: '葡语学习者',
    honorTitle: '绿茵先锋',
    ballIcon: '⚽',
    turfGrad: 'linear-gradient(180deg, #48B649 0%, #379B38 100%)',
    turfLine: 'rgba(255,255,255,0.45)',
    heroImg: './assets/heroes/hero_pt_br_v14.jpg',
    parrotImg: './assets/avatars/parrot_s1_daily.png'
  },
  'en-US': {
    titlePrefix: '英语学习者',
    honorTitle: '自由行者',
    ballIcon: '🗽',
    turfGrad: 'linear-gradient(180deg, #3B82F6 0%, #1D4ED8 100%)',
    turfLine: 'rgba(255,255,255,0.42)',
    heroImg: './assets/heroes/hero_en_us.jpg',
    parrotImg: './assets/avatars/parrot_s3_travel.png'
  },
  'pt-PT': {
    titlePrefix: '欧葡学习者',
    honorTitle: '航海旅人',
    ballIcon: '🚋',
    turfGrad: 'linear-gradient(180deg, #2B8AC6 0%, #1B6494 100%)',
    turfLine: 'rgba(255,255,255,0.45)',
    heroImg: './assets/heroes/hero_pt_pt.jpg',
    parrotImg: './assets/avatars/parrot_s2_chef.png'
  },
  'es-ES': {
    titlePrefix: '西语学习者',
    honorTitle: '阳光骑士',
    ballIcon: '🎸',
    turfGrad: 'linear-gradient(180deg, #F59E0B 0%, #D97706 100%)',
    turfLine: 'rgba(255,255,255,0.45)',
    heroImg: './assets/heroes/hero_es_es.jpg',
    parrotImg: './assets/avatars/parrot_s6_samba.png'
  },
  'fr-FR': {
    titlePrefix: '法语学习者',
    honorTitle: '左岸漫步',
    ballIcon: '🥐',
    turfGrad: 'linear-gradient(180deg, #4F7DD9 0%, #2E56AD 100%)',
    turfLine: 'rgba(255,255,255,0.42)',
    heroImg: './assets/heroes/hero_fr_fr.jpg',
    parrotImg: './assets/avatars/parrot_s2_chef.png'
  },
  'it-IT': {
    titlePrefix: '意语学习者',
    honorTitle: '罗马假日',
    ballIcon: '🍕',
    turfGrad: 'linear-gradient(180deg, #10B981 0%, #047857 100%)',
    turfLine: 'rgba(255,255,255,0.42)',
    heroImg: './assets/heroes/hero_it_it.jpg',
    parrotImg: './assets/avatars/parrot_s4_surf.png'
  },
  'de-DE': {
    titlePrefix: '德语学习者',
    honorTitle: '莱茵旅者',
    ballIcon: '🥨',
    turfGrad: 'linear-gradient(180deg, #3FA34D 0%, #247A32 100%)',
    turfLine: 'rgba(255,255,255,0.42)',
    heroImg: './assets/heroes/hero_de_de.jpg',
    parrotImg: './assets/avatars/parrot_s9_home.png'
  },
  'ja-JP': {
    titlePrefix: '日语学习者',
    honorTitle: '樱花达人',
    ballIcon: '🌸',
    turfGrad: 'linear-gradient(180deg, #EC7BA5 0%, #C84E7D 100%)',
    turfLine: 'rgba(255,255,255,0.48)',
    heroImg: './assets/heroes/hero_ja_jp.jpg',
    parrotImg: './assets/avatars/parrot_s10_grad.png'
  },
  'ko-KR': {
    titlePrefix: '韩语学习者',
    honorTitle: '汉江旅人',
    ballIcon: '🏯',
    turfGrad: 'linear-gradient(180deg, #5C8CE6 0%, #3962B8 100%)',
    turfLine: 'rgba(255,255,255,0.45)',
    heroImg: './assets/heroes/hero_ko_kr.jpg',
    parrotImg: './assets/avatars/parrot_party.png'
  },
  'th-TH': {
    titlePrefix: '泰语学习者',
    honorTitle: '微笑旅人',
    ballIcon: '🌺',
    turfGrad: 'linear-gradient(180deg, #14B8A6 0%, #0F766E 100%)',
    turfLine: 'rgba(255,255,255,0.45)',
    heroImg: './assets/heroes/hero_th_th.jpg',
    parrotImg: './assets/avatars/parrot_s4_surf.png'
  },
  'ms-MY': {
    titlePrefix: '马语学习者',
    honorTitle: '热带探险',
    ballIcon: '🌴',
    turfGrad: 'linear-gradient(180deg, #22C55E 0%, #15803D 100%)',
    turfLine: 'rgba(255,255,255,0.45)',
    heroImg: './assets/heroes/hero_ms_my.jpg',
    parrotImg: './assets/avatars/parrot_s1_daily.png'
  }
};

function renderCountryBackdropSvg(lang) {
  switch (lang) {
    case 'pt-PT':
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="ptSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#60B6F5"/><stop offset="65%" stop-color="#D9F0FF"/><stop offset="100%" stop-color="#FDE6C4"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#ptSky)"/>
        <circle cx="520" cy="70" r="34" fill="#FFF3B0" opacity="0.9"/>
        <ellipse cx="140" cy="68" rx="64" ry="22" fill="#FFF" opacity="0.82"/>
        <ellipse cx="420" cy="90" rx="52" ry="18" fill="#FFF" opacity="0.72"/>
        <!-- Tagus River & Lisbon Terracotta Hills -->
        <rect y="206" width="640" height="54" fill="#3B82C4"/>
        <path d="M0 220 Q160 212 320 222 T640 218 L640 260 L0 260 Z" fill="#5FA8E6" opacity="0.5"/>
        <path d="M0 210 L0 148 L72 130 L150 156 L220 142 L290 175 L290 210 Z" fill="#F6E6D0"/>
        <polygon points="0,148 72,126 150,154 72,144" fill="#D95D39"/>
        <polygon points="150,154 220,138 290,174 220,164" fill="#C84B31"/>
        <!-- Iconic Lisbon Yellow Tram 28 -->
        <rect x="425" y="138" width="150" height="94" rx="18" fill="#FACC15" stroke="#B45309" stroke-width="3.5"/>
        <rect x="425" y="138" width="150" height="22" rx="10" fill="#FEF08A"/>
        <rect x="440" y="164" width="32" height="34" rx="5" fill="#E0F2FE" stroke="#92400E" stroke-width="2.5"/>
        <rect x="484" y="164" width="32" height="34" rx="5" fill="#E0F2FE" stroke="#92400E" stroke-width="2.5"/>
        <rect x="528" y="164" width="32" height="34" rx="5" fill="#E0F2FE" stroke="#92400E" stroke-width="2.5"/>
        <circle cx="458" cy="215" r="8" fill="#FFF7ED" stroke="#92400E" stroke-width="2.5"/>
        <circle cx="542" cy="215" r="8" fill="#FFF7ED" stroke="#92400E" stroke-width="2.5"/>
        <!-- Azulejo Cobblestone Foreground -->
        <path d="M0 245 Q320 232 640 245 L640 360 L0 360 Z" fill="#2A629A"/>
        <path d="M0 258 L640 258 L640 360 L0 360 Z" fill="#1E4B7A"/>
        <g opacity="0.22" fill="#FFFFFF">${Array.from({ length: 16 }).map((_, i) => `<rect x="${i * 42 + 6}" y="248" width="16" height="8" rx="3"/>`).join('')}</g>
      </svg>`;
    case 'fr-FR':
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="frSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#76B4F7"/><stop offset="58%" stop-color="#D7E8FF"/><stop offset="100%" stop-color="#FFE4E6"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#frSky)"/>
        <ellipse cx="130" cy="70" rx="68" ry="20" fill="#FFF" opacity="0.82"/>
        <ellipse cx="510" cy="78" rx="60" ry="18" fill="#FFF" opacity="0.82"/>
        <!-- Eiffel Tower -->
        <g fill="#5C6B8A" stroke="#3B4761" stroke-width="2">
          <polygon points="480,36 486,36 502,165 544,244 514,244 495,196 471,196 452,244 422,244 464,165"/>
          <rect x="462" y="138" width="42" height="8" rx="2" fill="#475569"/>
          <rect x="448" y="182" width="70" height="10" rx="2" fill="#475569"/>
          <path d="M452 244 Q483 206 514 244 Z" fill="#FFE4E6"/>
        </g>
        <!-- Parisian Cafe Awning Left -->
        <path d="M0 112 L180 112 L166 154 L0 154 Z" fill="#DC2626"/>
        <path d="M26 112 L52 112 L48 154 L22 154 Z M80 112 L106 112 L102 154 L76 154 Z M134 112 L160 112 L152 154 L128 154 Z" fill="#FFFFFF"/>
        <rect x="0" y="154" width="150" height="96" fill="#FDE6D2"/>
        <!-- Seine & Terrace Ground -->
        <rect y="232" width="640" height="128" fill="#475569"/>
        <rect y="246" width="640" height="114" fill="#334155"/>
        <circle cx="80" cy="238" r="24" fill="#22C55E"/><circle cx="112" cy="242" r="20" fill="#16A34A"/>
        <circle cx="565" cy="236" r="26" fill="#22C55E"/>
      </svg>`;
    case 'it-IT':
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="itSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4FA8F6"/><stop offset="65%" stop-color="#CBEBFF"/><stop offset="100%" stop-color="#FEF3C7"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#itSky)"/>
        <circle cx="120" cy="70" r="36" fill="#FDE047" opacity="0.9"/>
        <!-- Roman Colosseum Arches -->
        <path d="M360 130 L590 130 L590 245 L360 245 Z" fill="#E9C496" stroke="#B68B59" stroke-width="3"/>
        <path d="M360 130 L470 96 L590 130 Z" fill="#D9B07E"/>
        ${[0,1,2,3,4].map(i => `<rect x="${378 + i * 42}" y="148" width="24" height="32" rx="12" fill="#8C6239" opacity="0.65"/><rect x="${378 + i * 42}" y="196" width="24" height="36" rx="12" fill="#8C6239" opacity="0.72"/>`).join('')}
        <!-- Cypress Trees -->
        <ellipse cx="72" cy="186" rx="16" ry="58" fill="#15803D"/>
        <ellipse cx="110" cy="198" rx="14" ry="48" fill="#166534"/>
        <ellipse cx="608" cy="188" rx="16" ry="56" fill="#15803D"/>
        <!-- Sunny Piazza & Venice Canal -->
        <path d="M0 238 Q320 226 640 238 L640 360 L0 360 Z" fill="#B45309"/>
        <path d="M0 256 L640 256 L640 360 L0 360 Z" fill="#92400E"/>
      </svg>`;
    case 'de-DE':
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="deSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5BA8F2"/><stop offset="68%" stop-color="#D7EEFF"/><stop offset="100%" stop-color="#E8F8E5"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#deSky)"/>
        <!-- Bavarian Alps -->
        <polygon points="0,240 135,96 270,240" fill="#7CA7D9"/>
        <polygon points="104,130 135,96 166,130 148,124 135,134 122,124" fill="#FFFFFF"/>
        <polygon points="360,240 500,82 640,240" fill="#6B98CE"/>
        <polygon points="468,118 500,82 532,118 514,112 500,122 486,112" fill="#FFFFFF"/>
        <!-- Neuschwanstein Fairytale Castle -->
        <rect x="448" y="138" width="106" height="82" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5"/>
        <polygon points="442,138 462,92 482,138" fill="#1E40AF"/>
        <polygon points="526,138 544,86 562,138" fill="#1E40AF"/>
        <rect x="488" y="160" width="24" height="36" rx="12" fill="#64748B"/>
        <!-- Bavarian Blue-White Bunting -->
        <path d="M0 24 Q140 84 260 12" stroke="#1E3A8A" stroke-width="2" fill="none"/>
        <path d="M380 12 Q500 84 640 24" stroke="#1E3A8A" stroke-width="2" fill="none"/>
        <!-- Lush Alpine Meadow -->
        <path d="M0 226 Q320 206 640 226 L640 360 L0 360 Z" fill="#3FA34D"/>
        <path d="M0 258 L640 258 L640 360 L0 360 Z" fill="#236E31"/>
      </svg>`;
    case 'ja-JP':
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="jpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8EC5FC"/><stop offset="60%" stop-color="#FCE7F3"/><stop offset="100%" stop-color="#FFF1F2"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#jpSky)"/>
        <circle cx="515" cy="72" r="34" fill="#FDA4AF" opacity="0.72"/>
        <!-- Snow-Capped Mount Fuji -->
        <polygon points="150,248 320,86 490,248" fill="#5D7DB3"/>
        <polygon points="274,130 320,86 366,130 344,122 320,136 296,122" fill="#FFFFFF"/>
        <!-- Vermilion Torii Gate Right -->
        <g fill="#DC2626">
          <rect x="458" y="142" width="128" height="14" rx="5"/>
          <rect x="468" y="164" width="108" height="10" rx="3"/>
          <rect x="480" y="152" width="14" height="98"/>
          <rect x="550" y="152" width="14" height="98"/>
        </g>
        <!-- Blooming Sakura Canopies & Drifting Petals -->
        <circle cx="62" cy="118" r="68" fill="#F9A8D4" opacity="0.92"/>
        <circle cx="122" cy="144" r="52" fill="#FBCFE8" opacity="0.92"/>
        <circle cx="595" cy="110" r="54" fill="#F9A8D4" opacity="0.88"/>
        ${[[190,74],[245,108],[395,88],[432,126],[165,168],[505,112]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" transform="rotate(-25 ${x} ${y})" fill="#F472B6" opacity="0.85"/>`).join('')}
        <!-- Garden Path Foreground -->
        <path d="M0 238 Q320 224 640 238 L640 360 L0 360 Z" fill="#9D4E6D"/>
        <path d="M0 256 L640 256 L640 360 L0 360 Z" fill="#7B3553"/>
      </svg>`;
    case 'ko-KR':
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="koSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#60A5FA"/><stop offset="62%" stop-color="#DBEAFE"/><stop offset="100%" stop-color="#FCE7F3"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#koSky)"/>
        <!-- Namsan Hill & N Seoul Tower -->
        <path d="M380 240 Q510 150 640 240 Z" fill="#4ADE80" opacity="0.72"/>
        <rect x="506" y="76" width="8" height="110" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
        <rect x="494" y="106" width="32" height="18" rx="5" fill="#F43F5E"/>
        <polygon points="508,52 512,76 504,76" fill="#94A3B8"/>
        <!-- Gyeongbokgung Curved Palace Roof Left -->
        <path d="M18 158 Q115 128 214 158 L196 176 L36 176 Z" fill="#334155"/>
        <rect x="44" y="176" width="144" height="14" fill="#10B981"/>
        <rect x="56" y="190" width="14" height="58" fill="#DC2626"/>
        <rect x="162" y="190" width="14" height="58" fill="#DC2626"/>
        <circle cx="242" cy="148" r="38" fill="#FBCFE8" opacity="0.9"/>
        <!-- Palace Stone Courtyard -->
        <path d="M0 238 Q320 226 640 238 L640 360 L0 360 Z" fill="#3B5B8C"/>
        <path d="M0 256 L640 256 L640 360 L0 360 Z" fill="#274069"/>
      </svg>`;
    case 'th-TH':
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="thSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="60%" stop-color="#BAE6FD"/><stop offset="100%" stop-color="#FEF08A"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#thSky)"/>
        <circle cx="118" cy="72" r="36" fill="#FDE047"/>
        <!-- Golden Wat Arun Temple Spires -->
        <g fill="#F59E0B" stroke="#B45309" stroke-width="2">
          <polygon points="485,62 505,146 530,240 440,240 465,146"/>
          <polygon points="418,118 434,240 402,240"/>
          <polygon points="552,118 568,240 536,240"/>
        </g>
        <!-- Chao Phraya River & Tropical Palms -->
        <path d="M0 224 Q320 212 640 224 L640 360 L0 360 Z" fill="#0F766E"/>
        <path d="M0 254 L640 254 L640 360 L0 360 Z" fill="#115E59"/>
        <circle cx="62" cy="176" r="34" fill="#16A34A"/><circle cx="96" cy="186" r="28" fill="#22C55E"/>
      </svg>`;
    case 'ms-MY':
    default:
      return `<svg class="v14-hero-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="msSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="65%" stop-color="#E0F2FE"/><stop offset="100%" stop-color="#DCFCE7"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#msSky)"/>
        <!-- Petronas Twin Towers -->
        <g fill="#CBD5E1" stroke="#64748B" stroke-width="2">
          <polygon points="454,54 468,94 478,240 430,240 440,94"/>
          <polygon points="534,54 548,94 558,240 510,240 520,94"/>
          <rect x="468" y="156" width="52" height="10" fill="#94A3B8"/>
        </g>
        <!-- Tropical Park & Red Hibiscus -->
        <path d="M0 232 Q320 214 640 232 L640 360 L0 360 Z" fill="#16A34A"/>
        <path d="M0 256 L640 256 L640 360 L0 360 Z" fill="#15803D"/>
        <circle cx="88" cy="216" r="18" fill="#EF4444"/><circle cx="88" cy="216" r="6" fill="#FDE047"/>
        <circle cx="578" cy="222" r="16" fill="#EF4444"/><circle cx="578" cy="222" r="5" fill="#FDE047"/>
      </svg>`;
  }
}

/**
 * 渲染与当前学习语言 100% 联动的国风全景头图背景层（含高清手绘大图或精绘矢量地标 + 绿鹦鹉）
 */
export function renderCountryHeroMedia(lang = 'pt-BR') {
  const m = COUNTRY_HERO_META[lang] || COUNTRY_HERO_META['pt-BR'];
  if (m.heroImg) {
    return `<img src="${m.heroImg}" alt="${m.titlePrefix}" class="v14-hero-photo"/>`;
  }
  return `
    ${renderCountryBackdropSvg(lang)}
    <img src="${m.parrotImg}" alt="Arara ${m.honorTitle}" class="v14-hero-parrot-sprite" width="128" height="128"/>
  `;
}
