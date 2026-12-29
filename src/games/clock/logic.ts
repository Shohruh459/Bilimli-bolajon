/**
 * "Soat" — sof mantiq. 1) butun soat: siferblat → "3:00"  2) "3:00" → siferblat  3) yarim: "3:30".
 */
import { shuffle, type Rng } from '../../engine/random';

export const GAME_ID = 'soat';

export interface Time {
  /** 1..12 */
  readonly h: number;
  readonly half: boolean;
}

export interface ClockRound extends Time {
  readonly id: string;
  readonly options: readonly Time[];
}

export interface ClockLevel {
  readonly level: 1 | 2 | 3;
  /** Savolda siferblat (javoblar — raqamli) yoki aksincha */
  readonly ask: 'clock' | 'digits';
  readonly half: boolean;
  readonly options: 3 | 4;
  readonly rounds: number;
}

export const CLOCK_LEVELS: readonly ClockLevel[] = [
  { level: 1, ask: 'clock', half: false, options: 3, rounds: 6 },
  { level: 2, ask: 'digits', half: false, options: 4, rounds: 6 },
  { level: 3, ask: 'clock', half: true, options: 3, rounds: 6 },
];

export const timeId = (t: Time): string => `${t.h}:${t.half ? '30' : '00'}`;

/** 12 dan keyin yana 1 keladi */
export const wrapHour = (h: number): number => ((h + 11) % 12) + 1;

/** Millar burçagi, gradus (12 — tepada). Yarimda kalta mil ikki son orasida turadi. */
export const angles = ({ h, half }: Time): { hour: number; minute: number } => ({
  hour: (h % 12) * 30 + (half ? 15 : 0),
  minute: half ? 180 : 0,
});

function makeOptions(t: Time, level: ClockLevel, rng: Rng): Time[] {
  const at = (d: number, half = t.half): Time => ({ h: wrapHour(t.h + d), half });
  // Yarimda bolalar ko'p adashadigan javoblar: keyingi soat va "yarim"siz shu soat.
  const wrong = level.half ? [at(1), at(0, false)] : shuffle([at(-1), at(1), at(3), at(6)], rng);
  return shuffle([t, ...wrong.slice(0, level.options - 1)], rng);
}

export function makeRounds(level: ClockLevel, rng: Rng): ClockRound[] {
  const hours = shuffle(
    Array.from({ length: 12 }, (_, i) => i + 1),
    rng,
  );
  return hours.slice(0, level.rounds).map((h) => {
    const t: Time = { h, half: level.half };
    return { ...t, id: timeId(t), options: makeOptions(t, level, rng) };
  });
}
