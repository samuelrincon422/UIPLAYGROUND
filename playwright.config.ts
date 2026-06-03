import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',

  timeout: 60_000,

  expect: {
    timeout: 25_000,
  },

  fullyParallel: false,
  retries: 1,

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report-e2e' }],
  ],

  use: {
    baseURL: 'http://www.uitestingplayground.com',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'e2e',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});