/**
 * O'zimiz chizgan umumiy rasmlar (bir nechta o'yin ishlatadi). viewBox 0 0 120 120.
 * O'yinga xos rasmlar o'yin papkasida (masalan games/colors-find/art.ts) — lazy chunk bilan keladi.
 */
const RED = '#E53935';
const YELLOW = '#FFD23F';
const GREEN = '#43A047';
const NAVY = '#1E2A47';
const CORAL = '#FF6B6B';

const svg = (body: string) => `<svg viewBox="0 0 120 120">${body}</svg>`;
const shine = (cx: number, cy: number, rot: number) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="7" ry="13" fill="#fff" opacity=".4" transform="rotate(${rot} ${cx} ${cy})"/>`;

const sunBody = () => {
  const rays = Array.from(
    { length: 8 },
    (_, i) => `<rect x="-6" y="-54" width="12" height="20" rx="6" transform="rotate(${i * 45})"/>`,
  ).join('');
  const f = `<circle cx="-11" cy="-5" r="4.5" fill="${NAVY}"/><circle cx="11" cy="-5" r="4.5" fill="${NAVY}"/>
       <circle cx="-9.5" cy="-6.5" r="1.5" fill="#fff"/><circle cx="12.5" cy="-6.5" r="1.5" fill="#fff"/>
       <circle cx="-20" cy="7" r="5" fill="${CORAL}" opacity=".55"/><circle cx="20" cy="7" r="5" fill="${CORAL}" opacity=".55"/>
       <path d="M-12 7q12 12 24 0" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`;
  return `<g transform="translate(60 60)"><g fill="${YELLOW}">${rays}<circle r="32"/></g>${f}</g>`;
};

export const ART = {
  olma: svg(
    `<path d="M60 36c-8-6-30-10-40 8-10 18-2 46 14 58 8 6 16 6 26 2 10 4 18 4 26-2 16-12 24-40 14-58-10-18-32-14-40-8z" fill="${RED}"/>
     <path d="M60 38c0-10 3-18 9-24" stroke="#6D4C41" stroke-width="6" stroke-linecap="round" fill="none"/>
     <path d="M67 24c8-10 22-11 29-6-4 10-19 14-29 6z" fill="${GREEN}"/>${shine(38, 60, 20)}`,
  ),

  /** Tabassumli quyosh (Ranglar: sariq predmet) */
  maskot: svg(sunBody()),

  /** Yosh kartalari uchun */
  koptok: svg(
    `<circle cx="60" cy="60" r="42" fill="#fff"/>
     <path d="M60 18a42 42 0 0 1 0 84" fill="${YELLOW}"/>
     <path d="M18 60h84" stroke="${CORAL}" stroke-width="10"/>
     <circle cx="60" cy="60" r="42" fill="none" stroke="${NAVY}" stroke-width="5"/>`,
  ),
  yulduz: svg(
    `<path d="M60 12l14 29 32 5-23 22 5 32-28-15-28 15 5-32-23-22 32-5z" fill="${YELLOW}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
     <circle cx="51" cy="60" r="4" fill="${NAVY}"/><circle cx="69" cy="60" r="4" fill="${NAVY}"/>
     <path d="M52 72q8 7 16 0" stroke="${NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  ),
} as const;
