# Droits d'Auteur Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/droits-auteur/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests Belgian author rights (droits d'auteur) management: configuration, DA table, contract/proof document uploads, 273S declarations, and 281.45 fiches. Critical for accounting firms managing clients with author rights income.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Agent: `agent-droits-auteur` (depends on `setup`)
- Page object: `tests/pages/droits-auteur.page.ts`
- **CRITICAL**: Sidebar uses `[aria-label*="Auteur"]` — NEVER exact match due to apostrophe encoding

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| DA section X is accessible | TC: open sidebar → partial `[aria-label*="Auteur"]` click → click sub-link → assert URL |
| DA table shows data | TC: navigate → select client + year → assert rows |
| Contract can be uploaded | TC: navigate → click upload → attach PDF fixture → save → assert in list |
| 273S declaration generated | TC: navigate → select params → generate → assert status |
| 281.45 fiche generated | TC: navigate → trigger generation → assert PDF link |
| Config can be saved | TC: fill config fields → save → assert saved state |

---

## Test Structure

### TC01 — All 6 sub-sections accessible @smoke
```typescript
// ALWAYS use partial aria-label
await page.locator('[aria-label*="Auteur"]').first().click();
await page.waitForLoadState('networkidle');
```
Assert: Configuration DA, Tableau DA, Documents/Contrats, Preuves, Déclarations 273S, Fiches 281.45 links visible

### TC02 — DA table renders for a client
1. Navigate to `/droits-auteur/table`
2. Select client (e.g., CHIK PROF CONSTRUCT)
3. Select fiscal year
4. `waitForLoadState('networkidle')`
5. Assert: table rows visible

### TC03 — Contract document upload
1. Navigate to `/droits-auteur/contracts`
2. Click upload/add button
3. Attach a fixture PDF file
4. Fill required metadata (client, year, type)
5. Save → assert document appears in list

### TC04 — 273S declaration generation
1. Navigate to `/droits-auteur/declarations-273s`
2. Select client and fiscal year
3. Click Generate
4. Assert: declaration record created with status

### TC05 — Dashboard widget verifies module health
1. Navigate to `/`
2. Assert: `page.getByText(/droits d'auteurs/i)` visible

---

## Common Assertions
```typescript
// Sidebar (CRITICAL — partial match only)
await page.locator('[aria-label*="Auteur"]').first().click();

// URL
await expect(page).toHaveURL(/droits-auteur\/table/);

// Sub-link (escaped dot)
await expect(page.getByRole('link', { name: /fiches 281\.45/i }).first()).toBeVisible();

// Table
await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });

// Dashboard widget
await expect(page.getByText(/droits d'auteurs/i).first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/droits-auteur/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Agent: `agent-droits-auteur`
- Tag every test: `@TWIN-XXXXX`
- **Always use `[aria-label*="Auteur"]` partial match** — document this in any POM changes

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/droits-auteur/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/droits-auteur.page.ts` | POM |
| `tests/e2e/droits-auteur/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/droits-auteur/`. NEVER change: `[aria-label*="Auteur"]` partial selector — this is a critical encoding fix.
When a spec in `tests/e2e/droits-auteur/` is updated, sync TC structure here and update MODULE.md coverage table.
