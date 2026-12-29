import { describe, expect, it } from 'vitest';
import { levelSums, makeRounds, OPTIONS, SUM_LEVELS } from './logic';

/** Takrorlanadigan tasodif (LCG) */
const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

describe('Qoʻshish — ayirish mantigʻi', () => {
  it.each(SUM_LEVELS)('$level-daraja: barcha misollar toʻgʻri va chegarada', (level) => {
    for (const s of levelSums(level)) {
      expect(s.op).toBe(level.op);
      expect(s.answer).toBe(s.op === '+' ? s.a + s.b : s.a - s.b);
      expect(s.b).toBeGreaterThanOrEqual(1);
      expect(s.answer).toBeGreaterThanOrEqual(1);
      expect(Math.max(s.a, s.answer)).toBeLessThanOrEqual(level.max);
    }
  });

  it('1-daraja 5 gacha, 2-daraja faqat 5 dan katta yigʻindilar', () => {
    expect(levelSums(SUM_LEVELS[0]!)).toHaveLength(10);
    expect(levelSums(SUM_LEVELS[1]!).every((s) => s.answer > 5)).toBe(true);
  });

  it.each(SUM_LEVELS)('$level-daraja: raundlar takrorsiz, variantlar toʻgʻri', (level) => {
    for (let seed = 1; seed <= 200; seed++) {
      const rounds = makeRounds(level, seeded(seed));
      expect(rounds).toHaveLength(level.rounds);
      expect(new Set(rounds.map((r) => r.id)).size).toBe(level.rounds);
      rounds.forEach((r, i) => {
        if (i > 0) expect(r.answer, `seed ${seed}`).not.toBe(rounds[i - 1]!.answer);
        expect(new Set(r.options).size).toBe(OPTIONS);
        expect(r.options).toContain(r.answer);
        for (const o of r.options) {
          expect(o).toBeGreaterThanOrEqual(1);
          expect(o).toBeLessThanOrEqual(level.max);
          expect(Math.abs(o - r.answer)).toBeLessThanOrEqual(2);
        }
      });
    }
  });
});
