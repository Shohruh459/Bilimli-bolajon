/** "Gul ekish" — sof mantiq: qaysi rangdagi gul va qaysi variantlar. */
import type { ColorId } from '../../content/colors';
import { shuffle, type Rng } from '../../engine/random';

export const MODE = 'gul';
export const STAR_KEY = 'ranglar.gul';
export const SEEN = 'ranglar.gul';
export const ROUNDS = 6;

/** Lola ranglari: avval bola 1-darajada tanigan asosiy ranglar */
export const EASY: readonly ColorId[] = ['qizil', 'sariq', 'kok'];
export const FLOWERS: readonly ColorId[] = [...EASY, 'toq-sariq', 'binafsha', 'pushti', 'oq'];
/** Yonma-yon chiqsa adashtiradigan ranglar */
const NEAR: readonly (readonly [ColorId, ColorId])[] = [
  ['toq-sariq', 'sariq'],
  ['toq-sariq', 'qizil'],
  ['pushti', 'qizil'],
  ['pushti', 'binafsha'],
];
export const clash = (a: ColorId, b: ColorId): boolean =>
  NEAR.some(([x, y]) => (a === x && b === y) || (a === y && b === x));

export interface PlantRound {
  readonly target: ColorId;
  readonly options: readonly ColorId[];
}

export function makeRounds(rng: Rng): PlantRound[] {
  const rest = FLOWERS.filter((c) => !EASY.includes(c));
  return [...shuffle(EASY, rng), ...shuffle(rest, rng)].slice(0, ROUNDS).map((target, i) => {
    const pool = shuffle(i < EASY.length ? EASY : FLOWERS, rng).filter(
      (c) => c !== target && !clash(c, target),
    );
    return { target, options: shuffle([target, ...pool.slice(0, 2)], rng) };
  });
}
