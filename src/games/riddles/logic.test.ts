import { describe, expect, it } from 'vitest';
import { PHRASES } from '../../content/phrases';
import { hasPic } from './art';
import {
  cellId,
  gridRounds,
  KINDS,
  oddRounds,
  riddleAnswer,
  riddleAsk,
  riddleRounds,
  RIDDLES,
  ROUNDS,
  type Kind,
  type PicId,
} from './logic';

const kindOf = (id: PicId) =>
  (Object.keys(KINDS) as Kind[]).find((k) => (KINDS[k] as readonly PicId[]).includes(id));

describe('Topishmoqlar', () => {
  it('ortiqcha: uchtasi bir turdan, bittasi boshqa; oʻyinchoq va osmon birga emas', () => {
    for (let n = 0; n < 200; n++) {
      const rounds = oddRounds(Math.random);
      expect(rounds).toHaveLength(ROUNDS);
      for (const r of rounds) {
        const kinds = r.items.map(kindOf);
        const odd = kindOf(r.answer);
        expect(new Set(r.items).size).toBe(4);
        expect(kinds.filter((k) => k === odd)).toHaveLength(1);
        expect(new Set(kinds).size).toBe(2);
        expect(kinds.includes('oyinchoq') && kinds.includes('osmon')).toBe(false);
      }
    }
  });
  it('boʻsh katak: javob yagona — ustun shakli va qator rangi', () => {
    for (let n = 0; n < 100; n++)
      for (const { cells, answer, options } of gridRounds(Math.random)) {
        expect(answer).toEqual({ shape: cells[1].shape, tone: cells[2].tone });
        expect(new Set(options.map(cellId)).size).toBe(3);
        expect(options.map(cellId)).toContain(cellId(answer));
      }
  });
  it('ogʻzaki: har topishmoqda savol, javob va rasm bor; variantlar takrorlanmaydi', () => {
    for (const id of RIDDLES) {
      expect(PHRASES).toHaveProperty([riddleAsk(id)]);
      expect(PHRASES).toHaveProperty([riddleAnswer(id)]);
      expect(hasPic(id), id).toBe(true);
    }
    for (const id of Object.values(KINDS).flat()) expect(hasPic(id), id).toBe(true);
    for (const r of riddleRounds(Math.random)) expect(new Set(r.options).size).toBe(3);
  });
});
