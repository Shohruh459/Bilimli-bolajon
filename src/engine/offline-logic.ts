/**
 * Ovozlar yosh bo'yicha: birinchi kirishda faqat umumiy + bola yoshidagi ovozlar yuklanadi (sof mantiq).
 * Ro'yxatda yo'q guruh — umumiy hisoblanadi: yangi o'yin ovozi internetsiz jim qolmasin.
 */
import type { AgeId } from '../content/ages';

const A = '3-4';
const B = '5';
const C = '6-7';

/** Ibora guruhi (kalitning birinchi bo'lagi) qaysi yoshlarda eshitiladi */
const GROUPS: Readonly<Record<string, readonly AgeId[]>> = {
  ranglar: [A],
  shakllar: [A],
  hayvonlar: [A],
  hayvon: [A, C], // Topishmoqlar javobi
  kattakichik: [A],
  sanash: [A],
  tafakkur: [A],
  orik: [A],
  gul: [A],
  bekin: [A],
  qur: [A],
  harflar: [B],
  raqamlar: [B, C], // Qo'shish — ayirish natijasi
  juft: [B],
  qator: [B],
  chiziq: [B, C], // Husnixatda yordam iborasi
  oqish: [C],
  qoshish: [C],
  soat: [C],
  mantiq: [C],
  husnixat: [C],
};

export function neededFor(key: string, ages: readonly AgeId[]): boolean {
  const group = GROUPS[key.split('.')[0] ?? ''];
  return !group || group.some((a) => ages.includes(a));
}
