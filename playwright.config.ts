import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests against a deployed site, not a local server: the thing worth
 * testing is the real build with its CSP, its middleware and its data.
 *
 * Run: npx playwright test
 * Base URL: PLAYWRIGHT_BASE_URL, default the production site.
 */
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'https://capo-centro.vercel.app',
    trace: 'off',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
