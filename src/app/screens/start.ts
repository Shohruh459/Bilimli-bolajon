import { APP_TITLE } from '../../content/ui';
import { anim } from '../../engine/animate';
import { h, svg } from '../../ui/dom';
import { STORK, startScene } from '../../ui/garden-art';
import { ICONS } from '../../ui/icons';
import { put, scenePage } from '../../ui/scene';
import type { ScreenCtx } from '../screen';

/**
 * Birinchi ekran. "Boğga kir ▶" bosilganda (foydalanuvchi harakati ichida) ovoz ochiladi.
 * onStart ni SINXRON chaqiramiz — iOS/Android autoplay cheklovi shuni talab qiladi.
 */
export function startScreen({ root, scope }: ScreenCtx, onStart: () => void): void {
  const { page, stage } = scenePage('start', 'start-screen', startScene());
  const stork = put(h('div', { class: 'stork moves' }, svg(STORK)), 132, 306, 172);
  const btn = put(
    h(
      'button',
      { type: 'button', class: 'btn btn--sun btn--start', 'data-testid': 'start' },
      h('span', null, 'Boğga kir'),
      svg(ICONS.play),
    ),
    36,
    528,
    288,
    96,
  );
  stage.append(stork, btn);
  page.prepend(h('h1', { class: 'start__title' }, APP_TITLE));
  root.append(page);
  anim.float(stork);
  scope.on(btn, 'click', onStart, { once: true });
}
