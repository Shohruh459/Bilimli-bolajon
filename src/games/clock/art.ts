/** Siferblat (viewBox markazi 0,0 — mil shu nuqta atrofida "nafas oladi") va raqamli yozuv. */
import { angles, timeId, type Time } from './logic';

const NAVY = '#1E2A47';
const HOUR = '#E5484D';
const MINUTE = '#1F6FB5';

export function clockFace(t: Time): string {
  const a = angles(t);
  const nums = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    const r = (n * Math.PI) / 6;
    const x = (41 * Math.sin(r)).toFixed(1);
    const y = (5 - 41 * Math.cos(r)).toFixed(1);
    return `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="1000" fill="${NAVY}" font-family="Nunito, sans-serif">${n}</text>`;
  }).join('');
  const hand = (cls: string, deg: number, len: number, w: number, color: string) =>
    `<g transform="rotate(${deg})"><g class="${cls}"><path d="M0 7V${-len}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/></g></g>`;
  return `<svg viewBox="-60 -60 120 120"><circle r="58" cy="2" fill="#B83238"/><circle r="58" fill="#F0605F"/><circle r="51" fill="#fff"/>${nums}${hand('ck-minute', a.minute, 32, 4.5, MINUTE)}${hand('ck-hour', a.hour, 19, 7.5, HOUR)}<circle r="4.5" fill="${NAVY}"/></svg>`;
}

export const digits = (t: Time): string =>
  `<svg viewBox="0 0 120 70"><text x="60" y="50" text-anchor="middle" font-size="42" font-weight="1000" fill="${NAVY}" font-family="Nunito, sans-serif">${timeId(t)}</text></svg>`;
