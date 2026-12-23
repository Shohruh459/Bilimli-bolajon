export type AgeId = '3-4' | '5' | '6-7';

export interface AgeGroup {
  readonly id: AgeId;
  readonly title: string;
  readonly subtitle: string;
}

/** Diniy bo'lim bu yerda yo'q: tasdiqlangan matnlar tayyor bo'lguncha bolaga ko'rsatilmaydi (4-bosqich). */
export const AGES: readonly AgeGroup[] = [
  { id: '3-4', title: '3–4', subtitle: 'yoş' },
  { id: '5', title: '5', subtitle: 'yoş' },
  { id: '6-7', title: '6–7', subtitle: 'yoş' },
];

export function isAgeId(v: string): v is AgeId {
  return AGES.some((a) => a.id === v);
}
