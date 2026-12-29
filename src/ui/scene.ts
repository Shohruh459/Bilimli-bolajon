import './scene.css';
import { h, svg } from './dom';

/**
 * To'liq ekranli sahna: 360×640 "stage" ekranga sig'adi va pastga tayanadi (ortiqcha balandlik —
 * osmon, ortiqcha kenglik — davom etgan tepaliklar). Stage bolalari % bilan joylashadi.
 */
export function scenePage(
  className: string,
  testId: string,
  art?: string,
): { page: HTMLElement; stage: HTMLElement } {
  const stage = h('div', { class: 'stage' }, art && svg(art, 'stage__bg'));
  const page = h('section', { class: `scene ${className}`, 'data-testid': testId }, stage);
  return { page, stage };
}

/** Elementni sahna koordinatalarida joylash (CSP: style atributi emas, CSSOM). */
export function put<T extends HTMLElement>(
  el: T,
  x: number,
  y: number,
  w: number,
  hgt?: number,
): T {
  el.style.left = `${(x / 360) * 100}%`;
  el.style.top = `${(y / 640) * 100}%`;
  el.style.width = `${(w / 360) * 100}%`;
  if (hgt !== undefined) el.style.height = `${(hgt / 640) * 100}%`;
  return el;
}
