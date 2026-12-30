/**
 * "Ota-ona bilan köramiz" videolari. Ro'yxatga faqat tayyor video qo'shiladi.
 * Diniy video (`diniy: true`) ustoz ko'rib, ruxsat bergandan keyingina ko'rinadi: `tekshirdi` va `sana` shart.
 * Oyat va hadisni sun'iy ovoz o'qimaydi — faqat jonli odam. Fayl: public/videolar/<id>.mp4 (precache'ga kirmaydi).
 */
export interface Video {
  readonly id: string;
  readonly title: string;
  readonly mb: number;
  readonly diniy: boolean;
  /** Ustoz (ism) va ruxsat sanasi (YYYY-MM-DD) */
  readonly tekshirdi: string | null;
  readonly sana: string | null;
}

export const VIDEOLAR: readonly Video[] = [];

export function ruxsatli(list: readonly Video[] = VIDEOLAR): Video[] {
  return list.filter((v) => !v.diniy || (!!v.tekshirdi && !!v.sana));
}
