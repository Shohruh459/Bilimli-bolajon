/**
 * Bola holati — sof mantiq. Har raundda faqat BIRINCHI javob hisoblanadi: o'yin xatodan keyin yordam
 * beradi, shuning uchun raundni tugatish bilganini bildirmaydi. Faqat ota-ona ekranida ko'rsatiladi.
 */
/** 1 — birinchi urinishda topdi; aks holda nimani tanlagani ('' — ahamiyatsiz) */
export type Javob = 1 | string;
/** Mavzu → oxirgi javoblar (eskisidan yangisiga) */
export type Mavzular = Readonly<Record<string, readonly Javob[]>>;
/** Kun → o'yin → [to'g'ri, jami] */
export type Kunlar = Readonly<Record<string, Readonly<Record<string, readonly [number, number]>>>>;

export interface Bilim {
  readonly oyin: Readonly<Record<string, Mavzular>>;
  readonly kun: Kunlar;
}

export const BOSH: Bilim = { oyin: {}, kun: {} };
/** Har mavzudan oxirgi nechta javob qaraladi: eski xatolar bola o'rgangach unutiladi */
export const OXIRGI = 5;
/** Mavzusi kam o'yinda (soat: butun, yarim) xulosaga yetishi uchun ko'proq */
export const SAQLASH = 10;
const KAM_MAVZU = 4;
/** Shundan kam javobda xulosa chiqarilmaydi */
export const MIN_JAVOB = 8;
const KUNLAR = 14;

export type Daraja = 'biladi' | 'organyapti' | 'yordam' | 'kam';

export interface Holat {
  readonly daraja: Daraja;
  /** Ikki marta bir xil adashgan: [so'ralgani, tanlagani] */
  readonly adashadi: readonly (readonly [string, string])[];
  /** Ko'pincha birinchi urinishda topolmaydigan mavzular */
  readonly qiyin: readonly string[];
}

export function qosh(b: Bilim, oyin: string, mavzu: string, javob: Javob, kun: string): Bilim {
  const m = b.oyin[oyin] ?? {};
  const [ok, n] = b.kun[kun]?.[oyin] ?? [0, 0];
  const kunlar = {
    ...b.kun,
    [kun]: { ...b.kun[kun], [oyin]: [ok + (javob === 1 ? 1 : 0), n + 1] as const },
  };
  return {
    oyin: { ...b.oyin, [oyin]: { ...m, [mavzu]: [...(m[mavzu] ?? []), javob].slice(-SAQLASH) } },
    kun: Object.fromEntries(Object.entries(kunlar).sort().slice(-KUNLAR)),
  };
}

const ulush = (l: readonly Javob[]) => l.filter((j) => j === 1).length / l.length;

export function holat(yozuv: Mavzular = {}): Holat {
  const son = Object.keys(yozuv).length <= KAM_MAVZU ? SAQLASH : OXIRGI;
  const m = Object.fromEntries(Object.entries(yozuv).map(([k, l]) => [k, l.slice(-son)]));
  const hammasi = Object.values(m).flat();
  if (hammasi.length < MIN_JAVOB) return { daraja: 'kam', adashadi: [], qiyin: [] };
  const u = ulush(hammasi);

  const adashadi: [string, string][] = [];
  for (const [mavzu, l] of Object.entries(m))
    for (const t of new Set(l))
      if (t !== 1 && t !== '' && l.filter((j) => j === t).length >= 2)
        // B→D va D→B — bitta juftlik
        if (!adashadi.some(([a, b]) => a === t && b === mavzu)) adashadi.push([mavzu, t]);

  const qiyin = Object.entries(m)
    .filter(([k, l]) => l.length >= 2 && ulush(l) <= 0.5 && !adashadi.some((j) => j.includes(k)))
    .sort(([, a], [, b]) => ulush(a) - ulush(b))
    .map(([k]) => k);
  return { daraja: u >= 0.8 ? 'biladi' : u >= 0.55 ? 'organyapti' : 'yordam', adashadi, qiyin };
}

/** Shu hafta va undan oldingi hafta farqi (−1…1); ikkalasida ham javob yetarli bo'lmasa null. */
export function osish(
  kun: Kunlar,
  oyin: string,
  buHafta: readonly string[],
  oldingi: readonly string[],
): number | null {
  const yig = (kunlar: readonly string[]) => {
    let ok = 0;
    let n = 0;
    for (const k of kunlar) {
      const j = kun[k]?.[oyin];
      ok += j?.[0] ?? 0;
      n += j?.[1] ?? 0;
    }
    return n < MIN_JAVOB ? null : ok / n;
  };
  const a = yig(buHafta);
  const b = yig(oldingi);
  return a === null || b === null ? null : a - b;
}
