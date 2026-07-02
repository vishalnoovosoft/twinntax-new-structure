---
name: salary
description: Salary (payslip) module — generate salary from client page, payslip configuration, salary table with PDF and complementary payslip
metadata:
  type: module
---

# Module: Salary

## Purpose
Manages the full payslip lifecycle for a client company. An accountant generates salary from the client's page, configures payslip settings per user, and views/downloads the generated payslips (PDF, complementary payslip) from the salary table.

## URL Pattern
All pages in this module are scoped to a specific client company using the `?i=` query parameter (base64-encoded company ID).

| Route | Purpose |
|---|---|
| `/accountant-companies/clients?i={companyId}` | Accountant generates salary for a client |
| `/company/user/payslip-configuration?i={companyId}` | Payslip configuration per user |
| `/payslip?i={companyId}` | Salary table — view generated salary, PDF, complementary payslip |

### URL Helper
```typescript
// Encode company ID to base64
const encodeCompanyId = (id: string) => Buffer.from(id).toString('base64');
const salaryUrl = (companyId: string) =>
  `/accountant-companies/clients?i=${encodeCompanyId(companyId)}`;

// Example: company ID "BD" → QkRd (from app.dev.twinntax.com)
// Always read the `?i=` value from the app at runtime — don't hardcode
```

## Auth Files
- Admin session: `.auth/user.json` (accountant role)

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Generate salary, configure payslip, view all payslips |
| ROLE_USER | May view payslips depending on privileges |
| Freelancer | Views own payslip only via `/payslip?i=` |

## Key Selectors

### Generate Salary (`/accountant-companies/clients?i=`)
```typescript
generateSalaryButton    = page.getByRole('button', { name: /générer|generate salary|salaire/i }).first()
salaryPeriodSelect      = page.locator('select[name*="period"], [data-testid*="period"]').first()
confirmButton           = page.getByRole('button', { name: /confirm|confirmer|valider/i }).first()
```

### Payslip Configuration (`/company/user/payslip-configuration?i=`)
```typescript
configForm              = page.locator('form, [class*="config-form"]').first()
saveButton              = page.getByRole('button', { name: /save|enregistrer|sauvegarder/i }).first()
employeeSelect          = page.locator('[data-testid*="employee"], select[name*="user"]').first()
```

### Salary Table (`/payslip?i=`)
```typescript
payslipRows             = page.locator('table tbody tr')
downloadPdfButton       = page.getByRole('button', { name: /pdf|télécharger/i }).first()
complementaryPayslip    = page.getByRole('button', { name: /complementary|complémentaire/i }).first()
periodFilter            = page.locator('[data-testid*="period"], select[name*="period"]').first()
```

## Test Data
- Company ID `?i=QkRd` is an example — always read the actual `i=` value dynamically from the URL
- Test period: use the current fiscal year/month
- Known test company: navigate to a client from `/accountant-companies` and read the `?i=` param
```typescript
// Navigate to client and capture the i= param
await page.goto('/accountant-companies');
await page.getByText('CHIK PROF CONSTRUCT').first().click();
const url = new URL(page.url());
const companyId = url.searchParams.get('i');
```

## Playwright Agent
```typescript
// playwright.config.ts — add this block
{
  name: 'agent-salary',
  testMatch: '**/salary/**/*.spec.ts',
  ...agentConfig,
  use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
  dependencies: ['setup'],
}
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| — | — | No coverage yet |

## Relation to Remunerations Module
The **Remunerations** module (`/remunerations/*`) is the accountant-level sidebar section for managing remuneration workflows globally. The **Salary** module is client-scoped — it operates on a specific client via the `?i=` parameter.

| | Remunerations | Salary |
|---|---|---|
| Scope | All clients (global) | One specific client (`?i=`) |
| Entry | Sidebar → Rémunérations | Client page or `/payslip?i=` |
| Key page | `/remunerations/salary-table` | `/payslip?i={id}` |

## Notes
- The `?i=` parameter is **base64-encoded** — never hardcode it; always read from the URL at runtime
- `QkRd` is an example company ID — it will differ per environment and client
- The salary table at `/payslip?i=` shows generated payslips with options to download PDF and view complementary payslip
- Payslip configuration at `/company/user/payslip-configuration?i=` is per-user within the company
