/**
 * 原创「宝可梦大师 / 手游拍组风」巴西动物伙伴头像组件（pt-BR 完整版）
 * - bobo: 波波鸟（主导师 · 飞行护目镜翡翠鹦鹉）
 * - sami: 萨米金狮猴（小游戏 & 连击队长 · 星章蓝巾金狮狨）
 * - leo : 里奥树蛙（语音通话 & 口语教练 · 紫金耳机树蛙）
 * - mia : 米娅虎猫（回炉熔炼炉管家 · 火焰红巾小虎猫）
 */

const META = {
  bobo: { label: '波波鸟', ring: '#22C55E', glow: 'rgba(34,197,94,0.45)', bg: 'linear-gradient(135deg,#86EFAC,#38BDF8)', emoji: '🦜' },
  sami: { label: '萨米', ring: '#F59E0B', glow: 'rgba(245,158,11,0.48)', bg: 'linear-gradient(135deg,#FDE047,#38BDF8)', emoji: '🐒' },
  leo:  { label: '里奥', ring: '#A855F7', glow: 'rgba(168,85,247,0.48)', bg: 'linear-gradient(135deg,#C084FC,#2DD4BF)', emoji: '🐸' },
  mia:  { label: '米娅', ring: '#FF5A5F', glow: 'rgba(255,90,95,0.48)', bg: 'linear-gradient(135deg,#FDA4AF,#FBBF24)', emoji: '🐱' }
};

export function renderCharacter(name = 'bobo', mood = 'happy', size = 80) {
  const key = META[name] ? name : 'bobo';
  const m = META[key];
  const r = size >= 76 ? 22 : size >= 52 ? 16 : 12;
  const ringW = size >= 70 ? 3.5 : 2.5;
  return `<span class="sync-avatar av-${key} mood-${mood}" style="width:${size}px;height:${size}px;border-radius:${r}px;border-width:${ringW}px;border-color:${m.ring};box-shadow:0 5px 14px ${m.glow},inset 0 2px 0 rgba(255,255,255,0.75);background:${m.bg}" aria-label="${m.label}">
    <img src="./assets/avatars/${key}.jpg" alt="${m.label}" width="${size}" height="${size}" loading="eager" decoding="async"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
    <span class="av-fallback" style="display:none">${m.emoji}</span>
    <span class="av-sheen" aria-hidden="true"></span>
    ${size >= 46 ? `<span class="av-spark" aria-hidden="true">✦</span>` : ''}
  </span>`;
}

// 兼容旧导入
export const renderMascot = (mood = 'happy', size = 80) => renderCharacter('bobo', mood, size);
