import { expect, test } from '@playwright/test';
import { seedAge, start } from './helpers';

test.describe('Joylashuv', () => {
  test('yotiq telefonda yosh kartalari ustma-ust tushmaydi', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 360 });
    await page.goto('');
    await page.getByTestId('start').click();
    await expect(page.locator('.age-card')).toHaveCount(3);
    const box = await page
      .locator('.age-card, .choose-age__note')
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON() as DOMRect));
    for (const [i, a] of box.entries()) {
      expect(a.bottom).toBeLessThanOrEqual(360);
      for (const b of box.slice(i + 1)) {
        const kesishadi =
          a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        expect(kesishadi).toBe(false);
      }
    }
  });

  test('yotiq telefonda oxirgi darajaga ham yetib borsa boʻladi', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 360 });
    await seedAge(page, '3-4');
    await start(page, '#/oyin/hayvonlar');
    const last = page.getByTestId('level-3');
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport({ ratio: 0.9 });
  });
});
