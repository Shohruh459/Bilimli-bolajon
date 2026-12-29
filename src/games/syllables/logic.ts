/**
 * "Bo'g'inlab o'qish" — sof mantiq.
 *  1-daraja: yozilgan so'zni o'qib, rasmini topadi.
 *  2–3-daraja: rasmga qarab bo'g'inlardan so'z yasaydi (bitta ortiqcha bo'g'in bor).
 */
import { ALL_WORDS, READ_WORDS, type ReadWord } from '../../content/words';
import { shuffle, type Rng } from '../../engine/random';

export const GAME_ID = 'oqish';
export const ROUNDS = 6;
export const PICTURES = 3;

export type ReadMode = 'top' | 'yasa';
export interface ReadLevel {
  readonly level: 1 | 2 | 3;
  readonly mode: ReadMode;
}
export const READ_LEVELS: readonly ReadLevel[] = [
  { level: 1, mode: 'top' },
  { level: 2, mode: 'yasa' },
  { level: 3, mode: 'yasa' },
];

export interface ReadRound {
  readonly word: ReadWord;
  /** 1-daraja: rasmlar (biri — javob) */
  readonly pictures: readonly ReadWord[];
  /** 2–3-daraja: bo'g'inlar (biri ortiqcha) */
  readonly tiles: readonly string[];
}

/** 2-darajada yangi so'zlar ko'proq, ikkitasi — 1-darajada o'qilgan tanish so'z. */
export function pickWords(level: ReadLevel['level'], rng: Rng): ReadWord[] {
  const fresh = shuffle(READ_WORDS[level], rng);
  if (level !== 2) return fresh.slice(0, ROUNDS);
  return shuffle([...fresh.slice(0, ROUNDS - 2), ...shuffle(READ_WORDS[1], rng).slice(0, 2)], rng);
}

/**
 * Chalg'ituvchi rasmlar: biri iloji bo'lsa maqsad bilan bir xil harfdan boshlanadi —
 * bola birinchi harfga qarab taxmin qilmay, so'zni oxirigacha o'qisin.
 */
export function pickPictures(target: ReadWord, pool: readonly ReadWord[], rng: Rng): ReadWord[] {
  const rest = shuffle(
    pool.filter((w) => w.id !== target.id),
    rng,
  );
  const first = (w: ReadWord) => w.parts[0]![0];
  const near = rest.find((w) => first(w) === first(target));
  const others = rest.filter((w) => w !== near);
  return shuffle([target, ...(near ? [near] : []), ...others].slice(0, PICTURES), rng);
}

/** Ortiqcha bo'g'in: so'zda yo'q va u bilan boshqa so'z (ba-liq → ba-nan) chiqmaydi. */
export function extraTiles(word: ReadWord): string[] {
  const all = [...new Set(ALL_WORDS.flatMap((w) => w.parts))];
  return all.filter(
    (t) =>
      !word.parts.includes(t) &&
      !ALL_WORDS.some((w) =>
        w.parts.some(
          (p, i) => p === t && w.parts.slice(0, i).every((q) => word.parts.includes(q)) && i > 0,
        ),
      ) &&
      // Uzunligi yaqin bo'lsin — javob ko'rinishidan bilinib qolmasin.
      word.parts.some((p) => Math.abs(p.length - t.length) <= 1),
  );
}

export function makeRounds({ level, mode }: ReadLevel, rng: Rng): ReadRound[] {
  return pickWords(level, rng).map((word) => ({
    word,
    pictures: mode === 'top' ? pickPictures(word, READ_WORDS[level], rng) : [],
    tiles: mode === 'yasa' ? shuffle([...word.parts, shuffle(extraTiles(word), rng)[0]!], rng) : [],
  }));
}
