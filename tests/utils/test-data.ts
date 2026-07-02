// ─── Users ────────────────────────────────────────────────────────────────────

export const USERS = {
  admin: {
    email: process.env.ADMIN_EMAIL!,
    password: process.env.ADMIN_PASSWORD!,
    name: process.env.ADMIN_NAME!,
  },
  freelancer: {
    email: process.env.FREELANCER_EMAIL!,
    password: process.env.FREELANCER_PASSWORD!,
  },
  pccAdmin: {
    email: process.env.SMOKETEST_ADMIN_EMAIL!,
    password: process.env.SMOKETEST_ADMIN_PASSWORD!,
  },
  qaDev: {
    email: process.env.QA_DEV_EMAIL!,
    password: process.env.QA_DEV_PASSWORD!,
  },
  qaStaging: {
    email: process.env.QA_STAGING_EMAIL!,
    password: process.env.QA_STAGING_PASSWORD!,
  },
};

// ─── Base URLs ────────────────────────────────────────────────────────────────

export const BASE_URL = process.env.BASE_URL!;
export const STAGING_BASE_URL = process.env.STAGING_BASE_URL!;

// ─── Routes ───────────────────────────────────────────────────────────────────
// Carried over from the existing app route map — same product, new test repo.

export const ROUTES = {
  home: '/',
  login: '/login',

  // Configuration
  configuration: {
    companyInfo: '/configuration/company',
    users: '/configuration/users',
    privileges: '/configuration/privileges',
    integrations: '/configuration/integrations',
    settings: '/configuration/settings',
    emailTemplatesSystem: '/configuration/email-templates/system',
    emailTemplatesCustom: '/configuration/email-templates/custom',
    tags: '/configuration/tags',
    segments: '/configuration/segments',
    campagnesNBB: '/configuration/nbb-campaigns',
    blocsTexte: '/configuration/text-blocks',
    modelesPV: '/configuration/pv-templates',
    attestationIdentite: '/configuration/identity-attestation',
    questionnaireIPP: '/configuration/ipp-questionnaire',
    planComptable: '/configuration/chart-of-accounts',
    automations: '/configuration/automations',
    billing: '/configuration/billing',
  },

  // Clients
  clients: {
    companies: '/accountant-companies',
    citizens: '/accountant-companies/citizens',
  },

  // Logs
  logs: {
    documents: '/logs/documents',
    emails: '/logs/emails',
    events: '/logs/events',
    bots: '/logs/bots',
    xml: '/logs/xml',
  },

  // Workflows
  workflows: {
    ubo: '/workflows/ubo',
    remunerations: '/workflows/remunerations',
    declarations274: '/workflows/declarations-274',
    declarations273: '/workflows/declarations-273',
    fiches281: '/workflows/fiches-281',
    twinntaxOnWeb: '/workflows/tow',
    simulations: '/workflows/simulations',
    questionnaires: '/workflows/questionnaires',
    assemblees: '/workflows/assemblees-generales',
    publications: '/workflows/publications',
    peppol: '/workflows/peppol',
    declarationsTva: '/workflows/declarations-tva',
    campaignesPCC: '/workflows/nbb-campaign',
  },

  // Rémunérations
  remunerations: {
    config: '/remunerations/config',
    salaryTable: '/remunerations/salary-table',
    accounting: '/remunerations/accounting',
    directorSalaries: '/remunerations/director-salaries',
    declarations274u: '/remunerations/declarations-274u',
    fiches28120: '/remunerations/fiches-281-20',
  },

  // Notes de frais
  notesDeFrais: {
    categories: '/expense-notes/categories',
    projects: '/expense-notes/projects',
    paymentMethods: '/expense-notes/payment-methods',
    vehicles: '/expense-notes/vehicles',
    costCategories: '/expense-notes/cost-categories',
  },

  // Droits d'Auteur
  droitsAuteur: {
    config: '/droits-auteur/config',
    table: '/droits-auteur/table',
    contracts: '/droits-auteur/contracts',
    proofs: '/droits-auteur/proofs',
    declarations273s: '/droits-auteur/declarations-273s',
    fiches28145: '/droits-auteur/fiches-281-45',
  },

  // Peppol invoices
  peppol: {
    purchase: '/peppol/invoices/purchase',
    sales: '/peppol/invoices/sales',
    creditNotes: '/peppol/invoices/credit-notes',
  },

  // Settings
  settings: {
    vatRate: '/settings/vat-rate',
  },
};
