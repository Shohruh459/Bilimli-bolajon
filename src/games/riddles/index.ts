/**
 * 6–7 yosh: "Topishmoqlar". 1) qaysi biri ortiqcha  2) bo'sh katak  3) og'zaki topishmoq.
 * Xato — urishmaydi: nimaga qarash kerakligi aytiladi, 2 xatodan keyin javob ko'rsatiladi.
 */
import './riddles.css';
import { PHRASES, type PhraseKey } from '../../content/phrases';
import { anim } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { celebrate, encourage } from '../../engine/feedback';
import { HINT_AFTER } from '../../engine/find-logic';
import { createLevelGame } from '../../engine/level-game';
import { roundShell } from '../../engine/round-shell';
import { addJavob } from '../../engine/storage';
import { preloadVoice, say, sayAll } from '../../engine/voice';
import { h, svg } from '../../ui/dom';
import { cell, pic, QUESTION } from './art';
import {
  cellId,
  GAME_ID,
  gridRounds,
  oddRounds,
  riddleAnswer,
  riddleAsk,
  riddleRounds,
  ROUNDS,
} from './logic';

interface Round {
  readonly answer: string;
  /** Tepada ko'rsatiladigan qism (1-darajada yo'q) */
  readonly board: Node | null;
  readonly options: readonly { id: string; art: string }[];
  readonly ask: PhraseKey;
  /** Birinchi xatodan keyingi maslahat; yo'q bo'lsa savol qaytariladi */
  readonly help: PhraseKey;
  readonly done: readonly PhraseKey[];
}

function rounds(level: number): Round[] {
  if (level === 1)
    return oddRounds(Math.random).map((r) => ({
      answer: r.answer,
      board: null,
      options: r.items.map((id) => ({ id, art: pic(id) })),
      ask: 'mantiq.ortiqcha',
      help: 'mantiq.uchtasi',
      done: [],
    }));
  if (level === 2)
    return gridRounds(Math.random).map((r) => ({
      answer: cellId(r.answer),
      board: h(
        'div',
        { class: 'tm-grid rs-square' },
        ...r.cells.map((c) => h('span', { class: 'tm-cell' }, svg(cell(c)))),
        h('span', { class: 'tm-cell is-empty' }, svg(QUESTION)),
      ),
      options: r.options.map((c) => ({ id: cellId(c), art: cell(c) })),
      ask: 'mantiq.katak',
      help: 'mantiq.yonidagi',
      done: [],
    }));
  return riddleRounds(Math.random).map((r) => ({
    answer: r.answer,
    board: h('p', { class: 'tm-text' }, PHRASES[riddleAsk(r.answer)].text),
    options: r.options.map((id) => ({ id, art: pic(id) })),
    ask: riddleAsk(r.answer),
    help: riddleAsk(r.answer),
    done: [riddleAnswer(r.answer)],
  }));
}

export default createLevelGame({
  gameId: GAME_ID,
  title: 'Topişmoqlar',
  levelsTestId: 'riddle-levels',
  previews: [
    [pic('olma'), pic('banan'), pic('sigir'), pic('uzum')],
    [cell({ shape: 'doira', tone: 'qizil' }), cell({ shape: 'yulduz', tone: 'kok' }), QUESTION],
    [pic('kitob'), pic('soat'), pic('baliq'), pic('kamalak')],
  ],
  unlocked: 'mantiq.daraja-ochildi',
  async play(api, levelNo, done) {
    const { scope } = api;
    const list = rounds(levelNo);
    let index = 0;
    let wrong = 0;
    let locked = true;

    const { stage, body, progress } = roundShell(api, {
      cls: 'tm',
      testId: 'riddle-game',
      rounds: ROUNDS,
      onRepeat: () => !locked && void say(list[index]!.ask),
    });
    stage.dataset.level = String(levelNo);
    const board = h('div', { class: 'tm-board' });
    const options = h('div', { class: levelNo === 1 ? 'tm-four' : 'rs-options' });
    if (levelNo > 1) {
      body.classList.add('is-split');
      body.append(board);
    }
    body.append(options);

    function show(r: Round): void {
      confetti().clear();
      wrong = 0;
      progress(index);
      if (r.board) {
        board.replaceChildren(r.board);
        anim.appear(r.board as Element);
      }
      options.replaceChildren(
        ...r.options.map(({ id, art }, i) => {
          const face = h('span', { class: 'art moves' }, svg(art));
          const btn = h(
            'button',
            {
              type: 'button',
              class: 'btn rs-option',
              'data-id': id,
              'aria-label': `${i + 1}-rasm`,
            },
            face,
          );
          scope.on(btn, 'click', () => void choose(r, id, btn, face));
          anim.appear(face, 150 + i * 90);
          return btn;
        }),
      );
      stage.dataset.target = r.answer;
      preloadVoice([r.ask, r.help, ...r.done]);
      locked = false;
      void say(r.ask);
    }

    async function choose(
      r: Round,
      id: string,
      btn: HTMLElement,
      face: HTMLElement,
    ): Promise<void> {
      if (locked || btn.classList.contains('is-busy')) return;
      if (!wrong) addJavob(GAME_ID, `tur${levelNo}`, id === r.answer);
      if (id === r.answer) {
        locked = true;
        btn.classList.add('is-correct');
        for (const o of options.children) if (o !== btn) o.classList.add('is-dim');
        await celebrate(face, r.done);
        if (scope.disposed) return;
        index++;
        if (index >= list.length) return done();
        await scope.sleep(200);
        if (!scope.disposed) show(list[index]!);
        return;
      }
      wrong++;
      btn.classList.add('is-busy');
      await encourage(face);
      btn.classList.remove('is-busy');
      if (scope.disposed || locked) return;
      const now = index;
      await say(r.help);
      if (wrong < HINT_AFTER || scope.disposed || locked || now !== index) return;
      const good = options.querySelector(`[data-id="${r.answer}"] .art`);
      if (good) anim.hint(good);
      await sayAll(['hint.mana']);
    }

    await say('mantiq.intro');
    if (!scope.disposed) show(list[0]!);
  },
});
