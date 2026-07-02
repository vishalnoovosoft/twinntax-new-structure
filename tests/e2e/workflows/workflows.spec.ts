import { test, expect } from '@playwright/test';
import { WorkflowsPage } from '../../pages/workflows.page';

test.describe('Agent: Workflows', () => {

  test('should show all workflow sub-menu items @smoke', async ({ page }) => {
    const workflows = new WorkflowsPage(page);
    await workflows.openSidebar();

    await expect(workflows.uboLink).toBeVisible();
    await expect(workflows.peppolLink).toBeVisible();
    await expect(workflows.tvaDeclLink).toBeVisible();
    await expect(workflows.simulationsLink).toBeVisible();
    await expect(workflows.questionnairesLink).toBeVisible();
  });

  test('should navigate to UBO & Registres @smoke', async ({ page }) => {
    const workflows = new WorkflowsPage(page);
    await workflows.goToUBO();

    await expect(page).not.toHaveURL('/');
  });

  test('should navigate to Portails Peppol', async ({ page }) => {
    const workflows = new WorkflowsPage(page);
    await workflows.goToPeppol();

    await expect(page).not.toHaveURL('/');
  });

  test('should navigate to Déclarations TVA', async ({ page }) => {
    const workflows = new WorkflowsPage(page);
    await workflows.goToDeclarationsTVA();

    await expect(page).not.toHaveURL('/');
  });

});
