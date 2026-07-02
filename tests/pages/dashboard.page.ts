import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {
  readonly greeting = this.page.getByText(/hello/i).first();
  readonly refreshButton = this.page.getByRole('button', { name: /actualiser|refresh/i }).first();

  // Dashboard widgets
  readonly notificationsWidget = this.page.getByText(/notifications/i).first();
  readonly remunerationsWidget = this.page.getByText(/rémunérations dirigeants/i).first();
  readonly uboWidget = this.page.getByText(/registres ubo/i).first();
  readonly towWidget = this.page.getByText(/twinntax-on-web/i).first();
  readonly declarations273Widget = this.page.getByText(/déclarations 273/i).first();
  readonly droitsAuteurWidget = this.page.getByText(/droits d'auteurs/i).first();

  async goto() {
    await super.goto('/');
  }

  async refresh() {
    await this.refreshButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async assertDashboardLoaded() {
    await expect(this.greeting).toBeVisible();
  }
}
