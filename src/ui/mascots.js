/**
 * 无边框融底「口袋萌宠风」动物伙伴组件（纯巴葡 pt-BR V4.4）
 * - bobo: 波波鸟（无边框透明全身立绘）
 * - sami: 萨米金狮猴（无边框透明全身立绘）
 * - leo : 里奥树蛙（无边框透明全身立绘）
 * - mia : 米娅小虎猫（柔光羽化圆形融底，无方框；待生图额度恢复后可直换 mia_cutout.png）
 */

const META = {
  bobo: { label: '波波鸟', src: './assets/avatars/bobo_cutout.png', cutout: true, emoji: '🦜' },
  sami: { label: '萨米', src: './assets/avatars/sami_cutout.png', cutout: true, emoji: '🐒' },
  leo:  { label: '里奥', src: './assets/avatars/leo_cutout.png', cutout: true, emoji: '🐸' },
  mia:  { label: '米娅', src: './assets/avatars/mia.jpg', cutout: false, emoji: '🐱' }
};

export function renderCharacter(name = 'bobo', mood = 'happy', size = 80) {
  const key = META[name] ? name : 'bobo';
  const m = META[key];
  const cls = m.cutout ? 'sync-avatar av-cutout' : 'sync-avatar av-soft-circle';
  return `<span class="${cls} av-${key} mood-${mood}" style="width:${size}px;height:${size}px" aria-label="${m.label}">
    <img src="${m.src}" alt="${m.label}" width="${size}" height="${size}" loading="eager" decoding="async"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
    <span class="av-fallback" style="display:none">${m.emoji}</span>
  </span>`;
}

export const renderMascot = (mood = 'happy', size = 80) => renderCharacter('bobo', mood, size);
