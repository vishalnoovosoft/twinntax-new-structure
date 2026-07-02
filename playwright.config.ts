import { defineConfig, devices } from '@playwright/test';
import * as path from 'path';
import 'dotenv/config';

const AUTH_FILE = path.join(__dirname, '.auth/user.json');
const FREELANCER_AUTH_FILE = path.join(__dirname, '.auth/freelancer.json');
const SMOKETEST_AUTH_FILE = path.join(__dirname, '.auth/smoketest.json');
const QA_DEV_AUTH_FILE = path.join(__dirname, '.auth/qa-dev.json');
const QA_STAGING_AUTH_FILE = path.join(__dirname, '.auth/staging.json');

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
    // ── Step 1: Login once and save admin session ──────────────────────────
    {
      name: 'setup',
      testMatch: '**/fixtures/auth.fixture.ts',
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Step 1b: Login once and save freelancer session ─────────────────────
    {
      name: 'freelancer-setup',
      testMatch: '**/fixtures/freelancer-auth.fixture.ts',
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Step 1c: Login once and save SMOKETEST admin session ─────────────────
    {
      name: 'smoketest-setup',
      testMatch: '**/fixtures/smoketest-auth.fixture.ts',
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Step 1d: Login once with the personal QA account — dev ──────────────
    {
      name: 'qa-dev-setup',
      testMatch: '**/fixtures/qa-dev-auth.fixture.ts',
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Step 1e: Login once with the personal QA account — staging ──────────
    {
      name: 'qa-staging-setup',
      testMatch: '**/fixtures/qa-staging-auth.fixture.ts',
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Module agents: each runs in a single browser window sequentially ────
    {
      name: 'agent-dashboard',
      testMatch: '**/dashboard/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'agent-clients',
      testMatch: '**/clients/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'agent-logs',
      testMatch: '**/logs/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'agent-workflows',
      testMatch: '**/workflows/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'agent-remunerations',
      testMatch: '**/remunerations/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'agent-notes-de-frais',
      testMatch: '**/notes-de-frais/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'agent-droits-auteur',
      testMatch: '**/droits-auteur/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'agent-configuration',
      testMatch: '**/configuration/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE, launchOptions: { slowMo: 1000 } },
      dependencies: ['setup'],
    },
    // Auth agent: no saved session, runs sequentially in one browser
    {
      name: 'agent-auth',
      testMatch: '**/auth/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], launchOptions: { slowMo: 2000 } },
    },
    // TOW Questionnaire agent: login + navigate to TOW Questionnaire
    {
      name: 'agent-tow-questionnaire',
      testMatch: '**/tow-questionnaire/**/*.spec.ts',
      timeout: 90_000,
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], launchOptions: { slowMo: 2000 } },
    },
    // Smoke Test agent: quick health check for URL and link accessibility
    {
      name: 'agent-smoke-test',
      testMatch: '**/smoke-test/**/*.spec.ts',
      timeout: 300_000,
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: SMOKETEST_AUTH_FILE },
      dependencies: ['smoketest-setup'],
    },
    // Settings VAT Rate agent: full API coverage for freelancer VAT Rate settings
    {
      name: 'agent-settings-vat-rate',
      testMatch: '**/settings/**/*.spec.ts',
      timeout: 180_000,
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], storageState: FREELANCER_AUTH_FILE, launchOptions: { slowMo: 800 } },
      dependencies: ['freelancer-setup'],
    },

    // ── Personal QA account agents — ad-hoc/new-feature testing ─────────────
    {
      name: 'agent-qa-dev',
      testMatch: '**/e2e/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], baseURL: process.env.BASE_URL, storageState: QA_DEV_AUTH_FILE },
      dependencies: ['qa-dev-setup'],
    },
    {
      name: 'agent-qa-staging',
      testMatch: '**/e2e/**/*.spec.ts',
      ...agentConfig,
      use: { ...devices['Desktop Chrome'], baseURL: process.env.STAGING_BASE_URL, storageState: QA_STAGING_AUTH_FILE },
      dependencies: ['qa-staging-setup'],
    },
  ],
});
