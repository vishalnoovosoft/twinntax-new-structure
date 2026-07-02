import { test, expect } from '@playwright/test';
import { DroitsAuteurPage } from '../../pages/droits-auteur.page';

test.describe('Agent: Droits d\'Auteur', () => {

  test('should show all droits d\'auteur sub-menu items @smoke', async ({ page }) => {
    const da = new DroitsAuteurPage(page);
    await da.openSidebar();

    await expect(da.configLink).toBeVisible();
    await expect(da.tableLink).toBeVisible();
    await expect(da.contractsLink).toBeVisible();
    await expect(da.proofsLink).toBeVisible();
    await expect(da.declarations273sLink).toBeVisible();
    await expect(da.fiches28145Link).toBeVisible();
  });

  test('should navigate to Tableau DA @smoke', async ({ page }) => {
    const da = new DroitsAuteurPage(page);
    await da.goToTable();

    await expect(page).not.toHaveURL('/');
  });

  test('should navigate to Déclarations 273S', async ({ page }) => {
    const da = new DroitsAuteurPage(page);
    await da.goToDeclarations273S();

    await expect(page).not.toHaveURL('/');
  });

});
