/** "Quramiz" — sof mantiq: shakllardan yig'iladigan rasmlar (viewBox 0 0 300 300). */
import type { PhraseKey } from '../../content/phrases';
import { SHAPE_EXCLUSIVE, SHAPE_IDS, type ShapeId } from '../../content/shapes';
import { shuffle, type Rng } from '../../engine/random';

export const MODE = 'qur';
export const STAR_KEY = 'shakllar.qur';
export const SEEN = 'shakllar.qur';

export interface Piece {
  readonly shape: ShapeId;
  readonly box: readonly [x: number, y: number, w: number, h: number];
  readonly color: string;
}

export interface Figure {
  readonly id: 'uycha' | 'mashina' | 'raketa';
  readonly done: PhraseKey;
  /** Qurish tartibi: pastdagi qatlam avval */
  readonly pieces: readonly Piece[];
}

const p = (shape: ShapeId, color: string, ...box: Piece['box']): Piece => ({ shape, color, box });

export const FIGURES: readonly Figure[] = [
  {
    id: 'uycha',
    done: 'qur.uycha',
    pieces: [
      p('kvadrat', '#FFD98A', 80, 130, 140, 140),
      p('uchburchak', '#E5533D', 58, 36, 184, 98),
      p('togri-tortburchak', '#1F6FB5', 130, 188, 42, 82),
      p('doira', '#7CC9E8', 132, 80, 36, 36),
      p('oval', '#8CC4EE', 206, 14, 84, 44),
    ],
  },
  {
    id: 'mashina',
    done: 'qur.mashina',
    pieces: [
      p('yarim-doira', '#7CC9E8', 72, 78, 156, 82),
      p('togri-tortburchak', '#E5533D', 26, 156, 248, 70),
      p('doira', '#2B3A63', 52, 194, 68, 68),
      p('doira', '#2B3A63', 180, 194, 68, 68),
      p('yulduz', '#FFD23F', 128, 166, 46, 44),
    ],
  },
  {
    id: 'raketa',
    done: 'qur.raketa',
    pieces: [
      p('togri-tortburchak', '#8FB3DC', 106, 92, 88, 124),
      p('uchburchak', '#E5533D', 106, 18, 88, 78),
      p('doira', '#1F6FB5', 128, 118, 44, 44),
      p('romb', '#FF9A2E', 124, 212, 52, 72),
      p('yulduz', '#FFD23F', 222, 34, 58, 56),
    ],
  },
];

/** Shaklning 64×64 dagi haqiqiy chegarasi (content/shapes.ts) */
export const BOUNDS: Readonly<Record<ShapeId, Piece['box']>> = {
  doira: [6, 6, 52, 52],
  kvadrat: [8, 8, 48, 48],
  uchburchak: [6, 7, 52, 48],
  yulduz: [5.6, 4, 52.6, 50.2],
  romb: [10, 3, 44, 58],
  'olti-burchak': [5, 8.6, 54, 46.8],
  'togri-tortburchak': [4, 17, 56, 30],
  oval: [4, 14, 56, 36],
  'yarim-doira': [4, 18, 56, 28],
};

const clash = (a: ShapeId, b: ShapeId) =>
  SHAPE_EXCLUSIVE.some(
    (x) => (x as readonly ShapeId[]).includes(a) && (x as readonly ShapeId[]).includes(b),
  ) ||
  // Doira va oval yonma-yon — bola "dumaloq" deb ikkalasini ham to'g'ri hisoblaydi.
  (['doira', 'oval'].includes(a) && ['doira', 'oval'].includes(b));

export function optionsFor(target: ShapeId, rng: Rng): ShapeId[] {
  const pool = shuffle(SHAPE_IDS, rng).filter((s) => s !== target && !clash(s, target));
  return shuffle([target, ...pool.slice(0, 2)], rng);
}
