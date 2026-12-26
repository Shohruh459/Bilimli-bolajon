/**
 * Oldindan chizilgan 3D rasmlar (WebP, `tools/rasm3d/`). O'yinlar ularni oddiy SVG satri sifatida oladi —
 * mantiq, o'lcham va joylashuv o'zgarmaydi; telefonda 3D hisoblanmaydi, faqat rasm ko'rsatiladi.
 */
export type Rasmlar = Readonly<Record<string, string>>;

/** import.meta.glob natijasi ('../a/olma.webp' → url) → { olma: url } */
export const nomla = (files: Record<string, string>): Rasmlar =>
  Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.replace(/^.*\/|\.webp$/g, ''), url]),
  );

export const image = (url: string, x: number, y: number, w: number, h: number): string =>
  `<image href="${url}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;

/** O'yin kartasidagi kvadrat rasm (viewBox 0 0 120 120 — avvalgi chizmalar bilan bir xil). */
export const kvadrat = (url: string): string =>
  `<svg viewBox="0 0 120 120">${image(url, 0, 0, 120, 120)}</svg>`;

const kesh: HTMLImageElement[] = [];
/** O'yin ochilishi bilan yuklab qo'yiladi — karta ochilganda rasm kechikmasin. */
export function oldindan(urls: readonly string[]): void {
  for (const url of urls) {
    const img = new Image();
    img.src = url;
    kesh.push(img);
  }
}
