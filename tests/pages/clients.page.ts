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

  // ─── Bulk assign responsible (TWIN-11454) ────────────────────────────────

  private readonly roleColumn = { owner: 8, responsible: 9, assistant: 10 } as const;

  private rowFor(clientName: string) {
    return this.page.locator('table tbody tr', { hasText: clientName }).first();
  }

  async deselectAllRows() {
    const headerCheckbox = this.page.locator('table thead input[type="checkbox"]').first();
    if (await headerCheckbox.isChecked().catch(() => false)) {
      await headerCheckbox.uncheck();
      await this.page.waitForTimeout(300);
    }
  }

  async selectClientRow(clientName: string) {
    await this.rowFor(clientName).locator('td:first-child img').click();
    await this.page.waitForTimeout(200);
  }

  async openAssignRoleDialog() {
    await this.page.getByRole('button', { name: /^plus$/i }).first().click();
    await this.page.getByRole('menuitem', { name: /assigner un rôle/i }).click();
    await this.page.waitForTimeout(500);
    return this.page.getByRole('dialog').first();
  }

  /** Visible when the bulk action targets ALL clients instead of the current selection. */
  assignRoleAppliesToAllWarning(dialog: import('@playwright/test').Locator) {
    return dialog.getByText(/n'avez pas sélectionné/i);
  }

  async selectAssignRoleUser(
    dialog: import('@playwright/test').Locator,
    role: 'Propriétaire' | 'Responsable' | 'Assistant',
    userName: string,
  ) {
    await dialog.locator(`label:has-text("${role}")`).locator('..').locator('input').first().click();
    await this.page.getByRole('option', { name: userName, exact: true }).click();
    await this.page.waitForTimeout(200);
  }

  async confirmAssignRole(dialog: import('@playwright/test').Locator) {
    await dialog.getByRole('button', { name: /^confirmer$/i }).click();
    // A second, irreversible-action confirmation prompt follows — accept it.
    await this.page.getByRole('button', { name: /^oui$/i }).click();
  }

  async cancelAssignRole(dialog: import('@playwright/test').Locator) {
    await dialog.getByRole('button', { name: /^annuler$/i }).click();
  }

  async getRoleAssignees(clientName: string, role: 'owner' | 'responsible' | 'assistant'): Promise<string> {
    return this.rowFor(clientName).locator('td').nth(this.roleColumn[role]).innerText();
  }
}
