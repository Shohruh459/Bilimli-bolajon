/**
 * 6–7 yosh: "Bo'g'inlab o'qish".
 *  1) "ol-ma" yozuvini o'qib, rasmini topadi   2) rasmga qarab ikki bo'g'indan so'z yasaydi   3) uch bo'g'in
 * To'g'ri javobdan keyin so'z bo'g'inlab aytiladi — bola o'zi o'qiganini tekshiradi.
 * Xato — urishmaydi; 2 xatodan keyin so'z aytib beriladi va to'g'risi ko'rsatiladi.
 */
import './syllables.css';
import { anim } from '../../engine/animate';
import { confetti } from '../../engine/confetti';
import { celebrate, encourage } from '../../engine/feedback';
import { HINT_AFTER } from '../../engine/find-logic';
import { createLevelGame } from '../../engine/level-game';
import { sfx } from '../../engine/sfx';
import { addJavob } from '../../engine/storage';
import { preloadVoice, say, sayAll } from '../../engine/voice';
import { iconButton } from '../../ui/button';
import { h, svg } from '../../ui/dom';
import { topBar } from '../../ui/topbar';
import { WORD_ART } from './art';
import { GAME_ID, makeRounds, READ_LEVELS, type ReadRound } from './logic';

/** Bo'g'inlar darslikdagidek ikki rangda almashadi. */
const tone = (i: number) => (i % 2 ? 'is-b' : 'is-a');
const chip = (parts: readonly string[]) =>
  parts.map(
    (p, i) =>
      `<svg viewBox="9 10 46 46"><text x="32" y="45" text-anchor="middle" font-size="36" font-weight="1000" fill="${i % 2 ? '#1F6FB5' : '#C93A3A'}" font-family="Nunito, sans-serif">${p}</text></svg>`,
  );

export default createLevelGame({
  gameId: GAME_ID,
  title: 'Böğinlab öqiş',
  levelsTestId: 'read-levels',
  previews: [[WORD_ART.olma!], chip(['ol', 'ma']), chip(['de', 'ra', 'za'])],
  unlocked: 'oqish.daraja-ochildi',
  async play({ root, scope, exit }, levelNo, done) {
    const level = READ_LEVELS[levelNo - 1]!;
    const rounds = makeRounds(level, Math.random);
    const ask = level.mode === 'top' ? 'oqish.top' : 'oqish.yasa';
    let index = 0;
    let wrong = 0;
    /** Shu so'zda adashdimi (bo'g'inlar orasida `wrong` noldan boshlanadi) */
    let xato = false;
    let next = 0; // navbatdagi bo'g'in
    let locked = true;

    const back = iconButton('back', 'Orqaga');
    const repeat = iconButton('speaker', 'Yana eşitiş');
    const dots = h('div', { class: 'rd-dots', role: 'progressbar' });
    rounds.forEach(() => dots.append(h('span', { class: 'dot' })));
    const body = h('div', { class: 'rd-body' });
    const options = h('div', { class: `rd-options rd-options--${level.mode}` });
    const stage = h(
      'section',
      {
        class: 'screen rd',
        'data-testid': 'read-game',
        'data-level': levelNo,
        'data-mode': level.mode,
      },
      topBar(back, dots, repeat),
      body,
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
      void say(ask);
    });

    function show(r: ReadRound): void {
      confetti().clear();
      wrong = 0;
      xato = false;
      next = 0;
      stage.dataset.target = r.word.id;
      stage.dataset.parts = r.word.parts.join('-');
      [...dots.children].forEach((d, i) => {
        d.classList.toggle('is-done', i < index);
        d.classList.toggle('is-now', i === index);
      });
      if (level.mode === 'top') showPictures(r);
      else showTiles(r);
      preloadVoice([ask, r.word.voice]);
      locked = false;
      void say(ask);
    }

    async function solved(r: ReadRound, art: Element): Promise<void> {
      locked = true;
      if (!xato) addJavob(GAME_ID, level.mode, true);
      await celebrate(art, [r.word.voice]);
      if (scope.disposed) return;
      index++;
      if (index >= rounds.length) return done();
      await scope.sleep(350);
      if (!scope.disposed) show(rounds[index]!);
    }

    /** Xato: dalda; 2 xatodan keyin so'z aytiladi va `right()` pulsatsiya qiladi. */
    async function missed(
      btn: HTMLElement,
      art: Element,
      r: ReadRound,
      right: () => Element | null,
    ) {
      wrong++;
      if (!xato) addJavob(GAME_ID, level.mode, false);
      xato = true;
      btn.classList.add('is-busy');
      await encourage(art);
      btn.classList.remove('is-busy');
      if (scope.disposed || locked || wrong < HINT_AFTER) return;
      const el = right();
      if (el) anim.hint(el);
      await sayAll([r.word.voice]);
    }

    function showPictures(r: ReadRound): void {
      const text = h(
        'div',
        { class: 'rd-word', 'data-testid': 'read-word', 'aria-label': r.word.parts.join('') },
        ...r.word.parts.map((p, i) => h('span', { class: `rd-part ${tone(i)}` }, p)),
      );
      body.replaceChildren(text);
      anim.appear(text);
      options.replaceChildren(
        ...r.pictures.map((w, i) => {
          const art = h('span', { class: 'art moves' }, svg(WORD_ART[w.id]!));
          const btn = h(
            'button',
            {
              type: 'button',
              class: 'btn rd-picture',
              'data-word': w.id,
              'aria-label': w.parts.join(''),
            },
            art,
          );
          scope.on(btn, 'click', () => {
            if (locked || btn.classList.contains('is-busy')) return;
            if (w.id === r.word.id) {
              btn.classList.add('is-correct');
              for (const o of options.children) if (o !== btn) o.classList.add('is-dim');
              void solved(r, art);
            } else
              void missed(btn, art, r, () =>
                options.querySelector(`[data-word="${r.word.id}"] .art`),
              );
          });
          anim.appear(art, 150 + i * 100);
          return btn;
        }),
      );
    }

    function showTiles(r: ReadRound): void {
      const art = h('span', { class: 'art moves' }, svg(WORD_ART[r.word.id]!));
      const slots = r.word.parts.map(() => h('span', { class: 'rd-slot' }));
      body.replaceChildren(
        h('div', { class: 'rd-card' }, art),
        h('div', { class: 'rd-slots', 'data-testid': 'read-slots' }, ...slots),
      );
      slots[0]!.classList.add('is-next');
      anim.appear(art);
      options.dataset.count = String(r.tiles.length);
      options.replaceChildren(
        ...r.tiles.map((t, i) => {
          const face = h('span', { class: 'art rd-tile__text' }, t);
          const btn = h(
            'button',
            { type: 'button', class: 'btn rd-tile', 'data-part': t, 'aria-label': t },
            face,
          );
          scope.on(btn, 'click', () => {
            if (locked || btn.classList.contains('is-busy') || btn.classList.contains('is-used'))
              return;
            if (t !== r.word.parts[next])
              return void missed(btn, face, r, () =>
                options.querySelector(`[data-part="${r.word.parts[next]}"] .art`),
              );
            sfx.tap();
            wrong = 0;
            btn.classList.add('is-used');
            const slot = slots[next]!;
            slot.textContent = t;
            slot.className = `rd-slot is-full ${tone(next)}`;
            anim.pop(slot);
            next++;
            slots[next]?.classList.add('is-next');
            if (next === slots.length) void solved(r, art);
          });
          anim.appear(face, 150 + i * 90);
          return btn;
        }),
      );
    }

    await sayAll(['oqish.intro']);
    if (!scope.disposed) show(rounds[0]!);
  },
});
