/**
 * 3–4 yosh, "Hayvonlar" ichida: "Bekinmachoq". Hayvonlar buta, somon va to'siq ortidan mo'ralaydi;
 * "Sigirni top!" — topilgani chiqib keladi. Boshqasini bossa: "Bu — it!" va savol qaytadi.
 */
import './hide.css';
import { LEARN_ANIMALS, type AnimalId } from '../../content/animals';
import { anim, run } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { celebrate } from '../../engine/feedback';
import { HINT_AFTER } from '../../engine/find-logic';
import type { GameApi } from '../../engine/game';
import { roundShell } from '../../engine/round-shell';
import { sfx } from '../../engine/sfx';
import { addJavob, setFlag } from '../../engine/storage';
import { preloadVoice, say, sayAll } from '../../engine/voice';
import { h, svg } from '../../ui/dom';
import { image, nomla } from '../../ui/rasm';
import { ANIMAL_ART } from '../animals/art';
import { makeScene, SEEN, STAR_KEY } from './logic';

const RASM = nomla(
  import.meta.glob<string>('../../assets/rasm/oyin/{buta,somon,devor}.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);
const COVERS = ['buta', 'somon', 'devor', 'somon', 'devor', 'buta'].map(
  (id) => `<svg viewBox="0 0 420 250">${image(RASM[id] ?? '', 0, 0, 420, 250)}</svg>`,
);
export const HIDE_ICON = `<svg viewBox="0 0 120 120">${ANIMAL_ART.mushuk.replace(/^<svg[^>]*>|<\/svg>$/g, '')}${image(RASM.buta ?? '', -4, 58, 128, 76)}</svg>`;

export async function hideGame(api: GameApi): Promise<void> {
  const { scope, finish } = api;
  setFlag(SEEN);
  const { spots, finds } = makeScene(Math.random);
  let index = 0;
  let wrong = 0;
  let locked = true;

  const { stage, body, progress } = roundShell(api, {
    cls: 'bk',
    testId: 'hide-game',
    rounds: finds.length,
    onRepeat: () => !locked && void say(LEARN_ANIMALS[finds[index]!].find),
  });
  const yard = h('div', { class: 'bk-yard rs-lawn' });
  body.append(yard);

  spots.forEach((id, i) => {
    const face = h('span', { class: 'art moves' }, svg(ANIMAL_ART[id]));
    const animal = h('span', { class: 'bk-animal moves' }, face);
    const btn = h(
      'button',
      { type: 'button', class: 'bk-spot', 'data-animal': id, 'aria-label': `${i + 1}-pana joy` },
      animal,
      h('span', { class: 'bk-cover' }, svg(COVERS[i]!)),
    );
    scope.on(btn, 'click', () => void tap(id, btn, animal, face));
    yard.append(btn);
    run(animal, [{ transform: 'translateY(38%)' }, { transform: 'none' }], {
      duration: 500,
      delay: 250 + i * 120,
      fill: 'both',
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    });
  });

  function ask(): void {
    const id = finds[index]!;
    confetti().clear();
    wrong = 0;
    progress(index);
    stage.dataset.target = id;
    preloadVoice([LEARN_ANIMALS[id].find, ...spots.map((s) => LEARN_ANIMALS[s].nameSay)]);
    locked = false;
    void say(LEARN_ANIMALS[id].find);
  }

  async function tap(
    id: AnimalId,
    btn: HTMLElement,
    animal: HTMLElement,
    face: HTMLElement,
  ): Promise<void> {
    if (locked || btn.classList.contains('is-found')) return;
    if (!wrong) addJavob('hayvonlar', finds[index]!, id);
    const target = finds[index]!;
    if (id !== target) {
      wrong++;
      sfx.wrong();
      anim.shake(face);
      const help = wrong >= HINT_AFTER;
      const now = index;
      await say(LEARN_ANIMALS[id].nameSay);
      if (scope.disposed || locked || now !== index) return;
      if (help) {
        const good = yard.querySelector(`[data-animal="${target}"] .art`);
        if (good) anim.hint(good);
      }
      return sayAll([LEARN_ANIMALS[target].find]);
    }
    locked = true;
    btn.classList.add('is-found');
    run(animal, [{ transform: 'none' }, { transform: 'translateY(14%) scale(1.08)' }], {
      duration: 380,
    });
    await celebrate(face, [LEARN_ANIMALS[id].nameSay]);
    if (scope.disposed) return;
    index++;
    if (index >= finds.length) return finish({ starKey: STAR_KEY });
    ask();
  }

  await say('bekin.intro');
  if (!scope.disposed) ask();
}
