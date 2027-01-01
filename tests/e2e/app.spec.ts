import { expect, test } from '@playwright/test';
import {
  expectBigButtons,
  expectNoOverflow,
  expectTopbarFits,
  playColorRounds,
  seedAge,
  seedStars,
  shot,
  start,
} from './helpers';

test.describe('Start va audio unlock', () => {
  test('"Boşlaş" bosilganda AudioContext oçiladi va boş menyu çiqadi', async ({ page }, info) => {
    await page.goto('');
    await expect(page.getByTestId('start')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-audio', 'locked');
    await expectBigButtons(page);
    await shot(page, info, '01-start');

    await page.getByTestId('start').click();
    await expect(page.locator('html')).toHaveAttribute('data-audio', 'running');
    await expect(page.locator('.age-card')).toHaveCount(3);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '02-choose-age');
  });

  test('yoş bir marta tanlanadi: keyin töğri boğ oçiladi', async ({ page }) => {
    await start(page);
    await page.getByTestId('age-5').click();
    await page.getByTestId('look-bog').click();
    await expect(page.getByTestId('garden')).toHaveAttribute('data-age', '5');
    await page.reload();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('garden')).toHaveAttribute('data-age', '5');
    await expect(page.getByTestId('choose-age')).toHaveCount(0);
  });

  test('çuqur havola avval start ekraniga, keyin söralgan joyga olib boradi', async ({ page }) => {
    await seedAge(page, '3-4');
    await start(page, '#/yosh/3-4');
    await expect(page.getByTestId('game-ranglar')).toBeVisible();
  });

  test('ilova nomi va til', async ({ page }) => {
    await page.goto('');
    await expect(page).toHaveTitle('Ilmli Bolajon');
    await expect(page.locator('html')).toHaveAttribute('lang', 'uz');
  });
});

test.describe('Yoş guruhlari', () => {
  test('diniy bölim tayyor bölgunça bolaga körinmaydi', async ({ page }) => {
    await start(page, '#/yosh/diniy');
    await expect(page.getByTestId('choose-age')).toBeVisible();
    await expect(page.getByText('Diniy')).toHaveCount(0);
  });

  test('laylakça eng kam öynalgan joyni körsatadi', async ({ page }) => {
    await seedAge(page, '3-4');
    await seedStars(page, { 'ranglar.1': 2, shakllar: 1 });
    await start(page, '#/yosh/3-4');
    await expect(page.getByTestId('guide')).toHaveAttribute('data-to', 'hayvonlar');
  });

  test('3–4 yoş menyusi', async ({ page }, info) => {
    await start(page);
    await page.getByTestId('age-3-4').click();
    await page.getByTestId('look-bog').click();
    await expect(page.getByTestId('game-ranglar')).toBeVisible();
    await expectBigButtons(page);
    await shot(page, info, '03-age-3-4');
  });
});

test.describe('Ranglarni topiş', () => {
  test('daraja tanlaş: faqat 1-daraja oçiq, yopiq daraja urişmaydi', async ({ page }, info) => {
    await start(page, '#/oyin/ranglar');
    await expect(page.getByTestId('colors-levels')).toBeVisible();
    await expect(page.getByTestId('level-1')).toHaveAttribute('data-open', 'true');
    await expect(page.getByTestId('level-2')).toHaveAttribute('data-open', 'false');
    await expect(page.getByTestId('level-3')).toHaveAttribute('data-open', 'false');
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '08-levels-new');

    // Yopiq darajani bosish — o'yin boshlanmaydi, shu ekranda qolamiz.
    await page.getByTestId('level-2').click();
    await page.waitForTimeout(400);
    await expect(page.getByTestId('colors-levels')).toBeVisible();
    await expect(page.getByTestId('colors-game')).toHaveCount(0);
  });

  test('1-daraja: xato javob urişmaydi, 5 raund → yulduz → yana öynaş', async ({ page }, info) => {
    await seedAge(page, '3-4');
    await start(page, '#/oyin/ranglar');
    await page.getByTestId('level-1').click();
    const game = page.getByTestId('colors-game');
    await expect(game).toHaveAttribute('data-level', '1');
    await expect(game).toHaveAttribute('data-target', /.+/, { timeout: 10_000 });
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '04-game');

    // Xato: shu raundda qolamiz, variantlar yo'qolmaydi.
    const target = (await game.getAttribute('data-target'))!;
    await page.locator(`.find-option:not([data-color="${target}"])`).first().click();
    await page.waitForTimeout(300);
    await expect(game).toHaveAttribute('data-target', target);
    await expect(page.locator('.find-option')).toHaveCount(3);
    for (const color of await page
      .locator('.find-option')
      .evaluateAll((els) => els.map((e) => e.getAttribute('data-color')))) {
      expect(['qizil', 'sariq', 'kok', 'yashil']).toContain(color);
    }

    await playColorRounds(page, 5);
    await expect(page.getByTestId('finish')).toContainText('× 1');
    await expect(page.getByTestId('finish-note')).toHaveCount(0);
    await expectBigButtons(page);
    await shot(page, info, '06-finish');

    // "Yana" — o'sha daraja qaytadan.
    await page.getByTestId('replay').click();
    await expect(page.getByTestId('colors-game')).toHaveAttribute('data-level', '1');
    // "Orqaga" — daraja tanlashga, u yerdan — yosh menyusiga.
    await page.getByRole('button', { name: 'Orqaga' }).click();
    await expect(page.getByTestId('colors-levels')).toBeVisible();
    await expect(page.getByTestId('level-1')).toContainText('1');
    await page.getByRole('button', { name: 'Orqaga' }).click();
    await expect(page.getByTestId('game-ranglar')).toContainText('1');
  });

  test('3-yulduz 2-darajani ochadi va bu yakunda aytiladi (progress saqlanadi)', async ({
    page,
  }, info) => {
    await seedStars(page, { 'ranglar.1': 2 });
    await start(page, '#/oyin/ranglar');
    await expect(page.getByTestId('level-2')).toHaveAttribute('data-open', 'false');
    await page.getByTestId('level-1').click();
    await playColorRounds(page, 5);
    await expect(page.getByTestId('finish-note')).toHaveText('2-daraja oçildi!');
    await shot(page, info, '09-finish-unlock');

    // Progress localStorage'da: menyuga qaytganda 2-daraja ochiq.
    const saved = await page.evaluate(() => localStorage.getItem('ilmli:v1:stars'));
    expect(JSON.parse(saved!)).toMatchObject({ 'ranglar.1': 3 });
    await page.getByTestId('to-menu').click();
    await expect(page.getByTestId('level-2')).toHaveAttribute('data-open', 'true');
  });

  test('2-daraja: töq sariq va binafşa qöşiladi', async ({ page }, info) => {
    await seedStars(page, { 'ranglar.1': 3 });
    await start(page, '#/oyin/ranglar/2');
    const game = page.getByTestId('colors-game');
    await expect(game).toHaveAttribute('data-level', '2');
    await expect(page.locator('.find-option')).toHaveCount(3);
    await shot(page, info, '10-level-2');
    await playColorRounds(page, 5);
  });

  test('3-daraja: 4 ta predmet, 10 rang, 6 raund', async ({ page }, info) => {
    await seedStars(page, { 'ranglar.1': 3, 'ranglar.2': 3 });
    await start(page, '#/oyin/ranglar');
    await expect(page.getByTestId('level-3')).toHaveAttribute('data-open', 'true');
    await shot(page, info, '11-levels-all-open');
    await page.getByTestId('level-3').click();
    const game = page.getByTestId('colors-game');
    await expect(game).toHaveAttribute('data-level', '3');
    await expect(page.locator('.find-option')).toHaveCount(4);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await expectTopbarFits(page); // 6 ta progress nuqtasi
    await shot(page, info, '12-level-3');

    // Barcha raundlarda yangi ranglar (pushti, jigarrang, oq, qora) albatta chiqadi.
    const targets: string[] = [];
    for (let round = 0; round < 6; round++) {
      await expect(game).toHaveAttribute('data-target', /.+/);
      const t = (await game.getAttribute('data-target'))!;
      targets.push(t);
      await page.locator(`.find-option[data-color="${t}"]`).click();
      if (round < 5) await expect(game).not.toHaveAttribute('data-target', t, { timeout: 10_000 });
    }
    for (const c of ['pushti', 'jigarrang', 'oq', 'qora']) expect(targets).toContain(c);
    await expect(page.getByTestId('finish')).toBeVisible({ timeout: 10_000 });
  });

  test('yopiq darajaga töğridan-töğri havola daraja tanlaşga qaytaradi', async ({ page }) => {
    await start(page, '#/oyin/ranglar/3');
    await expect(page.getByTestId('colors-levels')).toBeVisible();
    await expect(page.getByTestId('colors-game')).toHaveCount(0);
  });

  test('0-bosqichdagi eski yulduzlar 1-darajaga hisoblanadi', async ({ page }) => {
    await seedStars(page, { ranglar: 3 });
    await start(page, '#/oyin/ranglar');
    await expect(page.getByTestId('level-2')).toHaveAttribute('data-open', 'true');
  });
});

test.describe('Ota-ona darvozasi', () => {
  test('qisqa bosiş oçmaydi, 3 soniya bosib turiş oçadi', async ({ page }, info) => {
    await seedAge(page, '3-4');
    await start(page);
    const gateBtn = page.getByTestId('parent-gate');
    await gateBtn.dispatchEvent('pointerdown');
    await page.waitForTimeout(500);
    await gateBtn.dispatchEvent('pointerup');
    await expect(page.locator('.gate__tip')).toBeVisible();
    await page.waitForTimeout(3000);
    await expect(page.getByTestId('settings')).toHaveCount(0);

    await gateBtn.dispatchEvent('pointerdown');
    await expect(page.getByTestId('settings')).toBeVisible({ timeout: 5000 });
    await expectBigButtons(page);
    await shot(page, info, '07-settings');
    await expect(page.getByTestId('videolar')).toContainText('ustoz');
    await expect(page.getByTestId('yordam')).toHaveCount(0); // karta hali qöyilmagan
    await expectTopbarFits(page);
    // Sunʼiy ovoz fayllari boʻlsa — ota-onaga oshkor qilinadi (soni + model muallifi).
    const synthetic = (await page.getByTestId('synthetic-count').textContent())!;
    if (synthetic === 'yöq') await expect(page.getByTestId('synthetic-credit')).toHaveCount(0);
    else {
      await expect(page.getByTestId('synthetic-credit')).toContainText('sunʼiy');
      await expect(page.getByTestId('synthetic-credit')).toContainText('Gapiring (Gapi)');
    }

    const toggle = page.getByTestId('sound-toggle');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');

    // Yosh shu yerda o'zgaradi → boshqa bog'
    await expect(page.getByTestId('set-age-3-4')).toHaveAttribute('aria-pressed', 'true');
    await page.getByTestId('set-age-6-7').click();
    await expect(page.getByTestId('set-age-6-7')).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Orqaga' }).click();
    await expect(page.getByTestId('garden')).toHaveAttribute('data-age', '6-7');
  });

  test('sozlamalarga töğridan-töğri havola işlamaydi', async ({ page }) => {
    await start(page, '#/sozlamalar');
    await expect(page.getByTestId('choose-age')).toBeVisible();
    await expect(page.getByTestId('settings')).toHaveCount(0);
  });
});

test('iPhone tixo rejimi: audio seansi "playback" böladi', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'audioSession', { value: { type: 'auto' } }),
  );
  await start(page);
  const type = await page.evaluate(
    () => (navigator as Navigator & { audioSession?: { type: string } }).audioSession?.type,
  );
  expect(type).toBe('playback');
});
