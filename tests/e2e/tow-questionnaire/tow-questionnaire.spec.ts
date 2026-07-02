import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { WorkflowsPage } from '../../pages/workflows.page';
import { TowQuestionnairePage } from '../../pages/tow-questionnaire.page';
import { USERS } from '../../utils/test-data';

// Runs without saved session — login flow is part of this test
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Agent: TOW Questionnaire', () => {

  test('should login and navigate to TOW Questionnaire page @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.admin.email, USERS.admin.password);
    await expect(page).not.toHaveURL(/login/);

    const workflows = new WorkflowsPage(page);
    await workflows.goToTOWQuestionnaire();

    const towQuestionnaire = new TowQuestionnairePage(page);
    await expect(towQuestionnaire.pageHeading).toBeVisible();
    await expect(towQuestionnaire.tabClientsCitoyens).toBeVisible();
    await expect(towQuestionnaire.tabEnCours).toBeVisible();
    await expect(towQuestionnaire.tabTermine).toBeVisible();
  });

});
