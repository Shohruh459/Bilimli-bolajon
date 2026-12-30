import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  addStar,
  addPlay,
  bestLevel,
  getLook,
  getSettings,
  getStars,
  getStarsTotal,
  onSettingsChange,
  resetProgress,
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
