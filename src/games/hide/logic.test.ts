import { describe, expect, it } from 'vitest';
import { APART, FINDS, makeScene, SPOTS } from './logic';

describe('Bekinmachoq', () => {
  it('6 xil hayvon, 5 tasi qidiriladi, oʻxshash juftlar birga emas', () => {
    for (let n = 0; n < 300; n++) {
      const { spots, finds } = makeScene(Math.random);
      expect(new Set(spots).size).toBe(SPOTS);
      expect(new Set(finds).size).toBe(FINDS);
      expect(finds.every((f) => spots.includes(f))).toBe(true);
      for (const [a, b] of APART) expect(spots.includes(a) && spots.includes(b)).toBe(false);
    }
  });
});
