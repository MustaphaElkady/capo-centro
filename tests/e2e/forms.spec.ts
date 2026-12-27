import { expect, test } from '@playwright/test';

test.describe('forms and the admin gate', () => {
  test('the contact form refuses an empty submit and explains why', async ({ page }) => {
    await page.goto('/en/contact');

    const form = page.locator('form').first();
    await form.getByRole('button', { name: /send|invia|submit/i }).first().click();

    const alerts = page.locator('[role="alert"]');
    await expect(alerts.first()).toBeVisible();
  });

  test('the admin login rejects wrong credentials without crashing', async ({ page }) => {
    await page.goto('/en/admin/login');

    await page.getByLabel(/email/i).fill('not-an-admin@capocentro.test');
    await page.getByLabel(/password/i).fill('definitely-not-the-password');
    await page.getByRole('button', { name: /sign in|accedi|anmelden|zaloguj/i }).first().click();

    // The page stays on the login screen and says something went wrong.
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(page.locator('[role="alert"], .text-sunset-700').first()).toBeVisible();
  });

  test('a newsletter signup refuses an invalid address', async ({ page }) => {
    await page.goto('/en');

    const input = page.locator('footer input[type="email"], footer input[name="email"]').first();
    if ((await input.count()) === 0) test.skip(true, 'no newsletter field on this layout');

    await input.fill('not-an-email');
    await page.locator('footer button[type="submit"]').first().click();
    await expect(page.locator('[role="alert"]').first()).toBeVisible();
  });
});
