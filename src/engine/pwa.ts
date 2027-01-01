import { registerSW } from 'virtual:pwa-register';

const YANGI = 'ilmli:yangi';

let applyUpdate: ((reload?: boolean) => Promise<void>) | null = null;

/**
 * Service worker'ni ro'yxatdan o'tkazadi. Yangi versiya topilsa:
 * - hozir xavfsiz bo'lsa (bola start ekranida) — darhol jim qo'llanadi;
 * - aks holda eslab qolinadi va keyingi start ekranida qo'llanadi.
 */
export function initPwa(isSafeNow: () => boolean): void {
  if (import.meta.env.DEV || !('serviceWorker' in navigator)) return;
  const update = registerSW({
    // `load` dan keyin: birinchi ochilishda ekrandagi rasmlar internetni SW bilan talashmasin
    immediate: false,
    onNeedRefresh() {
      applyUpdate = update;
      if (isSafeNow()) applyPendingUpdate();
    },
  });
}

/** Kutilayotgan yangilanishni qo'llaydi (sahifa qayta yuklanadi). */
export function applyPendingUpdate(): boolean {
  if (!applyUpdate) return false;
  const fn = applyUpdate;
  applyUpdate = null;
  try {
    sessionStorage.setItem(YANGI, '1');
  } catch {
    // xabar chiqmaydi, xolos
  }
  void fn(true);
  return true;
}

/** Sahifa hozirgina yangi versiyaga o'tib qayta ochildimi (bir marta true). */
export function yangilandi(): boolean {
  try {
    const bor = sessionStorage.getItem(YANGI) !== null;
    sessionStorage.removeItem(YANGI);
    return bor;
  } catch {
    return false;
  }
}
