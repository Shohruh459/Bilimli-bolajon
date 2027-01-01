import { describe, expect, it } from 'vitest';
import { due, FRESH, REST_MS, TICK_MS, tick, type RestState } from './rest';

const T0 = 1_000_000_000;
const play = (s: RestState, ms: number, from: number): RestState => {
  for (let t = from; t <= from + ms; t += TICK_MS) s = tick(s, t);
  return s;
};

describe('dam olish eslatmasi', () => {
  it('belgilangan vaqt oʻynalganda keladi, oldin emas; 0 — oʻchirilgan', () => {
    const s = play(FRESH, 9 * 60_000, T0);
    expect(s.used).toBe(9 * 60_000);
    expect(due(s, 10, s.at)).toBeNull();
    const full = play(s, 60_000, s.at);
    expect(due(full, 10, full.at)?.until).toBe(full.at + REST_MS);
    expect(due(full, 0, full.at)).toBeNull();
  });

  it('ekran oʻchiq turgan vaqt sanalmaydi; uzoq tanaffus — boshidan', () => {
    const s = play(FRESH, 5 * 60_000, T0);
    expect(tick(s, s.at + 3 * 60_000).used).toBe(5 * 60_000);
    expect(tick(s, s.at + REST_MS).used).toBe(0);
  });

  it('dam olish tugaguncha turadi (qayta ochsa ham), keyin hisob yangidan', () => {
    const s: RestState = { used: 600_000, at: T0, until: T0 + REST_MS };
    expect(due(s, 10, T0 + 60_000)?.until).toBe(s.until);
    expect(due(s, 10, T0 + REST_MS)).toBeNull();
    expect(tick(s, T0 + REST_MS)).toEqual({ used: 0, at: T0 + REST_MS, until: 0 });
  });

  it('telefon soati orqaga surilsa ham osilib qolmaydi', () => {
    expect(tick({ used: 100, at: T0, until: 0 }, T0 - 5000)).toEqual({ ...FRESH, at: T0 - 5000 });
  });
});
