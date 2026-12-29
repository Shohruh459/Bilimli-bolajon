import { AGES } from '../../content/ages';
import { PHRASES, type PhraseKey } from '../../content/phrases';
import { APP_VERSION } from '../../content/ui';
import { getAudioState } from '../../engine/audio';
import { ALL_FLAG, canSave, saveVoices } from '../../engine/offline';
import { FRESH, REST_OPTIONS } from '../../engine/rest';
import { sfx } from '../../engine/sfx';
import {
  getAge,
  getSettings,
  resetProgress,
  setFlag,
  setRest,
  updateSettings,
} from '../../engine/storage';
import { hasRecording, voiceSourceFor } from '../../engine/voice';
import { iconButton } from '../../ui/button';
import { h, svg } from '../../ui/dom';
import { ICONS } from '../../ui/icons';
import { gate } from '../../ui/parent-gate';
import { topBar } from '../../ui/topbar';
import type { ScreenCtx } from '../screen';
import { natijalar } from './natijalar';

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

  // Dam olish eslatmasi
  const restRow = h('div', {
    class: 'setting-ages',
    role: 'group',
    'aria-label': 'Dam oliş eslatmasi',
  });
  const restBtns = REST_OPTIONS.map((min) => {
    const b = h(
      'button',
      { type: 'button', class: 'btn setting-age', 'data-testid': `rest-${min}` },
      min ? `${min} daqiqa` : 'Yöq',
    );
    scope.on(b, 'click', () => {
      updateSettings({ rest: min });
      setRest({ ...FRESH, at: Date.now() });
      renderRest();
      sfx.tap();
    });
    restRow.append(b);
    return [min, b] as const;
  });
  const renderRest = () => {
    const now = getSettings().rest ?? 0;
    for (const [min, b] of restBtns) b.setAttribute('aria-pressed', String(min === now));
  };
  renderRest();

  // Hamma yosh ovozlarini oldindan saqlash (safarga, aka-uka-opa-singil uchun)
  const saveText = h('span', null, 'Hamma yoşni internetsiz saqlaş');
  const saveBtn = h(
    'button',
    { type: 'button', class: 'btn setting', 'data-testid': 'save-all' },
    svg(ICONS.soundOn),
    saveText,
  );
  scope.on(saveBtn, 'click', () => {
    sfx.tap();
    setFlag(ALL_FLAG);
    void saveVoices(
      AGES.map((a) => a.id),
      (done, total) => (saveText.textContent = `Saqlanmoqda: ${done} / ${total}`),
    ).then((ok) => {
      saveText.textContent = ok ? 'Hammasi saqlandi ✓' : 'Internet uzildi. Yana bosing';
    });
  });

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
        ageRow,
        h('h2', { class: 'settings__h' }, 'Dam oliş eslatmasi'),
        restRow,
        h(
          'p',
          { class: 'settings__hint' },
          'Vaqt tugasa, laylakça dam olişni aytadi. Öyin yarmida uzilmaydi; siz 3 soniya bosib davom ettira olasiz.',
        ),
        soundBtn,
        canSave() ? saveBtn : null,
        resetBtn,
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
