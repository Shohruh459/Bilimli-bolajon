import { describe, expect, it } from 'vitest';
import { ALL_WORDS } from '../../content/words';
import { PHRASES } from '../../content/phrases';
import { mulberry32 } from '../../engine/random';
import { WORD_ART } from './art';
import { extraTiles, makeRounds, PICTURES, READ_LEVELS, ROUNDS } from './logic';

const VOWELS = /[aeiouö]/g;

describe('Böğinlab öqiş', () => {
  it.each(ALL_WORDS)('$id: har böğinda bitta unli, rasm va ovozi bor', (w) => {
    for (const p of w.parts) expect(p.match(VOWELS), p).toHaveLength(1);
    expect(WORD_ART[w.id]).toMatch(/href="[^"]+"/);
    const full = w.parts.join('');
    const text = PHRASES[w.voice].text;
    expect(text.toLowerCase()).toBe(`${w.parts.join('-')}. ${full}!`);
    expect(extraTiles(w).length).toBeGreaterThan(2);
  });

  it('ortiqça böğin boşqa söz yasamaydi', () => {
    const baliq = ALL_WORDS.find((w) => w.id === 'baliq')!;
    expect(extraTiles(baliq)).not.toContain('nan');
  });

  it.each(READ_LEVELS)('$level-daraja: raundlar töğri', (level) => {
    for (let seed = 1; seed <= 150; seed++) {
      const rounds = makeRounds(level, mulberry32(seed));
      expect(rounds).toHaveLength(ROUNDS);
      expect(new Set(rounds.map((r) => r.word.id)).size).toBe(ROUNDS);
      for (const r of rounds) {
        if (level.mode === 'top') {
          expect(r.pictures).toContain(r.word);
          expect(new Set(r.pictures.map((p) => p.id)).size).toBe(PICTURES);
        } else {
          expect(r.tiles).toHaveLength(r.word.parts.length + 1);
          expect(new Set(r.tiles).size).toBe(r.tiles.length);
          for (const p of r.word.parts) expect(r.tiles).toContain(p);
        }
      }
    }
  });
});
