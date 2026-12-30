import type { AgeId } from '../../content/ages';
import { GARDEN } from '../../content/garden';
import { anim } from '../../engine/animate';
import { niholView } from '../../engine/nihol';
import { sfx } from '../../engine/sfx';
import { getNihol, getStarsTotal } from '../../engine/storage';
import { sayAll } from '../../engine/voice';
import { findGame } from '../../games/registry';
import { h, svg } from '../../ui/dom';
import { DROP, gardenScene, guide, PLACE_ART, plantIcon, STAR } from '../../ui/garden-art';
import { gate, parentGateButton } from '../../ui/parent-gate';
import { put, scenePage } from '../../ui/scene';
import type { ScreenCtx } from '../screen';
import { butterflies, flyOnTap, sway, SWAYS } from './jonli';

/** Bosh ekran — "Ilm boği": har joy bitta mashg'ulot. Laylakcha eng kam o'ynalganini ko'rsatadi. */
export function gardenScreen({ root, scope, app }: ScreenCtx, age: AgeId, greet = false): void {
  const places = GARDEN[age];
  const { page, stage } = scenePage('garden', 'garden', gardenScene(age));
  page.dataset.age = age;

  if (age === '6-7') {
    // Tebranadigan o'rik daraxti (fonda uning o'rni bo'sh)
    const tree = put(h('div', { class: 'bog-daraxt moves' }, svg(PLACE_ART.sanash!)), 4, 200, 112);
    stage.append(tree);
    sway(tree);
  }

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
          ...(stars ? [svg(STAR), String(stars)] : []),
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
    if (p.game === SWAYS[age]) sway(art.firstElementChild!);
    if (stars < next.stars) next = { place: p, stars, art };
  }

  if (next.place) {
    const [x, y] = next.place.guide;
    const flip = next.place.x < x;
    const stork = h('div', { class: `stork moves${flip ? ' is-flip' : ''}` }, svg(guide()));
    stork.dataset.testid = 'guide';
    stork.dataset.to = next.place.game;
    stage.append(put(stork, x, y, 66));
    anim.float(stork, 6);
    const { art } = next;
    if (art) anim.hint(art);
    flyOnTap(scope, stage, stork, next.place.guide, flip, () => {
      if (art) anim.hint(art);
      void sayAll(['menu.tanla']);
    });
  }

  butterflies(stage);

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
  const look = h(
    'button',
    {
      type: 'button',
      class: 'btn btn--icon look-btn',
      'data-testid': 'to-look',
      'aria-label': 'Körinişni almaştiriş',
    },
    svg(guide()),
  );
  scope.on(look, 'click', () => {
    sfx.tap();
    app.go({ name: 'look' });
  });
  const settings = parentGateButton(scope, () => {
    gate.pass();
    app.go({ name: 'settings' });
  });

  page.append(h('header', { class: 'scene__bar' }, nihol, look, settings));
  root.append(page);
  void sayAll(greet ? ['start.salom', 'menu.tanla'] : ['menu.tanla']);
}
