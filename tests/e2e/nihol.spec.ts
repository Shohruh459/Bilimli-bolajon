import { expect, test } from '@playwright/test';
import {
  expectApart,
  expectBigButtons,
  expectNoOverflow,
  playColorRounds,
  seedAge,
  shot,
  start,
} from './helpers';

const seedNihol = (page: import('@playwright/test').Page, water: number, used: number) =>
  page.addInitScript(
    (s) => {
      if (!localStorage.getItem('ilmli:v1:nihol'))
        localStorage.setItem('ilmli:v1:nihol', JSON.stringify(s));
    },
    { water, used },
  );

test.describe('Mening niholim', () => {
  test('öyin → 1 ta suv → nihol ösadi → uy uçun amal → boğ', async ({ page }, info) => {
    await seedAge(page, '3-4');
    await start(page, '#/oyin/ranglar/1');
    await playColorRounds(page, 5);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await page.getByTestId('finish-water').click();

    const nihol = page.getByTestId('nihol');
    await expect(nihol).toHaveAttribute('data-stage', '0');
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '70-nihol');

    await page.getByTestId('water').click();
    await expect(nihol).toHaveAttribute('data-stage', '1');
    await expect(page.getByTestId('amal')).toContainText('Endi uyda');
    await expect(page.getByTestId('water')).toHaveCount(0);
    await expectBigButtons(page);
    await expectNoOverflow(page);
    await shot(page, info, '71-nihol-amal');
    await expectApart(page, '.nihol__amal', '.nihol__go');
    await expectApart(page, '.nihol__text', '.nihol__plant svg > image');

    await page.getByTestId('nihol-home').click();
    await expect(page.getByTestId('game-ranglar')).toContainText('1');
    // Suv quyilgan — bog'da qolmagan, qayta kirganda yana suv berilmaydi
    await page.getByTestId('to-nihol').click();
    await expect(page.getByTestId('water')).toHaveCount(0);
    await expect(page.getByText('Niholga suv kerak')).toBeVisible();
  });

  test('tez-tez bosilsa ham bir quyişda bitta suv ketadi; 12-suvda daraxt', async ({
    page,
  }, info) => {
    await seedAge(page, '5');
    await seedNihol(page, 2, 10);
    await start(page, '#/nihol');
    const can = page.getByTestId('water');
    await expect(can).toContainText('2');
    await can.click();
    await can.click();
    await can.click();
    await expect(can).toContainText('1');
    expect(await page.evaluate(() => localStorage.getItem('ilmli:v1:nihol'))).toBe(
      '{"water":1,"used":11}',
    );
    await page.waitForTimeout(1800);
    await can.click();
    await expect(page.getByTestId('nihol')).toHaveAttribute('data-stage', '5');
    await expect(page.getByTestId('amal')).toBeVisible();
    await shot(page, info, '72-nihol-daraxt');
    await expectApart(page, '.nihol__amal', '.nihol__go');
    await expectApart(page, '.nihol__text', '.nihol__plant svg > image');
  });
});
