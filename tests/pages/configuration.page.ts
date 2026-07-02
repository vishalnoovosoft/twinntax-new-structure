import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ConfigurationPage extends BasePage {
  // Configuration sub-menu items
  readonly informationsSocieteLink = this.page.getByRole('link', { name: /informations société/i }).first();
  readonly utilisateursLink = this.page.getByRole('link', { name: /utilisateurs/i }).first();
  readonly privilegesLink = this.page.getByRole('link', { name: /privilèges/i }).first();
  readonly integrationsLink = this.page.getByRole('link', { name: /intégrations/i }).first();
  readonly parametresLink = this.page.getByRole('link', { name: /paramètres/i }).first();
  readonly templatesEmailSystemeLink = this.page.getByRole('link', { name: /templates d'e-mail système/i }).first();
  readonly templatesEmailPersonnaliseLink = this.page.getByRole('link', { name: /templates d'e-mail personnalisé/i }).first();
  readonly expediteurLink = this.page.getByRole('link', { name: /expéditeur.*belcotax|intervat|273/i }).first();
  readonly tagsLink = this.page.getByRole('link', { name: /tags/i }).first();
  readonly segmentsLink = this.page.getByRole('link', { name: /segments/i }).first();
  readonly campagnesNBBLink = this.page.getByRole('link', { name: /campagnes nbb/i }).first();
  readonly blocsTexteLink = this.page.getByRole('link', { name: /blocs de texte/i }).first();
  readonly modelesPVLink = this.page.getByRole('link', { name: /modèles pv/i }).first();
  readonly attestationIdentiteLink = this.page.getByRole('link', { name: /attestation d'identité|moniteur/i }).first();
  readonly automatisationsLink = this.page.getByRole('link', { name: /automatisations/i }).first();
  readonly questionnaireIPPLink = this.page.getByRole('link', { name: /questionnaire ipp/i }).first();
  readonly planComptableLink = this.page.getByRole('link', { name: /plan comptable|indépendants/i }).first();
  readonly facturationLink = this.page.getByRole('link', { name: /facturation/i }).first();

  async goto() {
    await super.goto('/');
  }

  async openSidebar() {
    await super.goto('/');
    await this.page.locator('[aria-label="Configuration"]').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async openInformationsSociete() {
    await this.openSidebar();
    await this.informationsSocieteLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openUtilisateurs() {
    await this.openSidebar();
    await this.utilisateursLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openPrivileges() {
    await this.openSidebar();
    await this.privilegesLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openIntegrations() {
    await this.openSidebar();
    await this.integrationsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openParametres() {
    await this.openSidebar();
    await this.parametresLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openTemplatesEmailSysteme() {
    await this.openSidebar();
    await this.templatesEmailSystemeLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openTemplatesEmailPersonnalise() {
    await this.openSidebar();
    await this.templatesEmailPersonnaliseLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openExpediteur() {
    await this.openSidebar();
    await this.expediteurLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openTags() {
    await this.openSidebar();
    await this.tagsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openSegments() {
    await this.openSidebar();
    await this.segmentsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openCampagnesNBB() {
    await this.openSidebar();
    await this.campagnesNBBLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openBlocsTexte() {
    await this.openSidebar();
    await this.blocsTexteLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openModelesPV() {
    await this.openSidebar();
    await this.modelesPVLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openAttestationIdentite() {
    await this.openSidebar();
    await this.attestationIdentiteLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openAutomatisations() {
    await this.openSidebar();
    await this.automatisationsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openQuestionnaireIPP() {
    await this.openSidebar();
    await this.questionnaireIPPLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openPlanComptable() {
    await this.openSidebar();
    await this.planComptableLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openFacturation() {
    await this.openSidebar();
    await this.facturationLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}
