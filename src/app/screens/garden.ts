import type { AgeId } from '../../content/ages';
import { GARDEN } from '../../content/garden';
import { anim } from '../../engine/animate';
import { niholView } from '../../engine/nihol';
import { sfx } from '../../engine/sfx';
import { getNihol, getStarsTotal } from '../../engine/storage';
import { sayAll } from '../../engine/voice';
import { findGame } from '../../games/registry';
import { h, svg } from '../../ui/dom';
import { DROP, gardenScene, PLACE_ART, plantIcon, STORK } from '../../ui/garden-art';
import { ICONS } from '../../ui/icons';
import { gate, parentGateButton } from '../../ui/parent-gate';
import { put, scenePage } from '../../ui/scene';
import type { ScreenCtx } from '../screen';

/** Bosh ekran — "Ilm boği": har joy bitta mashg'ulot. Laylakcha eng kam o'ynalganini ko'rsatadi. */
export function gardenScreen({ root, scope, app }: ScreenCtx, age: AgeId, greet = false): void {
  const places = GARDEN[age];
  const { page, stage } = scenePage(
    'garden',
    'garden',
    gardenScene(
      places.some((p) => p.game === 'chiziqlar'),
      places.length === 1,
    ),
  );
  page.dataset.age = age;

  let next = { place: places[0], stars: Infinity, art: null as Element | null };
  for (const p of places) {
    const game = findGame(p.game);
    if (!game) continue;
    const stars = getStarsTotal(p.game);
    const art = h('span', { class: 'place__art' }, svg(PLACE_ART[p.game] ?? ''));
    const btn = put(
      h(
        'button',
        {
          type: 'button',
          class: 'place',
          'data-testid': `game-${p.game}`,
          'aria-label': stars ? `${game.title}, ${stars} ta yulduzça` : game.title,
        },
        art,
        h(
          'span',
          { class: 'place__name' },
          game.title,
          ...(stars ? [svg(ICONS.star), String(stars)] : []),
        ),
      ),
      p.x,
      p.y,
      p.w,
      p.h,
    );
    scope.on(btn, 'click', () => {
      sfx.tap();
      app.go({ name: 'game', id: p.game });
    });
    stage.append(btn);
    if (stars < next.stars) next = { place: p, stars, art };
  }

  if (next.place) {
    const [x, y] = next.place.guide;
    const flip = next.place.x < x;
    const stork = h('div', { class: `stork moves${flip ? ' is-flip' : ''}` }, svg(STORK));
    stork.dataset.testid = 'guide';
    stork.dataset.to = next.place.game;
    stage.append(put(stork, x, y, 66));
    anim.float(stork, 6);
    if (next.art) anim.hint(next.art);
  }

  const { water, used } = getNihol();
  const nihol = h(
    'button',
    {
      type: 'button',
      class: 'btn btn--icon nihol-btn',
      'data-testid': 'to-nihol',
      'aria-label': water ? `Mening niholim, ${water} ta suv` : 'Mening niholim',
    },
    svg(plantIcon(niholView(used).stage)),
    water ? h('span', { class: 'nihol-btn__water' }, svg(DROP), String(water)) : null,
  );
  scope.on(nihol, 'click', () => {
    sfx.tap();
    app.go({ name: 'nihol' });
  });
  const settings = parentGateButton(scope, () => {
    gate.pass();
    app.go({ name: 'settings' });
  });

  page.append(h('header', { class: 'scene__bar' }, nihol, settings));
  root.append(page);
  void sayAll(greet ? ['start.salom', 'menu.tanla'] : ['menu.tanla']);
}
