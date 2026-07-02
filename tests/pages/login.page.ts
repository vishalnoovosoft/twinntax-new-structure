import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly emailInput = this.page
    .getByLabel(/email/i)
    .or(this.page.getByPlaceholder(/email/i))
    .first();

  readonly passwordInput = this.page
    .getByLabel(/password/i)
    .or(this.page.getByPlaceholder(/password/i))
    .first();

  readonly submitButton = this.page
    .getByRole('button', { name: /sign in|log in|login|connexion/i })
    .first();

  readonly errorAlert = this.page
    .getByRole('alert')
    .or(this.page.locator('[class*="error"]'))
    .first();

  readonly forgotPasswordLink = this.page
    .getByRole('link', { name: /forgot|mot de passe/i })
    .first();

  async goto() {
    await super.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    await this.page.waitForURL(url => !url.toString().includes('/login'), {
      timeout: 15000,
    });
  }

  async assertErrorVisible() {
    await expect(this.errorAlert).toBeVisible();
  }
}
