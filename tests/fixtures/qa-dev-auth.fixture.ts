import { test as setup } from '@playwright/test';
import * as path from 'path';
import { USERS, BASE_URL } from '../utils/test-data';

export const AUTH_FILE = path.join(__dirname, '../../.auth/qa-dev.json');

/**
 * Runs once before all tests.
 * Logs in to the dev environment with the personal QA account and saves the
 * browser session to .auth/qa-dev.json — for exploratory/new-feature testing,
 * separate from the module regression suite's admin session (.auth/user.json).
 */
setup('authenticate-qa-dev', async ({ page }) => {
  await page.goto(`${BASE_URL}/login`);
  await page.waitForLoadState('networkidle');

  await page
    .getByLabel(/email/i)
    .or(page.getByPlaceholder(/email/i))
    .first()
    .fill(USERS.qaDev.email);

  await page
    .getByLabel(/password/i)
    .or(page.getByPlaceholder(/password/i))
    .first()
    .fill(USERS.qaDev.password);

  await page.getByRole('button', { name: /login|sign in|connexion/i }).first().click();

  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 15000 });
  await page.waitForLoadState('networkidle');

  // Save the authenticated session
  await page.context().storageState({ path: AUTH_FILE });
  console.log('✅ Dev auth session saved to', AUTH_FILE);
});
