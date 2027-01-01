/**
 * Ovozlarni qurilmaga saqlash. SW ovoz fayllarini oldindan yuklamaydi (vite.config.ts), ular shu yerda
 * yosh bo'yicha `ovoz` keshiga olinadi; SW o'sha keshdan beradi (CacheFirst).
 */
import { AGES, type AgeId } from '../content/ages';
import { neededFor } from './offline-logic';
import { getFlag } from './storage';
import { voiceUrls } from './voice';

const CACHE = 'ovoz';
/** Parallel yuklashlar: sekin internetda o'yinning o'zi kutib qolmasin */
const LANES = 4;
/** Ota-ona "hammasini saqlash" ni tanlagan */
export const ALL_FLAG = 'ovoz.hammasi';

const abs = (url: string): string => new URL(url, location.href).href;
export const canSave = (): boolean => !import.meta.env.DEV && 'caches' in globalThis;

/** Yetishmaganlarini yuklaydi. Internet uzilsa — keyingi safar davom etadi. Nechtasi saqlangani qaytadi. */
export async function saveVoices(
  ages: readonly AgeId[],
  onProgress: (done: number, total: number) => void = () => undefined,
): Promise<boolean> {
  if (!canSave()) return false;
  const all = voiceUrls();
  const wanted = all.filter(([key]) => neededFor(key, ages)).map(([, url]) => abs(url));
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  // Eski versiyadan qolgan fayllar joy egallamasin.
  const known = new Set(all.map(([, url]) => abs(url)));
  await Promise.all([...have].filter((u) => !known.has(u)).map((u) => cache.delete(u)));

  const queue = wanted.filter((u) => !have.has(u));
  let done = wanted.length - queue.length;
  let ok = true;
  onProgress(done, wanted.length);
  await Promise.all(
    Array.from({ length: LANES }, async () => {
      for (let url = queue.shift(); url && ok; url = queue.shift()) {
        try {
          const res = await fetch(url, { priority: 'low' });
          if (!res.ok) throw new Error(String(res.status));
          await cache.put(url, res);
          onProgress(++done, wanted.length);
        } catch {
          ok = false;
        }
      }
    }),
  );
  return ok;
}

export interface Yuklash {
  done: number;
  total: number;
  /** Hammasi saqlandi, internet uzildi yoki qurilma saqlay olmaydi — kutishga hojat yo'q */
  tugadi: boolean;
}

let running = '';
let holat: Yuklash = { done: 0, total: 0, tugadi: true };
/** Orqa fonda: shu yosh (yoki ota-ona tanlagan bo'lsa — hamma yosh) ovozlari. Holati jonli yangilanadi. */
export function saveInBackground(age: AgeId): Yuklash {
  const ages = getFlag(ALL_FLAG) ? AGES.map((a) => a.id) : [age];
  const id = ages.join();
  if (running === id) return holat;
  running = id;
  const h: Yuklash = { done: 0, total: 0, tugadi: !canSave() };
  holat = h;
  void saveVoices(ages, (done, total) => Object.assign(h, { done, total }))
    .catch(() => false)
    .then((ok) => {
      h.tugadi = true;
      if (!ok && running === id) running = '';
    });
  return h;
}
