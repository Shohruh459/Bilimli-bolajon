import { anim } from '../../engine/animate';
import { finale } from '../../engine/feedback';
import type { FinishInfo, GameApi } from '../../engine/game';
import { sfx } from '../../engine/sfx';
import { addStar, addWater } from '../../engine/storage';
import { sayAll } from '../../engine/voice';
import { findGame } from '../../games/registry';
import { h, svg } from '../../ui/dom';
import { CAN, STAR, guide } from '../../ui/garden-art';
import { ICONS } from '../../ui/icons';
import type { ScreenCtx } from '../screen';

/** O'yinni lazy yuklaydi va unga GameApi beradi. */
export async function gameScreen(
  { root, scope, app }: ScreenCtx,
  id: string,
  level: number | null = null,
  mode: string | null = null,
): Promise<void> {
  const meta = findGame(id);
  if (!meta) return app.go({ name: 'home' });
  const back = () =>
    level === null && mode === null
      ? app.go(meta.parent ? { name: 'game', id: meta.parent } : { name: 'age', age: meta.age })
      : app.go({ name: 'game', id });

  const loading = h('div', { class: 'loading', role: 'status' }, svg(guide()));
  root.append(loading);
  anim.float(loading.firstElementChild as Element, 12, 900);

  let factory;
  try {
    factory = (await meta.load()).default;
  } catch (err) {
    console.error(err);
    if (!scope.disposed) app.go({ name: 'age', age: meta.age });
    return;
  }
  if (scope.disposed) return;
  loading.remove();

  const api: GameApi = {
    root,
    scope,
    level,
    mode,
    exit: back,
    play: (n) => app.go({ name: 'game', id, level: n }),
    open: (m) => app.go({ name: 'game', id, mode: m }),
    openGame: (other) => app.go({ name: 'game', id: other }),
    finish(info) {
      const stars = addStar(info?.starKey ?? meta.id);
      addWater();
      root.replaceChildren();
      showFinish(
        root,
        stars,
        info?.note,
        () => app.rerender(),
        back,
        () => app.go({ name: 'nihol' }),
        (el, type, fn) => scope.on(el, type, fn),
      );
    },
  };
  await factory(api);
}

function showFinish(
  root: HTMLElement,
  stars: number,
  note: FinishInfo['note'],
  replay: () => void,
  menu: () => void,
  nihol: () => void,
  on: (el: HTMLElement, type: 'click', fn: () => void) => void,
): void {
  const star = h('div', { class: 'finish__star moves' }, svg(STAR));
  const again = h(
    'button',
    {
      type: 'button',
      class: 'btn finish__btn',
      'data-testid': 'replay',
      'aria-label': 'Yana öynaş',
    },
    svg(ICONS.refresh),
  );
  const toMenu = h(
    'button',
    {
      type: 'button',
      class: 'btn finish__btn',
      'data-testid': 'to-menu',
      'aria-label': 'Öyinlar menyusi',
    },
    svg(ICONS.home),
  );
  const water = h(
    'button',
    {
      type: 'button',
      class: 'btn btn--sun finish__water',
      'data-testid': 'finish-water',
      'aria-label': 'Niholni suğoriş',
    },
    h('span', { class: 'moves' }, svg(CAN)),
  );
  root.append(
    h(
      'section',
      { class: 'screen finish', 'data-testid': 'finish' },
      h('div', { class: 'finish__hero' }, h('div', { class: 'stork' }, svg(guide())), star),
      h('p', { class: 'finish__text' }, 'Barakalla!'),
      h('p', { class: 'finish__count' }, svg(STAR), `× ${stars}`),
      note ? h('p', { class: 'finish__note', 'data-testid': 'finish-note' }, note.text) : null,
      water,
      h('div', { class: 'finish__actions' }, toMenu, again),
    ),
  );
  anim.appear(star);
  finale();
  void sayAll(['finish.hammasi', 'finish.yulduz', ...(note ? [note.phrase] : [])]);
  on(again, 'click', () => {
    sfx.tap();
    replay();
  });
  anim.hint(water.firstElementChild as Element);
  on(water, 'click', () => {
    sfx.tap();
    nihol();
  });
  on(toMenu, 'click', () => {
    sfx.tap();
    menu();
  });
}
