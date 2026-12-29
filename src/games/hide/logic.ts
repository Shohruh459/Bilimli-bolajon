/** "Bekinmachoq" — sof mantiq: hovlida kimlar bekingan va kimni qidiramiz. */
import { ANIMAL_EXCLUSIVE, ANIMAL_IDS, type AnimalId } from '../../content/animals';
import { shuffle, type Rng } from '../../engine/random';

export const MODE = 'bekin';
export const STAR_KEY = 'hayvonlar.bekin';
export const SEEN = 'hayvonlar.bekin';
export const SPOTS = 6;
export const FINDS = 5;

/** Faqat boshi ko'ringanda o'xshab ketadigan juftlar ham birga chiqmaydi */
export const APART: readonly (readonly [AnimalId, AnimalId])[] = [
  ...ANIMAL_EXCLUSIVE,
  ['ot', 'eshak'],
];

export interface HideScene {
  /** Har pana joyda kim bor (SPOTS ta) */
  readonly spots: readonly AnimalId[];
  /** Qidirish tartibi (FINDS ta) */
  readonly finds: readonly AnimalId[];
}

export function makeScene(rng: Rng): HideScene {
  const spots: AnimalId[] = [];
  for (const id of shuffle(ANIMAL_IDS, rng)) {
    if (spots.length === SPOTS) break;
    if (APART.some((p) => p.includes(id) && spots.some((s) => s !== id && p.includes(s)))) continue;
    spots.push(id);
  }
  return { spots, finds: shuffle(spots, rng).slice(0, FINDS) };
}
