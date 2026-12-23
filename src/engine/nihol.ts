/**
 * Nihol — mashg'ulotning ma'nosi: har tugatilgan o'yin 1 ta suv beradi, bola niholini sug'oradi.
 * Yulduzlar darajalarni ochadi (o'zgarmagan), suv esa faqat nihol uchun. Jarima, qurib qolish YO'Q:
 * bola necha kun kirmasa ham nihol kutib turadi.
 */
/** Shu nihol uchun quyilgan suv soni → bosqich (0…5). Birinchi suvdayoq o'zgarish ko'rinadi. */
export const STAGE_AT = [0, 1, 3, 5, 8, 12] as const;
const PER_TREE = STAGE_AT[STAGE_AT.length - 1] as number;

export interface NiholState {
  /** Hali quyilmagan suv */
  readonly water: number;
  /** Jami quyilgan suv */
  readonly used: number;
}

export interface NiholView {
  /** Hozirgi o'simlik bosqichi */
  readonly stage: number;
  /** Avval to'liq o'sgan daraxtlar (hozirgisi hisobga kirmaydi) */
  readonly grown: number;
}

/** Mevali daraxt darhol yo'qolmaydi: yangi nihol keyingi suvda boshlanadi. */
export function niholView(used: number): NiholView {
  if (used <= 0) return { stage: 0, grown: 0 };
  const grown = Math.floor((used - 1) / PER_TREE);
  const own = used - grown * PER_TREE;
  let stage = 0;
  STAGE_AT.forEach((need, i) => {
    if (own >= need) stage = i;
  });
  return { stage, grown };
}

/** 1 ta suv quyish; suv bo'lmasa — holat o'zgarmaydi. */
export function pour(s: NiholState): NiholState {
  return s.water > 0 ? { water: s.water - 1, used: s.used + 1 } : s;
}
