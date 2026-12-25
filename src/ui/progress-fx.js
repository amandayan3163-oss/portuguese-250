/**
 * Arara V17.1 — 全站四态高级进度条动效引擎 (Kinetic Progress Bar Engine)
 * 四大视觉动效状态：
 *  1. is-empty   (0%)       ：磨砂玻璃凹槽 + 柔和待机流光扫过 + 左侧脉冲点火光点（唤醒行动欲，不再死灰）
 *  2. is-active  (1%–99%)   ：液态光泽渐变 + 斜向光纹持续前进流淌 + 顶部玻璃高光管 + 头部彗星光球 + 进度推进光涌(surge)
 *  3. is-full    (100%待领) ：鎏金炫彩光柱 + 虹彩全息扫光 + 外圈呼吸金晕 + 闪烁星芒粒子 + 宝箱/按钮跃动催领
 *  4. is-claimed (100%已领) ：翡翠香槟缎面高光 + 慢速钻闪扫光 + 弹出式「✓ 已领」荣耀徽章
 */

const PREV_PB_PCT = new Map();
const PREV_PB_STATE = new Map();

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function resolveProgressState(pct, { claimed = false, forceState = '' } = {}) {
  if (forceState) return forceState;
  if (claimed) return 'claimed';
  const n = Number(pct) || 0;
  if (n >= 100) return 'full';
  if (n > 0) return 'active';
  return 'empty';
}

/**
 * 渲染统一的高级四态进度条
 * @param {object} opts
 * @param {string} opts.id          稳定唯一键，用于跨 innerHTML 重渲染平滑推进过渡
 * @param {number} opts.pct         0..100
 * @param {boolean} [opts.claimed]  是否已领奖（进入 is-claimed 荣耀已领态）
 * @param {string} [opts.state]     手动覆写状态 ('empty'|'active'|'full'|'claimed')
 * @param {string} [opts.theme]     'green'|'gold'|'sky'|'amber'|'crimson'|'custom'
 * @param {string} [opts.color]     自定义颜色/渐变
 * @param {string} [opts.label]     进度条内嵌文字（如 "3/10"）
 * @param {string} [opts.size]      'xs'|'sm'|'md'|'lg' (默认 'md')
 * @param {string} [opts.railCls]   额外容器类名
 * @param {string} [opts.railStyle] 额外容器行内样式
 * @param {string} [opts.fillId]    可选 fill 元素 id（如 flash-bar 实时秒表更新）
 * @param {number} [opts.minActivePct] 非空时的最小可见百分比（如带文字的 14% 或普通 6%）
 * @param {boolean} [opts.urgent]   倒计时紧迫脉冲态
 * @param {boolean} [opts.rewardFull] 100% 时是否强制切为鎏金待领态（任务/目标默认 true）
 */
export function renderKineticBar(opts = {}) {
  const {
    id = '',
    pct = 0,
    claimed = false,
    state: forceState = '',
    theme = 'green',
    color = '',
    label = '',
    size = 'md',
    railCls = '',
    railStyle = '',
    fillId = '',
    minActivePct = 0,
    urgent = false,
    rewardFull = false
  } = opts;

  const rawPct = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
  const st = resolveProgressState(rawPct, { claimed, forceState });
  const visualPct = st === 'empty'
    ? 0
    : (st === 'full' || st === 'claimed')
      ? 100
      : Math.max(minActivePct || (label ? 16 : 6), rawPct);

  const themeCls = `pb-${theme}`;
  const sizeCls = `pb-sz-${size}`;
  const extraFlags = [
    urgent ? 'is-urgent' : '',
    rewardFull && st === 'full' ? 'is-reward-full' : '',
    label ? 'has-label' : ''
  ].filter(Boolean).join(' ');

  const customFillStyle = (color && st === 'active')
    ? `--pb-custom:${color};background:${color};`
    : (color && st === 'full' && !rewardFull && theme === 'custom')
      ? `--pb-custom:${color};background:${color};`
      : '';

  return `<div class="ar-pb is-${st} ${themeCls} ${sizeCls} ${extraFlags} ${railCls}"${railStyle ? ` style="${railStyle}"` : ''} role="progressbar" aria-valuenow="${rawPct}" aria-valuemin="0" aria-valuemax="100" data-pb-state="${st}">
    <div class="ar-pb-track-fx" aria-hidden="true"></div>
    <div${fillId ? ` id="${esc(fillId)}"` : ''} class="ar-pb-fill" data-pb-id="${esc(id)}" data-pb-pct="${visualPct}" data-pb-raw="${rawPct}" style="width:${visualPct}%;${customFillStyle}">
      <span class="ar-pb-flow" aria-hidden="true"></span>
      <span class="ar-pb-sheen" aria-hidden="true"></span>
      <span class="ar-pb-tip" aria-hidden="true"></span>
      ${label ? `<span class="ar-pb-label">${esc(label)}</span>` : ''}
    </div>
    ${st === 'empty' ? `<span class="ar-pb-seed" aria-hidden="true"></span>` : ''}
    ${st === 'full' ? `<span class="ar-pb-stars" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i></span>` : ''}
    ${st === 'claimed' ? `<span class="ar-pb-seal" aria-hidden="true">✦</span>` : ''}
  </div>`;
}

/**
 * 跨 innerHTML 重渲染后，自动识别每个进度条的数值推进与状态跃迁并触发平滑动画 + 光涌爆发
 */
export function hydrateProgressBars(rootEl) {
  if (!rootEl) return;
  const fills = rootEl.querySelectorAll('.ar-pb-fill[data-pb-id]');
  if (!fills.length) return;

  const transitions = [];
  fills.forEach((fill) => {
    const id = fill.dataset.pbId;
    if (!id) return;
    const nextPct = Number(fill.dataset.pbPct) || 0;
    const rail = fill.closest('.ar-pb');
    const nextState = rail?.dataset?.pbState || 'empty';
    const prevPct = PREV_PB_PCT.get(id);
    const prevState = PREV_PB_STATE.get(id);

    if (prevPct !== undefined && prevPct !== nextPct) {
      transitions.push({ fill, rail, prevPct, nextPct, prevState, nextState });
    } else if (prevState && prevState !== nextState && nextState === 'claimed' && rail) {
      rail.classList.add('ar-pb-just-claimed');
      setTimeout(() => rail.classList.remove('ar-pb-just-claimed'), 950);
    }

    PREV_PB_PCT.set(id, nextPct);
    PREV_PB_STATE.set(id, nextState);
  });

  if (!transitions.length) return;

  // Pass 1: Snap to previous width without transition so browser paints the starting frame
  for (const t of transitions) {
    t.fill.style.transition = 'none';
    t.fill.style.width = `${t.prevPct}%`;
  }

  // Pass 2: Double-rAF spring advance to nextPct + luminous forward surge!
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      for (const t of transitions) {
        if (!t.fill.isConnected) continue;
        t.fill.style.transition = '';
        t.fill.style.width = `${t.nextPct}%`;
        if (t.nextPct > t.prevPct && t.rail) {
          t.rail.classList.add('ar-pb-surge');
          setTimeout(() => t.rail.classList.remove('ar-pb-surge'), 820);
          if (t.prevPct < 100 && t.nextPct >= 100) {
            t.rail.classList.add('ar-pb-just-full');
            setTimeout(() => t.rail.classList.remove('ar-pb-just-full'), 1100);
          }
        }
        if (t.nextState === 'claimed' && t.prevState !== 'claimed' && t.rail) {
          t.rail.classList.add('ar-pb-just-claimed');
          setTimeout(() => t.rail.classList.remove('ar-pb-just-claimed'), 950);
        }
      }
    });
  });
}

/**
 * 领奖瞬间的轻量化粒子星爆 + 浮空奖励文字（纯 GPU transform/opacity，零卡顿）
 */
export function triggerClaimBurst(originEl, rewardText = '+10 💎') {
  try {
    const rect = originEl?.getBoundingClientRect?.() || {
      left: window.innerWidth * 0.5,
      top: window.innerHeight * 0.45,
      width: 0,
      height: 0
    };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const host = document.createElement('div');
    host.className = 'ar-claim-burst-host';
    host.style.left = `${cx}px`;
    host.style.top = `${cy}px`;

    const icons = ['✦', '★', '✨', '💎', '✦', '★', '✨', '⭐'];
    const parts = icons.map((ic, i) => {
      const ang = (Math.PI * 2 * i) / icons.length + (i % 2 ? 0.2 : -0.15);
      const dist = 34 + (i % 3) * 16;
      const tx = Math.round(Math.cos(ang) * dist);
      const ty = Math.round(Math.sin(ang) * dist - 14);
      return `<span class="ar-burst-p" style="--bx:${tx}px;--by:${ty}px;--bd:${i * 22}ms">${ic}</span>`;
    }).join('');

    host.innerHTML = `${parts}<span class="ar-burst-float">${esc(rewardText)}</span>`;
    document.body.appendChild(host);
    setTimeout(() => host.remove(), 980);
  } catch { /* ignore */ }
}
