import { AGES } from '../../content/ages';
import { PHRASES, type PhraseKey } from '../../content/phrases';
import { APP_VERSION } from '../../content/ui';
import { getAudioState } from '../../engine/audio';
import { sfx } from '../../engine/sfx';
import { getAge, getSettings, resetProgress, updateSettings } from '../../engine/storage';
import { hasRecording, voiceSourceFor } from '../../engine/voice';
import { iconButton } from '../../ui/button';
import { h, svg } from '../../ui/dom';
import { ICONS } from '../../ui/icons';
import { gate } from '../../ui/parent-gate';
import { topBar } from '../../ui/topbar';
import type { ScreenCtx } from '../screen';
import { YORDAM_KARTA } from '../../content/yordam';
import { natijalar } from './natijalar';
import { videolar, yordam } from './ota-ona';

/** OmniVoice audio tokenizer (Higgs Audio 2 / Meta Llama 3) litsenziyasi, 1.b.i — matn o'zgartirilmaydi. */
const TOKENIZER_NOTICE =
  'Built with Higgs Materials licensed from Boson AI USA, Inc., Copyright Boson AI USA, Inc., All Rights Reserved and Meta Llama 3 licensed under the Meta Llama 3 Community License, Copyright Meta Platforms, Inc., All Right Reserved';

/** Ota-ona sozlamalari (faqat darvoza orqali). */
export async function settingsScreen({ root, scope, app }: ScreenCtx): Promise<void> {
  if (!gate.valid()) return app.go({ name: 'home' });
  // TTS manifesti (226+ ibora matni) bosh bundle'ga kirmasin — faqat shu ekranda, alohida chunk.
  const { files: ttsFiles } = await import('../../assets/audio/uz/tts.json');
  if (scope.disposed) return;

  const back = iconButton('back', 'Orqaga');
  scope.on(back, 'click', () => {
    gate.reset();
    app.go({ name: 'home' });
  });

  // Ovoz on/off
  const soundBtn = h('button', {
    type: 'button',
    class: 'btn setting',
    'data-testid': 'sound-toggle',
  });
  const renderSound = () => {
    const on = getSettings().sound;
    soundBtn.replaceChildren(
      svg(on ? ICONS.soundOn : ICONS.soundOff),
      h('span', null, on ? 'Ovoz: yoqilgan' : 'Ovoz: öçirilgan'),
    );
    soundBtn.setAttribute('aria-pressed', String(on));
  };
  renderSound();
  scope.on(soundBtn, 'click', () => {
    updateSettings({ sound: !getSettings().sound });
    renderSound();
    sfx.tap();
  });

  // Bola yoshi — bog' shunga qarab o'zgaradi
  const ageRow = h('div', {
    class: 'setting-ages',
    role: 'group',
    'aria-label': 'Farzandingiz yoşi',
  });
  const ageBtns = AGES.map((a) => {
    const b = h(
      'button',
      { type: 'button', class: 'btn setting-age', 'data-testid': `set-age-${a.id}` },
      `${a.title} ${a.subtitle}`,
    );
    scope.on(b, 'click', () => {
      updateSettings({ age: a.id });
      renderAge();
      sfx.tap();
    });
    ageRow.append(b);
    return [a.id, b] as const;
  });
  const results = h('div');
  const renderAge = () => {
    const age = getAge();
    results.replaceChildren(...(age ? [natijalar(age)] : []));
    for (const [id, b] of ageBtns) b.setAttribute('aria-pressed', String(id === age));
  };
  renderAge();

  // Progressni tozalash — ikki bosqichli tasdiq
  const resetBtn = h(
    'button',
    { type: 'button', class: 'btn setting setting--danger' },
    'Yulduz va niholni tozalaş',
  );
  let armed = false;
  scope.on(resetBtn, 'click', () => {
    if (!armed) {
      armed = true;
      resetBtn.textContent = 'Işonçingiz komilmi? Yana bosing';
      scope.later(4000, () => {
        armed = false;
        resetBtn.textContent = 'Yulduz va niholni tozalaş';
      });
      return;
    }
    resetProgress();
    renderAge();
    armed = false;
    resetBtn.textContent = 'Tozalandi ✓';
  });

  const keys = Object.keys(PHRASES) as PhraseKey[];
  // Manifestdagi fayllar — vaqtinchalik sun'iy ovoz; qolgan fayllar qo'lda yozilgan.
  const synthetic = keys.filter((k) => hasRecording(k) && k in ttsFiles).length;
  const recorded = keys.filter(hasRecording).length - synthetic;
  const tts = keys.some((k) => voiceSourceFor(k) === 'tts');

  root.append(
    h(
      'section',
      { class: 'screen settings', 'data-testid': 'settings' },
      topBar(back, h('h1', { class: 'screen-title is-long' }, 'Ota-ona uçun'), null),
      h(
        'div',
        // Ota-ona ekrani uzun bo'lishi mumkin — bola himoyasi faqat shu yerda scroll'ga ruxsat beradi.
        { class: 'settings__list', 'data-scroll': '' },
        results,
        videolar(scope),
        ageRow,
        soundBtn,
        resetBtn,
        YORDAM_KARTA && yordam(scope, YORDAM_KARTA),
        h(
          'dl',
          { class: 'settings__info' },
          h('dt', null, 'Ovoz yozuvlari'),
          h('dd', null, `${recorded} / ${keys.length}`),
          h('dt', null, 'Sunʼiy ovoz'),
          h(
            'dd',
            { 'data-testid': 'synthetic-count' },
            synthetic ? `${synthetic} ta (vaqtinchalik)` : 'yöq',
          ),
          h('dt', null, 'Qurilma ovozi (uz)'),
          h('dd', null, tts ? 'bor' : 'yöq (yozuv bölmasa — jim)'),
          h('dt', null, 'Audio'),
          h('dd', null, getAudioState()),
          h('dt', null, 'Diniy bölim'),
          h('dd', null, 'tekşirilgan matnlar bilan tayyorlanmoqda'),
          h('dt', null, 'Versiya'),
          h('dd', null, APP_VERSION),
        ),
        // Sun'iy ovoz oshkor qilinadi (bola/ota-ona haqiqiy odam deb o'ylamasin) + model muallifi (CC BY-NC).
        synthetic
          ? h(
              'p',
              { class: 'settings__credit', 'data-testid': 'synthetic-credit' },
              'Ovozlar sunʼiy (kompyuter ovozi), vaqtinçalik. Model: OmniVoice ' +
                '(Han Zhu va hammualliflar, k2-fsa), CC BY-NC.',
              h('br'),
              // Audio tokenizer litsenziyasi talab qilgan yozuv — aynan shunday (asl imlosi bilan).
              h('small', { 'data-testid': 'tokenizer-notice' }, TOKENIZER_NOTICE),
            )
          : null,
        h(
          'p',
          { class: 'settings__promise' },
          'Reklama yöq · Xarid yöq · Internet kerak emas · Maʼlumot yiğilmaydi',
        ),
      ),
    ),
  );
}
