import { describe, expect, it } from 'vitest';
import { SHAPE_EXCLUSIVE, SHAPE_IDS, type ShapeId } from '../../content/shapes';
import { FIGURES, optionsFor } from './logic';

describe('Quramiz', () => {
  it('har rasm 5 shakldan, hammasi 300×300 ichida', () => {
    for (const f of FIGURES) {
      expect(f.pieces).toHaveLength(5);
      for (const { box } of f.pieces) {
        const [x, y, w, h] = box;
        expect(Math.min(x, y)).toBeGreaterThanOrEqual(5);
        expect(Math.max(x + w, y + h)).toBeLessThanOrEqual(295);
      }
    }
  });
  it('variantlar: 3 xil shakl; kvadrat toʻgʻri toʻrtburchak yoki romb bilan chiqmaydi', () => {
    for (const s of SHAPE_IDS)
      for (let n = 0; n < 40; n++) {
        const o = optionsFor(s, Math.random);
        expect(new Set(o).size).toBe(3);
        expect(o).toContain(s);
        for (const x of SHAPE_EXCLUSIVE as readonly (readonly ShapeId[])[])
          if (x.includes(s)) expect(o.filter((k) => x.includes(k))).toEqual([s]);
      }
  });
});
