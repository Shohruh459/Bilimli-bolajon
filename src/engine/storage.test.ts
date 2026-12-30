import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  addStar,
  addPlay,
  bestLevel,
  bolaNomi,
  ENG_KOP_BOLA,
  getAge,
  getBolalar,
  getLook,
  getSettings,
  getStars,
  getStarsTotal,
  hozirgiBola,
  nomlaBola,
  ochirBola,
  onSettingsChange,
  qoshBola,
  resetProgress,
  tanlaBola,
  weekPlays,
  updateSettings,
} from './storage';

describe('storage', () => {
  beforeEach(() => localStorage.clear());

  it('sozlamalar default qiymat bilan', () => {
    expect(getSettings()).toEqual({ sound: true });
  });

  it('updateSettings saqlaydi va tinglovchilarni chaqiradi', () => {
    const fn = vi.fn();
    const off = onSettingsChange(fn);
    updateSettings({ sound: false });
    expect(getSettings().sound).toBe(false);
    expect(fn).toHaveBeenCalledWith({ sound: false });
    off();
  });

  it('koʻrinish: tanlanmagan yoki notoʻgʻri boʻlsa null', () => {
    expect(getLook()).toBeNull();
    updateSettings({ look: 'koinot' });
    expect(getLook()).toBe('koinot');
    localStorage.setItem('ilmli:v1:settings', '{"look":"dengiz"}');
    expect(getLook()).toBeNull();
  });

  it('buzilgan JSON da default qaytaradi', () => {
    localStorage.setItem('ilmli:v1:settings', '{buzuq');
    expect(getSettings().sound).toBe(true);
  });

  it('yulduzlar oʻyin boʻyicha hisoblanadi va tozalanadi', () => {
    expect(getStars('ranglar')).toBe(0);
    addStar('ranglar');
    expect(addStar('ranglar')).toBe(2);
    expect(getStars('boshqa')).toBe(0);
    resetProgress();
    expect(getStars('ranglar')).toBe(0);
  });
});

describe('getStarsTotal', () => {
  beforeEach(() => localStorage.clear());

  it('eski kalit va daraja kalitlarini jamlaydi, boshqa oʻyinlarni emas', () => {
    addStar('ranglar');
    addStar('ranglar.1');
    addStar('ranglar.2');
    addStar('ranglarx');
    addStar('shakllar.1');
    expect(getStarsTotal('ranglar')).toBe(3);
    expect(getStarsTotal('shakllar')).toBe(1);
    expect(getStarsTotal('yoq')).toBe(0);
  });
});

describe('natijalar', () => {
  it('haftalik hisob: 7 kun, eskisidan bugungacha, oy chegarasidan oʻtadi', () => {
    localStorage.clear();
    addPlay(new Date(2026, 11, 26, 9));
    addPlay(new Date(2027, 0, 1, 8));
    addPlay(new Date(2027, 0, 1, 20));
    const w = weekPlays(new Date(2027, 0, 1, 21));
    expect(w.map((d) => d.count)).toEqual([1, 0, 0, 0, 0, 0, 2]);
    expect(w.at(-1)!.weekday).toBe(5);
  });

  it('eng baland daraja faqat daraja kalitlaridan olinadi', () => {
    localStorage.clear();
    addStar('sanash.1');
    addStar('sanash.2');
    addStar('sanash.orik');
    expect(bestLevel('sanash')).toBe(2);
    expect(bestLevel('soat')).toBe(0);
  });

  it('tozalash kunlik hisobni ham oʻchiradi', () => {
    addStar('ranglar.1');
    resetProgress();
    expect(weekPlays(new Date()).every((d) => d.count === 0)).toBe(true);
  });
});

describe('bolalar', () => {
  beforeEach(() => localStorage.clear());

  it('eski foydalanuvchining yulduzlari 1-bolada qoladi, yangi bola noldan boshlaydi', () => {
    updateSettings({ age: '5', look: 'koinot' });
    addStar('ranglar.1');
    qoshBola();
    expect(hozirgiBola().id).toBe(2);
    expect([getAge(), getLook(), getStarsTotal('ranglar')]).toEqual([null, null, 0]);
    updateSettings({ age: '3-4', look: 'ormon' });
    addStar('ranglar.1');
    addStar('ranglar.1');
    tanlaBola(1);
    expect([getAge(), getLook(), getStarsTotal('ranglar')]).toEqual(['5', 'koinot', 1]);
    expect(getLook(2)).toBe('ormon');
    expect(weekPlays(new Date()).at(-1)!.count).toBe(1);
    resetProgress(); // faqat tanlangan bolaniki
    tanlaBola(2);
    expect(getStarsTotal('ranglar')).toBe(2);
  });

  it('ovoz sozlamasi hamma bolaga umumiy', () => {
    qoshBola();
    updateSettings({ sound: false });
    tanlaBola(1);
    expect(getSettings().sound).toBe(false);
    updateSettings({ sound: true });
    tanlaBola(2);
    expect(getSettings().sound).toBe(true);
  });

  it('ism: tozalanadi va qisqartiriladi, boʻsh boʻlsa tartib raqami', () => {
    expect(bolaNomi(hozirgiBola())).toBe('1-bola');
    nomlaBola(1, '  Ali   Vali  ');
    expect(bolaNomi(hozirgiBola())).toBe('Ali Vali');
    nomlaBola(1, 'x'.repeat(50));
    expect(hozirgiBola().ism).toHaveLength(14);
  });

  it('oʻchirish: maʼlumoti ham ketadi, ovoz sozlamasi va boshqa bola qoladi', () => {
    updateSettings({ sound: false, age: '5' });
    qoshBola();
    updateSettings({ age: '3-4' });
    addStar('ranglar');
    ochirBola(1);
    expect(getBolalar().map((b) => b.id)).toEqual([2]);
    expect([getAge(), getSettings().sound, getStars('ranglar')]).toEqual(['3-4', false, 1]);
    ochirBola(2); // oxirgisi o'chmaydi
    expect(getBolalar()).toHaveLength(1);
    qoshBola();
    ochirBola(2);
    expect(Object.keys(localStorage).filter((k) => k.includes('b2:'))).toEqual([]);
  });

  it('chegara va buzilgan yozuv', () => {
    for (let i = 0; i < 9; i++) qoshBola();
    expect(getBolalar()).toHaveLength(ENG_KOP_BOLA);
    for (const v of ['{buzuq', '{"list":[null,{"id":"x"}]}', '[]', 'null']) {
      localStorage.setItem('ilmli:v1:bolalar', v);
      expect(hozirgiBola()).toEqual({ id: 1, ism: '' });
    }
  });
});
