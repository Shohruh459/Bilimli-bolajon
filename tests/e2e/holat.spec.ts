import { expect, test, type Page } from '@playwright/test';
import { openSettings, seedAge, shot, start } from './helpers';

const bilim = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem('ilmli:v1:bilim') ?? '{"oyin":{}}').oyin);

/** [manzil, öyin ekrani, tugma atributi, qaysi öyinga yoziladi] */
const OYINLAR = [
  ['ranglar/1', 'colors-game', 'data-color', 'ranglar'],
  ['ranglar/gul', 'plant-game', 'data-color', 'ranglar'],
  ['shakllar/qur', 'build-game', 'data-shape', 'shakllar'],
  ['hayvonlar/bekin', 'hide-game', 'data-animal', 'hayvonlar'],
  ['ketma-ketlik/1', 'sequence-game', 'data-elem', 'ketma-ketlik'],
  ['oqish/1', 'read-game', 'data-word', 'oqish'],
  ['qoshish-ayirish/1', 'sum-game', 'data-n', 'qoshish-ayirish'],
  ['soat/1', 'clock-game', 'data-t', 'soat'],
  ['mantiq/1', 'riddle-game', 'data-id', 'mantiq'],
] as const;

for (const [yol, ekran, attr, oyin] of OYINLAR)
  test(`${yol}: faqat birinçi javob yoziladi`, async ({ page }) => {
    await start(page, `#/oyin/${yol}`);
    const game = page.getByTestId(ekran);
    await expect(game).toHaveAttribute('data-target', /.+/, { timeout: 15_000 });
    const t = await game.getAttribute('data-target');
    const javoblar = async () =>
      Object.values((await bilim(page))[oyin] ?? {}).flat() as (1 | string)[];
    // Avval xato, keyin töğri: bitta yozuv qoladi va u xato
    await game.locator(`button[${attr}]:not([${attr}="${t}"])`).first().click();
    await expect.poll(async () => (await javoblar()).length).toBe(1);
    await expect(page.locator('.is-busy')).toHaveCount(0, { timeout: 15_000 });
    await game.locator(`button[${attr}="${t}"]`).first().click();
    await page.waitForTimeout(300);
    const j = await javoblar();
    expect(j).toHaveLength(1);
    expect(j[0]).not.toBe(1);
  });

test('söz yasaş: söz uçun bitta yozuv', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem('ilmli:v1:stars', JSON.stringify({ 'oqish.1': 3 })),
  );
  await start(page, '#/oyin/oqish/2');
  const game = page.getByTestId('read-game');
  await expect(game).toHaveAttribute('data-parts', /.+/, { timeout: 15_000 });
  const parts = (await game.getAttribute('data-parts'))!.split('-');
  for (const p of parts) await game.locator(`[data-part="${p}"]:not(.is-used)`).first().click();
  await expect.poll(async () => (await bilim(page)).oqish).toEqual({ yasa: [1] });
});

test('ota-ona ekrani: bola holati, adaşişlar va uydagi maşq', async ({ page }, info) => {
  await seedAge(page, '5');
  await page.addInitScript(() => {
    const kun = (ago: number) => {
      const d = new Date();
      d.setDate(d.getDate() - ago);
      return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
        .map((n) => String(n).padStart(2, '0'))
        .join('-');
    };
    const ok = [1, 1, 1, 1, 1];
    localStorage.setItem(
      'ilmli:v1:bilim',
      JSON.stringify({
        oyin: {
          harflar: { b: ['d', 'd', 1], d: ['b', 1], a: [1, 1], e: [1, 1], f: ['', ''], g: [1, 1] },
          raqamlar: { n1: ok, n2: ok },
          'ketma-ketlik': { AB: ['', '', '', '', 1, 1, '', ''] },
        },
        kun: { [kun(0)]: { raqamlar: [10, 10] }, [kun(9)]: { raqamlar: [5, 10] } },
      }),
    );
    localStorage.setItem('ilmli:v1:stars', JSON.stringify({ 'harflar.1': 4, 'raqamlar.1': 3 }));
  });
  await start(page);
  await openSettings(page);
  const qator = (nom: string) => page.locator('.nt-games li').filter({ hasText: nom });
  await expect(qator('Harflar')).toContainText('Örganyapti');
  await expect(qator('Harflar')).toContainText('B va D ni adaştiradi');
  await expect(qator('Harflar')).toContainText('Qiyin: F');
  await expect(qator('Raqamlar')).toContainText('Biladi');
  await expect(qator('Raqamlar')).toContainText('Ötgan haftadan yaxşiroq');
  await expect(qator('Ketma-ketlik')).toContainText('Yordam kerak');
  await expect(qator('Çiziqlar')).toContainText('baholanmaydi');
  await expect(page.getByTestId('tavsiya')).toContainText('Uyda birga: «Ketma-ketlik»');
  await page.getByTestId('natijalar').scrollIntoViewIfNeeded();
  await shot(page, info, '92-bola-holati');
  await page.locator('.nt-games').evaluate((e) => e.scrollIntoView());
  await shot(page, info, '93-bola-holati');
});
