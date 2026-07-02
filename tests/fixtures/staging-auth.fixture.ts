import { test as setup } from '@playwright/test';
import * as path from 'path';
import { USERS, STAGING_BASE_URL } from '../utils/test-data';

export const STAGING_AUTH_FILE = path.join(__dirname, '../../.auth/staging.json');

/**
 * Runs once before all tests that target staging.
 * Logs in to the staging environment and saves the browser session to .auth/staging.json
 */
setup('authenticate-staging', async ({ page }) => {
  await page.goto(`${STAGING_BASE_URL}/login`);
  await page.waitForLoadState('networkidle');

  await page
    .getByLabel(/email/i)
    .or(page.getByPlaceholder(/email/i))
    .first()
    .fill(USERS.qaStaging.email);

  await page
    .getByLabel(/password/i)
    .or(page.getByPlaceholder(/password/i))
    .first()
    .fill(USERS.qaStaging.password);

  await page.getByRole('button', { name: /login|sign in|connexion/i }).first().click();

  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 15000 });
  await page.waitForLoadState('networkidle');

  // Save the authenticated session
  await page.context().storageState({ path: STAGING_AUTH_FILE });
  console.log('✅ Staging auth session saved to', STAGING_AUTH_FILE);
});
