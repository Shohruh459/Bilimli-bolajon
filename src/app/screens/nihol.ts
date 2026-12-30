import { DEFAULT_LOOK, findLook } from '../../content/looks';
import { AMAL, PHRASES, type PhraseKey } from '../../content/phrases';
import { anim, finished, prefersReducedMotion, run } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { niholView } from '../../engine/nihol';
import { sfx } from '../../engine/sfx';
import { getLook, getNihol, waterNihol } from '../../engine/storage';
import { say, sayAll } from '../../engine/voice';
import { iconButton } from '../../ui/button';
import { h, svg } from '../../ui/dom';
import { CAN, DROP, niholScene, plantArt, PLANT_STAGES, guide } from '../../ui/garden-art';
import { ICONS } from '../../ui/icons';
import { put, scenePage } from '../../ui/scene';
import type { ScreenCtx } from '../screen';

/** "Mening niholim": yig'ilgan suvni quyadi → nihol o'sadi → uyda bajariladigan kichik amal. */
export function niholScreen({ root, scope, app }: ScreenCtx): void {
  const start = getNihol();
  const { back: home } = findLook(getLook() ?? DEFAULT_LOOK);
  const { page, stage } = scenePage(
    'nihol scene--dusk',
    'nihol',
    niholScene(niholView(start.used).grown),
  );
  const goHome = () => {
    sfx.tap();
    app.go({ name: 'home' });
  };
  const back = iconButton('back', `${home} qaytiş`);
  scope.on(back, 'click', goHome);

  const text = h('p', { class: 'nihol__text', 'aria-live': 'polite' });
  const plant = put(h('div', { class: 'nihol__plant moves' }), 0, 96, 360);
  const drops = [150, 180, 210].map((x) =>
    put(h('div', { class: 'nihol__drop' }, svg(DROP)), x - 9, 300, 18),
  );
  const stork = put(h('div', { class: 'stork moves' }, svg(guide())), 4, 446, 120);
  const action = h('div', { class: 'nihol__action' });
  stage.append(plant, ...drops, stork, action);
  page.append(h('header', { class: 'scene__bar' }, back), text);
  root.append(page);
  anim.float(stork, 6);

  const tell = (key: PhraseKey) => {
    text.textContent = PHRASES[key].text;
    return key;
  };
  const draw = (used: number) => {
    const { stage: s } = niholView(used);
    page.dataset.stage = String(s);
    plant.replaceChildren(svg(plantArt(s)));
  };

  /** Suv tugadi: bog'ga qaytish (va endigina sug'organ bo'lsa — uy uchun amal). */
  const showEnd = (amal: PhraseKey | null) => {
    const go = put(
      h(
        'button',
        { type: 'button', class: 'btn btn--sun nihol__go', 'data-testid': 'nihol-home' },
        home,
        svg(ICONS.play),
      ),
      140,
      538,
      206,
      96,
    );
    scope.on(go, 'click', goHome);
    const card = amal ? amalCard(PHRASES[amal].text) : null;
    action.replaceWith(...(card ? [card] : []), go);
    if (card) anim.appear(card);
  };

  draw(start.used);
  if (start.water === 0) {
    showEnd(null);
    void say(tell('nihol.suv-kerak'));
    return;
  }

  const count = h('b', null, String(start.water));
  const canArt = h('span', { class: 'moves' }, svg(CAN));
  const can = put(
    h(
      'button',
      {
        type: 'button',
        class: 'nihol__can',
        'data-testid': 'water',
        'aria-label': 'Suv quyiş',
      },
      canArt,
      h('span', { class: 'nihol-btn__water' }, svg(DROP), count),
    ),
    220,
    500,
    124,
  );
  action.replaceWith(can);
  // showEnd() shu joyga qo'yadi
  const slot = action;
  anim.hint(canArt);
  void say(tell('nihol.suv-quy'));

  let busy = false;
  scope.on(can, 'click', () => {
    if (busy) return;
    busy = true;
    void pourOnce();
  });

  async function pourOnce(): Promise<void> {
    const before = niholView(getNihol().used);
    // Avval saqlanadi: bola animatsiya paytida chiqib ketsa ham suv yo'qolmaydi.
    const now = waterNihol();
    const after = niholView(now.used);
    count.textContent = String(now.water);
    sfx.tap();
    if (!prefersReducedMotion()) {
      run(
        canArt,
        [{ transform: 'rotate(0)' }, { transform: 'rotate(-28deg)' }, { transform: 'rotate(0)' }],
        {
          duration: 1000,
          easing: 'ease-in-out',
        },
      );
      await Promise.all(
        drops.map((d, i) =>
          finished(
            run(
              d,
              [
                { transform: 'translateY(0)', opacity: 0 },
                { transform: 'translateY(60%)', opacity: 1, offset: 0.2 },
                { transform: 'translateY(560%)', opacity: 1, offset: 0.9 },
                { transform: 'translateY(600%)', opacity: 0 },
              ],
              { duration: 620, delay: i * 130, easing: 'ease-in' },
            ),
          ),
        ),
      );
    }
    if (scope.disposed) return;
    draw(now.used);
    const grew = after.stage !== before.stage || after.grown !== before.grown;
    const tree = after.stage === PLANT_STAGES - 1;
    if (grew) sfx.correct();
    if (tree) {
      const r = plant.getBoundingClientRect();
      confetti().burst(r.left + r.width / 2, r.top + r.height / 2);
    }
    const line = tell(tree ? 'nihol.daraxt' : 'nihol.osyapti');
    await finished(grew ? anim.appear(plant) : anim.pop(plant));
    if (scope.disposed) return;
    if (now.water > 0) {
      busy = false;
      void say(line);
      return;
    }
    const amal = AMAL[now.used % AMAL.length] as PhraseKey;
    can.replaceWith(slot);
    showEnd(amal);
    void sayAll([line, amal]);
  }
}

/** Karta tugma (y=538) tepasiga tayanadi — matn uzun bo'lsa yuqoriga o'sadi. */
function amalCard(text: string): HTMLElement {
  const el = put(h('p', { class: 'nihol__amal', 'data-testid': 'amal' }, text), 128, 0, 222);
  el.style.top = 'auto';
  el.style.bottom = `${((640 - 530) / 640) * 100}%`;
  return el;
}
