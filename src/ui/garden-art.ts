/**
 * "Ilm boği" rasmlari: start, bog', nihol (bosh chunk'da faqat manzillari, rasmlar alohida WebP).
 * Hammasi oldindan chizilgan 3D (`tools/rasm3d/bogcha.py`). Sahna 360×640, yo'l va ariq shu
 * koordinatalarda chizilgan — joylar `content/garden.ts` bilan mos.
 * Koinot va O'rmon ko'rinishlari (`tools/rasm3d/dunyolar.py`) — faqat fon va qahramon boshqa.
 */
import type { AgeId } from '../content/ages';
import { DEFAULT_LOOK, type LookId } from '../content/looks';
import { getLook } from '../engine/storage';
import { image, nomla } from './rasm';

const RASM = nomla(
  import.meta.glob<string>('../assets/rasm/bog/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);
const url = (id: string): string => RASM[id] ?? '';

type Dunyo = Exclude<LookId, 'bog'>;
const DUNYO: Readonly<Record<Dunyo, Readonly<Record<string, string>>>> = {
  koinot: nomla(
    import.meta.glob<string>('../assets/rasm/koinot/*.webp', {
      eager: true,
      query: '?url',
      import: 'default',
    }),
  ),
  ormon: nomla(
    import.meta.glob<string>('../assets/rasm/ormon/*.webp', {
      eager: true,
      query: '?url',
      import: 'default',
    }),
  ),
};
const look = (): LookId => getLook() ?? DEFAULT_LOOK;

/** Pastki markazga tayanadigan rasm (joy tugmalari, laylakcha, suvdon). */
const bottom = (id: string, w: number, h: number): string =>
  `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax meet">${image(url(id), 0, 0, w, h)}</svg>`;

/**
 * Sahna 360×640, pastga tayanadi. Rasm 40 birlik balandroq (uchlari osmonda, shaffof).
 * Keng ekranda yon tomonlari ko'zgudagi aksi bilan davom etadi (overflow: visible).
 */
const scene = (bg: string, sky = '', front = ''): string =>
  yon(image(url(bg), 0, -40, 361, 680), sky, front);
/** Koinot/O'rmon sahnasi: osmoni ham rasmda, tepasi 240 birlik balandroq. */
const dunyo = (id: Dunyo, bg: string, front = ''): string =>
  yon(image(DUNYO[id][bg] ?? '', 0, -240, 361, 880), '', front);
const yon = (tile: string, sky: string, front: string): string => {
  const mirror = (x: number) => `<g transform="translate(${x} 0) scale(-1 1)">${tile}</g>`;
  return `<svg viewBox="0 0 360 640">${sky}${mirror(0.5)}${mirror(720)}${[-719, 719].map((x) => `<g transform="translate(${x} 0)">${tile}</g>`).join('')}${tile}${front}</svg>`;
};
const sun = (cx: number, cy: number, size: number) =>
  image(url('quyosh'), cx - size / 2, cy - size / 2, size, size);
const cloud = (x: number, y: number, w: number) => image(url('bulut'), x, y, w, (w * 17) / 30);

/** Qahramon: do'ppili laylakcha, fazogir yoki olmaxon. */
const qahramon = (id: LookId): string => (id === 'bog' ? url('laylak') : DUNYO[id].qahramon!);
export const guide = (): string =>
  `<svg viewBox="0 0 172 212" preserveAspectRatio="xMidYMax meet">${image(qahramon(look()), 0, 0, 172, 212)}</svg>`;

/** O'yin id → bog'dagi joyi. */
export const PLACE_ART: Readonly<Record<string, string>> = {
  ranglar: bottom('ranglar', 420, 300),
  shakllar: bottom('shakllar', 420, 330),
  hayvonlar: bottom('hayvonlar', 480, 310),
  'katta-kichik': bottom('kattakichik', 420, 310),
  sanash: bottom('sanash', 400, 400),
  harflar: bottom('maktab', 520, 440),
  raqamlar: bottom('raqamlar', 420, 360),
  'juftini-top': bottom('juftini', 440, 300),
  'ketma-ketlik': bottom('ketma', 420, 300),
  chiziqlar: bottom('koprik', 440, 300),
  oqish: bottom('oqish', 440, 380),
  'qoshish-ayirish': bottom('qoshish', 440, 330),
  soat: bottom('soat', 400, 460),
  mantiq: bottom('mantiq', 400, 400),
  husnixat: bottom('maktab', 520, 440),
};

/** Nihol bosqichlari: urug' unishidan mevali daraxtgacha (rasm asosi — pastda, markazda). */
export const PLANT_STAGES = 6;
/** Rasm tepasidan kesilgan bo'sh joy (720 dan) — `tools/rasm3d/siq.py` → TEPA bilan bir xil. */
const PLANT_TOP = [420, 290, 215, 175, 100, 100] as const;
/** Nihol rasmi: tomoni `size` kvadratning pastiga tayanadi. */
const plant = (stage: number, x: number, y: number, size: number): string => {
  const top = (size * (PLANT_TOP[stage] ?? 0)) / 720;
  return image(url(`nihol${stage}`), x, y + top, size, size - top);
};
/** O'simlikning haqiqiy chegarasi — barglar kesilmasin. */
const ICON_BOX = ['50 160 280 200', '40 125 300 235', '50 105 260 255'] as const;
/** Yuqori paneldagi kichik belgi. */
export const plantIcon = (stage: number): string =>
  `<svg viewBox="${ICON_BOX[stage] ?? '20 10 320 350'}">${plant(stage, 0, 0, 360)}</svg>`;
/** Nihol ekranidagi katta o'simlik (viewBox 360×360, asosi pastda markazda). */
export const plantArt = (stage: number): string =>
  `<svg viewBox="0 0 360 360">${plant(stage, 36, 66, 288)}</svg>`;
const belgi = (id: string): string =>
  `<svg viewBox="0 0 100 100">${image(url(id), 0, 0, 100, 100)}</svg>`;
/** Yulduzcha, hali yig'ilmagan yulduzcha va yopiq daraja qulfi. */
export const STAR = belgi('yulduz');
export const STAR_EMPTY = belgi('yulduzbosh');
export const LOCK = belgi('qulf');
export const CAN = bottom('suvdon', 100, 80);
export const DROP =
  '<svg viewBox="0 0 24 30"><path d="M12 1c6 9 10 13 10 18a10 10 0 0 1-20 0C2 14 6 10 12 1z" fill="#2F8FBF"/><path d="M7 19a5 5 0 0 0 4 5" stroke="#D5F1FA" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';

/** Bosh ekran — bog': har yoshning o'z sahnasi (ariq faqat 5 yoshda — ko'prik, "Chiziqlar"). */
const FON: Readonly<Record<AgeId, string>> = { '3-4': 'fon34', '5': 'fon5', '6-7': 'fon67' };
export const gardenScene = (age: AgeId): string => {
  const id = look();
  return id === 'bog' ? scene(FON[age], sun(180, 28, 84) + cloud(262, 34, 78)) : dunyo(id, 'fon');
};

/** Ko'rinish tanlash kartasi: sahnaning o'rta qismi va qahramoni. */
export const lookCard = (id: LookId): string => {
  const bg =
    id === 'bog'
      ? image(url('start'), 0, -40, 361, 680)
      : image(DUNYO[id].start!, 0, -240, 361, 880);
  const osmon = id === 'bog' ? '<rect width="360" height="640" fill="#bfe6f2"/>' : '';
  return `<svg viewBox="0 250 360 200" preserveAspectRatio="xMidYMid slice">${osmon}${bg}${image(qahramon(id), 14, 262, 146, 180)}</svg>`;
};

/** Kirish sahnasi qatlamlari (app/screens/kirish.ts ularni alohida harakatlantiradi). */
export const startLayers = () => {
  const layer = (body: string) => `<svg viewBox="0 0 360 640">${body}</svg>`;
  const id = look();
  if (id !== 'bog')
    return { sun: layer(''), cloudA: layer(''), cloudB: layer(''), ground: dunyo(id, 'start') };
  return {
    sun: layer(sun(286, 116, 116)),
    cloudA: layer(cloud(18, 96, 104)),
    cloudB: layer(cloud(196, 40, 60)),
    ground: scene('start'),
  };
};
const UCHISH = [0, 1, 2].map((i) => bottom(`uchish${i}`, 100, 100));
/** Uchayotgan qahramon, 3 kadr. Laylakchada qanot tepada, o'rtada, pastda; boshqalarda bir xil rasm. */
export const flyFrames = (): readonly string[] => {
  const id = look();
  if (id === 'bog') return UCHISH;
  // Tik turgan rasm bilan ustma-ust: kadr 266 birlik, qahramon 172×212, chapdan 88, tepadan 41
  const kadr = `<svg viewBox="0 0 266 266">${image(qahramon(id), 88, 41, 172, 212)}</svg>`;
  return [kadr, kadr, kadr];
};
const KAPALAK = bottom('kapalak', 180, 160);
/** Havoda suzadigan narsa: kapalak yoki yulduzcha. */
export const floater = (): string => (look() === 'koinot' ? STAR : KAPALAK);
const GUL = [belgi('ochgul0'), belgi('ochgul1'), belgi('ochgul2')] as const;
/** Kirishda ochiladigan gullar (koinotda — yulduzchalar). */
export const blooms = (): readonly string[] => (look() === 'koinot' ? [STAR, STAR, STAR] : GUL);

/** Nihol ekrani; `grown` — avval o'stirilgan daraxtlar (uzoqdagi tepalikda bog' bo'lib turadi). */
export const niholScene = (grown: number): string => {
  const id = look();
  // Koinotda daraxtlar sayyora ufqida turadi (markazi x=180, tepasi y=392, radiusi 430)
  const ufq = (x: number) => 340 + 430 - Math.sqrt(430 ** 2 - (x - 148) ** 2);
  const trees = Array.from({ length: Math.min(grown, 8) }, (_, i) => {
    const x = (i % 4) * 27 - 8 + (i > 3 ? 210 : 0);
    return plant(5, x, id === 'koinot' ? ufq(x) : 296 + (i % 2) * 14, 64);
  }).join('');
  return id === 'bog' ? scene('nihol', sun(182, 214, 130), trees) : dunyo(id, 'nihol', trees);
};
