import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class DroitsAuteurPage extends BasePage {
  readonly configLink = this.page.getByRole('link', { name: /configuration da/i }).first();
  readonly tableLink = this.page.getByRole('link', { name: /tableau da/i }).first();
  readonly contractsLink = this.page.getByRole('link', { name: /documents.*contrats/i }).first();
  readonly proofsLink = this.page.getByRole('link', { name: /preuves/i }).first();
  readonly declarations273sLink = this.page.getByRole('link', { name: /déclarations 273s/i }).first();
  readonly fiches28145Link = this.page.getByRole('link', { name: /fiches 281\.45/i }).first();

  async openSidebar() {
    await super.goto('/');
    // Use partial text match to avoid apostrophe encoding issues
    await this.page.locator('[aria-label*="Auteur"]').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToTable() {
    await this.openSidebar();
    await this.tableLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToDeclarations273S() {
    await this.openSidebar();
    await this.declarations273sLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}
