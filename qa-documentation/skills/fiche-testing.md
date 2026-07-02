# Fiche 281 Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/fiche/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests one-shot Fiche 281 generation for individual clients. The Fiche 281 is a Belgian tax declaration form. This module handles client-scoped standalone generation via `/accountant/oneshot-fiche-281?i=`.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Agent: `agent-fiche` (depends on `setup`)
- `?i=` param: ALWAYS read at runtime — never hardcode `QkRd`
- Page object: create `tests/pages/fiche.page.ts` if not exists

---

## Getting the ?i= Parameter
```typescript
await page.goto('/accountant-companies');
await page.waitForLoadState('networkidle');
await page.getByText('CHIK PROF CONSTRUCT').first().click();
await page.waitForLoadState('networkidle');
const companyParam = new URL(page.url()).searchParams.get('i');
await page.goto(`/accountant/oneshot-fiche-281?i=${companyParam}`);
```

---

## Fiche 281 Types
| Fiche | Related to | Typically used for |
|---|---|---|
| 281.20 | Remunerations module | Salary declarations |
| 281.45 | Droits d'Auteur module | Author rights declarations |
| 281 (one-shot) | **This module** | Standalone per-client generation |

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| One-shot page loads | TC: navigate to `/accountant/oneshot-fiche-281?i=` → assert form visible |
| Fiche type can be selected | TC: open type dropdown → select option → assert selection |
| Fiscal year can be selected | TC: open year dropdown → select year → assert selection |
| Fiche can be generated | TC: fill type + year → click Generate → assert record appears |
| PDF download works | TC: click download on generated fiche → assert file |
| Validation prevents empty generation | TC: click Generate without selecting type/year → assert error |
| Multiple fiches per client | TC: generate 2 different types → assert both in list |

---

## Test Structure

### TC01 — One-shot fiche page loads @smoke
1. Get `companyParam` from client navigation
2. Navigate to `/accountant/oneshot-fiche-281?i={companyParam}`
3. `waitForLoadState('networkidle')`
4. Assert: fiche type selector visible, fiscal year selector visible, generate button visible

### TC02 — Fiche type selection works
1. Navigate to fiche page
2. Open fiche type dropdown
3. Select `281.20`
4. Assert: selection applied (dropdown shows 281.20)

### TC03 — Generate a fiche 281.20
1. Navigate to fiche page
2. Select fiche type: `281.20`
3. Select fiscal year (previous year)
4. Click Generate/Générer
5. `waitForLoadState('networkidle')`
6. Assert: generated fiche record appears in list

### TC04 — Download generated fiche PDF
1. Generate a fiche (TC03)
2. Click PDF download button on the generated record
3. Assert: file download initiated

### TC05 — Validation: cannot generate without required fields
1. Navigate to fiche page
2. Click Generate without selecting type and year
3. Assert: error message or button disabled

---

## Common Assertions
```typescript
// Page loaded
await expect(page.locator('select, [data-testid*="fiche-type"]').first()).toBeVisible();

// Generated record in list
await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });

// PDF button
await expect(page.getByRole('button', { name: /pdf|télécharger|download/i }).first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/fiche/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Agent: `agent-fiche`
- Tag every test: `@TWIN-XXXXX`
- ALWAYS get `?i=` param at runtime

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/fiche/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/fiche.page.ts` | POM (create if not exists) |
| `tests/e2e/fiche/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/fiche/`. NEVER change: `?i=` runtime reading logic, AUTH_FILE paths.
When a spec in `tests/e2e/fiche/` is updated, sync TC structure here and update MODULE.md coverage table.
