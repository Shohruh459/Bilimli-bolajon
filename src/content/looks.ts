/** Ilova ko'rinishlari: o'yinlar bir xil, faqat sahna va qahramon boshqa. */
export type LookId = 'koinot' | 'ormon' | 'bog';

export interface Look {
  readonly id: LookId;
  readonly title: string;
  /** Birinchi ekrandagi tugma */
  readonly enter: string;
  /** Nihol ekranidan qaytish tugmasi */
  readonly back: string;
  /** Qahramon uchadimi (yo'q bo'lsa — sakrab keladi) */
  readonly flies: boolean;
}

export const LOOKS: readonly Look[] = [
  { id: 'koinot', title: 'Koinot', enter: 'Uçdik!', back: 'Koinotga', flies: true },
  { id: 'ormon', title: 'Örmon', enter: 'Örmonga', back: 'Örmonga', flies: false },
  { id: 'bog', title: 'Boğ', enter: 'Boğga kir', back: 'Boğga', flies: true },
];
export const DEFAULT_LOOK: LookId = 'bog';

export function isLookId(v: string): v is LookId {
  return LOOKS.some((l) => l.id === v);
}
export const findLook = (id: LookId): Look => LOOKS.find((l) => l.id === id)!;
