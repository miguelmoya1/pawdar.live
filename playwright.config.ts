import { defineConfig, devices } from '@playwright/test';

/**
 * E2E Configuration for Pawdar
 *
 * Two modes:
 * - Local (npm run e2e): With UI, headed mode, automatic setup
 * - CI (npm run e2e:ci): Headless, no UI, automatic setup
 */

const isCI = !!process.env['CI'];
const isUIMode = process.env['PLAYWRIGHT_UI'] === 'true';

export default defineConfig({
  testDir: './e2e',

  /* Run tests sequentially for emulator stability */
  fullyParallel: false,
  workers: 1,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: isCI,

  /* Retry on CI only */
  retries: isCI ? 2 : 0,

  /* Reporter to use */
  reporter: isCI
    ? [['list'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'on-failure' }]],

  /* Shared settings for all the projects */
  use: {
    /* Base URL */
    baseURL: 'http://localhost:4200',

    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',

    /* Screenshot on failure */
    screenshot: 'only-on-failure',

    /* Video on failure */
    video: 'retain-on-failure',

    /* Timeout for each action */
    actionTimeout: 15000,
  },

  /* Global timeout for each test */
  timeout: 60000,

  /* Expect timeout for assertions */
  expect: {
    timeout: 10000,
  },

  /* Global setup - seeds data before all tests */
  globalSetup: require.resolve('./e2e/global-setup.ts'),

  /* Global teardown - cleanup after all tests */
  globalTeardown: require.resolve('./e2e/global-teardown.ts'),

  /* Web server - start dev server automatically */
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:4200',
    reuseExistingServer: !isCI,
    timeout: 120000,
    stdout: 'ignore',
    stderr: 'pipe',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Run headed in local mode (unless UI mode is active)
        headless: isCI || isUIMode,
      },
    },

    // Uncomment to test on Firefox and Safari
    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     headless: isCI || isUIMode,
    //   },
    // },
    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //     headless: isCI || isUIMode,
    //   },
    // },
  ],
});
