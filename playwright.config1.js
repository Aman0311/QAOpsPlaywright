// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  reporter: 'html',
  retries:2,
  workers:3,
  projects: [
    {
      name: 'Safari',
      use: {
        browserName: "webkit",
        headless: false,
        screenshot: 'on',
        trace: 'on',
        ...devices['iPhone 15'],
        video:'retain-on-failure'
      }
    }
    , {
      name: 'Chrome',
      use: {
        browserName: "chromium",
        headless: false,
        screenshot: 'on',
        trace: 'on',
        //viewport:{width:720,height:720}
      },
    }]
});
module.exports = config;
