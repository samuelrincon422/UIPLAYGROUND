import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const bddTestDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'features/**/*.steps.ts',
  outputDir: '.features-gen',
});

export default defineConfig({
  testDir: bddTestDir,

  timeout: 60_000,

  expect: {
    timeout: 25_000,
  },

  fullyParallel: false,
  retries: 1,

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report-bdd' }],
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
      name: 'bdd',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});