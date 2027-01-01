/**
 * 3–4 yosh, "Shakllar" ichida: "Quramiz". Chizmadagi bo'sh joyga mos shakl qo'yiladi — uycha, mashina,
 * raketa yig'iladi. Har safar bitta rasm (navbat bilan), 5 ta shakl.
 */
import './build.css';
import { LEARN_SHAPES, type ShapeId } from '../../content/shapes';
import { anim } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { celebrate, encourage } from '../../engine/feedback';
import { HINT_AFTER } from '../../engine/find-logic';
import type { GameApi } from '../../engine/game';
import { roundShell } from '../../engine/round-shell';
import { addJavob, getStars, setFlag } from '../../engine/storage';
import { preloadVoice, say } from '../../engine/voice';
import { h, svg } from '../../ui/dom';
import { BOUNDS, FIGURES, optionsFor, SEEN, STAR_KEY, type Piece } from './logic';

const NAVY = '#1E2A47';

/** Shaklni berilgan to'rtburchakka joylash */
const fit = (shape: ShapeId, [x, y, w, hgt]: Piece['box']): string => {
  const [bx, by, bw, bh] = BOUNDS[shape];
  return `translate(${x} ${y}) scale(${w / bw} ${hgt / bh}) translate(${-bx} ${-by})`;
};
/** Yog'och kubikdek: ostida to'q qirra, ustida shaklning o'zi */
const block = (shape: ShapeId, box: Piece['box'], color: string): string => {
  const el = LEARN_SHAPES[shape].el;
  const [x, y, w, hgt] = box;
  return `<g transform="${fit(shape, [x, y + 5, w, hgt])}" fill="${color}">${el}</g><g transform="${fit(shape, [x, y + 5, w, hgt])}" fill="#0b1c3f" opacity="0.38">${el}</g><g transform="${fit(shape, box)}" fill="${color}">${el}</g>`;
};
const single = (shape: ShapeId, color: string) => {
  const [, , w, hgt] = BOUNDS[shape];
  const k = 84 / Math.max(w, hgt);
  return `<svg viewBox="0 0 100 100">${block(shape, [50 - (w * k) / 2, 48 - (hgt * k) / 2, w * k, hgt * k], color)}</svg>`;
};
export const BUILD_ICON = `<svg viewBox="0 0 300 300">${FIGURES[0]!.pieces
  .slice(0, 4)
  .map((p) => block(p.shape, p.box, p.color))
  .join('')}</svg>`;

export async function buildGame(api: GameApi): Promise<void> {
  const { scope, finish } = api;
  setFlag(SEEN);
  const figure = FIGURES[getStars(STAR_KEY) % FIGURES.length]!;
  const { pieces } = figure;
  let index = 0;
  let wrong = 0;
  let locked = true;
  const askNow = () => say(LEARN_SHAPES[pieces[index]!.shape].ask);

  const { stage, body, progress } = roundShell(api, {
    cls: 'qr',
    testId: 'build-game',
    rounds: pieces.length,
    onRepeat: () => !locked && void askNow(),
  });
  stage.dataset.figure = figure.id;
  const plan = h('div', { class: 'qr-plan rs-square' });
  const board = h('div', { class: 'qr-board' }, plan);
  const options = h('div', { class: 'rs-options' });
  body.classList.add('is-split');
  body.append(board, options);

  /** Chizma: qo'yilganlari — rangli, navbatdagisi — sariq, qolganlari — uzuq chiziq */
  function draw(): void {
    const outline = (p: Piece, now: boolean) =>
      `<g transform="${fit(p.shape, p.box)}" fill="${now ? '#FFF0B8' : 'rgb(255 255 255 / 45%)'}" stroke="${now ? '#E5484D' : NAVY}" stroke-width="${now ? 5 : 3}" stroke-dasharray="${now ? '10 7' : '5 6'}" stroke-linejoin="round" opacity="${now ? 1 : 0.45}">${LEARN_SHAPES[p.shape].el.replace('/>', ' vector-effect="non-scaling-stroke"/>')}</g>`;
    const later = pieces.slice(index + 1).map((p) => outline(p, false));
    const placed = pieces.slice(0, index).map((p) => block(p.shape, p.box, p.color));
    const now = pieces[index];
    plan.replaceChildren(
      svg(
        `<svg viewBox="0 0 300 300">${placed.join('')}${later.join('')}${now ? outline(now, true) : ''}</svg>`,
      ),
    );
  }

  function show(): void {
    const piece = pieces[index]!;
    confetti().clear();
    wrong = 0;
    progress(index);
    draw();
    options.replaceChildren(
      ...optionsFor(piece.shape, Math.random).map((s, i) => {
        const face = h('span', { class: 'art moves' }, svg(single(s, piece.color)));
        const btn = h(
          'button',
          {
            type: 'button',
            class: 'btn rs-option',
            'data-shape': s,
            'aria-label': LEARN_SHAPES[s].name,
          },
          face,
        );
        scope.on(btn, 'click', () => void choose(s, btn, face));
        anim.appear(face, i * 90);
        return btn;
      }),
    );
    stage.dataset.target = piece.shape;
    preloadVoice([LEARN_SHAPES[piece.shape].ask, figure.done]);
    locked = false;
    void askNow();
  }

  async function choose(s: ShapeId, btn: HTMLElement, face: HTMLElement): Promise<void> {
    if (locked || btn.classList.contains('is-busy')) return;
    if (!wrong) addJavob('shakllar', pieces[index]!.shape, s);
    const target = pieces[index]!.shape;
    if (s !== target) {
      wrong++;
      btn.classList.add('is-busy');
      await encourage(face);
      btn.classList.remove('is-busy');
      if (scope.disposed || locked) return;
      if (wrong >= HINT_AFTER) {
        const good = options.querySelector(`[data-shape="${target}"] .art`);
        if (good) anim.hint(good);
      }
      return askNow();
    }
    locked = true;
    btn.classList.add('is-correct');
    for (const o of options.children) if (o !== btn) o.classList.add('is-dim');
    index++;
    draw();
    const last = index >= pieces.length;
    await celebrate(plan, last ? [figure.done] : []);
    if (scope.disposed) return;
    if (last) return finish({ starKey: STAR_KEY });
    show();
  }

  draw();
  await say('qur.intro');
  if (!scope.disposed) show();
}
