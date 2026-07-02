import { test, expect } from '@playwright/test';
import { RemunerationsPage } from '../../pages/remunerations.page';

test.describe('Agent: Rémunérations', () => {

  test('should show all rémunérations sub-menu items @smoke', async ({ page }) => {
    const rem = new RemunerationsPage(page);
    await rem.openSidebar();

    await expect(rem.configLink).toBeVisible();
    await expect(rem.salaryTableLink).toBeVisible();
    await expect(rem.accountingLink).toBeVisible();
    await expect(rem.directorSalariesLink).toBeVisible();
    await expect(rem.declarations274uLink).toBeVisible();
    await expect(rem.fiches28120Link).toBeVisible();
  });

  test('should navigate to Tableau Salaire @smoke', async ({ page }) => {
    const rem = new RemunerationsPage(page);
    await rem.goToSalaryTable();

    await expect(page).not.toHaveURL('/');
  });

  test('should navigate to Déclarations 274U', async ({ page }) => {
    const rem = new RemunerationsPage(page);
    await rem.goToDeclarations274U();

    await expect(page).not.toHaveURL('/');
  });

});
