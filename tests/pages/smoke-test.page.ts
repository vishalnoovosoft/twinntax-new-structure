import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { waitForPageReady } from '../utils/helpers';

export class SmokeTestPage extends BasePage {
  // Main menu items with their aria-labels
  readonly menuItems = [
    { label: 'Accueil', name: 'Dashboard' },
    { label: 'Configuration', name: 'Configuration' },
    { label: 'Clients', name: 'Clients' },
    { label: 'Logs', name: 'Logs' },
    { label: 'Workflows', name: 'Workflows' },
    { label: 'Rémunérations', name: 'Remunerations' },
    { label: 'Notes de frais', name: 'NotesdeFrais' },
    { label: 'Droits d\'Auteur', name: 'DroitsAuteur', partial: true },
  ];

  // Sub-menu items grouped by parent menu
  readonly subMenuItems = [
    {
      menu: { label: 'Clients', name: 'Clients' },
      subLinks: [
        // Enterprises category (2 fixed items)
        { label: /tous/i, name: 'Clients-Enterprises-Tous', category: /entreprises/i },
        { label: /mes clients/i, name: 'Clients-Enterprises-MesClients', category: /entreprises/i },
        // Citoyens category (only 2 fixed items: Tous and Mes Clients)
        { label: /tous/i, name: 'Clients-Citoyens-Tous', category: /citoyens/i },
        { label: /mes clients/i, name: 'Clients-Citoyens-MesClients', category: /citoyens/i },
        // Autres > Enterprises (2 items)
        { label: /entreprises/i, name: 'Clients-Autres-Enterprises', category: /autres/i },
        // Autres > Citoyens (2 items)
        { label: /citoyens/i, name: 'Clients-Autres-Citoyens', category: /autres/i },
      ],
    },
    {
      menu: { label: 'Configuration', name: 'Configuration' },
      subLinks: [
        { label: /informations société/i, name: 'Configuration-InformationsSociete' },
        { label: /utilisateurs/i, name: 'Configuration-Utilisateurs' },
        { label: /privilèges/i, name: 'Configuration-Privileges' },
        { label: /intégrations/i, name: 'Configuration-Integrations' },
        { label: /paramètres/i, name: 'Configuration-Parametres' },
        { label: /templates d'e-mail système/i, name: 'Configuration-TemplatesEmailSysteme' },
        { label: /templates d'e-mail personnalisé/i, name: 'Configuration-TemplatesEmailPersonnalise' },
        { label: /expéditeur.*belcotax/i, name: 'Configuration-ExpediteurBelcotax' },
        { label: /expéditeur.*intervat/i, name: 'Configuration-ExpediteurIntervat' },
        { label: /expéditeur.*273/i, name: 'Configuration-Expediteur273' },
        { label: /responsables des dossiers/i, name: 'Configuration-ResponsablesDossiers' },
        { label: /comptes par défaut fiduciaire/i, name: 'Configuration-ComptesFiduciaire' },
        { label: /paramètres clients/i, name: 'Configuration-ParametresClients' },
        { label: /cc emails/i, name: 'Configuration-CCEmails' },
        { label: /tags/i, name: 'Configuration-Tags' },
        { label: /segments/i, name: 'Configuration-Segments' },
        { label: /campagnes nbb/i, name: 'Configuration-CampagnesNBB' },
        { label: /blocs de texte/i, name: 'Configuration-BlocsTexte' },
        { label: /modèles pv/i, name: 'Configuration-ModelesPV' },
        { label: /attestation d'identité|moniteur/i, name: 'Configuration-AttestationIdentite' },
        { label: /automatisations/i, name: 'Configuration-Automatisations' },
        { label: /questionnaire ipp/i, name: 'Configuration-QuestionnaireIPP' },
        { label: /plan comptable|indépendants/i, name: 'Configuration-PlanComptable' },
        { label: /facturation/i, name: 'Configuration-Facturation' },
      ],
    },
    {
      menu: { label: 'Logs', name: 'Logs' },
      subLinks: [
        { label: /document logs/i, name: 'Logs-DocumentLogs' },
        { label: /email logs/i, name: 'Logs-EmailLogs' },
        { label: /event logs/i, name: 'Logs-EventLogs' },
        { label: /bots logs/i, name: 'Logs-BotsLogs' },
        { label: /xml logs/i, name: 'Logs-XmlLogs' },
      ],
    },
    {
      menu: { label: 'Workflows', name: 'Workflows' },
      subLinks: [
        { label: /ubo.*registres/i, name: 'Workflows-UBORegistres' },
        { label: /gestion des rémunérations/i, name: 'Workflows-GestionRemunerations' },
        { label: /planification cr/i, name: 'Workflows-PlanificationCR' },
        { label: /correction rapide des atn/i, name: 'Workflows-CorrectionRapideATN' },
        { label: /déclarations 274.*one-shot/i, name: 'Workflows-Declarations274OneShot' },
        { label: /gestion des da/i, name: 'Workflows-GestionDA' },
        { label: /déclarations 273.*one-shot/i, name: 'Workflows-Declarations273OneShot' },
        { label: /fiches 281/i, name: 'Workflows-Fiches281' },
        { label: /synchro fid-manager/i, name: 'Workflows-SyncroFIDManager' },
        { label: /twinntax on web/i, name: 'Workflows-TwinntaxOnWeb' },
        { label: /questionnaire tow/i, name: 'Workflows-QuestionnaireTOW' },
        { label: /simulations/i, name: 'Workflows-Simulations' },
        { label: /^questionnaires$/i, name: 'Workflows-Questionnaires' },
        { label: /questionnaire annuel voitures/i, name: 'Workflows-QuestionnaireAnnuelVoitures' },
        { label: /assemblées générales/i, name: 'Workflows-AssembleesGenerales' },
        { label: /publications/i, name: 'Workflows-Publications' },
        { label: /campagnes pcc/i, name: 'Workflows-CampagnesPCC' },
        { label: /portails peppol/i, name: 'Workflows-PortailsPeppol' },
        { label: /catégories de coûts comptables/i, name: 'Workflows-CategoriesCoutsComptables' },
        { label: /déclarations tva.*beta/i, name: 'Workflows-DeclarationsTVABeta', category: /déclarations tva/i },
      ],
    },
    {
      menu: { label: 'Rémunérations', name: 'Remunerations' },
      subLinks: [
        { label: /configuration fiche de paie/i, name: 'Remunerations-ConfigFichePaie' },
        { label: /tableau salaire/i, name: 'Remunerations-TableauSalaire' },
        { label: /critures comptables/i, name: 'Remunerations-EcrituresComptables' },
        { label: /salaires dirigeants/i, name: 'Remunerations-SalairesDirigeants' },
        { label: /déclarations 274u/i, name: 'Remunerations-Declarations274u' },
        { label: /fiches 281\.20/i, name: 'Remunerations-Fiches28120' },
      ],
    },
    {
      menu: { label: 'Notes de frais', name: 'NotesdeFrais' },
      subLinks: [
        { label: /catégories de dépenses/i, name: 'NotesdeFrais-CategoriesDepenses' },
        { label: /projets/i, name: 'NotesdeFrais-Projets' },
        { label: /méthodes de paiement/i, name: 'NotesdeFrais-MethodesPaiement' },
        { label: /véhicules/i, name: 'NotesdeFrais-Vehicules' },
        { label: /catégories de frais/i, name: 'NotesdeFrais-CategoriesFrais' },
      ],
    },
    {
      menu: { label: "Droits d'Auteur", name: 'DroitsAuteur' },
      subLinks: [
        { label: /configuration da/i, name: 'DroitsAuteur-ConfigDA' },
        { label: /tableau da/i, name: 'DroitsAuteur-TableauDA' },
        { label: /documents.*contrats/i, name: 'DroitsAuteur-DocumentsContrats' },
        { label: /preuves/i, name: 'DroitsAuteur-Preuves' },
        { label: /déclarations 273s/i, name: 'DroitsAuteur-Declarations273s' },
        { label: /fiches 281\.45/i, name: 'DroitsAuteur-Fiches28145' },
      ],
    },
  ];

  async goto() {
    await super.goto('/');
  }

  async clickMenuByLabel(ariaLabel: string): Promise<void> {
    let locator;
    if (ariaLabel.includes('Auteur')) {
      // Use partial match for Droits d'Auteur due to special apostrophe
      locator = this.page.locator(`[aria-label*="Auteur"]`).first();
    } else {
      locator = this.page.locator(`[aria-label="${ariaLabel}"]`).first();
    }

    await expect(locator).toBeVisible({ timeout: 10000 });
    await locator.click();
    await waitForPageReady(this.page);
  }

  async clickSubLinkByText(nameRegex: RegExp, categoryRegex?: RegExp): Promise<void> {
    // If category is specified (for expandable menus), expand it first
    if (categoryRegex) {
      // First, collapse any other expanded categories by clicking on them if they're already expanded
      const allCategoryButtons = await this.page.getByRole('button', { name: /.*/ }).all();

      // Find and click the correct category button to expand it
      let categoryFound = false;
      for (const button of allCategoryButtons) {
        const text = await button.textContent().catch(() => '');
        const matches = categoryRegex.test(text || '');
        if (matches) {
          await button.click();
          await this.page.waitForTimeout(500);
          categoryFound = true;
          break;
        }
      }

      if (!categoryFound) {
        // Fallback: try to match the regex directly
        const categoryLocator = this.page.getByRole('button', { name: categoryRegex }).first();
        const isCategoryVisible = await categoryLocator.isVisible().catch(() => false);
        if (isCategoryVisible) {
          await categoryLocator.click();
          await this.page.waitForTimeout(500);
        }
      }
    }

    // Wait for the sub-link to appear (might take time to load)
    const locator = this.page.getByRole('link', { name: nameRegex }).first();
    await expect(locator).toBeVisible({ timeout: 15000 });
    await locator.click();
    await waitForPageReady(this.page);
  }

  async waitForPageContent(): Promise<void> {
    try {
      // Wait for network to be idle with timeout
      await Promise.race([
        this.page.waitForLoadState('networkidle'),
        new Promise((_, reject) => setTimeout(() => reject(new Error('NetworkIdle timeout')), 4000)),
      ]).catch(() => {
        // Continue even if networkidle times out
      });
    } catch (e) {
      // Continue on error
    }

    // Wait for common loading indicators to disappear
    const loadingSelectors = [
      '[class*="spinner"]',
      '[class*="loader"]',
      '[class*="loading"]',
      '[role="progressbar"]',
      '.skeleton',
    ];

    for (const selector of loadingSelectors) {
      try {
        const loaders = await this.page.locator(selector).all();
        for (const loader of loaders) {
          const isVisible = await loader.isVisible().catch(() => false);
          if (isVisible) {
            await loader.waitFor({ state: 'hidden', timeout: 2000 }).catch(() => {
              // Continue even if loader doesn't disappear
            });
          }
        }
      } catch (e) {
        // Continue on error
      }
    }

    // Quick final wait
    await this.page.waitForTimeout(300);
  }

  async checkForErrors(): Promise<string[]> {
    const errors: string[] = [];

    // Check for error messages in the page
    const errorElements = await this.page.locator('[class*="error"], [class*="alert-danger"]').all();
    for (const elem of errorElements) {
      const text = await elem.textContent();
      if (text && !text.includes('dismiss')) {
        errors.push(`Error element found: ${text.trim()}`);
      }
    }

    // Check for 404 or 500 in response
    const response = await this.page.evaluate(() => {
      return {
        url: window.location.href,
        title: document.title,
      };
    });

    if (response.title.toLowerCase().includes('404') || response.title.toLowerCase().includes('error')) {
      errors.push(`Page title indicates error: ${response.title}`);
    }

    return errors;
  }

  async getPageInfo(): Promise<{
    url: string;
    title: string;
    elementCount: number;
    visibleElements: number;
  }> {
    const info = await this.page.evaluate(() => {
      const visibleElements = Array.from(document.querySelectorAll('*')).filter(el => {
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
      }).length;

      return {
        url: window.location.href,
        title: document.title,
        elementCount: document.querySelectorAll('*').length,
        visibleElements,
      };
    });
    return info;
  }

  async verifyMenuVisible(): Promise<boolean> {
    const visibleMenus = [];
    for (const menu of this.menuItems) {
      let locator;
      if (menu.partial) {
        locator = this.page.locator(`[aria-label*="Auteur"]`).first();
      } else {
        locator = this.page.locator(`[aria-label="${menu.label}"]`).first();
      }

      const isVisible = await locator.isVisible().catch(() => false);
      if (isVisible) {
        visibleMenus.push(menu.label);
      }
    }
    return visibleMenus.length === this.menuItems.length;
  }
}
