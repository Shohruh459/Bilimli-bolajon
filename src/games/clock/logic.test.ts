import { describe, expect, it } from 'vitest';
import { mulberry32 } from '../../engine/random';
import { angles, CLOCK_LEVELS, makeRounds, timeId, wrapHour } from './logic';

describe('Soat mantigʻi', () => {
  it('millar burchagi', () => {
    expect(angles({ h: 3, half: false })).toEqual({ hour: 90, minute: 0 });
    expect(angles({ h: 12, half: false })).toEqual({ hour: 0, minute: 0 });
    expect(angles({ h: 12, half: true })).toEqual({ hour: 15, minute: 180 });
    expect(angles({ h: 5, half: true })).toEqual({ hour: 165, minute: 180 });
  });

  it('12 dan keyin 1, 1 dan oldin 12', () => {
    expect([wrapHour(13), wrapHour(0), wrapHour(12), wrapHour(18)]).toEqual([1, 12, 12, 6]);
  });

  it.each(CLOCK_LEVELS)('$level-daraja: raundlar va variantlar takrorsiz', (level) => {
    for (let seed = 1; seed <= 200; seed++) {
      const rounds = makeRounds(level, mulberry32(seed));
      expect(rounds).toHaveLength(level.rounds);
      expect(new Set(rounds.map((r) => r.id)).size).toBe(level.rounds);
      for (const r of rounds) {
        const ids = r.options.map(timeId);
        expect(new Set(ids).size).toBe(level.options);
        expect(ids).toContain(r.id);
        expect(r.half).toBe(level.half);
        for (const o of r.options) {
          expect(o.h).toBeGreaterThanOrEqual(1);
          expect(o.h).toBeLessThanOrEqual(12);
        }
      }
    }
  });
});
