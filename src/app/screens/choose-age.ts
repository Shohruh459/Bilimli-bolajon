import { AGES } from '../../content/ages';
import { anim } from '../../engine/animate';
import { sfx } from '../../engine/sfx';
import { updateSettings } from '../../engine/storage';
import { say } from '../../engine/voice';
import { h, svg } from '../../ui/dom';
import { plantIcon } from '../../ui/garden-art';
import { telegramda } from '../../engine/telegram';
import type { ScreenCtx } from '../screen';

/** Bola yoshi ulg'aygan sari nihol ham ulg'ayadi. */
const STAGE = { '3-4': 0, '5': 2, '6-7': 5 } as const;

/** Birinchi ochilishda bir marta: ota-ona yoshni tanlaydi. Keyin — faqat Sozlamalarda. */
export function chooseAgeScreen({ root, scope, app }: ScreenCtx, greet = false): void {
  const list = h('nav', { class: 'age-list', 'aria-label': 'Yoş guruhlari' });
  for (const age of AGES) {
    const card = h(
      'button',
      { type: 'button', class: 'btn age-card', 'data-testid': `age-${age.id}` },
      h('span', { class: 'age-card__art' }, svg(plantIcon(STAGE[age.id]))),
      h('span', { class: 'age-card__title' }, `${age.title} ${age.subtitle}`),
    );
    scope.on(card, 'click', () => {
      sfx.tap();
      updateSettings({ age: age.id });
      app.go({ name: 'home' });
    });
    list.append(card);
  }
  root.append(
    h(
      'section',
      { class: 'screen choose-age', 'data-testid': 'choose-age' },
      h('h1', { class: 'screen-title' }, 'Farzandingiz neça yoşda?'),
      list,
      h(
        'p',
        { class: 'choose-age__note' },
        telegramda()
          ? 'Kattalar uçun: doimiy öynaş uçun ilovani telefon ekraniga qöşing. Yöriqnoma ota-ona sahifasida.'
          : 'Kattalar uçun: bir marta tanlanadi, keyin Sozlamalarda özgartirsa böladi.',
      ),
    ),
  );
  [...list.children].forEach((el, i) => anim.appear(el.firstElementChild as Element, 80 * i));
  if (greet) void say('start.salom');
}
