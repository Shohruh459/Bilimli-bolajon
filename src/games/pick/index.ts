/**
 * 3–4 yosh, "Sanash" ichida: "O'rik terish". "Uchta o'rik ter!" — har bosganda o'rik savatga tushadi va
 * sanaladi. Xom (yashil) o'rik silkinadi, joyida qoladi: sabr qilsak, pishadi.
 */
import './pick.css';
import type { PhraseKey } from '../../content/phrases';
import { anim, prefersReducedMotion, run } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { celebrate } from '../../engine/feedback';
import type { GameApi } from '../../engine/game';
import { sfx } from '../../engine/sfx';
import { setFlag } from '../../engine/storage';
import { preloadVoice, say, sayAll } from '../../engine/voice';
import { iconButton } from '../../ui/button';
import { h, svg } from '../../ui/dom';
import { image, nomla } from '../../ui/rasm';
import { topBar } from '../../ui/topbar';
import { numeral } from '../count-find/art';
import { makeRounds, MODE, STAR_KEY, type PickRound } from './logic';

const RASM = nomla(
  import.meta.glob<string>('../../assets/rasm/orik/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);
const art = (id: string, w: number, hgt: number) =>
  `<svg viewBox="0 0 ${w} ${hgt}">${image(RASM[id] ?? '', 0, 0, w, hgt)}</svg>`;
const RIPE = art('orik', 150, 170);
const RAW = art('orikxom', 150, 170);

export const PICK_ICON = RIPE;
export const SEEN = 'sanash.orik';

/** Shoxlardagi joylar, daraxt kvadratidan % (markazi) */
const SPOTS = [
  [20, 24],
  [50, 17],
  [80, 24],
  [20, 50],
  [50, 45],
  [80, 50],
] as const;
/** Savat ichidagi joylar, savatdan % */
const NEST = [
  [30, 30],
  [52, 34],
  [72, 29],
  [41, 16],
  [62, 15],
] as const;
const SON = ['bir', 'ikki', 'uch', 'tort', 'besh'] as const;
/** Bola shuncha vaqt bosmasa, pishgan o'riklar "nafas oladi" */
const IDLE = 9000;

export async function pickGame({ root, scope, exit, finish }: GameApi): Promise<void> {
  setFlag(SEEN);
  const rounds = makeRounds(Math.random);
  let index = 0;
  let picked = 0;
  let locked = true;
  let touch = 0;

  const back = iconButton('back', 'Orqaga');
  const repeat = iconButton('speaker', 'Yana eşitiş');
  const goal = h('div', { class: 'pk-goal' });
  const tree = h('div', { class: 'pk-tree' }, svg(art('orikdaraxt', 760, 760)));
  const basket = h('div', { class: 'pk-basket moves' }, svg(art('savat', 400, 260)));
  const fruits = h('div', { class: 'pk-fruits' });
  const box = h('div', { class: 'pk-box' }, tree, basket, fruits);
  const stage = h(
    'section',
    { class: 'screen pk', 'data-testid': 'pick-game' },
    topBar(back, goal, repeat),
    h('div', { class: 'pk-body' }, box),
  );
  root.append(stage);
  if (!prefersReducedMotion())
    run(
      tree,
      [
        { transform: 'rotate(-0.8deg)' },
        { transform: 'rotate(0.8deg)' },
        { transform: 'rotate(-0.8deg)' },
      ],
      { duration: 5200, iterations: Infinity, easing: 'ease-in-out', fill: 'none' },
    );

  const askOf = (r: PickRound): PhraseKey[] => [
    `orik.ter.n${r.target}` as PhraseKey,
    ...(r.ripe.includes(false) ? (['orik.pishgan'] as const) : []),
  ];

  scope.on(back, 'click', () => {
    sfx.tap();
    exit();
  });
  scope.on(repeat, 'click', () => {
    if (locked) return;
    sfx.tap();
    void sayAll(askOf(rounds[index]!));
  });

  function remind(): void {
    const my = ++touch;
    scope.later(IDLE, () => {
      if (my !== touch || locked) return;
      fruits.querySelectorAll('.is-ripe:not(.is-picked) .art').forEach((f) => anim.hint(f));
      remind();
    });
  }

  function show(r: PickRound): void {
    confetti().clear();
    picked = 0;
    goal.replaceChildren(svg(numeral(r.target)), svg(RIPE));
    goal.setAttribute('aria-label', `${r.target} ta örik`);
    fruits.replaceChildren(
      ...r.ripe.map((ripe, i) => {
        const [x, y] = SPOTS[i]!;
        const face = h('span', { class: 'art moves' }, svg(ripe ? RIPE : RAW));
        const btn = h(
          'button',
          {
            type: 'button',
            class: `pk-fruit${ripe ? ' is-ripe' : ''}`,
            'aria-label': ripe ? 'Pişgan örik' : 'Xom örik',
          },
          face,
        );
        btn.style.left = `${x}%`;
        btn.style.top = `${y}%`;
        scope.on(btn, 'click', () => void tap(r, ripe, btn, face));
        anim.appear(face, i * 70);
        return btn;
      }),
    );
    stage.dataset.target = String(r.target);
    stage.dataset.round = String(index);
    stage.dataset.picked = '0';
    preloadVoice([...askOf(r), 'orik.xom']);
    locked = false;
    remind();
    void sayAll(askOf(r));
  }

  async function tap(
    r: PickRound,
    ripe: boolean,
    btn: HTMLElement,
    face: HTMLElement,
  ): Promise<void> {
    if (locked || btn.classList.contains('is-picked')) return;
    remind();
    if (!ripe) {
      sfx.wrong();
      anim.shake(face);
      await say('orik.xom');
      return;
    }
    btn.classList.add('is-picked');
    const [nx, ny] = NEST[picked]!;
    const b = basket.getBoundingClientRect();
    const f = btn.getBoundingClientRect();
    const dx = b.left + (b.width * nx) / 100 - (f.left + f.width / 2);
    const dy = b.top + (b.height * ny) / 100 - (f.top + f.height / 2);
    picked++;
    stage.dataset.picked = String(picked);
    sfx.tap();
    run(
      face,
      [
        { transform: 'none' },
        { transform: 'translateY(-10px) scale(1.12)', offset: 0.2 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.72)` },
      ],
      { duration: prefersReducedMotion() ? 1 : 620, easing: 'ease-in' },
    );
    if (picked < r.target) return say(`orik.son.n${picked}` as PhraseKey);

    locked = true;
    await scope.sleep(640);
    if (scope.disposed) return;
    await celebrate(basket.firstElementChild!, [`sanash.son.${SON[r.target - 1]!}`]);
    if (scope.disposed) return;
    index++;
    if (index >= rounds.length) return finish({ starKey: STAR_KEY });
    await scope.sleep(200);
    if (!scope.disposed) show(rounds[index]!);
  }

  await say('orik.intro');
  if (!scope.disposed) show(rounds[0]!);
}

export { MODE };
