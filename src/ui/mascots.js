/**
 * 原创卡通吉祥物天团（4 位高辨识度 SVG 伙伴，全面打造多邻国级生动感！）
 * - bobo: 波波鸟（主导师 · 翡翠绿金喙大嘴鸟）
 * - sami: 萨米小猴（小游戏 & 连击队长 · 天蓝暖橙帽猴）
 * - leo : 里奥树蛙（语音通话 & 口语教练 · 紫绿大眼树蛙）
 * - mia : 米娅小猫（回炉熔炼炉 & 商城管家 · 珊瑚粉奶油猫）
 */

export function renderCharacter(name = 'bobo', mood = 'happy', size = 80) {
  if (name === 'sami') return renderSami(mood, size);
  if (name === 'leo') return renderLeo(mood, size);
  if (name === 'mia') return renderMia(mood, size);
  return renderBobo(mood, size);
}

export function renderBobo(mood = 'happy', size = 80) {
  const isHappy = mood === 'happy' || mood === 'cheer' || mood === 'fire';
  const isOops = mood === 'oops';
  const leftEye = isHappy
    ? `<path d="M31 44 Q37 36 43 44" fill="none" stroke="#2B2B2B" stroke-width="3.8" stroke-linecap="round"/>`
    : isOops
    ? `<circle cx="37" cy="44" r="5" fill="#2B2B2B"/><path d="M30 35 L43 38" stroke="#2B2B2B" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="38" cy="43" r="5.5" fill="#2B2B2B"/><circle cx="39.8" cy="40.8" r="2.2" fill="#FFF"/>`;
  const rightEye = isHappy
    ? `<path d="M57 44 Q63 36 69 44" fill="none" stroke="#2B2B2B" stroke-width="3.8" stroke-linecap="round"/>`
    : isOops
    ? `<circle cx="63" cy="44" r="5" fill="#2B2B2B"/><path d="M70 35 L57 38" stroke="#2B2B2B" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="62" cy="43" r="5.5" fill="#2B2B2B"/><circle cx="63.8" cy="40.8" r="2.2" fill="#FFF"/>`;
  const wings = mood === 'cheer'
    ? `<path d="M16 54 Q2 28 24 44 Z" fill="#46A302"/><path d="M84 54 Q98 28 76 44 Z" fill="#46A302"/>`
    : `<path d="M18 58 Q9 72 24 76 Z" fill="#46A302"/><path d="M82 58 Q91 72 76 76 Z" fill="#46A302"/>`;
  return `<svg class="cartoon-char char-bobo mood-${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="40" cy="89" rx="7.5" ry="4" fill="#FF9600"/>
    <ellipse cx="60" cy="89" rx="7.5" ry="4" fill="#FF9600"/>
    <ellipse cx="50" cy="54" rx="35" ry="34" fill="#58CC02"/>
    <ellipse cx="50" cy="58" rx="26" ry="25" fill="#89E219"/>
    <ellipse cx="50" cy="66" rx="18" ry="15" fill="#FFFFFF" opacity="0.92"/>
    <path d="M43 21 Q40 7 50 18 Z" fill="#FFC800"/>
    <path d="M51 20 Q57 6 61 22 Z" fill="#FF9600"/>
    ${wings}
    <circle cx="37" cy="43" r="11.5" fill="#FFF"/>
    <circle cx="63" cy="43" r="11.5" fill="#FFF"/>
    ${leftEye}${rightEye}
    <ellipse cx="25" cy="55" rx="5.5" ry="3.2" fill="#FF86D0" opacity="0.6"/>
    <ellipse cx="75" cy="55" rx="5.5" ry="3.2" fill="#FF86D0" opacity="0.6"/>
    <path d="M40 52 Q50 45 60 52 Q50 68 40 52 Z" fill="#FFC800"/>
    <path d="M44 54 Q50 61 56 54" fill="#FF6B6B" opacity="0.72"/>
  </svg>`;
}

export function renderSami(mood = 'happy', size = 80) {
  const smile = mood === 'oops'
    ? `<path d="M41 64 Q50 59 59 64" fill="none" stroke="#6B3E26" stroke-width="3" stroke-linecap="round"/>`
    : `<path d="M39 60 Q50 70 61 60" fill="none" stroke="#6B3E26" stroke-width="3.2" stroke-linecap="round"/>`;
  return `<svg class="cartoon-char char-sami mood-${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <!-- Ears -->
    <circle cx="19" cy="48" r="12" fill="#FF9600"/>
    <circle cx="19" cy="48" r="6.5" fill="#FFE0B5"/>
    <circle cx="81" cy="48" r="12" fill="#FF9600"/>
    <circle cx="81" cy="48" r="6.5" fill="#FFE0B5"/>
    <!-- Body/Head -->
    <circle cx="50" cy="52" r="32" fill="#FF9600"/>
    <!-- Blue Cap -->
    <path d="M22 36 Q50 12 78 36 Z" fill="#1CB0F6"/>
    <path d="M18 35 Q50 28 82 35 Q50 41 18 35 Z" fill="#1899D6"/>
    <!-- Face mask -->
    <ellipse cx="50" cy="58" rx="22" ry="18" fill="#FFE8C8"/>
    <circle cx="38" cy="49" r="9.5" fill="#FFE8C8"/>
    <circle cx="62" cy="49" r="9.5" fill="#FFE8C8"/>
    <circle cx="39" cy="49" r="4.8" fill="#2B2B2B"/><circle cx="40.5" cy="47.2" r="1.8" fill="#FFF"/>
    <circle cx="61" cy="49" r="4.8" fill="#2B2B2B"/><circle cx="62.5" cy="47.2" r="1.8" fill="#FFF"/>
    <ellipse cx="50" cy="56" rx="4.2" ry="2.8" fill="#6B3E26"/>
    <ellipse cx="29" cy="59" rx="5" ry="3" fill="#FF6B6B" opacity="0.45"/>
    <ellipse cx="71" cy="59" rx="5" ry="3" fill="#FF6B6B" opacity="0.45"/>
    ${smile}
  </svg>`;
}

export function renderLeo(mood = 'happy', size = 80) {
  const talking = mood === 'talk' || mood === 'cheer';
  return `<svg class="cartoon-char char-leo mood-${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <!-- Headphones band -->
    <path d="M16 52 Q16 14 50 14 Q84 14 84 52" fill="none" stroke="#CE82FF" stroke-width="6" stroke-linecap="round"/>
    <!-- Frog eyes bumps -->
    <circle cx="32" cy="34" r="14" fill="#00CD9C"/>
    <circle cx="68" cy="34" r="14" fill="#00CD9C"/>
    <circle cx="32" cy="34" r="9.5" fill="#FFF"/>
    <circle cx="68" cy="34" r="9.5" fill="#FFF"/>
    <circle cx="33" cy="34" r="5" fill="#2B2B2B"/><circle cx="35" cy="32" r="1.8" fill="#FFF"/>
    <circle cx="67" cy="34" r="5" fill="#2B2B2B"/><circle cx="69" cy="32" r="1.8" fill="#FFF"/>
    <!-- Head -->
    <ellipse cx="50" cy="58" rx="35" ry="26" fill="#00CD9C"/>
    <ellipse cx="50" cy="64" rx="25" ry="15" fill="#E6FFF8"/>
    <!-- Earcups -->
    <rect x="8" y="45" width="12" height="22" rx="6" fill="#CE82FF"/>
    <rect x="80" y="45" width="12" height="22" rx="6" fill="#CE82FF"/>
    <!-- Mic boom -->
    <path d="M14 63 Q26 78 44 72" fill="none" stroke="#6B21A8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="45" cy="72" r="3.5" fill="#FFC800"/>
    <!-- Cheeks & Smile -->
    <ellipse cx="26" cy="58" rx="5.5" ry="3.2" fill="#FF86D0" opacity="0.55"/>
    <ellipse cx="74" cy="58" rx="5.5" ry="3.2" fill="#FF86D0" opacity="0.55"/>
    ${talking
      ? `<ellipse cx="50" cy="61" rx="8" ry="6" fill="#FF6B6B"/><ellipse cx="50" cy="63" rx="5" ry="3" fill="#FFA3A3"/>`
      : `<path d="M36 58 Q50 68 64 58" fill="none" stroke="#0B6E57" stroke-width="3.2" stroke-linecap="round"/>`}
  </svg>`;
}

export function renderMia(mood = 'happy', size = 80) {
  return `<svg class="cartoon-char char-mia mood-${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <!-- Cat ears -->
    <path d="M22 44 L24 14 L46 32 Z" fill="#FF6B81"/>
    <path d="M28 38 L29 22 L41 33 Z" fill="#FFD1DA"/>
    <path d="M78 44 L76 14 L54 32 Z" fill="#FF6B81"/>
    <path d="M72 38 L71 22 L59 33 Z" fill="#FFD1DA"/>
    <!-- Head -->
    <ellipse cx="50" cy="55" rx="34" ry="30" fill="#FF8BA0"/>
    <ellipse cx="50" cy="60" rx="25" ry="22" fill="#FFF5F7"/>
    <!-- Eyes -->
    <circle cx="36" cy="50" r="5.2" fill="#2B2B2B"/><circle cx="38" cy="48" r="2" fill="#FFF"/>
    <circle cx="64" cy="50" r="5.2" fill="#2B2B2B"/><circle cx="66" cy="48" r="2" fill="#FFF"/>
    <!-- Nose & Mouth -->
    <path d="M46 57 L54 57 L50 62 Z" fill="#FF4B6E"/>
    <path d="M44 63 Q47 67 50 63 Q53 67 56 63" fill="none" stroke="#9D174D" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Whiskers -->
    <line x1="16" y1="54" x2="28" y2="56" stroke="#9D174D" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    <line x1="16" y1="62" x2="28" y2="61" stroke="#9D174D" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    <line x1="84" y1="54" x2="72" y2="56" stroke="#9D174D" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    <line x1="84" y1="62" x2="72" y2="61" stroke="#9D174D" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    <!-- Crown star -->
    <path d="M44 22 L47 28 L53 28 L48 32 L50 38 L44 34 L38 38 L40 32 L35 28 L41 28 Z" fill="#FFC800" transform="translate(6,-8) scale(0.8)"/>
  </svg>`;
}

// 兼容旧导入
export const renderMascot = (mood = 'happy', size = 80) => renderBobo(mood, size);
