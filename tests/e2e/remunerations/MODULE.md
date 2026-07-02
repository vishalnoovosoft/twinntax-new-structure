---
name: remunerations
description: Remuneration management — salary config, salary table, accounting entries, director salaries, 274U declarations, fiches 281.20
metadata:
  type: module
---

# Module: Rémunérations

## Purpose
Manages director and employee remuneration data for accounting firms. Covers pay slip configuration, salary tables, accounting journal entries, director salary records, tax declarations (274U), and fiches 281.20 generation.

## URLs
| Route | Purpose |
|---|---|
| `/remunerations/config` | Configuration fiche de paie |
| `/remunerations/salary-table` | Tableau salaire |
| `/remunerations/accounting` | Écritures comptables |
| `/remunerations/director-salaries` | Salaires dirigeants |
| `/remunerations/declarations-274u` | Déclarations 274U |
| `/remunerations/fiches-281-20` | Fiches 281.20 |

## Sidebar Navigation
```typescript
await page.locator('[aria-label="Rémunérations"]').first().click();
```

## Auth Files
- Admin session: `.auth/user.json`

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full access — configure, view, generate |
| ROLE_USER | Access depends on privilege configuration |

## Page Objects
- `tests/pages/remunerations.page.ts`

## Key Selectors
```typescript
configLink          = page.getByRole('link', { name: /configuration fiche de paie/i }).first()
salaryTableLink     = page.getByRole('link', { name: /tableau salaire/i }).first()
accountingLink      = page.getByRole('link', { name: /critures comptables/i }).first()  // note: missing É in regex
directorSalariesLink= page.getByRole('link', { name: /salaires dirigeants/i }).first()
declarations274uLink= page.getByRole('link', { name: /déclarations 274u/i }).first()
fiches28120Link     = page.getByRole('link', { name: /fiches 281\.20/i }).first()
```

## Dashboard Widget
The dashboard shows a `Rémunérations dirigeants` summary widget — verifiable without navigating to the module:
```typescript
page.getByText(/rémunérations dirigeants/i).first()
```

## Test Data
- Salary data is company-specific — use client CHIK PROF CONSTRUCT for known-good test data
- Fiscal year determines available salary table entries

## Playwright Agent
```
name: agent-remunerations
testMatch: **/remunerations/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `remunerations.spec.ts` | — | Navigation to all sub-sections, page loads |

## Notes
- `accountingLink` regex uses `/critures comptables/i` (missing the É) — matches the actual link text which may have encoding variation
- Fiches 281.20 link uses escaped dot: `/fiches 281\.20/i`
- Director salaries appear on the dashboard widget — testing the widget first is a fast smoke check
