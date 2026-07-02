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
- Demo banner (optional): `showTestBanner(page, testInfo.title)` from `tests/utils/demo-banner.ts` overlays a styled on-page banner with the running test's name — used in headed/demo runs (e.g. TWIN-11454 specs). Call it AFTER the page has actually navigated/loaded (not before `goto`, which just wastes the dwell on a blank page), and again after any later `goto`/`reload` since navigation replaces the DOM. It awaits a 2.5s dwell by default (3rd `dwellMs` param) so the banner stays readable before the next action runs
- Single-window demo pattern: for a multi-TC spec meant to be watched headed, use `test.describe.serial` with a shared `page` created once in `beforeAll` (`browser.newContext({ storageState: AUTH_FILE })` + `context.newPage()`) and closed in `afterAll`, instead of the default fresh-context-per-test fixture — keeps one browser window open across all TCs. Run standalone with `--no-deps` to also skip the separate `setup` project's login window (see `TWIN-11454-bulk-assign-responsible.spec.ts`)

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
| Bulk action should target only selected clients | TC: select N clients → open bulk dialog → assert "applies to all" warning hidden |
| Bulk assign should apply to multiple clients/users correctly and quickly | TC: select clients → assign role fields → confirm within time budget → assert assignees present on targets, unchanged on control |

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

### TC06 — Bulk assign responsible scopes to selected clients only (TWIN-11454)
1. Goto `/accountant-companies`
2. `clients.deselectAllRows()` then `clients.selectClientRow(name)` for each target client
3. `clients.openAssignRoleDialog()` (Plus → "Assigner un rôle")
4. Assert `clients.assignRoleAppliesToAllWarning(dialog)` is hidden (proves the selection scoped the action instead of defaulting to "all clients")
5. `clients.cancelAssignRole(dialog)` → assert dialog hidden

### TC07 — Bulk assign responsible applies owner/responsible/assistant to multiple clients (TWIN-11454)
1. Goto `/accountant-companies`
2. Capture a control (unselected) client's current owner/responsible/assistant text as baseline
3. Select 2+ target clients via `clients.selectClientRow(name)`
4. Open the dialog, assert the "applies to all" warning is hidden
5. `clients.selectAssignRoleUser(dialog, role, userName)` for Propriétaire, Responsable, Assistant
6. Time `clients.confirmAssignRole(dialog)` → dialog-hidden transition. Internally this clicks `Confirmer`, THEN accepts a second native "irréversible" Oui/Non prompt by clicking `Oui` — the action does not run until that second prompt is accepted
7. Assert the confirm+accept round trip is under the confirm timeout (AC: "quickly/optimally")
8. Reload → assert each target client's role cells now contain the assigned user names
9. Assert the control client's role cells are unchanged from the baseline (proves scoping — no leakage to unselected clients)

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
| Bulk assign responsible scopes to selected clients only | ✅ |
| Bulk assign responsible applies owner/responsible/assistant to multiple clients, unselected clients untouched | ✅ |
| Bulk assign confirm completes within time budget | ✅ |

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
