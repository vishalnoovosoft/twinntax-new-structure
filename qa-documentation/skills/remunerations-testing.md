# Remunerations Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/remunerations/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests remuneration management for director and employee salaries: payslip configuration, salary table accuracy, accounting entries, director salaries, 274U declarations, and 281.20 fiches generation.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Agent: `agent-remunerations` (depends on `setup`)
- Page object: `tests/pages/remunerations.page.ts`
- Known test client: `CHIK PROF CONSTRUCT`

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Section X is accessible | TC: open sidebar → click Rémunérations → click sub-link → assert URL |
| Salary config can be saved | TC: navigate to config → fill fields → save → assert saved |
| Salary table shows data | TC: navigate → select client + year → assert rows > 0 |
| Declaration 274U can be generated | TC: navigate → select params → generate → assert status |
| Fiche 281.20 generated | TC: navigate → trigger generation → assert PDF link visible |
| Dashboard widget shows data | TC: goto `/` → assert `rémunérations dirigeants` widget visible |

---

## Test Structure

### TC01 — All sub-sections accessible @smoke
1. Open sidebar (`[aria-label="Rémunérations"]`)
2. Assert visible: Configuration fiche de paie, Tableau salaire, Écritures comptables, Salaires dirigeants, Déclarations 274U, Fiches 281.20
3. Navigate to each → assert URL, no error

### TC02 — Salary table renders data
1. Navigate to `/remunerations/salary-table`
2. Select a client from dropdown (e.g., CHIK PROF CONSTRUCT)
3. Select fiscal year
4. `waitForLoadState('networkidle')`
5. Assert: table rows visible

### TC03 — Payslip configuration can be updated
1. Navigate to `/remunerations/config`
2. Modify a field (e.g., reference period)
3. Click Save/Enregistrer
4. `waitForLoadState('networkidle')`
5. Assert: success toast or saved state visible

### TC04 — 274U declaration generation
1. Navigate to `/remunerations/declarations-274u`
2. Select client and year
3. Click Generate
4. Assert: status changes to "generated" or record appears

### TC05 — Dashboard widget verifies module health @smoke
1. Navigate to `/`
2. Assert: `page.getByText(/rémunérations dirigeants/i)` visible

---

## Common Assertions
```typescript
// URL
await expect(page).toHaveURL(/remunerations\/salary-table/);

// Sub-link
await expect(page.getByRole('link', { name: /tableau salaire/i }).first()).toBeVisible();

// Table has data
await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });

// Save confirmation
await expect(page.locator('[class*="toast"], [class*="snackbar"], [role="alert"]').first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/remunerations/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Agent: `agent-remunerations`
- Tag every test: `@TWIN-XXXXX`

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/remunerations/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/remunerations.page.ts` | POM |
| `tests/e2e/remunerations/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/remunerations/`. NEVER change: AUTH_FILE path.
When a spec in `tests/e2e/remunerations/` is updated, sync TC structure here and update MODULE.md coverage table.
