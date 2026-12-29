/**
 * Dam olish eslatmasi — sof mantiq. Ota-ona vaqtni belgilaydi (0 — o'chirilgan). Faqat ekran ochiq vaqt
 * sanaladi; o'yin o'rtasida uzilmaydi — keyingi ekranga o'tganda tekshiriladi.
 */
export interface RestState {
  /** O'ynalgan vaqt, ms */
  readonly used: number;
  /** Oxirgi sanoq vaqti */
  readonly at: number;
  /** Dam olish shu vaqtgacha (0 — dam olmayapti) */
  readonly until: number;
}

const MIN = 60_000;
export const REST_OPTIONS = [0, 10, 15, 20] as const;
/** Dam olish davomiyligi; o'zi shuncha tanaffus qilsa ham hisob boshidan */
export const REST_MS = 10 * MIN;
export const TICK_MS = 10_000;
export const FRESH: RestState = { used: 0, at: 0, until: 0 };

/** Ekran ochiqligida har TICK_MS da: vaqtni qo'shadi. Uzoq tanaffus — hisob boshidan. */
export function tick(s: RestState, now: number): RestState {
  if (s.until) return now >= s.until ? { ...FRESH, at: now } : s;
  const gap = now - s.at;
  if (gap < 0 || gap >= REST_MS) return { ...FRESH, at: now };
  // Uxlab qolgan sahifa: uzilish vaqti o'yin hisoblanmaydi.
  return { ...s, at: now, used: s.used + (gap <= TICK_MS * 3 ? gap : 0) };
}

/** Dam olish vaqti keldimi? Kelsa — `until` belgilangan holat, aks holda null. */
export function due(s: RestState, limitMin: number, now: number): RestState | null {
  if (!limitMin) return null;
  const t = tick(s, now);
  if (t.until) return t;
  return t.used >= limitMin * MIN ? { ...t, until: now + REST_MS } : null;
}
