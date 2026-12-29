/** "O'rik terish" — sof mantiq: nechta terish kerak va daraxtda nechta xom (yashil) o'rik bor. */
import { shuffle, type Rng } from '../../engine/random';

export const MODE = 'orik';
export const STAR_KEY = 'sanash.orik';
export const FRUITS = 6;

export interface PickRound {
  readonly target: number;
  /** Har shoxdagi o'rik pishganmi (FRUITS ta) */
  readonly ripe: readonly boolean[];
}

/** Osondan qiyinga: avval hammasi pishgan, keyin xomlari ham bor. */
const PLAN = [
  { target: 2, raw: 0 },
  { target: 3, raw: 0 },
  { target: 1, raw: 2 },
  { target: 4, raw: 2 },
  { target: 5, raw: 1 },
] as const;

export function makeRounds(rng: Rng): PickRound[] {
  return PLAN.map(({ target, raw }) => ({
    target,
    ripe: shuffle(
      Array.from({ length: FRUITS }, (_, i) => i >= raw),
      rng,
    ),
  }));
}
