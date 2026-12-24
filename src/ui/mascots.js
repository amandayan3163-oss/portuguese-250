/**
 * Arara V10.0 — 100% 统一参考 UI 绿色鹦鹉宇宙（24 套无边框透明立绘）
 * 告别杂糅红鹦鹉与旧风格动物，全站角色、伙伴、导师、宝箱与城堡风格高度统一！
 */

const ARARA_DAILY = { label: 'Arara 绿鹦鹉', src: './assets/avatars/parrot_s1_daily.png', cutout: true, emoji: '🦜' };

const META = {
  bobo:      ARARA_DAILY,
  arara:     ARARA_DAILY,
  leo:       { label: 'Arara 通话官', src: './assets/avatars/parrot_megaphone.png', cutout: true, emoji: '🦜' },
  sami:      { label: 'Arara 竞技星', src: './assets/avatars/parrot_champ_leap.png', cutout: true, emoji: '🦜' },
  mia:       { label: 'Arara 听音官', src: './assets/avatars/parrot_speaker.png', cutout: true, emoji: '🦜' },
  megaphone: { label: 'Arara 喊话官', src: './assets/avatars/parrot_megaphone.png', cutout: true, emoji: '🦜' },
  speaker:   { label: 'Arara 播音官', src: './assets/avatars/parrot_speaker.png', cutout: true, emoji: '🦜' },
  teacher:   { label: 'Arara 发音导师', src: './assets/avatars/parrot_teacher.png', cutout: true, emoji: '🦜' },
  victory:   { label: 'Arara 欢呼', src: './assets/avatars/parrot_victory.png', cutout: true, emoji: '🦜' },
  trophy:    { label: 'Arara 冠军', src: './assets/avatars/parrot_trophy.png', cutout: true, emoji: '🦜' },
  party:     { label: 'Arara 派对', src: './assets/avatars/parrot_party.png', cutout: true, emoji: '🦜' },
  diamond:   { label: 'Arara 宝石', src: './assets/avatars/parrot_diamond.png', cutout: true, emoji: '🦜' }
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
