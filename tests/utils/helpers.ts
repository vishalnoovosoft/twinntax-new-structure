import { Page, expect } from '@playwright/test';

/** Wait for the page to fully settle after navigation */
export async function waitForPageReady(page: Page) {
  await page.waitForLoadState('domcontentloaded');
  // Try networkidle but don't fail if there are long-polling requests
  await page.waitForLoadState('networkidle').catch(() => {});
}

/** Click a sidebar menu item by its aria-label */
export async function clickSidebarMenu(page: Page, ariaLabel: string) {
  await page.locator(`[aria-label="${ariaLabel}"]`).first().click();
  await waitForPageReady(page);
}

/** Click a sub-menu link by visible text */
export async function clickSubMenu(page: Page, text: string) {
  await page.getByRole('link', { name: text }).first().click();
  await waitForPageReady(page);
}

/** Assert the page title contains expected text */
export async function assertPageTitle(page: Page, expected: string) {
  await expect(page).toHaveTitle(new RegExp(expected, 'i'));
}

/** Assert a success toast or notification is visible */
export async function assertSuccessMessage(page: Page, text?: string) {
  const toast = page.locator('[class*="toast"], [class*="alert-success"], [class*="snack"]').first();
  await expect(toast).toBeVisible();
  if (text) await expect(toast).toContainText(text);
}

/** Assert an error toast or notification is visible */
export async function assertErrorMessage(page: Page, text?: string) {
  const toast = page.locator('[class*="toast-error"], [class*="alert-danger"], [role="alert"]').first();
  await expect(toast).toBeVisible();
  if (text) await expect(toast).toContainText(text);
}

/** Fill a search/filter input and wait for results */
export async function searchAndWait(page: Page, inputLocator: string, value: string) {
  await page.locator(inputLocator).fill(value);
  await waitForPageReady(page);
}

/** Generate test name with today's date in format: Test-DDMMYYYY */
export function testNameWithDateFormat(): string {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();
  return `Test-${day}${month}${year}`;
}
