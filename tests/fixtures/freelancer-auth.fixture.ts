import { test as setup } from '@playwright/test';
import * as path from 'path';
import { USERS, BASE_URL } from '../utils/test-data';

export const FREELANCER_AUTH_FILE = path.join(__dirname, '../../.auth/freelancer.json');

setup('authenticate as freelancer', async ({ page }) => {
  await page.goto(`${BASE_URL}/login`);
  await page.waitForLoadState('networkidle');

  await page
    .getByLabel(/email/i)
    .or(page.getByPlaceholder(/email/i))
    .first()
    .fill(USERS.freelancer.email);

  await page
    .getByLabel(/password/i)
    .or(page.getByPlaceholder(/password/i))
    .first()
    .fill(USERS.freelancer.password);

  await page.getByRole('button', { name: /login|sign in|connexion/i }).first().click();

  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 15_000 });
  await page.waitForLoadState('networkidle');

  await page.context().storageState({ path: FREELANCER_AUTH_FILE });
  console.log('✅ Freelancer auth session saved to', FREELANCER_AUTH_FILE);
});
