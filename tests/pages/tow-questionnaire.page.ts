import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class TowQuestionnairePage extends BasePage {
  readonly pageHeading = this.page.getByRole('heading', { name: /questionnaire tow/i }).first();
  readonly tabClientsCitoyens = this.page.getByRole('tab', { name: /clients citoyens/i }).first();
  readonly tabEnCours = this.page.getByRole('tab', { name: /en cours/i }).first();
  readonly tabTermine = this.page.getByRole('tab', { name: /terminé/i }).first();
  readonly addFilterButton = this.page.getByRole('button', { name: /ajouter filtre/i }).first();
  readonly startQuestionnaireButton = this.page.getByRole('button', { name: /démarrer le questionnaire/i }).first();

  async goto() {
    await super.goto('/tow-questionnaire/client-citizens');
    await this.page.waitForLoadState('networkidle');
  }
}
