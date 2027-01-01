/** Dam olish ekrani: kechki sahna va tanlangan dunyo qahramoni. Vaqti o'tgach (yoki ota-ona ruxsati bilan) o'yin davom etadi. */
import { PHRASES } from '../../content/phrases';
import { anim } from '../../engine/animate';
import { FRESH } from '../../engine/rest';
import { sfx } from '../../engine/sfx';
import { getRest, setRest } from '../../engine/storage';
import { say } from '../../engine/voice';
import { h, svg } from '../../ui/dom';
import { guide, niholScene } from '../../ui/garden-art';
import { ICONS } from '../../ui/icons';
import { parentGateButton } from '../../ui/parent-gate';
import { put, scenePage } from '../../ui/scene';
import type { ScreenCtx } from '../screen';

export function restScreen({ root, scope, app }: ScreenCtx, until: number): void {
  const { page, stage } = scenePage('nihol scene--dusk', 'dam', niholScene(0));
  const text = h('p', { class: 'nihol__text', 'aria-live': 'polite' }, PHRASES['dam.vaqti'].text);
  const stork = put(h('div', { class: 'stork moves' }, svg(guide())), 95, 330, 170);
  stage.append(stork);
  const resume = () => {
    setRest({ ...FRESH, at: Date.now() });
    app.rerender();
  };
  const bar = h('header', { class: 'scene__bar' }, h('span'), parentGateButton(scope, resume));
  page.append(bar, text);
  root.append(page);
  anim.float(stork, 5, 3600);
  void say('dam.vaqti');

  scope.later(Math.max(0, until - Date.now()), () => {
    if (getRest().until !== until) return;
    text.textContent = PHRASES['dam.yana'].text;
    const go = put(
      h(
        'button',
        { type: 'button', class: 'btn btn--sun nihol__go', 'data-testid': 'dam-yana' },
        'Öynaymiz',
        svg(ICONS.play),
      ),
      60,
      538,
      240,
      96,
    );
    stage.append(go);
    anim.appear(go);
    void say('dam.yana');
    scope.on(go, 'click', () => {
      sfx.tap();
      resume();
    });
  });
}
