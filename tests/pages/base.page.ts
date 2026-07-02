import { Page, expect } from '@playwright/test';
import { waitForPageReady } from '../utils/helpers';

export abstract class BasePage {
  constructor(protected page: Page) {}

  async goto(path: string) {
    await this.page.goto(path);
    await waitForPageReady(this.page);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async clickSidebarMenu(ariaLabel: string) {
    await this.page.locator(`[aria-label="${ariaLabel}"]`).first().click();
    await waitForPageReady(this.page);
  }

  async clickSubMenuLink(text: string) {
    await this.page.getByRole('link', { name: text }).first().click();
    await waitForPageReady(this.page);
  }

  async assertOnPage(urlFragment: string) {
    await expect(this.page).toHaveURL(new RegExp(urlFragment));
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }
}
