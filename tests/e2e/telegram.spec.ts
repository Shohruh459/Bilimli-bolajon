import { expect, test, type Page } from '@playwright/test';
import { expectNoOverflow, openSettings, seedAge, shot, start } from './helpers';

const TG =
  '#tgWebAppData=user%3D%257B%2522id%2522%253A12345%257D&tgWebAppVersion=8.0&tgWebAppPlatform=ios';

/** Telegram ilovasidagi köprik: yuborilgan buyruqlar yoziladi. */
async function telegram(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as Record<string, unknown>;
    w.tg = [];
    w.TelegramWebviewProxy = {
      postEvent: (t: string, d: string) => (w.tg as unknown[]).push([t, JSON.parse(d)]),
    };
  });
}
const buyruqlar = (page: Page) =>
  page.evaluate(() => (window as unknown as { tg: [string, unknown][] }).tg);

test('Telegram: bola bexosdan yopmaydi, maʼlumot saqlanmaydi', async ({ page }, info) => {
  await telegram(page);
  await start(page, TG);
  const b = await buyruqlar(page);
  expect(b.map(([t]) => t)).toContain('web_app_ready');
  expect(b).toContainEqual(['web_app_setup_swipe_behavior', { allow_vertical_swipe: false }]);
  expect(b).toContainEqual(['web_app_setup_closing_behavior', { need_confirmation: true }]);

  await expect(page.getByTestId('choose-age')).toContainText('telefon ekraniga qöşing');
  await expectNoOverflow(page);
  await shot(page, info, '94-telegram-yosh');
  await page.getByTestId('age-5').click();
  await page.getByTestId('look-bog').click();
  await expect(page.getByTestId('garden')).toBeVisible();
  const saqlangan = await page.evaluate(
    () => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }),
  );
  expect(saqlangan).not.toContain('12345');
  expect(page.url()).not.toContain('tgWebAppData');
});

test('Telegram: ota-ona sahifasidan brauzerda oçiladi, yangilangaç ham', async ({ page }, info) => {
  await telegram(page);
  await seedAge(page, '5');
  await start(page, TG);
  await expect(page.getByTestId('garden')).toBeVisible();
  await page.reload();
  await page.getByTestId('start').click();
  await openSettings(page);
  await page.getByTestId('brauzerda').click();
  const url = new URL(page.url());
  expect(await buyruqlar(page)).toContainEqual([
    'web_app_open_link',
    { url: url.origin + url.pathname },
  ]);
  await page.getByTestId('ekranga').evaluate((e) => e.scrollIntoView());
  await shot(page, info, '95-telegram-ekranga');
});

test('oddiy brauzer: yöriqnoma bor, Telegram tugmasi yöq', async ({ page }) => {
  await seedAge(page, '5');
  await start(page);
  await openSettings(page);
  await expect(page.getByTestId('ekranga')).toContainText('iPhone');
  await expect(page.getByTestId('brauzerda')).toHaveCount(0);
});
