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

## Notes
- Tab labels include live counts: "Tous 18", "Mes clients 5" — always use partial regex match like `/^tous/i`
- `waitForLoadState('networkidle')` is required after tab clicks — the app fetches filtered results
- Citizens tab route: `/accountant-companies/citizens`
- Client detail page URL pattern: `/accountant-companies/{id}`
