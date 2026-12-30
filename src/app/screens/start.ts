import { DEFAULT_LOOK, findLook } from '../../content/looks';
import { APP_TITLE } from '../../content/ui';
import { anim } from '../../engine/animate';
import { getFlag, getLook, setFlag } from '../../engine/storage';
import { h, svg } from '../../ui/dom';
import { ICONS } from '../../ui/icons';
import { put, scenePage } from '../../ui/scene';
import type { ScreenCtx } from '../screen';
import { kirishFilm } from './kirish';

/** Film bir marta to'liq ko'rsatiladi. */
const SEEN = 'kirish';

/**
 * Birinchi ekran. "Boğga kir ▶" bosilganda (foydalanuvchi harakati ichida) ovoz ochiladi.
 * onStart ni SINXRON chaqiramiz — iOS/Android autoplay cheklovi shuni talab qiladi.
 * `leave` — chiqish animatsiyasi (kamera bog'ga kiradi).
 */
export function startScreen(
  { root, scope }: ScreenCtx,
  onStart: (leave: Promise<void>) => void,
): void {
  const look = findLook(getLook() ?? DEFAULT_LOOK);
  const { page, stage } = scenePage('start', 'start-screen');
  const btn = put(
    h(
      'button',
      { type: 'button', class: 'btn btn--sun btn--start', 'data-testid': 'start' },
      h('span', null, look.enter),
      svg(ICONS.play),
    ),
    36,
    528,
    288,
    96,
  );
  const letters = [...APP_TITLE].map((c) => h('span', { 'aria-hidden': true }, c));
  const title = h('h1', { class: 'start__title', 'aria-label': APP_TITLE }, ...letters);
  page.dataset.film = 'on';
  const film = kirishFilm(scope, look.flies, title, btn, () => {
    page.dataset.film = 'off';
    setFlag(SEEN);
    const stork = stage.querySelector('.stork');
    if (stork && !scope.disposed) anim.float(stork);
  });
  stage.append(...film.layers, btn);
  page.prepend(title);
  root.append(page);
  film.start(getFlag(SEEN));
  scope.on(page, 'click', () => film.finish()); // ekranga tegsa — film o'tkazib yuboriladi
  scope.on(
    btn,
    'click',
    () => {
      onStart(film.leave());
    },
    { once: true },
  );
}
