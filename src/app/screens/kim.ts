import { DEFAULT_LOOK } from '../../content/looks';
import { anim } from '../../engine/animate';
import { sfx } from '../../engine/sfx';
import { bolaNomi, getBolalar, getLook, tanlaBola } from '../../engine/storage';
import { say } from '../../engine/voice';
import { h, svg } from '../../ui/dom';
import { lookCard } from '../../ui/garden-art';
import type { ScreenCtx } from '../screen';

/** "Kim o'ynaydi?" — bola o'z dunyosining rasmidan o'zini taniydi. */
export function kimScreen({ root, scope, app }: ScreenCtx, greet = false): void {
  const list = h('nav', { class: 'look-list', 'aria-label': 'Bolalar' });
  for (const bola of getBolalar()) {
    const card = h(
      'button',
      { type: 'button', class: 'btn look-card kim-card', 'data-testid': `kim-${bola.id}` },
      h('span', { class: 'look-card__art' }, svg(lookCard(getLook(bola.id) ?? DEFAULT_LOOK))),
      h('span', { class: 'look-card__title' }, bolaNomi(bola)),
    );
    scope.on(card, 'click', () => {
      sfx.tap();
      tanlaBola(bola.id);
      app.go({ name: 'home' });
    });
    list.append(card);
  }
  root.append(
    h(
      'section',
      { class: 'screen choose-look', 'data-testid': 'kim' },
      h('h1', { class: 'screen-title' }, 'Kim öynaydi?'),
      list,
    ),
  );
  [...list.children].forEach((el, i) => anim.appear(el.firstElementChild as Element, 80 * i));
  if (greet) void say('start.salom');
}
