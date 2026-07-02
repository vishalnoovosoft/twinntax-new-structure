import { defineConfig, devices } from '@playwright/test';
import * as path from 'path';
import 'dotenv/config';

const AUTH_FILE = path.join(__dirname, '.auth/user.json');
const STAGING_AUTH_FILE = path.join(__dirname, '.auth/staging.json');

// Shared config for module agents:
// - workers: 1           → one browser window, tests run one after another
// - fullyParallel: false → tests within an agent run sequentially in the same browser
const agentConfig = {
  fullyParallel: false,
  workers: 1,
};

export default defineConfig({
  testDir: './tests',

  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 60_000,
  },

  projects: [
    // ── Login once, save QA session for dev ────────────────────────────────
    {
      name: 'setup',
      testMatch: '**/fixtures/auth.fixture.ts',
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Login once, save QA session for staging ─────────────────────────────
    {
      name: 'staging-setup',
      testMatch: '**/fixtures/staging-auth.fixture.ts',
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Template module agent — copy this block per module as specs land ───
    // Add one project per module under tests/e2e/<module>/, matching the
    // Module → File Mapping table in CLAUDE.md.
    {
      name: 'agent-example',
      testMatch: '**/e2e/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
