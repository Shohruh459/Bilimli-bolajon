import { describe, expect, it } from 'vitest';
import { PHRASES } from '../../content/phrases';
import { EASY, clash, FLOWERS, makeRounds, ROUNDS } from './logic';

describe('Gul ekish', () => {
  it('6 xil rang; avval asosiy uch rang; variantlarda bir-biriga oʻxshash rang yoʻq', () => {
    for (let n = 0; n < 200; n++) {
      const rounds = makeRounds(Math.random);
      expect(new Set(rounds.map((r) => r.target)).size).toBe(ROUNDS);
      expect(rounds.slice(0, 3).every((r) => EASY.includes(r.target))).toBe(true);
      for (const { target, options } of rounds) {
        expect(new Set(options).size).toBe(3);
        expect(options).toContain(target);
        expect(options.some((c) => clash(c, target))).toBe(false);
      }
    }
  });
  it('har rang uchun ibora bor', () => {
    for (const c of FLOWERS) expect(PHRASES).toHaveProperty([`gul.ek.${c}`]);
  });
});
