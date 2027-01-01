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
  it('shakllar oq kartada koʻrinadi (och rang ishlatilmaydi)', () => {
    const lum = (hex: string) =>
      [0.2126, 0.7152, 0.0722].reduce((sum, k, i) => {
        const c = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
        return sum + k * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      }, 0);
    for (const { color } of FIGURES.flatMap((f) => f.pieces))
      expect(1.05 / (lum(color) + 0.05), color).toBeGreaterThan(1.3);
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
