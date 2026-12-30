import { expect, test } from '@playwright/test';
import { expectBigButtons, expectNoOverflow, seedAge, shot, start } from './helpers';

test.describe('Körinişlar', () => {
  test('yoşdan keyin bola körinişni tanlaydi, keyin qayta söralmaydi', async ({ page }, info) => {
    await start(page);
    await page.getByTestId('age-3-4').click();
    await expect(page.locator('.look-card')).toHaveCount(3);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '80-korinish');
    await page.getByTestId('look-koinot').click();
    await expect(page.getByTestId('garden')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-look', 'koinot');
    await page.reload();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('garden')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-look', 'koinot');
  });

  test('eski foydalanuvçi: ilova boğda qolgan bölsa ham körinişni tanlaydi', async ({ page }) => {
    // 0.19 dan yangilangan ilova: yoş bor, körinişi yöq; manzil oxirgi öyindan keyingi boğ
    await page.addInitScript(() => {
      if (!localStorage.getItem('ilmli:v1:settings'))
        localStorage.setItem('ilmli:v1:settings', JSON.stringify({ age: '3-4' }));
    });
    await start(page, '#/yosh/3-4');
    await page.getByTestId('look-koinot').click();
    await expect(page.getByTestId('garden')).toHaveAttribute('data-age', '3-4');
    await expect(page.locator('html')).toHaveAttribute('data-look', 'koinot');
  });

  for (const look of ['koinot', 'ormon'])
    test(`${look}: hamma ekranlar`, async ({ page }, info) => {
      const s = (n: string) => shot(page, info, `81-${look}-${n}`);
      await seedAge(page, '3-4');
      await page.goto('');
      await page.evaluate((l) => {
        const k = 'ilmli:v1:settings';
        localStorage.setItem(k, JSON.stringify({ age: '3-4', look: l }));
        localStorage.setItem('ilmli:v1:nihol', JSON.stringify({ water: 1, used: 98 }));
      }, look);
      await page.reload();
      await expect(page.locator('[data-film="off"]')).toBeVisible({ timeout: 15_000 });
      await expectNoOverflow(page);
      await s('start');
      await page.getByTestId('start').click();
      for (const age of ['3-4', '5', '6-7']) {
        await page.goto(`#/yosh/${age}`);
        await expect(page.getByTestId('garden')).toHaveAttribute('data-age', age);
        await expectBigButtons(page);
        await expectNoOverflow(page);
        await s(age);
      }
      await page.getByTestId('guide').dispatchEvent('click');
      await expect(page.locator('.stork.is-away')).toHaveCount(1);
      await expect(page.locator('.stork.is-away')).toHaveCount(0, { timeout: 6000 });
      await page.getByTestId('to-nihol').click();
      await expect(page.getByTestId('nihol')).toBeVisible();
      await expectBigButtons(page);
      await s('nihol');
      await page.goto('#/oyin/ranglar/1');
      await expect(page.getByTestId('colors-game')).toHaveAttribute('data-target', /.+/, {
        timeout: 10_000,
      });
      await s('oyin');
      await page.goto('#/');
      await page.getByTestId('to-look').click();
      await expect(page.getByTestId(`look-${look}`)).toHaveAttribute('aria-pressed', 'true');
    });
});
