import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class WorkflowsPage extends BasePage {
  readonly uboLink = this.page.getByRole('link', { name: /ubo.*registres/i }).first();
  readonly remunerationsLink = this.page.getByRole('link', { name: /gestion des rémunérations/i }).first();
  readonly declarations274Link = this.page.getByRole('link', { name: /déclarations 274/i }).first();
  readonly declarations273Link = this.page.getByRole('link', { name: /déclarations 273.*one-shot/i }).first();
  readonly fiches281Link = this.page.getByRole('link', { name: /fiches 281/i }).first();
  readonly towLink = this.page.getByRole('link', { name: /twinntax on web/i }).first();
  readonly simulationsLink = this.page.getByRole('link', { name: /simulations/i }).first();
  readonly questionnairesLink = this.page.getByRole('link', { name: /questionnaires/i }).first();
  readonly towQuestionnaireLink = this.page.getByRole('link', { name: /questionnaire tow/i }).first();
  readonly agLink = this.page.getByRole('link', { name: /assemblées générales/i }).first();
  readonly peppolLink = this.page.getByRole('link', { name: /portails peppol/i }).first();
  readonly tvaDeclLink = this.page.getByRole('link', { name: /déclarations tva$/i }).first();
  readonly campaignesPCCLink = this.page.getByRole('link', { name: /campagnes pcc/i }).first();

  async openSidebar() {
    await super.goto('/');
    await this.page.locator('[aria-label="Workflows"]').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToUBO() {
    await this.openSidebar();
    await this.uboLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToPeppol() {
    await this.openSidebar();
    await this.peppolLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToDeclarationsTVA() {
    await this.openSidebar();
    await this.tvaDeclLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToQuestionnaires() {
    await this.openSidebar();
    await this.questionnairesLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToTOWQuestionnaire() {
    await this.openSidebar();
    await this.towQuestionnaireLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToCampagnesPCC() {
    await this.openSidebar();
    await this.campaignesPCCLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}
