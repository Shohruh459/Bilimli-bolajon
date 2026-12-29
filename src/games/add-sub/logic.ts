/**
 * "Qo'shish — ayirish" — sof mantiq. Misollar 10 ichida; javob hech qachon 0 emas (bola qolganini sanaydi).
 * Raundlar osondan qiyinga: avval kichik sonlar.
 */
import { shuffle, type Rng } from '../../engine/random';

export const GAME_ID = 'qoshish-ayirish';

export type Op = '+' | '-';

export interface Sum {
  readonly op: Op;
  readonly a: number;
  readonly b: number;
  readonly answer: number;
}

export interface SumRound extends Sum {
  readonly id: string;
  readonly options: readonly number[];
}

export interface SumLevel {
  readonly level: 1 | 2 | 3;
  readonly op: Op;
  /** Eng katta son (qo'shishda — yig'indi, ayirishda — kamayuvchi) */
  readonly max: 5 | 10;
  /** Eng kichik shunday son: 2-darajada faqat yangi (5 dan katta) yig'indilar */
  readonly min: number;
  readonly rounds: number;
}

/** 1) qo'shish, 5 gacha  2) qo'shish, 10 gacha  3) ayirish, 10 gacha */
export const SUM_LEVELS: readonly SumLevel[] = [
  { level: 1, op: '+', min: 2, max: 5, rounds: 6 },
  { level: 2, op: '+', min: 6, max: 10, rounds: 6 },
  { level: 3, op: '-', min: 3, max: 10, rounds: 6 },
];

export const OPTIONS = 3;

/** Darajadagi barcha misollar. Katta son `min..max` ichida, ikkinchi son 1 dan kam emas. */
export function levelSums({ op, min, max }: SumLevel): Sum[] {
  const out: Sum[] = [];
  for (let whole = min; whole <= max; whole++)
    for (let part = 1; part < whole; part++)
      out.push(
        op === '+'
          ? { op, a: whole - part, b: part, answer: whole }
          : { op, a: whole, b: part, answer: whole - part },
      );
  return out;
}

/** Javob + unga eng yaqin sonlar (taxmin emas, sanash kerak bo'lsin). */
export function makeOptions(answer: number, max: number, rng: Rng): number[] {
  const near = shuffle([-2, -1, 1, 2], rng)
    .sort((x, y) => Math.abs(x) - Math.abs(y))
    .map((d) => answer + d)
    .filter((n) => n >= 1 && n <= max);
  return shuffle([answer, ...near.slice(0, OPTIONS - 1)], rng);
}

export function makeRounds(level: SumLevel, rng: Rng): SumRound[] {
  const all = shuffle(levelSums(level), rng);
  const big = (s: Sum) => Math.max(s.a, s.answer);
  const picked: Sum[] = [];
  // Har safar javobi va katta soni oldingilarinikidan farq qiladigan misol afzal.
  while (picked.length < level.rounds) {
    const rest = all.filter((s) => !picked.includes(s));
    const cost = (s: Sum) =>
      picked.filter((p) => p.answer === s.answer).length * 2 +
      picked.filter((p) => big(p) === big(s)).length;
    picked.push(rest.reduce((x, y) => (cost(y) < cost(x) ? y : x)));
  }
  // Osondan qiyinga; ketma-ket ikki raundda bir xil javob bo'lmasin (bola oldingisini takrorlamasin).
  const order: Sum[] = [];
  const again: Sum[] = [];
  for (const s of picked.sort((x, y) => big(x) - big(y)))
    (order.at(-1)?.answer === s.answer ? again : order).push(s);
  for (const s of again) {
    const at = [...order, null].findIndex(
      (next, i) => next?.answer !== s.answer && order[i - 1]?.answer !== s.answer,
    );
    order.splice(at, 0, s);
  }
  return order.map((s) => ({
    ...s,
    id: `${s.a}${s.op}${s.b}`,
    options: makeOptions(s.answer, level.max, rng),
  }));
}
