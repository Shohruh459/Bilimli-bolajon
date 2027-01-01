/**
 * 6–7 yosh: "Qo'shish — ayirish". Bola misolni avval KO'RADI: olmalar turadi, yana keladi (yoki ketadi),
 * pastida "2 + 3 = ?". 1) 5 gacha  2) 10 gacha  3) ayirish.
 * Xato — urishmaydi: birga sanaymiz; 2 xatodan keyin raqamlar bilan sanab, to'g'ri javob ko'rsatiladi.
 */
import './add-sub.css';
import { NUMBERS } from '../../content/numbers';
import { anim, run } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { celebrate, encourage } from '../../engine/feedback';
import { HINT_AFTER } from '../../engine/find-logic';
import { createLevelGame } from '../../engine/level-game';
import { shuffle } from '../../engine/random';
import { sfx } from '../../engine/sfx';
import { addJavob } from '../../engine/storage';
import { preloadVoice, say, sayAll } from '../../engine/voice';
import { iconButton } from '../../ui/button';
import { h, svg } from '../../ui/dom';
import { topBar } from '../../ui/topbar';
import { EXTRA_ART, ITEM_ART } from '../colors-find/art';
import { numeralCard } from '../numbers-find/art';
import { GAME_ID, makeRounds, SUM_LEVELS, type SumRound } from './logic';

/** Sanaladigan predmetlar — har raundda bittasi */
const THINGS: readonly string[] = [
  ITEM_ART.olma,
  ITEM_ART.apelsin,
  ITEM_ART.qulupnay,
  ITEM_ART.baliq,
  ITEM_ART.gul,
  ITEM_ART.shar,
  EXTRA_ART.koptok,
  EXTRA_ART.yulduz,
];
const MINUS = '−';
const word = (n: number) => NUMBERS[n - 1]!.spoken;

const mark = (text: string, color: string) =>
  `<svg viewBox="6 7 52 52"><text x="32" y="50" text-anchor="middle" font-size="${text.length > 1 ? 40 : 52}" font-weight="1000" fill="${color}" font-family="Nunito, sans-serif">${text}</text></svg>`;
const PLUS_MARK = mark('+', '#2F8A3B');
const MINUS_MARK = mark(MINUS, '#D64545');

export default createLevelGame({
  gameId: GAME_ID,
  title: 'Qöşiş — ayiriş',
  levelsTestId: 'sum-levels',
  previews: [
    [PLUS_MARK, mark('5', '#1E2A47')],
    [PLUS_MARK, mark('10', '#1E2A47')],
    [MINUS_MARK, mark('10', '#1E2A47')],
  ],
  unlocked: 'qoshish.daraja-ochildi',
  async play({ root, scope, exit }, levelNo, done) {
    const level = SUM_LEVELS[levelNo - 1]!;
    const rounds = makeRounds(level, Math.random);
    const things = shuffle(THINGS, Math.random);
    const ask = level.op === '+' ? 'qoshish.qosh' : 'qoshish.ayir';
    let index = 0;
    let wrong = 0;
    let locked = true;
    let turn = 0; // eski sanash/takrorlash yangisini buzmasin

    const back = iconButton('back', 'Orqaga');
    const repeat = iconButton('speaker', 'Yana eşitiş');
    const dots = h('div', { class: 'as-dots', role: 'progressbar' });
    rounds.forEach(() => dots.append(h('span', { class: 'dot' })));
    const table = h('div', { class: 'as-table', 'data-testid': 'sum-table' });
    const line = h('div', { class: 'as-line', 'data-testid': 'sum-line', 'aria-live': 'polite' });
    const options = h('div', { class: 'as-options' });
    const stage = h(
      'section',
      { class: 'screen as', 'data-testid': 'sum-game', 'data-level': levelNo },
      topBar(back, dots, repeat),
      h('div', { class: 'as-body' }, table, line),
      options,
    );
    root.append(stage);
    scope.on(back, 'click', () => {
      sfx.tap();
      exit();
    });
    scope.on(repeat, 'click', () => {
      if (locked) return;
      sfx.tap();
      void tell(rounds[index]!);
    });

    const items = (sel = '') => [...table.querySelectorAll<HTMLElement>(`.as-item${sel}`)];

    /** Hikoya: birinchi guruh turibdi, ikkinchisi keladi (yoki bir qismi ketadi), savol. */
    async function tell(r: SumRound): Promise<void> {
      const my = ++turn;
      const moving = items('.is-part');
      if (r.op === '+') moving.forEach((el, i) => anim.appear(el, 650 + i * 110));
      else
        moving.forEach((el, i) =>
          run(
            el,
            [
              { transform: 'none', opacity: 1 },
              { transform: 'translateY(-16px)', opacity: 0.9, offset: 0.45 },
              { transform: 'scale(0.86)', opacity: 0.2 },
            ],
            { duration: 620, delay: 900 + i * 110, fill: 'both', easing: 'ease-in-out' },
          ),
        );
      await scope.sleep(550);
      if (scope.disposed || my !== turn) return;
      await say(ask);
    }

    /** Birga sanash: javobga kiradigan predmetlar navbat bilan sakraydi; `numbers` — ustida raqam. */
    async function count(r: SumRound, numbers: boolean): Promise<void> {
      const my = ++turn;
      const list = r.op === '+' ? items() : items(':not(.is-part)');
      for (const [i, el] of list.entries()) {
        if (scope.disposed || my !== turn) return;
        if (numbers) el.dataset.n = String(i + 1);
        anim.pop(el);
        sfx.tap();
        await scope.sleep(330);
      }
    }

    function show(r: SumRound): void {
      confetti().clear();
      wrong = 0;
      stage.dataset.target = String(r.answer);
      stage.dataset.sum = r.id;
      [...dots.children].forEach((d, i) => {
        d.classList.toggle('is-done', i < index);
        d.classList.toggle('is-now', i === index);
      });
      const art = things[index % things.length]!;
      const group = (n: number, part: (i: number) => boolean) =>
        h(
          'div',
          { class: 'as-group' },
          ...Array.from({ length: n }, (_, i) =>
            h('span', { class: `as-item moves${part(i) ? ' is-part' : ''}` }, svg(art)),
          ),
        );
      table.dataset.op = r.op;
      // Ikki guruhda predmetlar bir xil o'lchamda bo'lsin — kattasiga qarab.
      table.dataset.size = r.op === '-' ? 'row' : Math.max(r.a, r.b) > 4 ? 's' : 'm';
      table.replaceChildren(
        ...(r.op === '+'
          ? [group(r.a, () => false), group(r.b, () => true)]
          : [group(r.a, (i) => i >= r.answer)]),
      );
      items(':not(.is-part)').forEach((el, i) => anim.appear(el, i * 50));
      const cell = (t: string, c = '') => h('span', { class: `as-num ${c}` }, t);
      const op = r.op === '+' ? '+' : MINUS;
      line.replaceChildren(
        cell(String(r.a)),
        cell(op, r.op === '+' ? 'is-plus' : 'is-minus'),
        cell(String(r.b)),
        cell('='),
        cell('?', 'as-q'),
      );
      options.replaceChildren(
        ...r.options.map((n, i) => {
          const face = h('span', { class: 'art moves' }, svg(numeralCard(n)));
          const btn = h(
            'button',
            { type: 'button', class: 'btn as-option', 'data-n': n, 'aria-label': word(n) },
            face,
          );
          scope.on(btn, 'click', () => void choose(r, n, btn, face));
          anim.appear(face, 200 + i * 90);
          return btn;
        }),
      );
      preloadVoice([ask, 'qoshish.sana', NUMBERS[r.answer - 1]!.done]);
      locked = false;
      void tell(r);
    }

    async function choose(
      r: SumRound,
      n: number,
      btn: HTMLElement,
      face: HTMLElement,
    ): Promise<void> {
      if (locked || btn.classList.contains('is-busy')) return;
      if (!wrong)
        addJavob(GAME_ID, `${r.op === '+' ? 'qosh' : 'ayir'}${level.max}`, n === r.answer);
      if (n === r.answer) {
        locked = true;
        turn++;
        btn.classList.add('is-correct');
        for (const o of options.children) if (o !== btn) o.classList.add('is-dim');
        const q = line.querySelector<HTMLElement>('.as-q');
        if (q) {
          q.classList.add('is-found');
          q.textContent = String(n);
          anim.pop(q);
        }
        await celebrate(face, [NUMBERS[n - 1]!.done]);
        if (scope.disposed) return;
        index++;
        if (index >= rounds.length) return done();
        await scope.sleep(250);
        if (!scope.disposed) show(rounds[index]!);
        return;
      }
      wrong++;
      turn++;
      btn.classList.add('is-busy');
      await encourage(face);
      btn.classList.remove('is-busy');
      if (scope.disposed || locked) return;
      const help = wrong >= HINT_AFTER;
      await Promise.all([say('qoshish.sana'), count(r, help)]);
      if (!help || scope.disposed || locked) return;
      const correct = options.querySelector<HTMLElement>(`[data-n="${r.answer}"] .art`);
      if (correct) anim.hint(correct);
      await sayAll(['hint.mana']);
    }

    await sayAll(['qoshish.intro']);
    if (!scope.disposed) show(rounds[0]!);
  },
});
