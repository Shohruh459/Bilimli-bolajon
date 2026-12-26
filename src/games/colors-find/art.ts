/**
 * Predmetlar — oldindan chizilgan 3D rasmlar (`tools/rasm3d/narsalar.py`, 360×360 WebP).
 * Ranglar, Sanash va Katta-kichik ishlatadi; o'yin chunk'ida turadi, bosh sahifani og'irlashtirmaydi.
 * Rang o'rgatiladi: har rasmning asosiy rangi content/colors.ts dagi toifasiga mosligi
 * `tools/rasm3d/rang.py` bilan tekshiriladi. Oq predmetlarda ko'kish hoshiya — oq kartada ko'rinadi.
 */
import { kvadrat, nomla, oldindan } from '../../ui/rasm';
import { ANIMAL_ART } from '../animals/art';

const RASM = nomla(
  import.meta.glob<string>('../../assets/rasm/narsa/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);
oldindan(Object.values(RASM));
const art = (id: string): string => kvadrat(RASM[id] ?? '');

export const ITEM_ART = {
  olma: art('olma'),
  qulupnay: art('qulupnay'),
  quyosh: art('quyosh'),
  banan: art('banan'),
  baliq: art('baliq'),
  shar: art('shar'),
  barg: art('barg'),
  qurbaqa: ANIMAL_ART.qurbaqa,
  apelsin: art('apelsin'),
  sabzi: art('sabzi'),
  uzum: art('uzum'),
  baqlajon: art('baqlajon'),
  gul: art('gul'),
  muzqaymoq: art('muzqaymoq'),
  ayiqcha: art('ayiqcha'),
  qoziqorin: art('qoziqorin'),
  qorodam: art('qorodam'),
  bulut: art('bulut'),
  qarga: art('qarga'),
  mushuk: art('qoramushuk'),
} as const;

export type ItemArtId = keyof typeof ITEM_ART;

/** Rang o'yinida yo'q, boshqa o'yinlar ishlatadigan predmetlar. */
export const EXTRA_ART = {
  koptok: art('koptok'),
  yulduz: art('yulduz'),
} as const;
