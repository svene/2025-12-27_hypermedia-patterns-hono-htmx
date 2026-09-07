import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Install deps and start a fresh Bun instance before every run.
     Bun auto-serves the default export from src/index.ts on port 3000.
     `npm ci` restores the committed package-lock.json (no new lockfile).
     reuseExistingServer: false kills any running instance first. */
  webServer: {
    command: 'cd .. && npm ci && bun run src/index.ts',
    url: 'http://localhost:3000',
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
