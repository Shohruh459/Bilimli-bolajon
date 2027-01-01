/**
 * 6–7 yosh: "Soat". 1) millarga qarab "3:00" ni topish  2) aytilgan soatni ko'rsatayotgan siferblat
 * 3) yarim. Xato — urishmaydi: qaysi milga qarash kerakligi ko'rsatiladi, 2 xatodan keyin javob.
 */
import './clock.css';
import type { PhraseKey } from '../../content/phrases';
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
import { clockFace, digits } from './art';
import { CLOCK_LEVELS, GAME_ID, makeRounds, timeId, type ClockRound, type Time } from './logic';

const T3: Time = { h: 3, half: false };

export default createLevelGame({
  gameId: GAME_ID,
  title: 'Soat',
  levelsTestId: 'clock-levels',
  previews: [[clockFace(T3)], [digits(T3), clockFace(T3)], [clockFace({ h: 3, half: true })]],
  unlocked: 'soat.daraja-ochildi',
  async play({ root, scope, exit }, levelNo, done) {
    const level = CLOCK_LEVELS[levelNo - 1]!;
    const rounds = makeRounds(level, Math.random);
    const byClock = level.ask === 'clock';
    const askOf = (r: Time): PhraseKey =>
      byClock ? 'soat.necha' : (`soat.qaysi.n${r.h}` as PhraseKey);
    const doneOf = (r: Time) => `soat.${r.half ? 'yarim' : 'bu'}.n${r.h}` as PhraseKey;
    let index = 0;
    let wrong = 0;
    let locked = true;

    const back = iconButton('back', 'Orqaga');
    const repeat = iconButton('speaker', 'Yana eşitiş');
    const dots = h('div', { class: 'ck-dots', role: 'progressbar' });
    rounds.forEach(() => dots.append(h('span', { class: 'dot' })));
    const ask = h('div', { class: 'ck-ask' });
    const options = h('div', { class: 'ck-options' });
    const stage = h(
      'section',
      {
        class: 'screen ck',
        'data-testid': 'clock-game',
        'data-level': levelNo,
        'data-ask': level.ask,
      },
      topBar(back, dots, repeat),
      ask,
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
      void say(askOf(rounds[index]!));
    });

    function show(r: ClockRound): void {
      confetti().clear();
      wrong = 0;
      [...dots.children].forEach((d, i) => {
        d.classList.toggle('is-done', i < index);
        d.classList.toggle('is-now', i === index);
      });
      const card = h('div', { class: 'ck-card moves' }, svg(byClock ? clockFace(r) : digits(r)));
      ask.replaceChildren(card);
      anim.appear(card);
      options.replaceChildren(
        ...r.options.map((t, i) => {
          const face = h('span', { class: 'art moves' }, svg(byClock ? digits(t) : clockFace(t)));
          const btn = h(
            'button',
            {
              type: 'button',
              class: 'btn ck-option',
              'data-t': timeId(t),
              'aria-label': byClock ? timeId(t) : `Soat, ${i + 1}`,
            },
            face,
          );
          scope.on(btn, 'click', () => void choose(r, t, btn, face));
          anim.appear(face, 200 + i * 90);
          return btn;
        }),
      );
      preloadVoice([askOf(r), doneOf(r), 'soat.kalta', 'soat.pastda']);
      stage.dataset.target = r.id;
      locked = false;
      void say(askOf(r));
    }

    async function choose(
      r: ClockRound,
      t: Time,
      btn: HTMLElement,
      face: HTMLElement,
    ): Promise<void> {
      if (locked || btn.classList.contains('is-busy')) return;
      if (!wrong) addJavob(GAME_ID, r.half ? 'yarim' : 'butun', timeId(t) === r.id);
      if (timeId(t) === r.id) {
        locked = true;
        btn.classList.add('is-correct');
        for (const o of options.children) if (o !== btn) o.classList.add('is-dim');
        await celebrate(face, [doneOf(r)]);
        if (scope.disposed) return;
        index++;
        if (index >= rounds.length) return done();
        await scope.sleep(250);
        if (!scope.disposed) show(rounds[index]!);
        return;
      }
      wrong++;
      btn.classList.add('is-busy');
      await encourage(face);
      btn.classList.remove('is-busy');
      if (scope.disposed || locked) return;
      // Yarimda uzun mil pastga tushgan; butun soatda kalta milga qaraymiz.
      stage.querySelectorAll(r.half ? '.ck-minute' : '.ck-hour').forEach((m) => anim.hint(m));
      await say(r.half ? 'soat.pastda' : 'soat.kalta');
      if (wrong < HINT_AFTER || scope.disposed || locked) return;
      const correct = options.querySelector(`[data-t="${r.id}"] .art`);
      if (correct) anim.hint(correct);
      await sayAll(['hint.mana']);
    }

    await say('soat.intro');
    if (!scope.disposed) show(rounds[0]!);
  },
});
