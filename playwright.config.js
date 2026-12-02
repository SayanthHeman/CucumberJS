// @ts-check
import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  //reporter: 'html',
  reporter: [
    ['html'],
    ['allure-playwright']
  ],
   //retries: 1,
  use: {
    browserName:'chromium',
    headless: false,
    timeout: 50000,
    trace: 'retain-on-failure',  //https://trace.playwright.dev/
    // trace: 'on-first-retry',
    // trace: 'on-all-retries'
    //screenshot: 'only-on-failure',
    //video: 'retain-on-failure'
    //video: 'on'
  },
});

