import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class NotesDeFraisPage extends BasePage {
  readonly categoriesLink = this.page.getByRole('link', { name: /catégories de dépenses/i }).first();
  readonly projectsLink = this.page.getByRole('link', { name: /projets/i }).first();
  readonly paymentMethodsLink = this.page.getByRole('link', { name: /méthodes de paiement/i }).first();
  readonly vehiclesLink = this.page.getByRole('link', { name: /véhicules/i }).first();
  readonly costCategoriesLink = this.page.getByRole('link', { name: /catégories de frais/i }).first();

  async openSidebar() {
    await super.goto('/');
    await this.page.locator('[aria-label="Notes de frais"]').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToCategories() {
    await this.openSidebar();
    await this.categoriesLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToVehicles() {
    await this.openSidebar();
    await this.vehiclesLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}
