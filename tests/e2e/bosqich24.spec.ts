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

const LAND = { width: 800, height: 360 };
const fits = async (page: Page) => {
  await expectBigButtons(page);
  await expectNoOverflow(page);
  await expectTopbarFits(page);
  // Maydon ekrandan çiqmaydi va javob kartalari ustiga tuşmaydi
  const over = await page.evaluate(() => {
    const box = (s: string) => document.querySelector(s)?.getBoundingClientRect();
    const a = box('.rs-square, .rs-lawn, .tm-text');
    const b = box('.rs-options .rs-option');
    if (!a) return null;
    if (a.left < 0 || a.right > innerWidth || a.bottom > innerHeight) return 'ekrandan çiqdi';
    if (b && a.right > b.left + 1 && a.bottom > b.top + 1) return 'kartalar ustida';
    return null;
  });
  expect(over).toBeNull();
};
/** Kerakli javobni bosib, `rounds` raundni öynab beradi */
async function playThrough(page: Page, testId: string, attr: string, rounds: number) {
  const game = page.getByTestId(testId);
  for (let i = 0; i < rounds; i++) {
    await expect(game).toHaveAttribute('data-round', String(i), { timeout: 20_000 });
    await expect(page.locator('.is-correct')).toHaveCount(0);
    const t = await game.getAttribute('data-target');
    await page.locator(`[data-${attr}="${t}"]`).click();
  }
  await expect(page.getByTestId('finish')).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('.finish__count')).toContainText('1');
}

test.describe('Boğdagi kiçik öyinlar (3–4)', () => {
  test('Gul ekiş: 6 lola unib çiqadi', async ({ page }, info) => {
    test.setTimeout(120_000);
    await start(page, '#/oyin/ranglar');
    await expectBigButtons(page);
    await shot(page, info, '80-ranglar-daraja');
    await page.getByTestId('extra-gul').click();
    const game = page.getByTestId('plant-game');
    await expect(game).toHaveAttribute('data-round', '0', { timeout: 10_000 });
    await fits(page);
    await shot(page, info, '80-gul');
    const t = await game.getAttribute('data-target');
    await page.locator(`.gl-option:not([data-color="${t}"])`).first().click();
    await expect(page.locator('.gl-flower')).toHaveCount(0); // xato — gul ekilmaydi
    await expect(page.locator('.is-busy')).toHaveCount(0);
    await playThrough(page, 'plant-game', 'color', 6);
  });

  test('Bekinmaçoq: «Hayvonlar» içida ikki karta; 5 hayvon topiladi', async ({ page }, info) => {
    test.setTimeout(120_000);
    await start(page, '#/oyin/hayvonlar');
    await expect(page.getByTestId('extra-tanishuv')).toBeVisible();
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '81-hayvon-daraja');
    const size = page.viewportSize()!;
    await page.setViewportSize(LAND); // röyxat vertikal suriladi
    await expectBigButtons(page);
    await shot(page, info, '81-hayvon-daraja-yotiq');
    await page.setViewportSize(size);
    await page.getByTestId('extra-bekin').click();
    const game = page.getByTestId('hide-game');
    await expect(game).toHaveAttribute('data-round', '0', { timeout: 10_000 });
    await fits(page);
    await page.waitForTimeout(1200); // möralaş tugasin
    await shot(page, info, '82-bekin');
    const t = await game.getAttribute('data-target');
    await page.locator(`.bk-spot:not([data-animal="${t}"])`).first().click();
    await expect(game).toHaveAttribute('data-round', '0');
    await playThrough(page, 'hide-game', 'animal', 5);
  });

  test('Quramiz: har safar boşqa rasm yiğiladi', async ({ page }, info) => {
    test.setTimeout(120_000);
    await start(page, '#/oyin/shakllar');
    await expectBigButtons(page);
    await page.getByTestId('extra-qur').click();
    const game = page.getByTestId('build-game');
    await expect(game).toHaveAttribute('data-round', '0', { timeout: 10_000 });
    await expect(game).toHaveAttribute('data-figure', 'uycha');
    await fits(page);
    await shot(page, info, '83-qur');
    await playThrough(page, 'build-game', 'shape', 5);
    await page.getByTestId('replay').click();
    await expect(game).toHaveAttribute('data-figure', 'mashina');
  });

  for (const [id, mode, testId] of [
    ['ranglar', 'gul', 'plant-game'],
    ['hayvonlar', 'bekin', 'hide-game'],
    ['shakllar', 'qur', 'build-game'],
  ] as const)
    test(`${testId}: yotiq telefonda siğadi`, async ({ page }, info) => {
      await page.setViewportSize(LAND);
      await start(page, `#/oyin/${id}/${mode}`);
      await expect(page.getByTestId(testId)).toHaveAttribute('data-round', '0', {
        timeout: 10_000,
      });
      await page.waitForTimeout(1200);
      await shot(page, info, `84-${mode}-yotiq`);
      await fits(page);
    });
});

test.describe('6–7: Topişmoqlar', () => {
  test('1-daraja: ortiqçasini topadi, 5 raund', async ({ page }, info) => {
    test.setTimeout(120_000);
    await start(page, '#/oyin/mantiq');
    await expect(page.getByTestId('riddle-levels')).toBeVisible();
    await expectBigButtons(page);
    await page.getByTestId('level-1').click();
    await expect(page.getByTestId('riddle-game')).toHaveAttribute('data-round', '0', {
      timeout: 10_000,
    });
    await fits(page);
    await page.waitForTimeout(800);
    await shot(page, info, '85-mantiq-1');
    await playThrough(page, 'riddle-game', 'id', 5);
  });
  for (const n of [1, 2, 3])
    test(`${n}-daraja ekranga siğadi (tik va yotiq)`, async ({ page }, info) => {
      await seedStars(page, { 'mantiq.1': 3, 'mantiq.2': 3 });
      await start(page, `#/oyin/mantiq/${n}`);
      await expect(page.getByTestId('riddle-game')).toHaveAttribute('data-round', '0', {
        timeout: 10_000,
      });
      await page.waitForTimeout(800);
      await fits(page);
      await shot(page, info, `86-mantiq-${n}`);
      await page.setViewportSize(LAND);
      await fits(page);
      await shot(page, info, `87-mantiq-${n}-yotiq`);
    });
});

test('Boş harflar: Husnixat içidan oçiladi, orqaga — Husnixatga', async ({ page }, info) => {
  await start(page, '#/oyin/husnixat');
  await expectBigButtons(page);
  await expectTopbarFits(page);
  await shot(page, info, '88-husnixat-daraja');
  await page.getByTestId('extra-bosh').click();
  await expect(page.getByTestId('hx-bosh-levels')).toBeVisible();
  await page.getByTestId('level-1').click();
  await expect(page.getByTestId('hx-game')).toHaveAttribute('data-letter', 'o', {
    timeout: 10_000,
  });
  await expect(page.locator('.hx-print')).toHaveText('O');
  await fits(page);
  await shot(page, info, '89-bosh-o');
  await page.goBack();
  await expect(page.getByTestId('hx-bosh-levels')).toBeVisible();
  await page.getByRole('button', { name: 'Orqaga' }).click();
  await expect(page.getByTestId('hx-levels')).toBeVisible();
});

test.describe('Dam oliş eslatmasi', () => {
  const played = (page: Page, minutes: number, rest: number) =>
    page.addInitScript(
      ([m, r]) => {
        localStorage.setItem(
          'ilmli:v1:settings',
          JSON.stringify({ age: '3-4', look: 'bog', rest: r }),
        );
        if (!localStorage.getItem('ilmli:v1:dam'))
          localStorage.setItem(
            'ilmli:v1:dam',
            JSON.stringify({ used: m! * 60_000, at: Date.now(), until: 0 }),
          );
      },
      [minutes, rest],
    );

  test('vaqt tugasa — keyingi ekranda dam; qayta oçsa ham turadi; ota-ona davom ettiradi', async ({
    page,
  }, info) => {
    await played(page, 10, 10);
    await start(page);
    const dam = page.getByTestId('dam');
    await expect(dam).toBeVisible();
    await expectNoOverflow(page);
    await shot(page, info, '90-dam');
    await page.reload();
    await page.getByTestId('start').click();
    await expect(dam).toBeVisible({ timeout: 10_000 });
    await page.getByTestId('parent-gate').dispatchEvent('pointerdown');
    await expect(page.getByTestId('garden')).toBeVisible({ timeout: 6000 });
  });

  test('har bolaning vaqti alohida: biri dam olsa, ukasi öynay oladi', async ({ page }, info) => {
    await played(page, 10, 10);
    await page.addInitScript(() => {
      localStorage.setItem('ilmli:v1:b2:settings', JSON.stringify({ age: '5', look: 'ormon' }));
      localStorage.setItem(
        'ilmli:v1:settings',
        JSON.stringify({ age: '3-4', rest: 10, look: 'koinot' }),
      );
      if (!localStorage.getItem('ilmli:v1:bolalar'))
        localStorage.setItem(
          'ilmli:v1:bolalar',
          JSON.stringify({ hozir: 1, list: [1, 2].map((id) => ({ id, ism: '' })) }),
        );
    });
    await start(page);
    await page.getByTestId('kim-1').click();
    await expect(page.getByTestId('dam')).toBeVisible();
    await expectNoOverflow(page);
    await shot(page, info, '90-dam-koinot');
    await page.reload();
    await page.getByTestId('start').click();
    await page.getByTestId('kim-2').click();
    await expect(page.getByTestId('garden')).toHaveAttribute('data-age', '5');
    await expect(page.getByTestId('dam')).toHaveCount(0);
  });

  test('10 daqiqadan keyin özi oçiladi', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'ilmli:v1:settings',
        JSON.stringify({ age: '3-4', look: 'bog', rest: 10 }),
      );
      if (!localStorage.getItem('ilmli:v1:dam'))
        localStorage.setItem(
          'ilmli:v1:dam',
          JSON.stringify({ used: 600_000, at: Date.now(), until: Date.now() + 6000 }),
        );
    });
    await start(page);
    await page.getByTestId('dam-yana').click({ timeout: 15_000 });
    await expect(page.getByTestId('garden')).toBeVisible();
  });

  test('öyin öynalayotganda uzilmaydi; öçirilgan bölsa umuman çiqmaydi', async ({ page }) => {
    await played(page, 30, 0);
    await start(page, '#/oyin/ranglar/1');
    await expect(page.getByTestId('colors-game')).toBeVisible();
    // Öyin ortasida vaqt tugadi: ekran almaşmaguncha öyin davom etadi
    await page.evaluate(() => {
      localStorage.setItem(
        'ilmli:v1:settings',
        JSON.stringify({ age: '3-4', look: 'bog', rest: 10 }),
      );
    });
    await page.waitForTimeout(1500);
    await expect(page.getByTestId('colors-game')).toBeVisible();
    await expect(page.getByTestId('dam')).toHaveCount(0);
  });
});

test('ovozlar yoş böyiça saqlanadi; ota-ona hammasini saqlay oladi', async ({ page }, info) => {
  test.setTimeout(90_000);
  await seedAge(page, '5');
  await start(page);
  const saved = () =>
    page.evaluate(async () =>
      (await (await caches.open('ovoz')).keys()).map((r) => r.url.split('/').pop()!),
    );
  const has = async (re: RegExp) => (await saved()).some((u) => re.test(u));
  await expect.poll(() => has(/^harflar\./), { timeout: 20_000 }).toBe(true);
  await expect
    .poll(
      async () => {
        const a = (await saved()).length;
        await page.waitForTimeout(700);
        return (await saved()).length - a;
      },
      { timeout: 30_000 },
    )
    .toBe(0);
  const forAge = (await saved()).length;
  expect(await has(/^husnixat\./)).toBe(false);
  expect(await has(/^ranglar\./)).toBe(false);

  await page.getByTestId('parent-gate').dispatchEvent('pointerdown');
  await page.getByTestId('rest-15').click({ timeout: 6000 });
  await expect(page.getByTestId('rest-15')).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('save-all').click();
  await expect(page.getByTestId('save-all')).toContainText('Hammasi saqlandi', {
    timeout: 40_000,
  });
  expect((await saved()).length).toBeGreaterThan(forAge * 1.5);
  await shot(page, info, '91-ota-ona');
});
