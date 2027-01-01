/**
 * Mahalliy saqlash (faqat shu qurilmada, hech qayerga yuborilmaydi).
 * localStorage mavjud bo'lmasa (private mode) — xotirada ishlaydi.
 */
import { isAgeId, type AgeId } from '../content/ages';
import { isLookId, type LookId } from '../content/looks';
import { BOSH, osish, qosh, type Bilim, type Javob, type Mavzular } from './bilim';
import { FRESH, type RestState } from './rest';
import { pour, type NiholState } from './nihol';

const PREFIX = 'ilmli:v1:';
const memory = new Map<string, string>();

function rawGet(key: string): string | null {
  try {
    return localStorage.getItem(PREFIX + key);
  } catch {
    return memory.get(key) ?? null;
  }
}

function rawSet(key: string, value: string): void {
  try {
    localStorage.setItem(PREFIX + key, value);
  } catch {
    memory.set(key, value);
  }
}

function read<T>(key: string, fallback: T): T {
  const raw = rawGet(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  rawSet(key, JSON.stringify(value));
}

function drop(key: string): void {
  memory.delete(key);
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // private mode — xotiradagisi yuqorida o'chirildi
  }
}

// --- Bolalar: har biriga alohida yosh, ko'rinish, yulduz va nihol ---
export interface Bola {
  readonly id: number;
  /** Ota-ona yozgan ism; bo'sh bo'lishi mumkin. Faqat shu qurilmada. */
  readonly ism: string;
}

export const ENG_KOP_BOLA = 4;
const ISM_UZUNLIGI = 14;
/** Bolaga tegishli kalitlar. 1-bola eski kalitlarda qoladi — avvalgi yulduzlar yo'qolmaydi. */
const BOLA_KALITLARI = ['settings', 'stars', 'nihol', 'kunlar', 'flags', 'dam', 'bilim'] as const;
type BolaKaliti = (typeof BOLA_KALITLARI)[number];

const bolaKaliti = (id: number, key: BolaKaliti) => (id === 1 ? key : `b${id}:${key}`);
const own = (key: BolaKaliti) => bolaKaliti(hozirgiBola().id, key);

export function getBolalar(): Bola[] {
  const raw = read<{ list?: unknown } | null>('bolalar', null)?.list;
  const list = (Array.isArray(raw) ? (raw as Partial<Bola>[]) : [])
    .filter((b) => Number.isInteger(b?.id) && b.id! > 0)
    .map((b) => ({ id: b.id!, ism: typeof b.ism === 'string' ? b.ism : '' }));
  return list.length ? list : [{ id: 1, ism: '' }];
}

export function hozirgiBola(): Bola {
  const list = getBolalar();
  const id = read<{ hozir?: unknown } | null>('bolalar', null)?.hozir;
  return list.find((b) => b.id === id) ?? list[0]!;
}

/** Ism yozilmagan bo'lsa — tartib raqami. */
export function bolaNomi(b: Bola): string {
  return b.ism || `${getBolalar().findIndex((x) => x.id === b.id) + 1}-bola`;
}

const saqla = (list: Bola[], hozir: number) => write('bolalar', { hozir, list });

export function tanlaBola(id: number): void {
  saqla(getBolalar(), id);
}

/** Yangi bola qo'shiladi va tanlanadi; yoshi va ko'rinishi hali tanlanmagan bo'ladi. */
export function qoshBola(): void {
  const list = getBolalar();
  if (list.length >= ENG_KOP_BOLA) return;
  const id = Math.max(...list.map((b) => b.id)) + 1;
  saqla([...list, { id, ism: '' }], id);
}

export function nomlaBola(id: number, ism: string): void {
  const toza = ism.trim().replace(/\s+/g, ' ').slice(0, ISM_UZUNLIGI);
  saqla(
    getBolalar().map((b) => (b.id === id ? { id, ism: toza } : b)),
    hozirgiBola().id,
  );
}

/** Bolani yulduzlari bilan o'chiradi. Oxirgi bola o'chirilmaydi. */
export function ochirBola(id: number): void {
  const qoldi = getBolalar().filter((b) => b.id !== id);
  if (!qoldi.length) return;
  const { sound } = getSettings();
  for (const key of BOLA_KALITLARI) drop(bolaKaliti(id, key));
  saqla(qoldi, qoldi[0]!.id);
  updateSettings({ sound });
}

// --- Sozlamalar ---
export interface Settings {
  sound: boolean;
  /** Bola yoshi — ota-ona bir marta tanlaydi */
  age?: AgeId;
  /** Ilova ko'rinishi — bolaning o'zi tanlaydi */
  look?: LookId;
  /** Dam olish eslatmasi, daqiqa (0 yoki yo'q — o'chirilgan) */
  rest?: number;
}

const DEFAULT_SETTINGS: Settings = { sound: true };
const listeners = new Set<(s: Settings) => void>();

export function getSettings(): Settings {
  // Ovoz — butun qurilma uchun bitta, qolgani har bolaniki alohida
  const { sound = DEFAULT_SETTINGS.sound } = read<Partial<Settings>>('settings', {});
  return { ...read<Partial<Settings>>(own('settings'), {}), sound };
}

export function updateSettings(patch: Partial<Settings>): Settings {
  const next = { ...getSettings(), ...patch };
  write('settings', { ...read<Partial<Settings>>('settings', {}), sound: next.sound });
  write(own('settings'), next);
  for (const fn of listeners) fn(next);
  return next;
}

export function getAge(): AgeId | null {
  const age: unknown = getSettings().age;
  return typeof age === 'string' && isAgeId(age) ? age : null;
}

/** Hali tanlanmagan bo'lsa — null (o'shanda tanlash ekrani chiqadi). */
export function getLook(bola = hozirgiBola().id): LookId | null {
  const look: unknown = read<Partial<Settings>>(bolaKaliti(bola, 'settings'), {}).look;
  return typeof look === 'string' && isLookId(look) ? look : null;
}

export function onSettingsChange(fn: (s: Settings) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// --- Progress (yulduzchalar) ---
type Stars = Record<string, number>;

export function getStars(gameId: string): number {
  return read<Stars>(own('stars'), {})[gameId] ?? 0;
}

/** O'yinning barcha yulduzlari: "ranglar" va "ranglar.1", "ranglar.2", ... kalitlari yig'indisi. */
export function getStarsTotal(gameId: string): number {
  const all = read<Stars>(own('stars'), {});
  return Object.entries(all)
    .filter(([k]) => k === gameId || k.startsWith(`${gameId}.`))
    .reduce((sum, [, v]) => sum + (Number(v) || 0), 0);
}

export function addStar(gameId: string): number {
  const all = read<Stars>(own('stars'), {});
  all[gameId] = (all[gameId] ?? 0) + 1;
  write(own('stars'), all);
  addPlay(new Date());
  return all[gameId];
}

/** Bola yulduz olgan eng baland daraja ("<o'yin>.<n>" kalitlaridan); hali yo'q bo'lsa 0. */
export function bestLevel(gameId: string): number {
  return Object.entries(read<Stars>(own('stars'), {}))
    .filter(([k, v]) => k.startsWith(`${gameId}.`) && Number(v) > 0)
    .reduce((best, [k]) => Math.max(best, Number(k.slice(gameId.length + 1)) || 0), 0);
}

// --- Kunlik hisob (ota-ona ekrani): qaysi kuni nechta o'yin tugatilgan ---
const KEEP_DAYS = 31;
const dayKey = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

export function addPlay(now: Date): void {
  const all = read<Record<string, number>>(own('kunlar'), {});
  const key = dayKey(now);
  all[key] = (Number(all[key]) || 0) + 1;
  write(own('kunlar'), Object.fromEntries(Object.entries(all).sort().slice(-KEEP_DAYS)));
}

/** Oxirgi 7 kun, eskisidan bugungacha. */
export function weekPlays(now: Date): { weekday: number; count: number }[] {
  const all = read<Record<string, number>>(own('kunlar'), {});
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i);
    return { weekday: d.getDay(), count: Number(all[dayKey(d)]) || 0 };
  });
}

export function resetProgress(): void {
  write(own('stars'), {});
  write(own('nihol'), {});
  write(own('kunlar'), {});
  write(own('bilim'), BOSH);
}

// --- Bola holati (engine/bilim.ts): raunddagi birinchi javoblar ---
function getBilim(): Bilim {
  return { ...BOSH, ...read<Partial<Bilim>>(own('bilim'), {}) };
}

/**
 * Raunddagi birinchi javob. `tanladi` — bosilgani (`mavzu` bilan bir xil bo'lsa — to'g'ri);
 * nima bilan adashtirgani ahamiyatsiz o'yinlarda true/false.
 */
export function addJavob(oyin: string, mavzu: string, tanladi: string | boolean): void {
  const ok = tanladi === true || tanladi === mavzu;
  const javob: Javob = ok ? 1 : tanladi || '';
  write(own('bilim'), qosh(getBilim(), oyin, mavzu, javob, dayKey(new Date())));
}

export const getMavzular = (oyin: string): Mavzular => getBilim().oyin[oyin] ?? {};

/** Shu 7 kun oldingi 7 kundan qancha yaxshi (engine/bilim.ts → osish). */
export function haftalikOsish(oyin: string, now: Date): number | null {
  const kun = (ago: number) =>
    dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - ago));
  const hafta = (dan: number) => Array.from({ length: 7 }, (_, i) => kun(dan + i));
  return osish(getBilim().kun, oyin, hafta(0), hafta(7));
}

// --- Dam olish eslatmasi (engine/rest.ts): har bolaning vaqti alohida ---
export function getRest(): RestState {
  return { ...FRESH, ...read<Partial<RestState>>(own('dam'), {}) };
}

export function setRest(s: RestState): void {
  write(own('dam'), s);
}

// --- Nihol: har tugatilgan o'yin — 1 ta suv ---
export function getNihol(): NiholState {
  const raw = read<Partial<Record<keyof NiholState, unknown>> | null>(own('nihol'), null);
  const n = (v: unknown) => (typeof v === 'number' && v > 0 ? Math.floor(v) : 0);
  return { water: n(raw?.water), used: n(raw?.used) };
}

export function addWater(): void {
  const s = getNihol();
  write(own('nihol'), { ...s, water: s.water + 1 });
}

export function waterNihol(): NiholState {
  const next = pour(getNihol());
  write(own('nihol'), next);
  return next;
}

// --- Bir martalik belgilar (masalan "Tanishuv ochildi") ---
export function getFlag(name: string): boolean {
  return read<Record<string, boolean>>(own('flags'), {})[name] === true;
}

export function setFlag(name: string): void {
  const all = read<Record<string, boolean>>(own('flags'), {});
  all[name] = true;
  write(own('flags'), all);
}
