/** Ota-ona ekranidagi bola holati matnlari: mavzu nomlari va uyda birga qilinadigan mashqlar. */
import { LEARN_ANIMALS } from '../../content/animals';
import { LEARN_COLORS } from '../../content/colors';
import { LEARN_COUNTS } from '../../content/counting';
import { LETTER_BY_ID } from '../../content/letters';
import { NUMBERS } from '../../content/numbers';
import { LEARN_SHAPES } from '../../content/shapes';
import { LEARN_SIZES } from '../../content/sizes';

/** To'g'ri yoki noto'g'ri javobi yo'q o'yinlar: yozish, chizish, xotira */
export const MASHQ: ReadonlySet<string> = new Set(['juftini-top', 'chiziqlar', 'husnixat']);

const nomlar = (r: Readonly<Record<string, { readonly name: string }>>) =>
  Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.name]));

/** O'yin id → mavzu id → ota-onaga ko'rinadigan nom */
export const MAVZU: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  ranglar: nomlar(LEARN_COLORS),
  shakllar: nomlar(LEARN_SHAPES),
  hayvonlar: nomlar(LEARN_ANIMALS),
  'katta-kichik': nomlar(LEARN_SIZES),
  sanash: nomlar(LEARN_COUNTS),
  harflar: Object.fromEntries(Object.values(LETTER_BY_ID).map((l) => [l.id, l.upper])),
  raqamlar: Object.fromEntries(NUMBERS.map((n) => [n.id, String(n.n)])),
  'ketma-ketlik': {
    AB: 'navbatma-navbat qator',
    AAB: 'ikkitasi bir xil qator',
    ABB: 'ikkitasi bir xil qator',
    ABC: 'uç xil qator',
  },
  oqish: { top: 'sözni öqib topiş', yasa: 'böğindan söz yasaş' },
  'qoshish-ayirish': { qosh5: '5 gaça qöşiş', qosh10: '10 gaça qöşiş', ayir10: 'ayiriş' },
  soat: { butun: 'butun soat', yarim: 'yarim soat' },
  mantiq: { tur1: 'ortiqçasini topiş', tur2: 'böş katak', tur3: 'oğzaki topişmoq' },
};

export const mavzuNomi = (oyin: string, mavzu: string): string => MAVZU[oyin]?.[mavzu] ?? mavzu;

/** Uyda, telefonsiz qilinadigan bitta kichik mashq */
export const UYDA: Readonly<Record<string, string>> = {
  ranglar: 'Kiyinayotganda «Köylaging qaysi rangda?» deb sörang.',
  shakllar: 'Uydan doira va kvadrat narsalarni birga qidiring.',
  hayvonlar: 'Hayvon ovozini çiqaring, bola nomini topsin.',
  'katta-kichik': 'Ikkita qoşiqni yonma-yon qöyib, kattasini körsatsin.',
  sanash: 'Dasturxonga non qöyayotganda birga sanang.',
  harflar: 'Kitob yoki yozuvdan şu harflarni birga toping.',
  raqamlar: 'Uy va maşina raqamlarini köçada birga öqing.',
  'ketma-ketlik': 'Qoşiq, piyola, qoşiq, piyola tering. Keyin nima kelişini sörang.',
  oqish: 'Kunda ikkita qisqa sözni böğinlab birga öqing.',
  'qoshish-ayirish': 'Olma yoki yonğoq bilan birga sanab qöşing va ayiring.',
  soat: 'Kunda bir neça marta devor soatini birga öqing.',
  mantiq: 'Törtta narsa qöying, qaysi biri ortiqçaligini sörang.',
};
