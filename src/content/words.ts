import type { PhraseKey } from './phrases';

/** "Bo'g'inlab o'qish" so'zlari (6–7 yosh): faqat rasmi bor, bir ko'rishda taniladigan narsalar. */
export interface ReadWord {
  readonly id: string;
  /** Bo'g'inlar — imlo qoidasi bo'yicha */
  readonly parts: readonly string[];
  /** Aytilishi: "Ol. Ma. Olma!" */
  readonly voice: PhraseKey;
}

const word = (id: string, split: string): ReadWord => ({
  id,
  parts: split.split('-'),
  voice: `oqish.soz.${id}` as PhraseKey,
});

export const READ_WORDS: Readonly<Record<1 | 2 | 3, readonly ReadWord[]>> = {
  1: [
    word('olma', 'ol-ma'),
    word('banan', 'ba-nan'),
    word('baliq', 'ba-liq'),
    word('uzum', 'u-zum'),
    word('sabzi', 'sab-zi'),
    word('eshik', 'e-şik'),
    word('qovun', 'qo-vun'),
    word('sigir', 'si-gir'),
    word('tuxum', 'tu-xum'),
    word('kitob', 'ki-tob'),
  ],
  2: [
    word('ordak', 'ör-dak'),
    word('tarvuz', 'tar-vuz'),
    word('tovuq', 'to-vuq'),
    word('bulut', 'bu-lut'),
    word('yulduz', 'yul-duz'),
    word('koptok', 'kop-tok'),
    word('qarga', 'qar-ğa'),
  ],
  3: [
    word('apelsin', 'a-pel-sin'),
    word('qulupnay', 'qu-lup-nay'),
    word('deraza', 'de-ra-za'),
    word('baqlajon', 'baq-la-jon'),
    word('soyabon', 'so-ya-bon'),
    word('ayiqcha', 'a-yiq-ça'),
    word('qurbaqa', 'qur-ba-qa'),
    word('gildirak', 'ğil-di-rak'),
    word('muzqaymoq', 'muz-qay-moq'),
  ],
};

export const ALL_WORDS: readonly ReadWord[] = Object.values(READ_WORDS).flat();
