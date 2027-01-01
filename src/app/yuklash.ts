/** Yuklanish ekrani: foizi bilan. Birinchi kadri index.html da (JS kelguncha ham bo'sh ekran turmaydi). */
import { h } from '../ui/dom';

/** Chizma satrlaridagi rasm manzillari (takrorlanmaydi) */
export const rasmlar = (markup: readonly string[]): string[] => [
  ...new Set(markup.flatMap((m) => [...m.matchAll(/href="([^"]+\.webp)"/g)].map((x) => x[1]!))),
];

/** Rasmlarni yuklab qo'yadi; yuklanmagani ham "bo'ldi" hisoblanadi — bola kutib qolmasin. */
export async function rasmYukla(urls: readonly string[], bitdi: () => void): Promise<void> {
  await Promise.all(
    urls.map(async (url) => {
      const img = new Image();
      img.src = url;
      await img.decode().catch(() => undefined);
      bitdi();
    }),
  );
}

export const foiz = (done: number, total: number): number =>
  total ? Math.min(100, Math.floor((done / total) * 100)) : 0;

/** `.yuk` ichidagi chiziq va yozuvni yangilaydi */
export function korsat(el: Element, matn: string, n: number): void {
  const bar = el.querySelector<HTMLElement>('.yuk__bar i');
  if (bar) {
    bar.classList.add('is-foiz');
    bar.style.transform = `scaleX(${n / 100})`;
  }
  el.querySelector('.yuk__foiz')?.replaceChildren(`${n}%`);
  el.querySelector('.yuk__matn')?.replaceChildren(matn);
}

export const yukEkrani = (rasm: Element): HTMLElement =>
  h(
    'section',
    { class: 'yuk', role: 'status', 'data-testid': 'yuk' },
    rasm,
    h('div', { class: 'yuk__bar' }, h('i')),
    h('b', { class: 'yuk__foiz' }),
    h('p', { class: 'yuk__matn' }),
  );
