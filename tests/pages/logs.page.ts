import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LogsPage extends BasePage {
  readonly documentLogsLink = this.page.getByRole('link', { name: /document logs/i }).first();
  readonly emailLogsLink = this.page.getByRole('link', { name: /email logs/i }).first();
  readonly eventLogsLink = this.page.getByRole('link', { name: /event logs/i }).first();
  readonly botsLogsLink = this.page.getByRole('link', { name: /bots logs/i }).first();
  readonly xmlLogsLink = this.page.getByRole('link', { name: /xml logs/i }).first();

  readonly logRows = this.page.locator('table tbody tr');

  async openSidebar() {
    await super.goto('/');
    await this.page.locator('[aria-label="Logs"]').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToDocumentLogs() {
    await this.openSidebar();
    await this.documentLogsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToEmailLogs() {
    await this.openSidebar();
    await this.emailLogsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToEventLogs() {
    await this.openSidebar();
    await this.eventLogsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getLogCount(): Promise<number> {
    return this.logRows.count();
  }
}
