import { describe, expect, it } from 'vitest';
import { gamesFor } from '../games/registry';
import { PLACE_ART } from '../ui/garden-art';
import { AGES } from './ages';
import { GARDEN } from './garden';

describe('bogʻ xaritasi', () => {
  it.each(AGES.map((a) => a.id))('%s: har oʻyinning joyi va rasmi bor', (age) => {
    expect(GARDEN[age].map((p) => p.game).sort()).toEqual(
      gamesFor(age)
        .map((g) => g.id)
        .sort(),
    );
    for (const p of GARDEN[age]) expect(PLACE_ART[p.game], p.game).toContain('<svg');
  });

  it.each(AGES.map((a) => a.id))('%s: joylar katta, sahna ichida va ustma-ust emas', (age) => {
    const list = GARDEN[age];
    for (const p of list) {
      expect(Math.min(p.w, p.h), p.game).toBeGreaterThanOrEqual(104);
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x + p.w).toBeLessThanOrEqual(360);
      expect(p.y, 'yuqori panel (112) ostida').toBeGreaterThanOrEqual(112);
      expect(p.y + p.h).toBeLessThanOrEqual(640);
    }
    for (const a of list)
      for (const b of list) {
        if (a === b) continue;
        const apart = a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y;
        expect(apart, `${a.game} / ${b.game}`).toBe(true);
      }
  });
});
