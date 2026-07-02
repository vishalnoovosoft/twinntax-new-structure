import { test, expect } from '@playwright/test';
import { ClientsPage } from '../../pages/clients.page';

test.describe('Agent: Clients — Companies', () => {

  test('should open Clients sidebar and show sub-menu @smoke', async ({ page }) => {
    const clients = new ClientsPage(page);
    await clients.goto();
    await clients.openSidebar();

    await expect(clients.tabAll).toBeVisible();
    await expect(clients.tabMyClients).toBeVisible();
    await expect(clients.tabUnassigned).toBeVisible();
    await expect(clients.tabCitizens).toBeVisible();
  });

  // test('should navigate to companies list @smoke', async ({ page }) => {
  //   const clients = new ClientsPage(page);
  //   await clients.goto();

  //   await expect(page).toHaveURL(/accountant-companies/);
  // });

  // test('should display at least one client in the list', async ({ page }) => {
  //   const clients = new ClientsPage(page);
  //   await clients.goto();

  //   const count = await clients.getClientCount();
  //   expect(count).toBeGreaterThan(0);
  // });

  // test('should show known client CHIK PROF CONSTRUCT', async ({ page }) => {
  //   const clients = new ClientsPage(page);
  //   await clients.goto();

  //   await clients.assertClientVisible('CHIK PROF CONSTRUCT');
  // });

  // test('should open a client detail page', async ({ page }) => {
  //   const clients = new ClientsPage(page);
  //   await clients.goto();

  //   await clients.openClientByName('CHIK PROF CONSTRUCT');
  //   await expect(page).toHaveURL(/accountant-companies/);
  // });

  // test('should filter to My Clients tab', async ({ page }) => {
  //   const clients = new ClientsPage(page);
  //   await clients.goto();
  //   await clients.openSidebar();
  //   await clients.tabMyClients.click();
  //   await page.waitForLoadState('networkidle');

  //   await expect(page.getByText(/mes clients/i).first()).toBeVisible();
  // });

});
