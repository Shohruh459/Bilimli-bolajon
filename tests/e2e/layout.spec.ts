import { expect, test } from '@playwright/test';
import {
  expectApart,
  expectBigButtons,
  expectNoOverflow,
  seedAge,
  seedStars,
  start,
} from './helpers';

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

  test('yotiq telefonda misol va javoblar ustma-ust tushmaydi', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 360 });
    await seedStars(page, { 'qoshish-ayirish.1': 3 });
    await start(page, '#/oyin/qoshish-ayirish/2');
    await expect(page.getByTestId('sum-game')).toHaveAttribute('data-sum', /.+/, {
      timeout: 15_000,
    });
    // Eng ko'p joy oladigan holat: 9 ta predmet (3 qator)
    await page.evaluate(() => {
      const g = document.querySelector('.as-group')!;
      while (g.children.length < 9) g.append(g.children[0]!.cloneNode(true));
      document.querySelector<HTMLElement>('.as-table')!.dataset.size = 's';
    });
    await expectApart(page, '.as-group', '.as-option');
    await expectApart(page, '.as-item:nth-child(9)', '.as-option');
    await expectApart(page, '.as-table', '.as-line');
    await expectApart(page, '.as-group', '.topbar');
    await expectNoOverflow(page);
    await expectBigButtons(page);
  });

  test('yotiq telefonda böğinlar va rasm ustma-ust tuşmaydi', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 360 });
    await seedStars(page, { 'oqish.1': 3, 'oqish.2': 3 });
    await start(page, '#/oyin/oqish/3');
    await expect(page.locator('.rd-tile')).toHaveCount(4, { timeout: 15_000 });
    await expectApart(page, '.rd-card', '.rd-tile');
    await expectApart(page, '.rd-card', '.rd-slots');
    await expectApart(page, '.rd-card', '.topbar');
    await expectNoOverflow(page);
    await expectBigButtons(page);
  });

  test('yotiq telefonda sahna foni ikkala çetgaça yetadi', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 360 });
    await seedAge(page, '6-7');
    await start(page);
    await expect(page.getByTestId('garden')).toBeVisible();
    const tiles = await page
      .getByTestId('garden')
      .locator('.stage__bg image[href*="fon"]')
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON() as DOMRect));
    expect(Math.min(...tiles.map((r) => r.left))).toBeLessThanOrEqual(0);
    expect(Math.max(...tiles.map((r) => r.right))).toBeGreaterThanOrEqual(800);
  });
});
