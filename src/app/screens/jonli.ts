/**
 * Jonli bog': kapalaklar uchadi, daraxt tebranadi, laylakchaga tegsa uchib aylanib keladi.
 * Faqat transform/opacity; `prefers-reduced-motion` da harakat yo'q.
 */
import type { AgeId } from '../../content/ages';
import { finished, prefersReducedMotion, run } from '../../engine/animate';
import type { Scope } from '../../engine/scope';
import { sfx } from '../../engine/sfx';
import { h, svg } from '../../ui/dom';
import { findLook } from '../../content/looks';
import { getLook } from '../../engine/storage';
import { floater, flyFrames } from '../../ui/garden-art';
import { put } from '../../ui/scene';

/** Kapalak yo'li: boshlanish nuqtasi va undan siljishlar (sahna birligida) */
const PATHS = [
  {
    at: [150, 292],
    to: [
      [-40, -34],
      [18, -78],
      [52, -20],
      [10, 24],
    ],
    ms: 17000,
  },
  {
    at: [284, 430],
    to: [
      [-34, 14],
      [-8, 40],
      [30, 18],
      [16, -6],
    ],
    ms: 21000,
  },
] as const;
const SIZE = 34;

const forever = (duration: number): KeyframeAnimationOptions => ({
  duration,
  iterations: Infinity,
  easing: 'ease-in-out',
  fill: 'none',
});

export function butterflies(stage: HTMLElement): void {
  if (prefersReducedMotion()) return;
  for (const { at, to, ms } of PATHS) {
    const wings = h('span', { class: 'moves' }, svg(floater()));
    const el = put(h('div', { class: 'kapalak moves' }, wings), at[0], at[1], SIZE);
    stage.append(el);
    const pct = (v: number) => `${((v / SIZE) * 100).toFixed(0)}%`;
    run(
      el,
      [[0, 0], ...to, [0, 0]].map(([x, y], i) => ({
        transform: `translate(${pct(x!)}, ${pct(y!)}) rotate(${i % 2 ? 12 : -10}deg)`,
      })),
      forever(ms),
    );
    run(
      wings,
      [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0.3)' }, { transform: 'scaleX(1)' }],
      forever(420),
    );
  }
}

/** Daraxt (yoki buta) shabadada tebranadi. */
export function sway(el: Element, deg = 1.4): void {
  if (prefersReducedMotion()) return;
  const r = (d: number) => ({ transform: `rotate(${d}deg)` });
  run(el, [r(-deg), r(deg), r(-deg)], forever(4800));
}

/** Qaysi joy tebranadi: o'rik daraxti va gulli butalar */
export const SWAYS: Readonly<Record<AgeId, string>> = {
  '3-4': 'sanash',
  '5': 'juftini-top',
  '6-7': 'mantiq',
};

/** Laylakchaga tegsa: qanot qoqib sahnadan chiqadi, narigi tomondan qaytib qo'nadi. */
export function flyOnTap(
  scope: Scope,
  stage: HTMLElement,
  stork: HTMLElement,
  [x, y]: readonly [number, number],
  flip: boolean,
  landed: () => void,
): void {
  let busy = false;
  // Uchish kadri tik turgan rasmdan kengroq — boshi bir joyda qolsin.
  const k = 66 / 172;
  const w = 266 * k;
  const shift = flip ? 66 - w + 88 * k : -88 * k;
  scope.on(stork, 'click', () => {
    if (busy) return;
    sfx.pop();
    if (prefersReducedMotion() || typeof stork.animate !== 'function') return landed();
    busy = true;
    const wings = flyFrames().map((a) => svg(a));
    const bird = h('div', { class: `film__uch${flip ? ' is-flip' : ''}` }, ...wings);
    const fly = put(h('div', { class: 'moves' }, bird), x + shift, y - 41 * k, w, w);
    stage.append(fly);
    stork.classList.add('is-away');
    const s = flip ? -1 : 1;
    const go = (dx: number, dy: number, scale = 1) =>
      `translate(${((dx / w) * 100).toFixed(0)}%, ${((dy / w) * 100).toFixed(0)}%) scale(${scale})`;
    const out = flip ? -(x + w) : 360 - x;
    const from = flip ? 360 - x : -(x + w);
    const beat = 380;
    const ms = beat * 8;
    [
      [1, 0, 0, 0, 1],
      [0, 1, 0, 1, 0],
      [0, 0, 1, 0, 0],
    ].forEach((on, i) =>
      run(
        wings[i]!,
        on.map((o) => ({ opacity: o, easing: 'step-end' })),
        { duration: beat, iterations: 8 },
      ),
    );
    const flies = findLook(getLook() ?? 'bog').flies;
    // Olmaxon uchmaydi: joyida quvnoq sakraydi va bir aylanadi
    const hops: Keyframe[] = [0, -46, 0, -70, 0, -34, 0].map((y, i) => ({
      transform: `translate(0, ${((y / w) * 100).toFixed(0)}%) rotate(${i < 3 ? 0 : 360}deg)`,
      easing: i % 2 ? 'ease-in' : 'ease-out',
    }));
    const a = run(
      fly,
      !flies
        ? hops
        : [
            { transform: 'none', opacity: 1 },
            { transform: go(s * 40, -46, 1.1), opacity: 1, offset: 0.2 },
            { transform: go(out, -120, 1.25), opacity: 1, offset: 0.46 },
            { transform: go(out, -120, 1.25), opacity: 0, offset: 0.48 },
            { transform: go(from, -110, 0.8), opacity: 0, offset: 0.5 },
            { transform: go(from, -110, 0.8), opacity: 1, offset: 0.52 },
            { transform: go(s * -30, -40, 0.95), opacity: 1, offset: 0.86 },
            { transform: 'none', opacity: 1 },
          ],
      { duration: flies ? ms : 1800, easing: 'linear' },
    );
    void finished(a).then(() => {
      if (scope.disposed) return;
      fly.remove();
      stork.classList.remove('is-away');
      busy = false;
      landed();
    });
  });
}
