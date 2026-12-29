import { expect, test } from '@playwright/test';

const screen = '[data-testid="start-screen"]';

test.describe('Kiriş filmi', () => {
  test.describe('birinçi oçiliş', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('film oxirigaça öynaydi, tugma faqat oxirida çiqadi', async ({ page }) => {
      await page.goto('');
      await expect(page.locator(screen)).toHaveAttribute('data-film', 'on');
      await expect(page.getByTestId('start')).toBeHidden();
      await expect(page.getByTestId('start')).toBeVisible({ timeout: 15_000 });
      await expect(page.locator(screen)).toHaveAttribute('data-film', 'off', { timeout: 15_000 });
      // Oxirgi kadr: laylakça turibdi, uçayotgani yöq, nom öqiladi
      await expect(page.locator('.stork')).toBeVisible();
      await expect(page.locator('.film__uch')).toBeHidden();
      await expect(page.getByRole('heading', { name: 'Ilmli Bolajon' })).toBeVisible();
      await page.getByTestId('start').click();
      await expect(page.locator('.age-card')).toHaveCount(3);
    });

    test('ekranga tegsa film ötkazib yuboriladi va keyin qayta körsatilmaydi', async ({ page }) => {
      await page.goto('');
      await expect(page.locator(screen)).toHaveAttribute('data-film', 'on');
      await page.mouse.click(180, 300);
      await expect(page.locator(screen)).toHaveAttribute('data-film', 'off', { timeout: 1000 });
      await expect(page.getByTestId('start')).toBeVisible();
      await page.reload();
      await expect(page.getByTestId('start')).toBeVisible({ timeout: 1500 });
    });

    test('harakatni kamaytiriş yoqilgan bölsa film yöq', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('');
      await expect(page.locator(screen)).toHaveAttribute('data-film', 'off');
      await expect(page.getByTestId('start')).toBeVisible();
    });
  });

  test('takroriy oçiliş: tugma darrov tayyor, 3 soniyada tinçlanadi', async ({ page }) => {
    await page.goto('');
    await expect(page.getByTestId('start')).toBeVisible({ timeout: 1500 });
    await expect(page.locator(screen)).toHaveAttribute('data-film', 'off', { timeout: 6000 });
  });
});
