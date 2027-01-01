import { expect, test } from '@playwright/test';
import { expectNoOverflow, seedAge, seedStars, shot, start } from './helpers';

test.describe('yuklaniş', () => {
  test.use({ serviceWorkers: 'block' }); // route SW sörovlarini körmaydi

  test('sekin internet: foiz chiqadi va ösadi, keyin boğ oçiladi', async ({ page }, info) => {
    await seedAge(page, '5');
    await page.route(/\.mp3$/, async (r) => {
      await new Promise((ok) => setTimeout(ok, 150));
      await r.continue();
    });
    await start(page);
    const yuk = page.getByTestId('yuk');
    await expect(yuk).toContainText(/\d+%/);
    const n = async () => Number((await yuk.textContent())!.match(/(\d+)%/)![1]);
    const a = await n();
    await shot(page, info, '96-yuklash');
    expect(await n()).toBeGreaterThan(a);
    await expect(page.getByTestId('garden')).toBeVisible({ timeout: 30_000 });
    await expect(yuk).toHaveCount(0);
    // Ikkinçi marta kutilmaydi
    await page.reload();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('garden')).toBeVisible({ timeout: 4000 });
  });

  test('juda sekin internet: kutmasdan kirsa böladi', async ({ page }, info) => {
    await seedAge(page, '5');
    await page.route(/\.mp3$/, () => undefined); // javob yöq
    await start(page);
    await expect(page.getByTestId('kutmasdan')).toBeVisible({ timeout: 15_000 });
    await expectNoOverflow(page);
    await shot(page, info, '97-kutmasdan');
    await page.getByTestId('kutmasdan').click();
    await expect(page.getByTestId('garden')).toBeVisible();
  });

  test('internet uzilsa boğ baribir oçiladi', async ({ page }) => {
    await seedAge(page, '5');
    await page.route(/\.mp3$/, (r) => r.abort());
    await start(page);
    await expect(page.getByTestId('garden')).toBeVisible({ timeout: 8000 });
  });

  test('birinçi ekran: JS kelgunça ham yozuv bor; yangi versiya aytiladi', async ({
    page,
  }, info) => {
    await page.addInitScript(() => sessionStorage.setItem('ilmli:yangi', '1'));
    await page.route(/assets\/index-.*\.js$/, async (r) => {
      await new Promise((ok) => setTimeout(ok, 1200));
      await r.continue();
    });
    await page.goto('', { waitUntil: 'commit' });
    await expect(page.locator('.yuk')).toContainText('Yuklanmoqda');
    await expect(page.locator('.yuk')).toContainText('Yangi versiya oçilmoqda');
    await page.screenshot({ path: `screenshots/${info.project.name}-98-yangi-versiya.png` });
    await expect(page.getByTestId('start')).toBeVisible({ timeout: 15_000 });
  });
});

test('harf kartasi: heç bir harf çetidan kesilmaydi', async ({ page }, info) => {
  await seedAge(page, '5');
  await seedStars(page, { 'harflar.1': 3, 'harflar.2': 3, 'harflar.3': 3 });
  await start(page, '#/oyin/harflar/alifbo');
  const korilgan = new Set<string>();
  for (let i = 0; i < 4; i++) {
    await expect(page.locator('tspan').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    if (i === 3) await shot(page, info, '99-alifbo');
    const xs = await page.locator('svg:has(tspan)').evaluateAll((els) =>
      els.map((s) => {
        const b = s.querySelector('text')!.getBBox();
        return { t: s.textContent!, x: b.x, r: b.x + b.width };
      }),
    );
    for (const { t, x, r } of xs) {
      korilgan.add(t);
      expect(x, t).toBeGreaterThanOrEqual(1);
      expect(r, t).toBeLessThanOrEqual(119);
    }
    if (i < 3) await page.getByTestId('alifbo--1').click();
  }
  expect(korilgan.size).toBe(28);
});
