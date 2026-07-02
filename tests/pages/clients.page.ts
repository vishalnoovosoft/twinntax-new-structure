import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ClientsPage extends BasePage {
  // Sidebar sub-items (text includes counts like "Tous 18" — use partial match)
  readonly tabAll = this.page.getByRole('link', { name: /^tous/i }).first();
  readonly tabMyClients = this.page.getByRole('link', { name: /mes clients/i }).first();
  readonly tabUnassigned = this.page.getByRole('link', { name: /non attribués/i }).first();
  readonly tabCitizens = this.page.getByRole('link', { name: /^citoyens/i }).first();

  // Search
  readonly searchInput = this.page
    .getByPlaceholder(/rechercher|search/i)
    .or(this.page.locator('input[type="search"]'))
    .first();

  // Table rows
  readonly clientRows = this.page.locator('table tbody tr');

  async goto() {
    await super.goto('/accountant-companies');
  }

  async openSidebar() {
    await super.goto('/');
    await this.page.locator('[aria-label="Clients"]').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async openClientByName(name: string) {
    await this.page.getByText(name).first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchClient(query: string) {
    await this.searchInput.fill(query);
    await this.page.waitForLoadState('networkidle');
  }

  async getClientCount(): Promise<number> {
    return this.clientRows.count();
  }

  async assertClientVisible(name: string) {
    await expect(this.page.getByText(name).first()).toBeVisible();
  }
}
