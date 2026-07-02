import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { USERS } from '../../utils/test-data';

// Auth tests run WITHOUT saved session — they test the login flow itself
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Agent: Auth — Login', () => {

  // test('should load the login page with all elements @smoke', async ({ page }) => {
  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();

  //   await expect(loginPage.emailInput).toBeVisible();
  //   await expect(loginPage.passwordInput).toBeVisible();
  //   await expect(loginPage.submitButton).toBeVisible();
  //   await expect(loginPage.forgotPasswordLink).toBeVisible();
  // });

  test('positive — should login with valid credentials and redirect to dashboard @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(USERS.admin.email, USERS.admin.password);

    await expect(page).not.toHaveURL(/login/);
    await expect(page.getByText(/hello michel/i)).toBeVisible();
  });

  // test('negative — should stay on login page with wrong password', async ({ page }) => {
  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();

  //   await loginPage.emailInput.fill(USERS.admin.email);
  //   await loginPage.passwordInput.fill('WrongPassword999');
  //   await loginPage.submitButton.click();
  //   await page.waitForTimeout(3000);

  //   await expect(page).toHaveURL(/login/);
  // });

  // test('negative — should stay on login page with empty fields', async ({ page }) => {
  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();

  //   await loginPage.submitButton.click();
  //   await expect(page).toHaveURL(/login/);
  // });

});
