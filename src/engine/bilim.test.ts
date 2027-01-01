import { describe, expect, it } from 'vitest';
import { BOSH, holat, osish, OXIRGI, qosh, SAQLASH, type Bilim, type Javob } from './bilim';

const yoz = (l: readonly [string, Javob][], kun = '2027-01-01', b: Bilim = BOSH) =>
  l.reduce((s, [m, j]) => qosh(s, 'harflar', m, j, kun), b);
const marta = (n: number, m: string, j: Javob): [string, Javob][] =>
  Array.from({ length: n }, () => [m, j]);

describe('bola holati', () => {
  it('javob kam bölsa xulosa yöq', () => {
    expect(holat().daraja).toBe('kam');
    expect(holat(yoz(marta(5, 'a', 'b')).oyin.harflar)).toEqual({
      daraja: 'kam',
      adashadi: [],
      qiyin: [],
    });
  });

  it('ulushga qarab: biladi, örganyapti, yordam', () => {
    const d = (ok: number) =>
      holat(
        yoz(Array.from({ length: 10 }, (_, i): [string, Javob] => [`m${i % 5}`, i < ok ? 1 : '']))
          .oyin.harflar,
      ).daraja;
    expect([10, 8, 7, 6, 5, 0].map(d)).toEqual([
      'biladi',
      'biladi',
      'organyapti',
      'organyapti',
      'yordam',
      'yordam',
    ]);
  });

  it('bir xil adaşiş ikki marta bölsa juftlik; B→D va D→B — bitta', () => {
    const b = yoz([...marta(2, 'b', 'd'), ...marta(2, 'd', 'b'), ...marta(5, 'a', 1), ['e', 'a']]);
    const h = holat(b.oyin.harflar);
    expect(h.adashadi).toEqual([['b', 'd']]);
    expect(h.qiyin).toEqual([]); // juftlikdagilar takrorlanmaydi, bitta xato — hali qiyin emas
  });

  it('örgangaç eski xatolar unutiladi', () => {
    const b = yoz([
      ...marta(4, 'b', 'd'),
      ...marta(OXIRGI, 'b', 1),
      ...'aegh'.split('').flatMap((m) => marta(2, m, 1)),
    ]);
    expect(holat(b.oyin.harflar)).toEqual({ daraja: 'biladi', adashadi: [], qiyin: [] });
  });

  it('mavzusi kam öyinda ham xulosa çiqadi', () => {
    const b = yoz(marta(30, 'butun', 1));
    expect(b.oyin.harflar!.butun).toHaveLength(SAQLASH);
    expect(holat(b.oyin.harflar).daraja).toBe('biladi');
  });

  it('hafta farqi faqat ikkala haftada javob yetarli bölsa', () => {
    const eski = yoz([...marta(4, 'a', 1), ...marta(4, 'a', '')], '2026-12-25');
    expect(osish(eski.kun, 'harflar', ['2027-01-01'], ['2026-12-25'])).toBeNull();
    const b = yoz(marta(8, 'a', 1), '2027-01-01', eski);
    expect(osish(b.kun, 'harflar', ['2027-01-01'], ['2026-12-25'])).toBe(0.5);
  });

  it('kunlik hisob ikki haftadan oşmaydi', () => {
    let b = BOSH;
    for (let i = 1; i <= 20; i++) b = yoz([['a', 1]], `2027-01-${String(i).padStart(2, '0')}`, b);
    expect(Object.keys(b.kun)).toHaveLength(14);
    expect(b.kun['2027-01-20']).toEqual({ harflar: [1, 1] });
  });
});
