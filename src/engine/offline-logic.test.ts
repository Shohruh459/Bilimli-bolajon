import { describe, expect, it } from 'vitest';
import { AGES } from '../content/ages';
import { PHRASES } from '../content/phrases';
import { neededFor } from './offline-logic';

const keys = Object.keys(PHRASES);

describe('ovozlarni yosh boʻyicha saqlash', () => {
  it('har ibora kamida bitta yoshda bor, umumiylari — hammasida', () => {
    for (const k of keys)
      expect(
        AGES.some((a) => neededFor(k, [a.id])),
        k,
      ).toBe(true);
    for (const a of AGES)
      for (const k of ['start.salom', 'praise.zor', 'hint.mana', 'dam.vaqti', 'yangi.guruh'])
        expect(neededFor(k, [a.id]), `${a.id} ${k}`).toBe(true);
  });

  it('boshqa yoshning ovozlari yuklanmaydi', () => {
    expect(neededFor('husnixat.yoz.a', ['3-4'])).toBe(false);
    expect(neededFor('ranglar.top.qizil', ['5'])).toBe(false);
    expect(neededFor('ranglar.top.qizil', ['5', '3-4'])).toBe(true);
  });

  it('oʻyinlararo ishlatiladigan guruhlar: qoʻshish natijasi, husnixat yordami, topishmoq javobi', () => {
    for (const k of ['raqamlar.bu.n5', 'chiziq.boshla', 'hayvon.sigir.nom'])
      expect(neededFor(k, ['6-7']), k).toBe(true);
  });
});
