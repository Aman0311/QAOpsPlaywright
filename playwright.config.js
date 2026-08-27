// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  workers:3,
  reporter:'html',
  use: {
    browserName:"chromium",
    headless:false,
    screenshot:'on',
    trace:'on'
  },

  
});
module.exports=config;
