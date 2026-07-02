import { test, expect } from '@playwright/test';
import { DashboardPage } from '../../pages/dashboard.page';

test.describe('Agent: Dashboard', () => {

  test('should display welcome greeting @smoke', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    await expect(dashboard.greeting).toBeVisible();
  });

  test('should show all dashboard widgets @smoke', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(dashboard.notificationsWidget).toBeVisible();
    await expect(dashboard.remunerationsWidget).toBeVisible();
    await expect(dashboard.uboWidget).toBeVisible();
    await expect(dashboard.towWidget).toBeVisible();
    await expect(dashboard.declarations273Widget).toBeVisible();
    await expect(dashboard.droitsAuteurWidget).toBeVisible();
  });

  test('should have a working refresh button', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(dashboard.refreshButton).toBeVisible();
    await dashboard.refresh();

    // After refresh, page should still show dashboard
    await expect(dashboard.greeting).toBeVisible();
  });

  test('should have all sidebar menu items visible @smoke', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    const menus = ['Accueil', 'Configuration', 'Clients', 'Logs', 'Workflows', 'Rémunérations', 'Notes de frais'];
    for (const menu of menus) {
      await expect(page.locator(`[aria-label="${menu}"]`).first()).toBeVisible();
    }
    // Droits d'Auteur uses a special apostrophe — match by partial aria-label
    await expect(page.locator('[aria-label*="Auteur"]').first()).toBeVisible();
  });

});
