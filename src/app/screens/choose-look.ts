import { LOOKS } from '../../content/looks';
import { anim } from '../../engine/animate';
import { sfx } from '../../engine/sfx';
import { getLook, updateSettings } from '../../engine/storage';
import { h, svg } from '../../ui/dom';
import { lookCard } from '../../ui/garden-art';
import type { ScreenCtx } from '../screen';

/** Ko'rinish tanlash: bolaning o'zi rasmga qarab tanlaydi (birinchi marta va bosh ekrandagi tugmadan). */
export function chooseLookScreen({ root, scope, app }: ScreenCtx): void {
  const now = getLook();
  const list = h('nav', { class: 'look-list', 'aria-label': 'Körinişlar' });
  for (const look of LOOKS) {
    const card = h(
      'button',
      {
        type: 'button',
        class: 'btn look-card',
        'data-testid': `look-${look.id}`,
        'aria-pressed': String(look.id === now),
      },
      h('span', { class: 'look-card__art' }, svg(lookCard(look.id))),
      h('span', { class: 'look-card__title' }, look.title),
    );
    scope.on(card, 'click', () => {
      sfx.tap();
      updateSettings({ look: look.id });
      app.go({ name: 'home' });
    });
    list.append(card);
  }
  root.append(
    h(
      'section',
      { class: 'screen choose-look', 'data-testid': 'choose-look' },
      h('h1', { class: 'screen-title' }, 'Qayerda öynaymiz?'),
      list,
    ),
  );
  [...list.children].forEach((el, i) => anim.appear(el.firstElementChild as Element, 80 * i));
}
