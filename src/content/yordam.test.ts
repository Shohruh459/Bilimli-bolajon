import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ruxsatli, type Video } from './videolar';
import { kartaKorinishi, YORDAM_KARTA, type YordamKarta } from './yordam';

const karta = YORDAM_KARTA as YordamKarta | null;

describe('Ixtiyoriy yordam', () => {
  it('karta boʻlsa: 16 raqam va notijoriy (NC) ovoz qolmagan', () => {
    if (!karta) return;
    const { license } = JSON.parse(readFileSync('src/assets/audio/uz/tts.json', 'utf8')) as {
      license: string;
    };
    expect(license, 'avval CC BY-NC ovozlarni almashtiring').not.toMatch(/NC/);
    expect(karta.raqam).toMatch(/^\d{16}$/);
    expect(karta.egasi).not.toBe('');
  });

  it('karta raqami toʻrttadan ajratiladi', () => {
    expect(kartaKorinishi('8600123412341234')).toBe('8600 1234 1234 1234');
  });
});

describe('Videolar', () => {
  const v: Video = { id: 'a', title: 'A', mb: 1, diniy: true, tekshirdi: null, sana: null };
  it('diniy video ustoz ruxsatisiz körinmaydi', () => {
    expect(ruxsatli([v, { ...v, tekshirdi: 'Ustoz' }])).toEqual([]);
    expect(ruxsatli([{ ...v, tekshirdi: 'Ustoz', sana: '2027-01-01' }])).toHaveLength(1);
    expect(ruxsatli([{ ...v, diniy: false }])).toHaveLength(1);
  });
});
