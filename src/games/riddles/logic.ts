/**
 * "Topishmoqlar" — sof mantiq.
 *  1) qaysi biri ortiqcha (3 ta bir turdan + 1 ta boshqa)  2) bo'sh katak (shakl × rang jadvali)
 *  3) og'zaki topishmoq (javob — uchta rasmdan biri)
 */
import type { PhraseKey } from '../../content/phrases';
import type { ShapeId } from '../../content/shapes';
import { shuffle, type Rng } from '../../engine/random';

export const GAME_ID = 'mantiq';
export const ROUNDS = 5;

/** Bola aniq ajratadigan turlar. Kalit — rasm nomi (art.ts). */
export const KINDS = {
  meva: ['olma', 'banan', 'apelsin', 'uzum', 'qulupnay'],
  hayvon: ['mushuk', 'it', 'sigir', 'qoy', 'ot', 'echki'],
  oyinchoq: ['koptok', 'ayiqcha', 'shar', 'varrak'],
  osmon: ['quyosh', 'bulut', 'yulduz', 'kamalak'],
} as const;
export type Kind = keyof typeof KINDS;
export type PicId = (typeof KINDS)[Kind][number] | RiddleId;

/** Shar va varrak osmonda uchadi — bu ikki tur birga chiqmaydi (javob ikkilanmasin). */
const CLASH: readonly (readonly [Kind, Kind])[] = [['oyinchoq', 'osmon']];

export interface OddRound {
  readonly items: readonly PicId[];
  readonly answer: PicId;
}

export function oddRounds(rng: Rng): OddRound[] {
  const kinds = Object.keys(KINDS) as Kind[];
  const pairs = shuffle(
    kinds.flatMap((a) =>
      kinds
        .filter((b) => b !== a && !CLASH.some((c) => c.includes(a) && c.includes(b)))
        .map((b) => [a, b] as const),
    ),
    rng,
  );
  return pairs.slice(0, ROUNDS).map(([a, b]) => {
    const same = shuffle<PicId>(KINDS[a], rng).slice(0, 3);
    const answer = shuffle<PicId>(KINDS[b], rng)[0]!;
    return { items: shuffle([...same, answer], rng), answer };
  });
}

export type Tone = 'qizil' | 'kok' | 'sariq';
export interface Cell {
  readonly shape: ShapeId;
  readonly tone: Tone;
}
export interface GridRound {
  /** 2×2: [tepa chap, tepa o'ng, past chap]; past o'ng — savol */
  readonly cells: readonly [Cell, Cell, Cell];
  readonly answer: Cell;
  readonly options: readonly Cell[];
}
const GRID_SHAPES: readonly ShapeId[] = ['doira', 'kvadrat', 'uchburchak', 'yulduz'];
const TONES: readonly Tone[] = ['qizil', 'kok', 'sariq'];
export const cellId = (c: Cell): string => `${c.shape}-${c.tone}`;

/** Ustunlar — shakl, qatorlar — rang. */
export function gridRounds(rng: Rng): GridRound[] {
  const seen = new Set<string>();
  const out: GridRound[] = [];
  while (out.length < ROUNDS) {
    const [s1, s2] = shuffle(GRID_SHAPES, rng) as [ShapeId, ShapeId];
    const [t1, t2] = shuffle(TONES, rng) as [Tone, Tone];
    const answer: Cell = { shape: s2, tone: t2 };
    if (seen.has(cellId(answer))) continue;
    seen.add(cellId(answer));
    const cells = [
      { shape: s1, tone: t1 },
      { shape: s2, tone: t1 },
      { shape: s1, tone: t2 },
    ] as const;
    out.push({ cells, answer, options: shuffle([answer, cells[1], cells[2]], rng) });
  }
  return out;
}

export const RIDDLES = [
  'olma',
  'banan',
  'sabzi',
  'baliq',
  'asalari',
  'sigir',
  'xoroz',
  'soyabon',
  'soat',
  'kitob',
  'kamalak',
] as const;
export type RiddleId = (typeof RIDDLES)[number];

export const riddleAsk = (id: RiddleId) => `mantiq.savol.${id}` as PhraseKey;
/** Hayvonlarning "Bu — sigir!" iborasi allaqachon bor */
export const riddleAnswer = (id: RiddleId): PhraseKey =>
  id === 'sigir' || id === 'xoroz' || id === 'asalari'
    ? `hayvon.${id}.nom`
    : (`mantiq.javob.${id}` as PhraseKey);

export interface RiddleRound {
  readonly answer: RiddleId;
  readonly options: readonly RiddleId[];
}

export function riddleRounds(rng: Rng): RiddleRound[] {
  const order = shuffle(RIDDLES, rng);
  return order.slice(0, ROUNDS).map((answer) => ({
    answer,
    options: shuffle(
      [
        answer,
        ...shuffle(
          RIDDLES.filter((r) => r !== answer),
          rng,
        ).slice(0, 2),
      ],
      rng,
    ),
  }));
}
