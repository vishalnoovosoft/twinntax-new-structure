# Clients Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/clients/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests the accountant's client portfolio: company listing, 4 tabs (Tous/Mes clients/Non attribués/Citoyens), search, client detail navigation, and role-based access.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Base URL: `process.env.BASE_URL`
- Agent: `agent-clients` (depends on `setup`)
- Page object: `tests/pages/clients.page.ts`
- Known test client: `CHIK PROF CONSTRUCT`

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Client listing loads | TC: goto `/accountant-companies` → assert table has rows |
| Tab X is visible/clickable | TC: assert tab visible → click → waitForLoadState → assert URL or content |
| Search filters results | TC: fill search → waitForNetworkIdle → assert filtered rows |
| Client detail page opens | TC: click client name → assert URL contains client ID |
| New client can be added | TC: click Add → fill form → save → assert in listing |
| RBAC: non-admin cannot X | TC: login as non-admin → assert element not visible or 403 |

---

## Test Structure

### TC01 — Clients listing page loads with all tabs @smoke
1. `await clients.goto()` → `/accountant-companies`
2. Assert sidebar tabs visible:
   - `clients.tabAll` (`getByRole('link', { name: /^tous/i })`)
   - `clients.tabMyClients` (`getByRole('link', { name: /mes clients/i })`)
   - `clients.tabUnassigned` (`getByRole('link', { name: /non attribués/i })`)
   - `clients.tabCitizens` (`getByRole('link', { name: /^citoyens/i })`)

### TC02 — Tab navigation works
1. Goto `/accountant-companies`
2. For each tab: click → `waitForLoadState('networkidle')` → assert no error visible
3. Assert row count ≥ 0 (table renders without crash)

### TC03 — Search filters client list
1. Goto `/accountant-companies`
2. Fill search input with `'CHIK'`
3. `waitForLoadState('networkidle')`
4. Assert: `page.getByText('CHIK PROF CONSTRUCT')` visible
5. Clear search → waitForNetworkIdle → assert more rows visible

### TC04 — Client detail page opens
1. Goto `/accountant-companies`
2. Click `'CHIK PROF CONSTRUCT'`
3. `waitForLoadState('networkidle')`
4. Assert: URL contains `/accountant-companies/` (detail route)

### TC05 — Citizens tab shows citizens listing
1. Open sidebar → click Clients → click Citoyens tab
2. Assert URL contains `/citizens` or tab content changes

---

## Common Assertions
```typescript
// Tab visible (tabs include dynamic counts — use partial regex)
await expect(page.getByRole('link', { name: /^tous/i }).first()).toBeVisible();

// Table has rows
const count = await page.locator('table tbody tr').count();
expect(count).toBeGreaterThan(0);

// Known client visible
await expect(page.getByText('CHIK PROF CONSTRUCT').first()).toBeVisible();

// On detail page
await expect(page).toHaveURL(/accountant-companies\/\d+/);
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/clients/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Page object: `tests/pages/clients.page.ts`
- Agent: `agent-clients`
- Tag every test: `@TWIN-XXXXX`
- Tab labels include live counts ("Tous 18") — ALWAYS use partial regex, never exact string

---

## Success Criteria
| Check | Expected |
|---|---|
| All 4 tabs render | ✅ |
| Search filters correctly | ✅ |
| Client detail opens | ✅ |
| Table renders without error | ✅ |

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/clients/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/clients.page.ts` | POM |
| `tests/e2e/clients/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/clients/`. Update TC titles, step logic, assertions. NEVER change: AUTH_FILE path, import paths.
When a spec in `tests/e2e/clients/` is updated, sync TC structure here and update MODULE.md coverage table.
