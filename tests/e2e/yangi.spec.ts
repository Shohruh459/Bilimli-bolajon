import { expect, test, type Page } from '@playwright/test';
import {
  expectBigButtons,
  expectNoOverflow,
  expectTopbarFits,
  seedAge,
  seedStars,
  shot,
  start,
} from './helpers';

test.describe('Soat', () => {
  async function playClock(page: Page): Promise<void> {
    const game = page.getByTestId('clock-game');
    for (let i = 0; i < 6; i++) {
      await expect(page.locator('.ck-dots .dot').nth(i)).toHaveClass(/is-now/, {
        timeout: 15_000,
      });
      await expect(page.locator('.ck-option.is-correct')).toHaveCount(0);
      await page.locator(`.ck-option[data-t="${await game.getAttribute('data-target')}"]`).click();
      await expect(page.locator('.ck-option.is-correct')).toHaveCount(1);
    }
    await expect(page.getByTestId('finish')).toBeVisible({ timeout: 15_000 });
  }

  test('1-daraja: millarga qarab soatni topadi, 6 raund', async ({ page }, info) => {
    test.setTimeout(90_000);
    await start(page, '#/oyin/soat');
    await expect(page.getByTestId('clock-levels')).toBeVisible();
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await page.getByTestId('level-1').click();
    await expect(page.getByTestId('clock-game')).toHaveAttribute('data-target', /^\d+:00$/, {
      timeout: 10_000,
    });
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await expectTopbarFits(page);
    await shot(page, info, '70-soat-1');
    await playClock(page);
  });

  for (const [n, re] of [
    [2, /:00$/],
    [3, /:30$/],
  ] as const) {
    test(`${n}-daraja ekranga siğadi (tik va yotiq)`, async ({ page }, info) => {
      await seedStars(page, { 'soat.1': 3, 'soat.2': 3 });
      await start(page, `#/oyin/soat/${n}`);
      await expect(page.getByTestId('clock-game')).toHaveAttribute('data-target', re, {
        timeout: 10_000,
      });
      await expectBigButtons(page);
      await expectNoOverflow(page);
      await shot(page, info, `71-soat-${n}`);
      await page.setViewportSize({ width: 800, height: 360 });
      await expectBigButtons(page);
      await expectNoOverflow(page);
      await shot(page, info, `72-soat-${n}-yotiq`);
    });
  }
});

test.describe('Örik teriş', () => {
  test('«Sanaş» içidan oçiladi; xom örik joyida qoladi; 5 raund, yulduz', async ({
    page,
  }, info) => {
    test.setTimeout(120_000);
    await start(page, '#/oyin/sanash');
    await page.getByTestId('extra-orik').click();
    const game = page.getByTestId('pick-game');
    for (let r = 0; r < 5; r++) {
      await expect(game).toHaveAttribute('data-round', String(r), { timeout: 20_000 });
      if (r === 0) {
        await expectBigButtons(page);
        await expectNoOverflow(page);
        await expectTopbarFits(page);
        await shot(page, info, '73-orik');
      }
      if (r === 2) {
        await page.locator('.pk-fruit:not(.is-ripe)').first().click();
        await expect(game).toHaveAttribute('data-picked', '0');
      }
      const n = Number(await game.getAttribute('data-target'));
      for (let i = 1; i <= n; i++) {
        await page.locator('.pk-fruit.is-ripe:not(.is-picked)').first().click();
        await expect(game).toHaveAttribute('data-picked', String(i));
      }
      if (r === 3) await shot(page, info, '74-orik-savat');
    }
    await expect(page.getByTestId('finish')).toBeVisible({ timeout: 20_000 });
    await expect(page.locator('.finish__count')).toContainText('1');
  });

  test('yotiq telefonda ham siğadi', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 360 });
    await start(page, '#/oyin/sanash/orik');
    await expect(page.getByTestId('pick-game')).toHaveAttribute('data-round', '0', {
      timeout: 10_000,
    });
    await expectNoOverflow(page);
  });
});

test.describe('Jonli boğ', () => {
  test('laylakçaga tegsa uçib aylanadi va qaytib qönadi', async ({ page }) => {
    await seedAge(page, '6-7');
    await seedStars(page, { 'husnixat.1': 1, 'oqish.1': 1 }); // laylakça çapga qaraydi
    await start(page);
    await expect(page.locator('.kapalak')).toHaveCount(2);
    const stork = page.getByTestId('guide');
    await stork.click({ force: true }); // doim suzib turadi — "stable" kutilmaydi
    await expect(stork).toBeHidden();
    await expect(page.locator('.film__uch')).toHaveCount(1);
    // Kadr haqiqatan körinadi (çapga uçganda ham bölmasin 0 ölçam)
    const wing = (await page.locator('.film__uch svg').first().boundingBox())!;
    expect(Math.min(wing.width, wing.height)).toBeGreaterThan(60);
    await expect(stork).toBeVisible({ timeout: 6000 });
    await expect(page.locator('.film__uch')).toHaveCount(0);
    await expect(page.getByTestId('garden')).toBeVisible();
  });

  test('harakatni kamaytiriş yoqilgan bölsa kapalak ham, uçiş ham yöq', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await seedAge(page, '3-4');
    await start(page);
    await page.getByTestId('guide').click();
    await expect(page.locator('.kapalak')).toHaveCount(0);
    await expect(page.locator('.film__uch')).toHaveCount(0);
  });
});

test('ota-ona ekrani: hafta, öyinlar va tavsiya', async ({ page }, info) => {
  await seedAge(page, '3-4');
  await seedStars(page, { 'ranglar.1': 3, 'ranglar.2': 1, 'shakllar.1': 2, 'hayvonlar.1': 1 });
  await page.addInitScript(() => {
    const day = (ago: number) => {
      const d = new Date();
      d.setDate(d.getDate() - ago);
      return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
        .map((n) => String(n).padStart(2, '0'))
        .join('-');
    };
    localStorage.setItem(
      'ilmli:v1:kunlar',
      JSON.stringify({ [day(0)]: 3, [day(2)]: 5, [day(3)]: 1, [day(9)]: 8 }),
    );
  });
  await start(page);
  await page.getByTestId('parent-gate').dispatchEvent('pointerdown');
  const box = page.getByTestId('natijalar');
  await expect(box).toBeVisible({ timeout: 6000 });
  await expect(box.locator('.nt-lead')).toContainText('9 ta öyin');
  await expect(box.locator('.nt-week li')).toHaveCount(7);
  await expect(box.locator('.nt-games li').first()).toContainText('2-daraja');
  await expect(page.getByTestId('tavsiya')).toContainText('Katta — kiçik');
  await expectNoOverflowX(page);
  await shot(page, info, '75-natijalar');
});

async function expectNoOverflowX(page: Page): Promise<void> {
  const [sw, cw] = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.clientWidth,
  ]);
  expect(sw).toBeLessThanOrEqual(cw!);
}
