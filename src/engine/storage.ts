/**
 * Mahalliy saqlash (faqat shu qurilmada, hech qayerga yuborilmaydi).
 * localStorage mavjud bo'lmasa (private mode) — xotirada ishlaydi.
 */
import { isAgeId, type AgeId } from '../content/ages';
import { isLookId, type LookId } from '../content/looks';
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

// --- Sozlamalar ---
export interface Settings {
  sound: boolean;
  /** Bola yoshi — ota-ona bir marta tanlaydi */
  age?: AgeId;
  /** Ilova ko'rinishi — bolaning o'zi tanlaydi */
  look?: LookId;
}

const DEFAULT_SETTINGS: Settings = { sound: true };
const listeners = new Set<(s: Settings) => void>();

export function getSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...read<Partial<Settings>>('settings', {}) };
}

export function updateSettings(patch: Partial<Settings>): Settings {
  const next = { ...getSettings(), ...patch };
  write('settings', next);
  for (const fn of listeners) fn(next);
  return next;
}

export function getAge(): AgeId | null {
  const age: unknown = getSettings().age;
  return typeof age === 'string' && isAgeId(age) ? age : null;
}

/** Hali tanlanmagan bo'lsa — null (o'shanda tanlash ekrani chiqadi). */
export function getLook(): LookId | null {
  const look: unknown = getSettings().look;
  return typeof look === 'string' && isLookId(look) ? look : null;
}

export function onSettingsChange(fn: (s: Settings) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// --- Progress (yulduzchalar) ---
type Stars = Record<string, number>;

export function getStars(gameId: string): number {
  return read<Stars>('stars', {})[gameId] ?? 0;
}

/** O'yinning barcha yulduzlari: "ranglar" va "ranglar.1", "ranglar.2", ... kalitlari yig'indisi. */
export function getStarsTotal(gameId: string): number {
  const all = read<Stars>('stars', {});
  return Object.entries(all)
    .filter(([k]) => k === gameId || k.startsWith(`${gameId}.`))
    .reduce((sum, [, v]) => sum + (Number(v) || 0), 0);
}

export function addStar(gameId: string): number {
  const all = read<Stars>('stars', {});
  all[gameId] = (all[gameId] ?? 0) + 1;
  write('stars', all);
  addPlay(new Date());
  return all[gameId];
}

/** Bola yulduz olgan eng baland daraja ("<o'yin>.<n>" kalitlaridan); hali yo'q bo'lsa 0. */
export function bestLevel(gameId: string): number {
  return Object.entries(read<Stars>('stars', {}))
    .filter(([k, v]) => k.startsWith(`${gameId}.`) && Number(v) > 0)
    .reduce((best, [k]) => Math.max(best, Number(k.slice(gameId.length + 1)) || 0), 0);
}

// --- Kunlik hisob (ota-ona ekrani): qaysi kuni nechta o'yin tugatilgan ---
const KEEP_DAYS = 31;
const dayKey = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

export function addPlay(now: Date): void {
  const all = read<Record<string, number>>('kunlar', {});
  const key = dayKey(now);
  all[key] = (Number(all[key]) || 0) + 1;
  write('kunlar', Object.fromEntries(Object.entries(all).sort().slice(-KEEP_DAYS)));
}

/** Oxirgi 7 kun, eskisidan bugungacha. */
export function weekPlays(now: Date): { weekday: number; count: number }[] {
  const all = read<Record<string, number>>('kunlar', {});
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i);
    return { weekday: d.getDay(), count: Number(all[dayKey(d)]) || 0 };
  });
}

export function resetProgress(): void {
  write('stars', {});
  write('nihol', {});
  write('kunlar', {});
}

// --- Nihol: har tugatilgan o'yin — 1 ta suv ---
export function getNihol(): NiholState {
  const raw = read<Partial<Record<keyof NiholState, unknown>> | null>('nihol', null);
  const n = (v: unknown) => (typeof v === 'number' && v > 0 ? Math.floor(v) : 0);
  return { water: n(raw?.water), used: n(raw?.used) };
}

export function addWater(): void {
  const s = getNihol();
  write('nihol', { ...s, water: s.water + 1 });
}

export function waterNihol(): NiholState {
  const next = pour(getNihol());
  write('nihol', next);
  return next;
}

// --- Bir martalik belgilar (masalan "Tanishuv ochildi") ---
export function getFlag(name: string): boolean {
  return read<Record<string, boolean>>('flags', {})[name] === true;
}

export function setFlag(name: string): void {
  const all = read<Record<string, boolean>>('flags', {});
  all[name] = true;
  write('flags', all);
}
