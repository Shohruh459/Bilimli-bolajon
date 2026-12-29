import { describe, expect, it } from 'vitest';
import { mulberry32 } from '../../engine/random';
import { FRUITS, makeRounds } from './logic';

describe('Oʻrik terish mantigʻi', () => {
  it('pishgan oʻriklar har doim yetarli, 1–5 ning hammasi bor', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const rounds = makeRounds(mulberry32(seed));
      expect(rounds.map((r) => r.target).sort()).toEqual([1, 2, 3, 4, 5]);
      for (const r of rounds) {
        expect(r.ripe).toHaveLength(FRUITS);
        expect(r.ripe.filter(Boolean).length).toBeGreaterThanOrEqual(r.target);
      }
      expect(rounds[0]!.ripe.every(Boolean)).toBe(true);
    }
  });
});
