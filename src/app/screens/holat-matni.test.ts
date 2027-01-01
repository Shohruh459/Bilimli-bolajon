import { describe, expect, it } from 'vitest';
import { GAMES } from '../../games/registry';
import { MASHQ, MAVZU, UYDA } from './holat-matni';

describe('ota-ona ekrani: bola holati matnlari', () => {
  it('har öyinning mavzulari va uy maşqi bor yoki u maşq öyini', () => {
    for (const g of GAMES.filter((x) => !x.parent)) {
      expect(!!MAVZU[g.id] !== MASHQ.has(g.id), g.id).toBe(true);
      expect(!!UYDA[g.id], g.id).toBe(!!MAVZU[g.id]);
    }
  });

  it('matnlar yangi alifboda', () => {
    for (const t of [...Object.values(UYDA), ...Object.values(MAVZU).flatMap(Object.values)])
      expect(t).not.toMatch(/[ʻ'’ŋ]|sh|ch/i);
  });
});
