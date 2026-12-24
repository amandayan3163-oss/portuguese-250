/**
 * 无边框融底「口袋萌宠风」动物伙伴组件（Arara V5.1）
 * - bobo / arara: Arara 金刚鹦鹉（无边框透明全身立绘）
 * - sami: 萨米金狮猴（无边框透明全身立绘）
 * - leo : 里奥树蛙（无边框透明全身立绘）
 * - mia : 米娅小虎猫（无边框透明半身立绘）
 */

const ARARA_META = { label: 'Arara', src: './assets/avatars/arara_cutout.png', cutout: true, emoji: '🦜' };

const META = {
  bobo:  ARARA_META,
  arara: ARARA_META,
  sami:  { label: '萨米', src: './assets/avatars/sami_cutout.png', cutout: true, emoji: '🐒' },
  leo:   { label: '里奥', src: './assets/avatars/leo_cutout.png', cutout: true, emoji: '🐸' },
  mia:   { label: '米娅', src: './assets/avatars/mia_cutout.png', cutout: true, emoji: '🐱' }
};

export function renderCharacter(name = 'arara', mood = 'happy', size = 80) {
  const key = META[name] ? name : 'arara';
  const m = META[key];
  const cls = m.cutout ? 'sync-avatar av-cutout' : 'sync-avatar av-soft-circle';
  return `<span class="${cls} av-${key} mood-${mood}" style="width:${size}px;height:${size}px" aria-label="${m.label}">
    <img src="${m.src}" alt="${m.label}" width="${size}" height="${size}" loading="eager" decoding="async"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
    <span class="av-fallback" style="display:none">${m.emoji}</span>
  </span>`;
}

export const renderMascot = (mood = 'happy', size = 80) => renderCharacter('arara', mood, size);
