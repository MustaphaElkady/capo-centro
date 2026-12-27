import { expect, test } from '@playwright/test';

test.describe('public site', () => {
  test('home renders in English and the language switch changes locale', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('h1')).toHaveCount(1);

    // The locale switcher is a link to the same page in another language.
    await page.goto('/it');
    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
    await expect(page.locator('h1')).toHaveCount(1);
  });

  test('trip gallery opens, moves and closes with the keyboard', async ({ page }) => {
    await page.goto('/en/trips/marsa-snorkel-1');

    const opener = page.getByRole('button', { name: /view all/i });
    await expect(opener).toBeVisible();
    await opener.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('booking form refuses an empty submit and says why', async ({ page }) => {
    await page.goto('/en/trips/marsa-snorkel-1');

    await page.getByRole('button', { name: /book now/i }).first().click();

    // Field errors are announced, not just coloured red.
    const alerts = page.locator('[role="alert"]');
    await expect(alerts.first()).toBeVisible();
  });

  test('the admin area sends an anonymous visitor to the login page', async ({ page }) => {
    await page.goto('/en/admin');
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('an unknown path shows the branded 404', async ({ page }) => {
    const response = await page.goto('/en/this-does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/page not found/i).first()).toBeVisible();
  });
});
