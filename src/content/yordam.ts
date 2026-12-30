/**
 * Ixtiyoriy yordam kartasi — faqat ota-ona ekranida ko'rinadi, hech narsa ochmaydi va so'ramaydi.
 * null = bo'lim ko'rinmaydi. Raqam ochiq (public repo va sayt) — egasi alohida karta ochadi.
 * Pul qabul qilishdan OLDIN notijoriy (CC BY-NC) ovozlar almashtirilgan bo'lishi shart: yordam.test.ts tekshiradi.
 */
export interface YordamKarta {
  /** 16 ta raqam, bo'sh joysiz */
  readonly raqam: string;
  readonly egasi: string;
}

export const YORDAM_KARTA: YordamKarta | null = null;

/** 8600123412341234 → "8600 1234 1234 1234" */
export const kartaKorinishi = (raqam: string): string => raqam.replace(/(\d{4})(?=\d)/g, '$1 ');
