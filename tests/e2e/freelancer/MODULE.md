---
name: freelancer
description: Freelancer module — freelancer client listing and portal with 6 sub-modules (invoices, credit/debit notes, recurring, general sales)
metadata:
  type: module
---

# Module: Freelancer

## Purpose
Manages freelancer clients under an accountant's portfolio. The accountant sees a list of all freelancers at the listing page, then can enter each freelancer's individual portal. Inside the portal, 6 sub-modules cover the full invoicing and document lifecycle for that freelancer.

## Structure
```
Freelancer Module
├── Freelancer Listing          /workflows/freelancer-clients?i={companyId}
└── Freelancer Portal           /freelancer/portal?i={freelancerId}  (or similar)
    ├── Purchase Invoice
    ├── Sales Invoice
    ├── Recurring Invoice
    ├── General Sales
    ├── Credit Note
    └── Debit Note
```

## URLs

### Listing
| Route | Purpose |
|---|---|
| `/workflows/freelancer-clients?i={companyId}` | All freelancers listed under a client company |

### Portal Sub-modules (per freelancer — `?i=` changes per freelancer)
| Sub-module | Expected Route Pattern | Purpose |
|---|---|---|
| Purchase Invoice | `/freelancer/purchase-invoice?i={id}` | Incoming invoices from suppliers |
| Sales Invoice | `/freelancer/sales-invoice?i={id}` | Outgoing invoices to customers |
| Recurring Invoice | `/freelancer/recurring-invoice?i={id}` | Repeating scheduled invoices |
| General Sales | `/freelancer/general-sales?i={id}` | General sales entries |
| Credit Note | `/freelancer/credit-note?i={id}` | Credit notes issued to customers |
| Debit Note | `/freelancer/debit-note?i={id}` | Debit notes issued to customers |

> **Note:** Portal sub-module URLs above are inferred — verify exact routes by navigating to a freelancer's portal and reading the URL. Update this table with confirmed routes.

### URL Helper
```typescript
// The ?i= param is base64-encoded — read it from the URL at runtime
const getFreelancerParam = async (page: Page, freelancerName: string) => {
  await page.goto('/workflows/freelancer-clients?i=' + companyParam);
  await page.getByText(freelancerName).first().click();
  await page.waitForLoadState('networkidle');
  return new URL(page.url()).searchParams.get('i');
};
```

## Auth Files
- Admin session: `.auth/user.json` (accountant accessing freelancer list)
- Freelancer session: `.auth/freelancer.json` (freelancer accessing own portal)

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | View all freelancers, access any portal |
| Freelancer | Access own portal only |
| ROLE_USER | Access depends on privilege configuration |

## Page Objects
> No POM exists yet. Create `tests/pages/freelancer.page.ts` when writing the first spec.

```typescript
// Suggested POM structure
export class FreelancerPage extends BasePage {
  // Listing
  readonly freelancerRows = this.page.locator('table tbody tr');
  readonly searchInput    = this.page.locator('input[type="search"]').first();

  // Portal navigation tabs
  readonly tabPurchaseInvoice   = this.page.getByRole('tab', { name: /purchase invoice/i }).first();
  readonly tabSalesInvoice      = this.page.getByRole('tab', { name: /sales invoice/i }).first();
  readonly tabRecurringInvoice  = this.page.getByRole('tab', { name: /recurring invoice/i }).first();
  readonly tabGeneralSales      = this.page.getByRole('tab', { name: /general sales/i }).first();
  readonly tabCreditNote        = this.page.getByRole('tab', { name: /credit note/i }).first();
  readonly tabDebitNote         = this.page.getByRole('tab', { name: /debit note/i }).first();

  // Common actions in portal
  readonly addButton   = this.page.locator('button, a').filter({ hasText: /add|ajouter|new|nouveau/i }).first();
  readonly saveButton  = this.page.getByRole('button', { name: /save|enregistrer/i }).first();
  readonly tableRows   = this.page.locator('table tbody tr');

  async gotoListing(companyParam: string) {
    await super.goto(`/workflows/freelancer-clients?i=${companyParam}`);
  }

  async openFreelancerPortal(name: string) {
    await this.page.getByText(name).first().click();
    await this.page.waitForLoadState('networkidle');
  }
}
```

## Sub-module Selectors

### Purchase Invoice
```typescript
invoiceNumber   = page.locator('input[name*="invoice"], [data-testid*="invoice-number"]').first()
supplierField   = page.locator('input[name*="supplier"], [data-testid*="supplier"]').first()
amountField     = page.locator('input[name*="amount"], [data-testid*="amount"]').first()
vatSelect       = page.locator('select[name*="vat"], [data-testid*="vat"]').first()
dueDateField    = page.locator('input[name*="due"], [data-testid*="due-date"]').first()
```

### Sales Invoice
```typescript
clientField     = page.locator('input[name*="client"], [data-testid*="client"]').first()
invoiceLines    = page.locator('[class*="invoice-line"], [data-testid*="line"]')
totalAmount     = page.locator('[data-testid*="total"], [class*="total-amount"]').first()
```

### Credit Note / Debit Note
```typescript
linkedInvoice   = page.locator('select[name*="invoice"], [data-testid*="linked-invoice"]').first()
reason          = page.locator('textarea[name*="reason"], input[name*="reason"]').first()
```

## Test Data
- Known freelancer: `jelvinberin@freelancer.com` (from `DEV_FREELANCER_EMAIL` env)
- Company param (`?i=`): read dynamically from URL — `QkRd` is example only
- Invoice amounts: use small values (e.g., `100.00`) for test records
- VAT rates: `0`, `6`, `12`, `21` (Belgian standard rates)
- Dynamic identifiers: `InvTest-{Date.now()}` pattern for invoice numbers

## Playwright Agent
```typescript
// playwright.config.ts — add this block
{
  name: 'agent-freelancer',
  testMatch: '**/freelancer/**/*.spec.ts',
  ...agentConfig,
  use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
  dependencies: ['setup'],
}
```

## Spec File Naming Convention
One spec file per sub-module (or per Jira story within a sub-module):
```
tests/e2e/freelancer/
├── MODULE.md
├── TWIN-XXXXX-purchase-invoice.spec.ts
├── TWIN-XXXXX-sales-invoice.spec.ts
├── TWIN-XXXXX-recurring-invoice.spec.ts
├── TWIN-XXXXX-general-sales.spec.ts
├── TWIN-XXXXX-credit-note.spec.ts
└── TWIN-XXXXX-debit-note.spec.ts
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| — | — | No coverage yet |

## Notes
- The `?i=` parameter changes per freelancer — always capture it dynamically from the URL
- `QkRd` is the example company param from the listing page; each freelancer has their own `?i=` in the portal
- Portal sub-module URLs need to be confirmed by navigating to a freelancer's portal and reading the address bar — update this MODULE.md once verified
- All 6 sub-modules follow the same CRUD pattern: listing → add → fill form → save → assert in table
- Credit Note and Debit Note are typically linked to an existing Sales Invoice
- Recurring Invoice has an additional frequency/schedule field not present in other invoice types
