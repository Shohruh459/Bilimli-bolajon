import { beforeEach, describe, expect, it } from 'vitest';
import { PLANT_STAGES } from '../ui/garden-art';
import { STAGE_AT, niholView, pour } from './nihol';
import { addWater, getNihol, resetProgress, waterNihol } from './storage';

describe('niholView', () => {
  it('birinchi suvdayoq oʻsadi, 12-suvda mevali daraxt', () => {
    expect(niholView(0)).toEqual({ stage: 0, grown: 0 });
    expect(niholView(1).stage).toBe(1);
    expect(niholView(11).stage).toBe(4);
    expect(niholView(12)).toEqual({ stage: 5, grown: 0 });
  });

  it('keyingi suv yangi niholni boshlaydi, oʻsgan daraxt bogʻda qoladi', () => {
    expect(niholView(13)).toEqual({ stage: 1, grown: 1 });
    expect(niholView(24)).toEqual({ stage: 5, grown: 1 });
    expect(niholView(25)).toEqual({ stage: 1, grown: 2 });
  });

  it('bir nihol ichida hech qachon kichraymaydi; har bosqichning rasmi bor', () => {
    for (let n = 1; n < 12; n++)
      expect(niholView(n + 1).stage).toBeGreaterThanOrEqual(niholView(n).stage);
    expect(STAGE_AT).toHaveLength(PLANT_STAGES);
  });
});

describe('suv', () => {
  beforeEach(() => localStorage.clear());

  it('suv boʻlmasa quyilmaydi', () => {
    expect(pour({ water: 0, used: 3 })).toEqual({ water: 0, used: 3 });
    expect(waterNihol()).toEqual({ water: 0, used: 0 });
  });

  it('yigʻiladi, quyiladi, saqlanadi va tozalanadi', () => {
    addWater();
    addWater();
    expect(waterNihol()).toEqual({ water: 1, used: 1 });
    expect(getNihol()).toEqual({ water: 1, used: 1 });
    resetProgress();
    expect(getNihol()).toEqual({ water: 0, used: 0 });
  });

  it('buzilgan qiymatda ham ishlaydi', () => {
    localStorage.setItem('ilmli:v1:nihol', '{"water":"x","used":-4}');
    expect(getNihol()).toEqual({ water: 0, used: 0 });
  });
});
