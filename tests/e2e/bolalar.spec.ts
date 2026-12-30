import { expect, test, type Page } from '@playwright/test';
import { expectBigButtons, expectNoOverflow, openSettings, seedAge, shot, start } from './helpers';

const nom = (p: Page, id: number) => p.getByTestId(`bola-${id}`);

test('har bolaning ismi, yoşi, dunyosi va yulduzi alohida', async ({ page }, info) => {
  await seedAge(page, '3-4');
  await start(page);
  await expect(page.getByTestId('garden')).toBeVisible(); // bitta bola — savol yo'q
  await page.evaluate(() => localStorage.setItem('ilmli:v1:stars', '{"ranglar.1":3}'));

  await openSettings(page);
  await page.getByTestId('bola-ism').fill('Ali');
  await expect(nom(page, 1)).toHaveText('Ali');
  await page.getByTestId('bola-qosh').click();
  await expect(nom(page, 2)).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('bola-ism').fill('<b>Oy</b>'); // matn, HTML emas
  await expect(nom(page, 2)).toHaveText('<b>Oy</b>');
  await page.getByTestId('bola-ism').fill('Oysha');
  await page.getByTestId('set-age-5').click();
  await page.getByTestId('bolalar').scrollIntoViewIfNeeded();
  await shot(page, info, '90-bolalar');

  await page.reload();
  await page.getByTestId('start').click();
  await page.goto('#/kim');
  await expect(page.locator('.kim-card')).toHaveText(['Ali', 'Oysha']);
  await expectBigButtons(page);
  await expectNoOverflow(page);
  await shot(page, info, '91-kim');

  await page.getByTestId('kim-2').click();
  await page.getByTestId('look-ormon').click();
  await expect(page.getByTestId('garden')).toHaveAttribute('data-age', '5');
  await expect(page.locator('html')).toHaveAttribute('data-look', 'ormon');
  await page.goto('#/kim');
  await page.getByTestId('kim-1').click();
  await expect(page.getByTestId('garden')).toHaveAttribute('data-age', '3-4');
  await expect(page.locator('html')).toHaveAttribute('data-look', 'bog');

  // Ilova qayta ochilganda bola o'zini tanlaydi
  await page.reload();
  await page.getByTestId('start').click();
  await expect(page.getByTestId('kim')).toBeVisible();
  await page.getByTestId('kim-1').click();

  await openSettings(page);
  await nom(page, 2).click();
  await page.getByTestId('bola-ochir').click();
  await expect(nom(page, 2)).toBeVisible(); // birinchi bosishda o'chmaydi
  await page.getByTestId('bola-ochir').click();
  await expect(nom(page, 2)).toHaveCount(0);
  await expect(page.getByTestId('bola-ochir')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('ilmli:v1:stars'))).toBe('{"ranglar.1":3}');
});

test('törtta bola: kartalar sig‘adi', async ({ page }, info) => {
  await seedAge(page, '3-4');
  await page.addInitScript(() => {
    const list = ['Muhammadyusufj', 'Oysha', '', 'Ibrohim'].map((ism, i) => ({ id: i + 1, ism }));
    localStorage.setItem('ilmli:v1:bolalar', JSON.stringify({ hozir: 1, list }));
  });
  await start(page, '#/yosh/3-4'); // oxirgi manzil boğ bölsa ham «Kim öynaydi?» çiqadi
  await expect(page.locator('.kim-card')).toHaveCount(4);
  await expectBigButtons(page);
  // Rasm kartada qirqiladi, şuning uçun kartalarning özi ölçanadi
  const oxirgi = (await page.getByTestId('kim-4').boundingBox())!;
  expect(oxirgi.y + oxirgi.height).toBeLessThanOrEqual(page.viewportSize()!.height);
  const card = (await page.getByTestId('kim-1').boundingBox())!;
  const ism = (await page.locator('.kim-card .look-card__title').first().boundingBox())!;
  expect(ism.x).toBeGreaterThanOrEqual(card.x); // uzun ism kartadan çiqmaydi
  await shot(page, info, '92-kim-4');
});
