import { expect, test, type Page } from '@playwright/test';
import {
  expectBigButtons,
  expectNoOverflow,
  expectTopbarFits,
  seedStars,
  shot,
  start,
  trace,
} from './helpers';

/** Joriy harfning barcha chiziqlarini tartib bilan yozadi */
async function writeLetter(page: Page): Promise<void> {
  const svgEl = page.locator('.tp-svg');
  const strokes = await page.locator('.tp-dots').count();
  for (let k = 0; k < strokes; k++) {
    await expect(svgEl).toHaveAttribute('data-stroke', String(k));
    await trace(page);
  }
}

test.describe('6–7 yoş', () => {
  test('menyu: Husnixat, Qöşiş — ayiriş, Böğinlab öqiş', async ({ page }, info) => {
    await seedStars(page, {
      'oqish.1': 3,
      'oqish.2': 3,
      'oqish.3': 6,
      'qoshish-ayirish.1': 6,
      'qoshish-ayirish.2': 6,
    });
    await start(page);
    await page.getByTestId('age-6-7').click();
    await page.getByTestId('look-bog').click();
    await expect(page.getByTestId('game-husnixat')).toBeVisible();
    await expect(page.getByTestId('game-qoshish-ayirish')).toBeVisible();
    await expect(page.getByTestId('game-oqish')).toBeVisible();
    // Joy nomlari (yulduz soni bilan ham) ekran çetidan çiqmaydi
    for (const b of await page.locator('.place__name').all()) {
      const r = (await b.boundingBox())!;
      expect(r.x).toBeGreaterThanOrEqual(0);
      expect(r.x + r.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    }
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '60-age-6-7');
  });
});

test.describe('Husnixat', () => {
  test('1-daraja: o, n, a, i (tayoqça + nuqta), m — yoziladi; yulduz', async ({ page }, info) => {
    test.setTimeout(150_000);
    await start(page, '#/oyin/husnixat');
    await expect(page.getByTestId('hx-levels')).toBeVisible();
    await expect(page.locator('.lp-level')).toHaveCount(5);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await expectTopbarFits(page);
    await shot(page, info, '61-hx-levels');

    await page.getByTestId('level-1').click();
    const game = page.getByTestId('hx-game');
    for (const id of ['o', 'n', 'a', 'i', 'm']) {
      await expect(game).toHaveAttribute('data-letter', id, { timeout: 15_000 });
      if (id === 'a') {
        await expectNoOverflow(page);
        await expectTopbarFits(page);
        await shot(page, info, '62-hx-a');
      }
      if (id === 'i') {
        await trace(page);
        await expect(page.locator('.tp-svg')).toHaveAttribute('data-stroke', '1');
        await shot(page, info, '63-hx-i-dot');
        await trace(page);
        continue;
      }
      await writeLetter(page);
    }
    await expect(page.getByTestId('finish')).toBeVisible({ timeout: 15_000 });
  });

  test('5-daraja: ğ (qayrilma bilan), x (ikki chiziq), f', async ({ page }, info) => {
    test.setTimeout(150_000);
    await seedStars(page, {
      'husnixat.1': 3,
      'husnixat.2': 3,
      'husnixat.3': 3,
      'husnixat.4': 3,
    });
    await start(page, '#/oyin/husnixat');
    await page.getByTestId('level-5').click();
    const game = page.getByTestId('hx-game');
    for (const id of ['j', 'gg', 'z', 'v', 'x', 'f']) {
      await expect(game).toHaveAttribute('data-letter', id, { timeout: 15_000 });
      if (id === 'gg' || id === 'x' || id === 'f') await shot(page, info, `64-hx-${id}`);
      await writeLetter(page);
    }
    await expect(page.getByTestId('finish')).toBeVisible({ timeout: 15_000 });
  });
});

/** Joriy raundning to'g'ri javobini bosadi */
async function answer(page: Page): Promise<void> {
  const game = page.getByTestId('sum-game');
  const id = (await game.getAttribute('data-sum'))!;
  await page.locator(`.as-option[data-n="${await game.getAttribute('data-target')}"]`).click();
  await expect(page.locator('.as-option.is-correct')).toHaveCount(1);
  await expect(game.and(page.locator(`[data-sum="${id}"]`))).toHaveCount(0, { timeout: 15_000 });
}

test.describe('Qöşiş — ayiriş', () => {
  test('1-daraja: misol predmetlarga mos, 6 raund, yulduz', async ({ page }, info) => {
    test.setTimeout(120_000);
    await start(page, '#/oyin/qoshish-ayirish');
    await expect(page.getByTestId('sum-levels')).toBeVisible();
    await expect(page.locator('.lp-level')).toHaveCount(3);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await expectTopbarFits(page);
    await shot(page, info, '65-sum-levels');

    await page.getByTestId('level-1').click();
    const game = page.getByTestId('sum-game');
    for (let i = 0; i < 6; i++) {
      await expect(game).toHaveAttribute('data-sum', /\d\+\d/, { timeout: 15_000 });
      const [a, b] = (await game.getAttribute('data-sum'))!.split('+').map(Number);
      await expect(page.locator('.as-group').nth(0).locator('.as-item')).toHaveCount(a!);
      await expect(page.locator('.as-group').nth(1).locator('.as-item')).toHaveCount(b!);
      await expect(game).toHaveAttribute('data-target', String(a! + b!));
      if (i === 0) {
        await expectBigButtons(page);
        await expectNoOverflow(page);
        await expectTopbarFits(page);
        await page.waitForTimeout(800);
        await shot(page, info, '66-sum-1');
      }
      await answer(page);
    }
    await expect(page.getByTestId('finish')).toBeVisible({ timeout: 15_000 });
  });

  test('3-daraja: ayirilganlari xiralaşadi; 2 xatodan keyin sanab yordam beradi', async ({
    page,
  }, info) => {
    test.setTimeout(60_000);
    await seedStars(page, { 'qoshish-ayirish.1': 3, 'qoshish-ayirish.2': 3 });
    await start(page, '#/oyin/qoshish-ayirish/3');
    const game = page.getByTestId('sum-game');
    await expect(game).toHaveAttribute('data-sum', /\d+-\d/, { timeout: 15_000 });
    const [a, b] = (await game.getAttribute('data-sum'))!.split('-').map(Number);
    await expect(page.locator('.as-item')).toHaveCount(a!);
    await expect(page.locator('.as-item.is-part')).toHaveCount(b!);
    await expect
      .poll(() =>
        page
          .locator('.is-part')
          .last()
          .evaluate((e) => +getComputedStyle(e).opacity),
      )
      .toBeLessThan(0.3);
    await expectNoOverflow(page);
    await shot(page, info, '67-sum-3');

    const bad = page.locator(`.as-option:not([data-n="${a! - b!}"])`).first();
    for (let i = 0; i < 2; i++) {
      await bad.click();
      await expect(bad).toHaveClass(/is-busy/);
      await expect(bad).not.toHaveClass(/is-busy/, { timeout: 10_000 });
    }
    // Yordam: qolganlar raqam bilan sanaladi, oxirgisi — javob
    await expect(page.locator(`.as-item[data-n="${a! - b!}"]`)).toHaveCount(1, { timeout: 10_000 });
    await expect(page.locator('.as-item.is-part[data-n]')).toHaveCount(0);
    await answer(page);
  });
});

test.describe('Böğinlab öqiş', () => {
  test('1-daraja: sözni öqib rasmini topadi, 6 raund, yulduz', async ({ page }, info) => {
    test.setTimeout(120_000);
    await start(page, '#/oyin/oqish');
    await expect(page.getByTestId('read-levels')).toBeVisible();
    await expect(page.locator('.lp-level')).toHaveCount(3);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await expectTopbarFits(page);
    await shot(page, info, '68-read-levels');
    await page.getByTestId('level-1').click();
    const game = page.getByTestId('read-game');
    for (let i = 0; i < 6; i++) {
      await expect(game).toHaveAttribute('data-target', /.+/, { timeout: 15_000 });
      const id = (await game.getAttribute('data-target'))!;
      await expect(page.getByTestId('read-word')).toHaveAttribute(
        'aria-label',
        (await game.getAttribute('data-parts'))!.replaceAll('-', ''),
      );
      await expect(page.locator('.rd-picture')).toHaveCount(3);
      if (i === 0) {
        await expectBigButtons(page);
        await expectNoOverflow(page);
        await expectTopbarFits(page);
        await shot(page, info, '69-read-1');
      }
      await page.locator(`.rd-picture[data-word="${id}"]`).click();
      if (i < 5) await expect(game).not.toHaveAttribute('data-target', id, { timeout: 20_000 });
    }
    await expect(page.getByTestId('finish')).toBeVisible({ timeout: 20_000 });
  });

  test('3-daraja: uç böğindan söz yasaydi; notöğri böğin kataqqa tuşmaydi', async ({
    page,
  }, info) => {
    test.setTimeout(60_000);
    await seedStars(page, { 'oqish.1': 3, 'oqish.2': 3 });
    await start(page, '#/oyin/oqish/3');
    const game = page.getByTestId('read-game');
    await expect(game).toHaveAttribute('data-parts', /-.+-/, { timeout: 15_000 });
    const id = (await game.getAttribute('data-target'))!;
    const parts = (await game.getAttribute('data-parts'))!.split('-');
    await expect(page.locator('.rd-tile')).toHaveCount(4);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await expectTopbarFits(page);
    await shot(page, info, '70-read-3');

    const last = page.locator(`.rd-tile[data-part="${parts[2]}"]`);
    await last.click();
    await expect(last).not.toHaveClass(/is-busy/, { timeout: 10_000 });
    await expect(page.locator('.rd-slot.is-full')).toHaveCount(0);

    for (const p of parts) await page.locator(`.rd-tile[data-part="${p}"]`).click();
    await expect(page.locator('.rd-slot.is-full')).toHaveText(parts);
    await expect(game).not.toHaveAttribute('data-target', id, { timeout: 20_000 });
  });
});
