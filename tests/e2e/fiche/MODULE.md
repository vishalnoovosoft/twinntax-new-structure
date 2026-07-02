---
name: fiche
description: Fiche 281 module — one-shot fiche 281 generation for accountant clients
metadata:
  type: module
---

# Module: Fiche 281

## Purpose
Allows accountants to generate one-shot Fiche 281 documents for specific clients. The Fiche 281 is a Belgian tax form for declaring various types of income (salaries, author rights, etc.). This module handles the standalone ("one-shot") generation flow scoped to a specific client via the `?i=` parameter.

## URL Pattern
All pages in this module are scoped to a specific client company using the `?i=` query parameter (base64-encoded company ID).

| Route | Purpose |
|---|---|
| `/accountant/oneshot-fiche-281?i={companyId}` | One-shot Fiche 281 generation for a client |

### URL Helper
```typescript
const encodeCompanyId = (id: string) => Buffer.from(id).toString('base64');
const ficheUrl = (companyId: string) =>
  `/accountant/oneshot-fiche-281?i=${encodeCompanyId(companyId)}`;

// Navigate to a client first to get the correct ?i= value
await page.goto('/accountant-companies');
await page.getByText('CHIK PROF CONSTRUCT').first().click();
const companyId = new URL(page.url()).searchParams.get('i');
await page.goto(`/accountant/oneshot-fiche-281?i=${companyId}`);
```

## Auth Files
- Admin session: `.auth/user.json`

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full access — generate, view, download fiche 281 |
| ROLE_USER | Access depends on privilege configuration |

## Fiche 281 Types (Belgian Tax Forms)
| Fiche | Description | Related Module |
|---|---|---|
| 281.20 | Salaries / wages | Remunerations (`/remunerations/fiches-281-20`) |
| 281.45 | Author rights | Droits d'Auteur (`/droits-auteur/fiches-281-45`) |
| 281 (one-shot) | Standalone generation per client | **This module** |

## Key Selectors

### One-shot Fiche 281 (`/accountant/oneshot-fiche-281?i=`)
```typescript
ficheTypeSelect         = page.locator('select[name*="type"], [data-testid*="fiche-type"]').first()
fiscalYearSelect        = page.locator('select[name*="year"], [data-testid*="fiscal-year"]').first()
generateButton          = page.getByRole('button', { name: /générer|generate|créer/i }).first()
downloadButton          = page.getByRole('button', { name: /pdf|télécharger|download/i }).first()
ficheRows               = page.locator('table tbody tr')
statusBadge             = page.locator('[class*="status"], [data-testid*="status"]').first()
```

## Test Data
- Company ID: read dynamically from the `?i=` URL param after navigating to a client
- `?i=QkRd` is an example — do not hardcode
- Fiscal year: use the previous completed fiscal year for available data
- Fiche type: 281.20 (salary) is the most common starting point

## Playwright Agent
```typescript
// playwright.config.ts — add this block
{
  name: 'agent-fiche',
  testMatch: '**/fiche/**/*.spec.ts',
  ...agentConfig,
  use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
  dependencies: ['setup'],
}
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| — | — | No coverage yet |

## Relation to Other Fiche Modules
The one-shot fiche at `/accountant/oneshot-fiche-281` is the **client-scoped** generation entry point. Related fiche pages in other modules:
- **Remunerations** → `/remunerations/fiches-281-20` — batch 281.20 for all clients
- **Droits d'Auteur** → `/droits-auteur/fiches-281-45` — batch 281.45 for all clients
- **Workflows** → `/workflows/fiches-281` — workflow-level fiche management

## Notes
- The `?i=` parameter is **base64-encoded** — always read from URL at runtime, never hardcode
- `QkRd` is an example value — it differs per environment and client
- One-shot generation is for individual clients; batch generation lives in Remunerations and Droits d'Auteur modules
- Verify the generated fiche PDF opens correctly (check for non-empty file download)
