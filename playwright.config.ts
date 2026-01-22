import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';
import * as dotenv from 'dotenv';

dotenv.config();
const ENV = process.env.ENV || "dev";

const BASE_URL_MAP: Record<string, string> = {
  dev: process.env.BASE_URL_DEV!,
  stg: process.env.BASE_URL_STG!,
  prod: process.env.BASE_URL_PROD!
};

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['features/steps/**/*.ts', 'features/support/**/*.ts'],
});

export default defineConfig({
  timeout: 30000,
  testDir,
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Retry on CI only */
  retries: 1,
  /* Opt out of parallel tests on CI. */
  workers: 3,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    cucumberReporter('html', {
      outputFile: 'cucumber-report/index.html',
      externalAttachments: true,
    }),
    ['html', { open: 'never' }],
    ['allure-playwright', { outputFolder: 'allure-results', detail: true }],
  ],
  use: {
    trace: 'retain-on-failure',
    headless: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // viewport: {
    //   width: 1366,
    //   height: 768,
    // },
  },
  projects: [
    {
      name: 'DEV',
      use: { ...devices['Desktop Chrome'], baseURL: process.env.BASE_URL_DEV, viewport: { width: 1366, height: 768 } },
    },

    {
      name: 'STG',
      use: { ...devices['Desktop Chrome'], baseURL: process.env.BASE_URL_STG, viewport: { width: 1366, height: 768 } },
    },

    {
      name: 'PRD',
      use: { ...devices['Desktop Chrome'], baseURL: process.env.BASE_URL_PROD, viewport: { width: 1366, height: 768 } },
    },
  ],
});
