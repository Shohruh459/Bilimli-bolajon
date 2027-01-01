/**
 * 3–4 yosh, "Ranglar" ichida: "Gul ekish". "Qizil gul ekamiz!" — to'g'ri rangdagi lola tuproqda o'sib
 * chiqadi; oltitasi ekilgach gulzor tayyor. Xato — urishmaydi, 2 xatodan keyin yordam.
 */
import './plant.css';
import { LEARN_COLORS, type ColorId } from '../../content/colors';
import type { PhraseKey } from '../../content/phrases';
import { anim, run } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { celebrate, encourage } from '../../engine/feedback';
import { HINT_AFTER } from '../../engine/find-logic';
import type { GameApi } from '../../engine/game';
import { roundShell } from '../../engine/round-shell';
import { addJavob, setFlag } from '../../engine/storage';
import { preloadVoice, say } from '../../engine/voice';
import { h, svg } from '../../ui/dom';
import { image, nomla } from '../../ui/rasm';
import { makeRounds, SEEN, STAR_KEY, type PlantRound } from './logic';

const RASM = nomla(
  import.meta.glob<string>('../../assets/rasm/oyin/{lola_*,tuproq}.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);
const art = (id: string, w: number, hgt: number) =>
  `<svg viewBox="0 0 ${w} ${hgt}">${image(RASM[id] ?? '', 0, 0, w, hgt)}</svg>`;
const tulip = (c: ColorId) => art(`lola_${c.replace('-', '')}`, 140, 220);
export const PLANT_ICON = tulip('qizil');

export async function plantGame(api: GameApi): Promise<void> {
  const { scope, finish } = api;
  setFlag(SEEN);
  const rounds = makeRounds(Math.random);
  const askOf = (r: PlantRound) => `gul.ek.${r.target}` as PhraseKey;
  let index = 0;
  let wrong = 0;
  let locked = true;

  const { stage, body, progress } = roundShell(api, {
    cls: 'gl',
    testId: 'plant-game',
    rounds: rounds.length,
    onRepeat: () => !locked && void say(askOf(rounds[index]!)),
  });
  const beds = rounds.map(() =>
    h(
      'div',
      { class: 'gl-bed' },
      h('span', { class: 'gl-soil moves' }, svg(art('tuproq', 240, 120))),
    ),
  );
  const options = h('div', { class: 'rs-options' });
  body.classList.add('is-split');
  body.append(h('div', { class: 'gl-garden rs-lawn' }, ...beds), options);

  function show(r: PlantRound): void {
    confetti().clear();
    wrong = 0;
    progress(index);
    beds.forEach((b, i) => b.classList.toggle('is-now', i === index));
    anim.hint(beds[index]!.firstElementChild!);
    options.replaceChildren(
      ...r.options.map((c, i) => {
        const face = h('span', { class: 'art moves' }, svg(tulip(c)));
        const btn = h(
          'button',
          {
            type: 'button',
            class: 'btn rs-option gl-option',
            'data-color': c,
            'aria-label': LEARN_COLORS[c].name,
          },
          face,
        );
        scope.on(btn, 'click', () => void choose(r, c, btn, face));
        anim.appear(face, i * 90);
        return btn;
      }),
    );
    stage.dataset.target = r.target;
    preloadVoice([askOf(r)]);
    locked = false;
    void say(askOf(r));
  }

  async function choose(
    r: PlantRound,
    c: ColorId,
    btn: HTMLElement,
    face: HTMLElement,
  ): Promise<void> {
    if (locked || btn.classList.contains('is-busy')) return;
    if (!wrong) addJavob('ranglar', r.target, c);
    if (c !== r.target) {
      wrong++;
      btn.classList.add('is-busy');
      await encourage(face);
      btn.classList.remove('is-busy');
      if (scope.disposed || locked) return;
      if (wrong >= HINT_AFTER) {
        const good = options.querySelector(`[data-color="${r.target}"] .art`);
        if (good) anim.hint(good);
      }
      return say(askOf(r));
    }
    locked = true;
    btn.classList.add('is-correct');
    for (const o of options.children) if (o !== btn) o.classList.add('is-dim');
    const flower = h('span', { class: 'gl-flower moves' }, svg(tulip(c)));
    const grow = h('span', { class: 'gl-grow moves' }, flower);
    beds[index]!.classList.remove('is-now');
    beds[index]!.append(grow);
    run(grow, [{ transform: 'scale(0.1)' }, { transform: 'scale(1)' }], {
      duration: 700,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    });
    await celebrate(flower);
    if (scope.disposed) return;
    index++;
    if (index < rounds.length) return show(rounds[index]!);
    progress(index);
    options.replaceChildren();
    beds.forEach((b) => anim.hint(b.querySelector('.gl-flower')!));
    await say('gul.tayyor');
    if (!scope.disposed) finish({ starKey: STAR_KEY });
  }

  await say('gul.intro');
  if (!scope.disposed) show(rounds[0]!);
}
