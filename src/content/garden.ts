import type { AgeId } from './ages';

/** Bog'dagi joy: 360×640 sahnadagi to'rtburchak (tugma ≥ 104 — kichik ekranda ham ≥ 90 px). */
export interface Place {
  readonly game: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  /** Laylakcha shu joyni ko'rsatganda qayerda turadi (chap yuqori burchak, 66×81) */
  readonly guide: readonly [x: number, y: number];
}

const place = (
  game: string,
  [x, y, w, h]: readonly [number, number, number, number],
  guide: readonly [number, number],
): Place => ({ game, x, y, w, h, guide });

/** Slotlar yo'l bo'ylab: o'ng tepa, chap, o'ng, chap past, o'ng past. */
const S1 = [
  [212, 116, 136, 128],
  [142, 150],
] as const;
const S2 = [
  [6, 194, 130, 120],
  [140, 238],
] as const;
const S3 = [
  [222, 268, 134, 148],
  [156, 340],
] as const;
const S4 = [
  [4, 346, 154, 124],
  [166, 410],
] as const;
const S5 = [
  [212, 492, 142, 128],
  [142, 530],
] as const;

export const GARDEN: Readonly<Record<AgeId, readonly Place[]>> = {
  '3-4': [
    place('ranglar', ...S2),
    place('shakllar', ...S1),
    place('hayvonlar', ...S4),
    place('katta-kichik', ...S5),
    place('sanash', ...S3),
  ],
  '5': [
    place('harflar', ...S1),
    place('raqamlar', ...S3),
    place('juftini-top', ...S4),
    place('ketma-ketlik', ...S2),
    place('chiziqlar', ...S5),
  ],
  '6-7': [
    place('husnixat', [204, 114, 148, 136], [140, 146]),
    place('oqish', [194, 268, 142, 148], [128, 320]),
    place('qoshish-ayirish', [18, 350, 156, 128], [178, 424]),
    place('mantiq', [20, 206, 128, 128], [142, 224]),
    place('soat', [216, 474, 136, 148], [146, 530]),
  ],
};
