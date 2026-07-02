import { test, expect } from '@playwright/test';
import { LogsPage } from '../../pages/logs.page';

test.describe('Agent: Logs', () => {

  test('should show all log sub-menu items @smoke', async ({ page }) => {
    const logs = new LogsPage(page);
    await logs.openSidebar();

    await expect(logs.documentLogsLink).toBeVisible();
    await expect(logs.emailLogsLink).toBeVisible();
    await expect(logs.eventLogsLink).toBeVisible();
    await expect(logs.botsLogsLink).toBeVisible();
    await expect(logs.xmlLogsLink).toBeVisible();
  });

  test('should navigate to Document Logs @smoke', async ({ page }) => {
    const logs = new LogsPage(page);
    await logs.goToDocumentLogs();

    await expect(page).toHaveTitle(/log/i);
  });

  test('should navigate to Email Logs', async ({ page }) => {
    const logs = new LogsPage(page);
    await logs.goToEmailLogs();

    await expect(page).toHaveTitle(/log/i);
  });

  test('should navigate to Event Logs', async ({ page }) => {
    const logs = new LogsPage(page);
    await logs.goToEventLogs();

    await expect(page).toHaveTitle(/log/i);
  });

});
