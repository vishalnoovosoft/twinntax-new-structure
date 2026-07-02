---
name: clients
description: Client management — accountant company listing, citizens tab, filtering, client detail pages
metadata:
  type: module
---

# Module: Clients

## Purpose
Manages the accountant's client portfolio. Two main views: Companies (legal entities) and Citizens (individual taxpayers). Supports tabs for All / My Clients / Unassigned / Citizens, search, and navigation to individual client detail pages.

## URLs
| Route | Purpose |
|---|---|
| `/accountant-companies` | Main companies listing |
| `/accountant-companies/citizens` | Citizens tab |
| `/accountant-companies/:id` | Client detail page |

## Sidebar Navigation
```typescript
await page.locator('[aria-label="Clients"]').first().click();
```

## Auth Files
- Admin session: `.auth/user.json`

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full access — all tabs, create, edit |
| ROLE_USER | Read-only — cannot manage client assignments |

## Page Objects
- `tests/pages/clients.page.ts`

## Key Selectors
```typescript
// Tabs
tabAll         = page.getByRole('link', { name: /^tous/i }).first()
tabMyClients   = page.getByRole('link', { name: /mes clients/i }).first()
tabUnassigned  = page.getByRole('link', { name: /non attribués/i }).first()
tabCitizens    = page.getByRole('link', { name: /^citoyens/i }).first()

// Search & table
searchInput = page.getByPlaceholder(/rechercher|search/i)
              .or(page.locator('input[type="search"]')).first()
clientRows  = page.locator('table tbody tr')
```

## Test Data
- Known client: `CHIK PROF CONSTRUCT`
- Tab counts are dynamic (e.g., "Tous 18") — use regex `/^tous/i` not exact match

## Playwright Agent
```
name: agent-clients
testMatch: **/clients/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `companies.spec.ts` | — | Sidebar opens, all 4 tabs visible (Tous, Mes clients, Non attribués, Citoyens) |
| `TWIN-11454-bulk-assign-responsible.spec.ts` | TWIN-11454 | Bulk "Assigner un rôle" scopes to selected clients only, assigns owner/responsible/assistant to multiple clients correctly and within a time budget |

## Notes
- Tab labels include live counts: "Tous 18", "Mes clients 5" — always use partial regex match like `/^tous/i`
- `waitForLoadState('networkidle')` is required after tab clicks — the app fetches filtered results
- Citizens tab route: `/accountant-companies/citizens`
- Client detail page URL pattern: `/accountant-companies/{id}`
- Bulk assign responsible: `Plus` button (top-right toolbar) → `Assigner un rôle` menu item opens the "Assignation en masse des responsables" dialog
- Row selection uses a custom `<img alt="check"|"uncheck">` per row (not a native checkbox) — click the image in `td:first-child`, not `input[type=checkbox]`
- With zero rows selected, the dialog warns the change applies to ALL clients (`n'avez pas sélectionné`) — always assert this warning is hidden after selecting specific rows, before clicking Confirmer, to avoid accidentally mutating every client
- Dialog fields (`Propriétaire`, `Responsable`, `Assistant`) are `react-select` multi-selects — click the label's sibling `input`, then pick a `role=option`
- Clicking `Confirmer` triggers a SECOND native confirm prompt ("irréversible" warning, Oui/Non) — must click `Oui` before the action actually runs
- Table columns (0-indexed `td`): 8 = Propriétaire, 9 = Responsable, 10 = Assistant
- Known dev sandbox quirk: all 4 sample users (`Michel John Company`, `John Cena`, `Maxwell romen`, `Jassos jagga`) are already assigned to every role on every client from prior bulk-import test runs — assertions should check for presence after the action rather than assuming an empty "before" state
- `TWIN-11454-bulk-assign-responsible.spec.ts` uses `test.describe.serial` + `beforeAll`/`afterAll` to share ONE browser window across both test cases (instead of Playwright's default fresh window per test) — needed for demo recordings. Run it standalone with `--no-deps` to also skip the separate `setup` project login window: `npx playwright test tests/e2e/clients/TWIN-11454-bulk-assign-responsible.spec.ts --project=agent-clients --headed --no-deps` (requires a valid `.auth/user.json` already saved)
