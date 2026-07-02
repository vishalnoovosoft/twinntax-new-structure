import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class RemunerationsPage extends BasePage {
  readonly configLink = this.page.getByRole('link', { name: /configuration fiche de paie/i }).first();
  readonly salaryTableLink = this.page.getByRole('link', { name: /tableau salaire/i }).first();
  readonly accountingLink = this.page.getByRole('link', { name: /critures comptables/i }).first();
  readonly directorSalariesLink = this.page.getByRole('link', { name: /salaires dirigeants/i }).first();
  readonly declarations274uLink = this.page.getByRole('link', { name: /déclarations 274u/i }).first();
  readonly fiches28120Link = this.page.getByRole('link', { name: /fiches 281\.20/i }).first();

  async openSidebar() {
    await super.goto('/');
    await this.page.locator('[aria-label="Rémunérations"]').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToSalaryTable() {
    await this.openSidebar();
    await this.salaryTableLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToDeclarations274U() {
    await this.openSidebar();
    await this.declarations274uLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}
