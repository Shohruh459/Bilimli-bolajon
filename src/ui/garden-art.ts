/**
 * "Ilm boği" chizmalari — o'zimiz chizgan SVG bo'laklar (bosh chunk'da: start, bog', nihol).
 * Uslub: qog'oz-qirqim, konturlarsiz, 2–3 tus; filter/blur/gradient yo'q (arzon telefon).
 * SVG ichida `style` atributi yozilmaydi (CSP) — faqat fill/stroke.
 */
const SUN = `<path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(0)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(30)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(60)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(90)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(120)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(150)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(180)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(210)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(240)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(270)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(300)"/><path d="M-7-44L0-66 7-44z" fill="#FFC83A" transform="rotate(330)"/><circle r="40" fill="#FFD75A"/>`;
const CLOUD = `<path d="M10 40a18 18 0 0 1 4-35A26 26 0 0 1 62 0a20 20 0 0 1 26 20 11 11 0 0 1-2 20z" fill="#fff" opacity=".9"/>`;
const MOUNTAINS = `<g transform="translate(0 0)"><path d="M-10 130L60 34l34 40L160-6l62 84 40-36L330 20l80 110z" fill="#7FA9C4"/><path d="M160-6l62 84 40-36L330 20l80 110H210L186 60z" fill="#6793B3"/><path d="M160-6l-34 41 14-4 12 12 12-16 14 12 14-1zM60 34L40 62l12-3 8 8 8-9 12 2zM330 20l-26 9 10 6 10-3 10 10 12-6z" fill="#F7FBFC"/></g>`;
const HOUSE = `<rect x="0" y="40" width="180" height="92" fill="#F2D9AE"/><rect x="96" y="40" width="84" height="92" fill="#C99C68"/><path d="M96 40h84v14H96z" fill="#8E6240"/><rect x="-8" y="26" width="196" height="16" rx="4" fill="#8A5A38"/><rect x="-8" y="26" width="196" height="6" rx="3" fill="#A9744A"/><path d="M20 132V84q17-22 34 0v48z" fill="#1F6FA8"/><path d="M37 74v58" stroke="#15527F" stroke-width="3"/><circle cx="31" cy="106" r="3" fill="#FFD75A"/><rect x="66" y="66" width="20" height="26" rx="10" fill="#1F6FA8"/><path d="M76 66v26M66 80h20" stroke="#F2D9AE" stroke-width="2"/><path d="M98 132l3-16V60l-6-8h18l-6 8v56l3 16z" fill="#6B4228"/><ellipse cx="104" cy="112" rx="6" ry="8" fill="#8A5A38"/><path d="M130 132l3-16V60l-6-8h18l-6 8v56l3 16z" fill="#6B4228"/><ellipse cx="136" cy="112" rx="6" ry="8" fill="#8A5A38"/><path d="M162 132l3-16V60l-6-8h18l-6 8v56l3 16z" fill="#6B4228"/><ellipse cx="168" cy="112" rx="6" ry="8" fill="#8A5A38"/><rect x="108" y="112" width="56" height="14" fill="#C23B45"/><path d="M108 119h56" stroke="#FFD75A" stroke-width="3" stroke-dasharray="5 5"/><rect x="-10" y="130" width="200" height="8" rx="4" fill="#CFA873"/>`;
const SCHOOL = `<path d="M54 36C54 12 84 8 90-12c6 20 36 24 36 48z" fill="#2A9DB5"/><path d="M90-12c6 20 36 24 36 48h-18c0-20-8-32-18-48z" fill="#1D7C96"/><circle cx="90" cy="-14" r="4" fill="#FFD75A"/><rect x="50" y="34" width="80" height="14" fill="#1F5FA0"/><path d="M52 41h76" stroke="#BFE9F0" stroke-width="4" stroke-dasharray="6 6"/><rect x="20" y="48" width="140" height="74" fill="#F2D9AE"/><rect x="58" y="42" width="64" height="80" fill="#E3BF88"/><path d="M68 122V82q22-30 44 0v40z" fill="#1F5FA0"/><path d="M76 122V86q14-20 28 0v36z" fill="#17324A"/><path d="M28 104V78q9-13 18 0v26z" fill="#2A9DB5"/><path d="M134 104V78q9-13 18 0v26z" fill="#2A9DB5"/>`;
const TREE_BARE = `<path d="M-14 0C-8-30-10-50-30-76l10-6L-4-58-2-96H8L8-60 28-84l8 8C14-50 10-28 18 0z" fill="#7A5237"/><path d="M4 0C8-30 6-50 8-60L28-84l8 8C14-50 10-28 18 0z" fill="#5F3E2A"/><circle cx="-46" cy="-96" r="32" fill="#2F7F4C"/><circle cx="40" cy="-94" r="34" fill="#2F7F4C"/><circle cx="0" cy="-112" r="42" fill="#2F7F4C"/><circle cx="-24" cy="-130" r="32" fill="#2F7F4C"/><circle cx="26" cy="-132" r="34" fill="#2F7F4C"/><circle cx="-50" cy="-106" r="25" fill="#4FA35A"/><circle cx="-8" cy="-124" r="33" fill="#4FA35A"/><circle cx="34" cy="-108" r="26" fill="#4FA35A"/><circle cx="-24" cy="-144" r="24" fill="#4FA35A"/><circle cx="18" cy="-148" r="25" fill="#4FA35A"/><circle cx="-56" cy="-114" r="13" fill="#7CC06A"/><circle cx="-26" cy="-150" r="13" fill="#7CC06A"/><circle cx="10" cy="-154" r="14" fill="#7CC06A"/><circle cx="-12" cy="-128" r="14" fill="#7CC06A"/>`;
const APRICOT = `<circle cx="32" cy="35" r="25" fill="#F28A2E"/><path d="M32 10a25 25 0 0 1 0 50c12-12 12-38 0-50z" fill="#E06B2C"/><ellipse cx="21" cy="28" rx="6" ry="10" fill="#FFC27A" transform="rotate(20 21 28)"/><path d="M32 12q0-7 5-11" stroke="#6B4630" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 6q12-8 21 0-10 9-21 0z" fill="#3E8E4E"/>`;
const at = (x: number, y: number, s: number, body: string) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const poplar = (light: string, dark: string) =>
  `<path d="M-4-30h8V2h-8z" fill="#7A5237"/><path d="M0-170C22-130 26-60 14-22H-14C-26-60-22-130 0-170z" fill="${light}"/><path d="M0-170C22-130 26-60 14-22H2C12-70 10-130 0-170z" fill="${dark}"/>`;
const FRUITS = [
  [-58, -104],
  [-30, -128],
  [-8, -104],
  [18, -142],
  [34, -108],
  [6, -164],
  [-34, -90],
] as const;
const TREE = TREE_BARE + FRUITS.map(([x, y]) => at(x, y, 0.34, APRICOT)).join('');
const hill = (y: number, bend: number, fill: string) =>
  `<path d="M-700 ${y}H-140C20 ${y} 70 ${y - bend / 2} 180 ${y - bend / 2}S340 ${y} 500 ${y}H1060V640H-700z" fill="${fill}"/>`;
const poplars = (list: readonly (readonly [number, number, number])[]) =>
  list.map(([x, y, s]) => at(x, y, s, poplar('#4C9A62', '#357F4F'))).join('');
/** Sahna 360×640, pastga tayanadi. Yon tomonlari keng ekranda ham to'la (overflow: visible). */
const scene = (body: string) => `<svg viewBox="0 0 360 640">${body}</svg>`;

/** Qahramon — do'ppili laylakcha. */
export const STORK = `<svg viewBox="-4 -12 172 212" preserveAspectRatio="xMidYMax meet"><g stroke="#E8622C" stroke-width="6" stroke-linecap="round" fill="none"><path d="M70 146v44M92 146v44M60 192h14M82 192h14"/></g><path d="M66 60C60 82 36 88 34 116c-2 28 26 42 50 38 30-4 42-32 34-56-4-12-6-22-4-36z" fill="#FFFDF6"/><path d="M84 154c30-4 42-32 34-56-4-12-6-22-4-36l-14 4c4 30 14 62-16 88z" fill="#E5E6E4"/><path d="M38 100C18 106 4 126 2 148c12 2 20-2 26-6 0 6-2 10-4 14 26 0 54-16 58-42-6-16-26-22-44-14z" fill="#22384F"/><path d="M38 100c-8 3-14 8-20 14 20 10 46 10 64 0-6-16-26-22-44-14z" fill="#FFFDF6"/><circle cx="92" cy="46" r="34" fill="#FFFDF6"/><path d="M121 42q22 2 42 16-22 6-42 4z" fill="#F0713A"/><path d="M121 58q16 4 30 3-14 9-32 5z" fill="#C94F22"/><circle cx="104" cy="44" r="6.5" fill="#17324A"/><circle cx="106.5" cy="41.5" r="2.3" fill="#fff"/><circle cx="96" cy="60" r="7" fill="#F7A58E"/><path d="M60 32L64 4Q92-8 119 6l5 26Q92 14 60 32z" fill="#1C2C46"/><path d="M60 32Q92 14 124 32l-1-8Q92 6 61 24z" fill="#FFFDF6" opacity=".9"/><g fill="none" stroke="#FFFDF6" stroke-width="3" stroke-linecap="round"><path d="M74 14q4-9 11-4-1 5-6 4M98 12q4-9 11-4-1 5-6 4"/></g></svg>`;

/** O'yin id → bog'dagi joyi (viewBox pastki markazga tayanadi). */
export const PLACE_ART: Readonly<Record<string, string>> = {
  ranglar: `<svg viewBox="0 0 146 110" preserveAspectRatio="xMidYMax meet"><g transform="translate(20 52) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#E4475A"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#BF2F45"/></g><g transform="translate(52 52) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#7A5CC0"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#5E43A0"/></g><g transform="translate(84 52) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#F28AA8"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#DB6587"/></g><g transform="translate(116 52) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#FFC83A"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#E9A41E"/></g><g transform="translate(34 78) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#FFC83A"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#E9A41E"/></g><g transform="translate(66 78) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#E4475A"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#BF2F45"/></g><g transform="translate(98 78) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#7A5CC0"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#5E43A0"/></g><g transform="translate(130 78) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#F28AA8"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#DB6587"/></g><g transform="translate(20 104) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#F28AA8"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#DB6587"/></g><g transform="translate(52 104) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#FFC83A"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#E9A41E"/></g><g transform="translate(84 104) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#E4475A"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#BF2F45"/></g><g transform="translate(116 104) scale(0.72)"><path d="M0 0q-3-22 0-44" stroke="#256B3E" stroke-width="5" fill="none"/><path d="M0-4C-18-8-18-26-16-32-6-26 0-16 0-4zM0-4C16-8 18-20 16-28 6-22 0-14 0-4z" fill="#3E9455"/><path d="M-14-66l8 7 6-10 6 10 8-7c3 18-3 28-14 28s-17-10-14-28z" fill="#7A5CC0"/><path d="M0-69l6 10 8-7c3 18-3 28-14 28 6-10 5-22 0-31z" fill="#5E43A0"/></g></svg>`,
  shakllar: `<svg viewBox="8 0 128 110" preserveAspectRatio="xMidYMax meet"><path d="M22 50h64v56H22z" fill="#FFC83A"/><path d="M14 52L54 8l40 44z" fill="#E4475A"/><circle cx="54" cy="72" r="13" fill="#2A9DB5"/><path d="M94 46h34v60H94z" fill="#7A5CC0"/><path d="M94 46a17 17 0 0 1 34 0z" fill="#F28A2E"/><path d="M104 78h14v28h-14z" fill="#FFFBEF"/></svg>`,
  hayvonlar: `<svg viewBox="-12 20 212 122" preserveAspectRatio="xMidYMax meet">${HOUSE}<g transform="translate(150 98) scale(.5)"><path d="M10 40C2 20 14 10 22 22 30 34 44 30 54 14l16-2c8 34-6 58-30 58C22 70 12 58 10 40z" fill="#C2452D"/><path d="M52 16l2-14 7 8 6-9 5 12z" fill="#E4475A"/><path d="M70 18l14 5-13 6z" fill="#FFC83A"/><circle cx="62" cy="20" r="3" fill="#17324A"/><path d="M34 70v14M46 69v15" stroke="#FFC83A" stroke-width="5" stroke-linecap="round"/></g></svg>`,
  'katta-kichik': `<svg viewBox="0 0 150 112" preserveAspectRatio="xMidYMax meet"><circle cx="54" cy="66" r="42" fill="#A9D65C"/><path d="M54 24C14.9 45 14.9 87 54 108" stroke="#3E8E4E" stroke-width="6.7" fill="none"/><path d="M54 24C54 45 54 87 54 108" stroke="#3E8E4E" stroke-width="6.7" fill="none"/><path d="M54 24C93.1 45 93.1 87 54 108" stroke="#3E8E4E" stroke-width="6.7" fill="none"/><path d="M54 24q-2-13 13-13" stroke="#6B4630" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="118" cy="88" r="20" fill="#A9D65C"/><path d="M118 68C99.4 78 99.4 98 118 108" stroke="#3E8E4E" stroke-width="3.2" fill="none"/><path d="M118 68C118 78 118 98 118 108" stroke="#3E8E4E" stroke-width="3.2" fill="none"/><path d="M118 68C136.6 78 136.6 98 118 108" stroke="#3E8E4E" stroke-width="3.2" fill="none"/><path d="M118 68q-2-6 6-6" stroke="#6B4630" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
  sanash: `<svg viewBox="-86 -186 172 188" preserveAspectRatio="xMidYMax meet">${TREE}</svg>`,
  harflar: `<svg viewBox="16 -20 148 142" preserveAspectRatio="xMidYMax meet">${SCHOOL}</svg>`,
  raqamlar: `<svg viewBox="6 10 138 102" preserveAspectRatio="xMidYMax meet"><path d="M20 44h8v66h-8zM122 44h8v66h-8z" fill="#7A5237"/><path d="M14 70h122v40H14z" fill="#B97B45"/><path d="M14 70h122v10H14z" fill="#D69A52"/><path d="M9 16h22v28a11 11 0 0 1-22 0z" fill="#E4475A"/><path d="M31 16h22v28a11 11 0 0 1-22 0z" fill="#FFFBEF"/><path d="M53 16h22v28a11 11 0 0 1-22 0z" fill="#E4475A"/><path d="M75 16h22v28a11 11 0 0 1-22 0z" fill="#FFFBEF"/><path d="M97 16h22v28a11 11 0 0 1-22 0z" fill="#E4475A"/><path d="M119 16h22v28a11 11 0 0 1-22 0z" fill="#FFFBEF"/><g fill="#F28A2E"><circle cx="36" cy="64" r="9"/><circle cx="52" cy="64" r="9"/></g><g fill="#C2303F"><circle cx="82" cy="64" r="9"/><circle cx="98" cy="64" r="9"/><circle cx="114" cy="64" r="9"/></g><text x="75" y="104" text-anchor="middle" font-size="26" font-weight="800" fill="#FFFBEF" font-family="'Baloo 2', Nunito, sans-serif">1 2 3</text></svg>`,
  'juftini-top': `<svg viewBox="0 0 150 104" preserveAspectRatio="xMidYMax meet"><g transform="translate(44 44) scale(1)"><path d="M0 0C-8-34-46-34-42-8c2 14 20 16 42 8zM0 0C8-34 46-34 42-8c-2 14-20 16-42 8z" fill="#F28A2E"/><path d="M0 2C-20 2-34 12-26 24 -16 32-4 20 0 2zM0 2C20 2 34 12 26 24 16 32 4 20 0 2z" fill="#E4475A"/><circle cx="-26" cy="-12" r="6" fill="#FFE1A6"/><circle cx="26" cy="-12" r="6" fill="#FFE1A6"/><path d="M0-14v34M0-14q-4-12-12-14M0-14q4-12 12-14" stroke="#17324A" stroke-width="5" stroke-linecap="round" fill="none"/></g><g transform="translate(106 66) scale(1)"><path d="M0 0C-8-34-46-34-42-8c2 14 20 16 42 8zM0 0C8-34 46-34 42-8c-2 14-20 16-42 8z" fill="#F28A2E"/><path d="M0 2C-20 2-34 12-26 24 -16 32-4 20 0 2zM0 2C20 2 34 12 26 24 16 32 4 20 0 2z" fill="#E4475A"/><circle cx="-26" cy="-12" r="6" fill="#FFE1A6"/><circle cx="26" cy="-12" r="6" fill="#FFE1A6"/><path d="M0-14v34M0-14q-4-12-12-14M0-14q4-12 12-14" stroke="#17324A" stroke-width="5" stroke-linecap="round" fill="none"/></g></svg>`,
  'ketma-ketlik': `<svg viewBox="4 8 142 98" preserveAspectRatio="xMidYMax meet"><path d="M12 104V14M138 104V14" stroke="#7A5237" stroke-width="8" stroke-linecap="round"/><path d="M12 20Q75 58 138 20" stroke="#FFFBEF" stroke-width="4" fill="none"/><path d="M18 24h22l-11 32z" fill="#E4475A"/><path d="M42 34h22l-11 32z" fill="#1F6FA8"/><path d="M66 38h22l-11 32z" fill="#E4475A"/><path d="M90 34h22l-11 32z" fill="#1F6FA8"/><path d="M116 25h20l-12 30z" fill="#E4475A"/></svg>`,
  chiziqlar: `<svg viewBox="0 -10 150 122" preserveAspectRatio="xMidYMax meet"><path d="M16 106Q75 6 134 106l0-30Q75-18 16 76z" fill="#8A5A38"/><path d="M14 76Q75-20 136 76" stroke="#A9744A" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M34 50V22M75 28V2M116 50V22M28 28Q75-28 122 28" stroke="#6B4228" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
  husnixat: `<svg viewBox="16 -20 148 142" preserveAspectRatio="xMidYMax meet">${SCHOOL}</svg>`,
};

/** Nihol bosqichlari: urug' unishidan mevali daraxtgacha (asosi — 0,0). */
const PLANTS = [
  `<path d="M0 0q-2-22 2-40" stroke="#3E8E4E" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M2-36c-26 2-36-10-38-24 22-4 36 6 38 24zM2-36c24 0 34-12 36-28-22-2-34 10-36 28z" fill="#6DB765"/>`,
  `<path d="M0 0q-6-35 2-70" stroke="#7A5237" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0 -64c22 4 42-8 46-28 0-4 -40-2 -46 28z" fill="#8CCB7C"/><path d="M0 -66c-22 4 -42-8 -46-28 0-4 40-2 46 28z" fill="#4FA35A"/>`,
  `<path d="M0 0q-6-60 2-120" stroke="#7A5237" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0 -40c22 4 42-8 46-28 0-4 -40-2 -46 28z" fill="#6DB765"/><path d="M0 -54c-22 4 -42-8 -46-28 0-4 40-2 46 28z" fill="#2F7F4C"/><path d="M0 -80c22 4 42-8 46-28 0-4 -40-2 -46 28z" fill="#4FA35A"/><path d="M0 -94c-22 4 -42-8 -46-28 0-4 40-2 46 28z" fill="#8CCB7C"/><path d="M0 -114c22 4 42-8 46-28 0-4 -40-2 -46 28z" fill="#8CCB7C"/><path d="M0 -116c-22 4 -42-8 -46-28 0-4 40-2 46 28z" fill="#4FA35A"/>`,
  at(0, 0, 0.72, TREE_BARE),
  TREE_BARE +
    `<g transform="translate(-58 -104)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(-30 -128)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(-8 -104)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(18 -142)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(34 -108)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(6 -164)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(-34 -90)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(-44 -142)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g><g transform="translate(44 -134)"><circle r="8" fill="#FFF3F5"/><circle r="3" fill="#F28AA8"/></g>`,
  TREE,
] as const;
const PLANT_SCALE = [1.2, 1.2, 1.3, 1.4, 1.4, 1.4] as const;
export const PLANT_STAGES = PLANTS.length;
const plant = (stage: number, scale: number) =>
  at(0, 0, (PLANT_SCALE[stage] ?? 1) * scale, PLANTS[stage] ?? '');
/** Yuqori paneldagi kichik belgi. */
export const plantIcon = (stage: number): string =>
  `<svg viewBox="${stage < 2 ? '-48 -92 96 100' : stage === 2 ? '-64 -176 128 184' : '-88 -178 176 184'}">${at(0, 0, stage < 3 ? 1.2 : 1, PLANTS[stage] ?? '')}</svg>`;
/** Nihol ekranidagi katta o'simlik (viewBox 360×360, asosi pastda markazda). */
export const plantArt = (stage: number): string =>
  `<svg viewBox="0 0 360 360">${at(180, 352, 1, plant(stage, 1))}</svg>`;
export const CAN = `<svg viewBox="-16 10 112 88" preserveAspectRatio="xMidYMax meet"><path d="M20 40h56v44q0 8-8 8H28q-8 0-8-8z" fill="#2A9DB5"/><path d="M56 40h20v44q0 8-8 8H54q8-26 2-52z" fill="#1D7C96"/><path d="M22 76L2 44l-6 4M-8 40l12 12" stroke="#2A9DB5" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M28 40q20-34 40 0M76 50q22 4 0 32" stroke="#1D7C96" stroke-width="7" fill="none"/></svg>`;
export const DROP =
  '<svg viewBox="0 0 24 30"><path d="M12 1c6 9 10 13 10 18a10 10 0 0 1-20 0C2 14 6 10 12 1z" fill="#2F8FBF"/><path d="M7 19a5 5 0 0 0 4 5" stroke="#D5F1FA" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';

/** Yo'l: joylar oldidan o'tib, oxirgi joyning eshigida tugaydi. */
const road = (d: string) =>
  `<g fill="none"><path d="${d}" stroke="#D9B27C" stroke-width="40"/><path d="${d}" stroke="#F4DDB0" stroke-width="30"/></g>`;
const LONG_ROAD =
  'M120 640C120 596 196 580 196 530 196 470 176 460 190 416 202 374 196 350 178 318 160 280 206 268 280 226';
const SHORT_ROAD = 'M96 640C96 580 264 590 264 446';
const RIVER =
  '<path d="M-700 566H-20C40 550 90 584 170 568S300 552 380 566H1060V606H380C300 592 250 594 170 608S40 590-20 606H-700z" fill="#2F8FBF"/><path d="M-700 570H-20C40 554 90 588 170 572S300 556 380 570H1060V598H380C300 584 250 586 170 600S40 582-20 598H-700z" fill="#5DB9DE"/>';

/** Bosh ekran — bog'. Ariq faqat ko'prik (Chiziqlar) bor joyda. */
export const gardenScene = (river: boolean, onePlace = false): string =>
  scene(
    at(180, 30, 0.6, SUN) +
      `<g transform="translate(-20 44)">${MOUNTAINS}</g>` +
      hill(172, 30, '#A5D29A') +
      poplars([
        [18, 184, 0.5],
        [40, 186, 0.62],
        [164, 176, 0.45],
        [340, 176, 0.5],
        [-60, 190, 0.6],
        [430, 190, 0.6],
      ]) +
      hill(270, 40, '#82C17F') +
      hill(400, 44, '#64AE68') +
      hill(520, 34, '#489B5B') +
      (onePlace
        ? road(SHORT_ROAD) + at(66, 336, 0.75, TREE) + at(318, 262, 0.45, TREE)
        : road(LONG_ROAD)) +
      (river ? RIVER : ''),
  );

export const startScene = (): string =>
  scene(
    at(290, 120, 0.9, SUN) +
      at(16, 104, 0.9, CLOUD) +
      `<g transform="translate(-20 190)">${MOUNTAINS}</g>` +
      hill(316, 30, '#8CC58A') +
      poplars([
        [14, 330, 0.7],
        [42, 334, 0.85],
        [346, 326, 0.75],
        [-70, 340, 0.8],
        [440, 340, 0.8],
      ]) +
      at(204, 240, 0.8, HOUSE) +
      hill(372, 28, '#64AE68') +
      hill(486, 40, '#3F9156') +
      at(60, 466, 1.35, TREE),
  );

/** Nihol ekrani; `grown` — avval o'stirilgan daraxtlar (uzoqdagi tepalikda bog' bo'lib turadi). */
export const niholScene = (grown: number): string =>
  scene(
    at(180, 226, 1.2, SUN) +
      `<g transform="translate(-20 220)">${MOUNTAINS}</g>` +
      hill(320, 34, '#9CCB8A') +
      Array.from({ length: Math.min(grown, 8) }, (_, i) =>
        at(24 + (i % 4) * 26 + (i > 3 ? 208 : 0), 340 + (i % 2) * 14, 0.3, TREE),
      ).join('') +
      hill(400, 32, '#64AE68') +
      hill(548, 30, '#489B5B') +
      '<ellipse cx="180" cy="448" rx="86" ry="20" fill="#6B4228"/><ellipse cx="180" cy="444" rx="72" ry="13" fill="#7F5236"/>',
  );
