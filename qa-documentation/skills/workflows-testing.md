# Workflows Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/workflows/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests the 13 workflow sub-sections: UBO, declarations (273/274/TVA), fiches 281, TOW, simulations, questionnaires, assemblées générales, Peppol, and PCC campaigns. Workflows coordinate client-facing compliance tasks.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session) — except PCC which uses its own credentials
- Agent: `agent-workflows` (depends on `setup`)
- Page object: `tests/pages/workflows.page.ts`
- PCC agent uses `viewport: { width: 1920, height: 1080 }`

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Workflow section X is accessible | TC: open Workflows sidebar → click sub-link → assert URL |
| Declaration can be generated | TC: navigate → select client + year → click Generate → assert status changes |
| Campaign can be created | TC: navigate to PCC → click add → fill dates + type → save → assert in list |
| Status updates correctly | TC: trigger workflow action → assert status badge changes |
| Client filter works | TC: select client from dropdown → assert filtered results |
| Date filter works | TC: set fiscal year → networkidle → assert filtered results |
| Export/download works | TC: trigger export → assert file download |

---

## Test Structure

### TC01 — All workflow sub-sections are accessible @smoke
1. Open sidebar (`[aria-label="Workflows"]`)
2. For each sub-link (UBO, 274, 273, Fiches 281, TOW, Simulations, Questionnaires, AG, Peppol, TVA, PCC):
   - Click sub-link
   - `waitForLoadState('networkidle')`
   - Assert: URL matches expected pattern, no error

### TC02 — Declaration workflow: select + generate
1. Navigate to specific declaration page (e.g., `/workflows/declarations-273`)
2. Select a client from dropdown
3. Select fiscal year
4. Click Generate/Générer button
5. `waitForLoadState('networkidle')`
6. Assert: status badge updated or record appears in list

### TC03 — Questionnaire section loads with tabs
1. Navigate to `/workflows/questionnaires`
2. Assert: page loads, questionnaire list visible

### TC04 — PCC campaign creation
1. Navigate to `/workflows/nbb-campaign`
2. Click Add campaign button
3. Fill required fields (date range, campaign type)
4. Save
5. Assert: new campaign appears in list

---

## Common Assertions
```typescript
// URL after navigation
await expect(page).toHaveURL(/workflows\/ubo/);

// Sub-link visible
await expect(page.getByRole('link', { name: /déclarations 274/i }).first()).toBeVisible();

// No error after navigation
await expect(page.getByRole('alert')).not.toBeVisible();

// Record in list
await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
```

---

## Important Notes
- `déclarations 273` link: use `/déclarations 273.*one-shot/i` — avoids matching Droits d'Auteur's 273S
- `déclarations TVA` link: use `/déclarations tva$/i` — avoids matching "TVA — PCC" variant
- PCC needs `viewport: { width: 1920, height: 1080 }` — campaign tables need full width

---

## Spec Generation Rules
- Spec file path: `tests/e2e/workflows/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Page object: `tests/pages/workflows.page.ts`
- Agent: `agent-workflows`
- Tag every test: `@TWIN-XXXXX`

---

## Success Criteria
| Check | Expected |
|---|---|
| All 13 sub-sections load | ✅ |
| Navigation links work | ✅ |
| Declaration generation succeeds | ✅ |
| Campaign creation saves | ✅ |

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/workflows/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/workflows.page.ts` | POM |
| `tests/e2e/workflows/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/workflows/`. NEVER change: AUTH_FILE, PCC viewport config.
When a spec in `tests/e2e/workflows/` is updated, sync TC structure here and update MODULE.md coverage table.
