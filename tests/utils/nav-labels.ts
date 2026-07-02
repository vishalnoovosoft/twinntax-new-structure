// Central store for all UI text and selectors - language-independent architecture
// These values correspond to the current app language setting
// To change language: update ALL values in this file only
// All page objects and tests will automatically use the new labels

// Main sidebar menu aria-label values
export const NAV_LABELS = {
  home: 'Accueil',
  configuration: 'Configuration',
  clients: 'Clients',
  logs: 'Logs',
  workflows: 'Workflows',
  remunerations: 'Rémunérations',
  expenseNotes: 'Notes de frais',
  copyright: "Droits d'Auteur",
};

// Sub-menu text selectors (using regex for case-insensitive matching)
// These are the actual menu item labels as they appear in the UI
export const SUB_MENU_LABELS = {
  // Clients sub-menu
  clientsAll: /^tous/i,
  clientsMy: /mes clients/i,
  clientsUnassigned: /non attribués/i,
  clientsCitizens: /^citoyens/i,

  // Configuration sub-menu
  configCompanyInfo: /informations société/i,
  configUsers: /utilisateurs/i,
  configPrivileges: /privilèges/i,
  configIntegrations: /intégrations/i,
  configSettings: /paramètres/i,
  configEmailSysteme: /templates d'e-mail système/i,
  configEmailCustom: /templates d'e-mail personnalisé/i,
  configExpeditor: /expéditeur.*belcotax|intervat|273/i,
  configTags: /tags/i,
  configSegments: /segments/i,
  configCampagnesNBB: /campagnes nbb/i,
  configBlocsTexte: /blocs de texte/i,
  configModelesPV: /modèles pv/i,
  configAttestationIdentite: /attestation d'identité|moniteur/i,
  configAutomations: /automatisations/i,
  configQuestionnaireIPP: /questionnaire ipp/i,
  configPlanComptable: /plan comptable|indépendants/i,
  configFacturation: /facturation/i,

  // Logs sub-menu
  logsDocuments: /document logs/i,
  logsEmails: /email logs/i,
  logsEvents: /event logs/i,
  logsBots: /bots logs/i,
  logsXML: /xml logs/i,

  // Workflows sub-menu
  workflowsUBO: /ubo.*registres/i,
  workflowsRemunerations: /gestion des rémunérations/i,
  workflowsDeclarations274: /déclarations 274/i,
  workflowsDeclarations273: /déclarations 273.*one-shot/i,
  workflowsFiches281: /fiches 281/i,
  workflowsTOW: /twinntax on web/i,
  workflowsSimulations: /simulations/i,
  workflowsQuestionnaires: /questionnaires/i,
  workflowsAssemblees: /assemblées générales/i,
  workflowsPeppol: /portails peppol/i,
  workflowsDeclarationsTVA: /déclarations tva/i,
  workflowsCampagnesPCC: /campagnes pcc/i,

  // Remunerations sub-menu
  remuConfig: /configuration fiche de paie/i,
  remuTableSalaire: /tableau salaire/i,
  remuEcritures: /critures comptables/i,
  remuSalairesDirigeants: /salaires dirigeants/i,
  remuDeclarations274u: /déclarations 274u/i,
  remuFiches28120: /fiches 281\.20/i,

  // Notes de Frais sub-menu
  expenseCategories: /catégories de dépenses/i,
  expenseProjects: /projets/i,
  expensePaymentMethods: /méthodes de paiement/i,
  expenseVehicles: /véhicules/i,
  expenseCostCategories: /catégories de frais/i,

  // Droits d'Auteur sub-menu
  daConfig: /configuration da/i,
  daTable: /tableau da/i,
  daDocuments: /documents.*contrats/i,
  daProofs: /preuves/i,
  daDeclarations273s: /déclarations 273s/i,
  daFiches28145: /fiches 281\.45/i,
};
