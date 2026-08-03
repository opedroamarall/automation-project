import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',

  timeout: 60_000,

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : 4,

  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
      },
    ],
    [
      'json',
      {
        outputFile: 'reports/raw/playwright-results.json',
      },
    ],
  ],

  use: {
    baseURL: process.env.BASE_URL,

    headless: process.env.CI ? true : false,

    serviceWorkers: 'block',

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'API',
      testMatch: '**/api/**/*.spec.ts',
    },

    {
      name: 'Web - Chromium',
      testMatch: '**/web/**/*.spec.ts',

      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});