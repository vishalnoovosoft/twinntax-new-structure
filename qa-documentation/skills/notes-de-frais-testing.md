# Notes de Frais Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/notes-de-frais/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests expense note configuration: CRUD for categories, projects, payment methods, vehicles, and cost categories. All 5 sub-sections follow the same listing → add → fill → save → assert pattern.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Agent: `agent-notes-de-frais` (depends on `setup`)
- Page object: `tests/pages/notes-de-frais.page.ts`

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Section X is accessible | TC: open sidebar → click Notes de frais → click sub-link → assert URL |
| Record can be created | TC: click Ajouter → fill form → save → assert in table |
| Record can be edited | TC: click record → modify field → save → assert updated |
| Validation prevents empty save | TC: open form → click save empty → assert form stays open or error |
| Record appears in list after add | TC: add record → search for it → assert visible |
| Vehicle has rate field | TC: add vehicle → fill mileage rate → save → assert rate saved |

---

## Standard CRUD Test Pattern
For all 5 sub-sections (categories, projects, payment methods, vehicles, cost categories):

```typescript
const UNIQUE_NAME = `TestItem-${Date.now()}`;

// TC: Create record
test('TC0X should create a new [item] @TWIN-XXXXX', async () => {
  await page.goto(ROUTE);
  await page.waitForLoadState('networkidle');

  // Add
  await page.locator('button, a').filter({ hasText: /ajouter|add|\+/i }).first().click();
  await page.waitForLoadState('networkidle');

  // Fill form
  await page.locator('input[name*="name"], input[type="text"]').first().fill(UNIQUE_NAME);
  // fill other required fields...

  // Save
  await page.getByRole('button', { name: /save|enregistrer|sauvegarder/i }).first().click();
  await page.waitForLoadState('networkidle');

  // Assert in table
  await expect(page.getByText(UNIQUE_NAME)).toBeVisible();
});
```

---

## Test Structure

### TC01 — All 5 sub-sections accessible @smoke
1. Open sidebar (`[aria-label="Notes de frais"]`)
2. Assert sub-links: Catégories de dépenses, Projets, Méthodes de paiement, Véhicules, Catégories de frais
3. Navigate to each → assert URL, table renders

### TC02 — Create expense category
1. Navigate to `/expense-notes/categories`
2. Click Ajouter button
3. Fill name: `TestCat-{timestamp}`
4. Save → assert visible in table

### TC03 — Create vehicle with mileage rate
1. Navigate to `/expense-notes/vehicles`
2. Click Ajouter
3. Fill name, vehicle type, mileage rate (e.g., 0.42)
4. Save → assert visible in table

### TC04 — Validation: empty form cannot be saved
1. Navigate to a sub-section
2. Click Ajouter → click Save without filling required fields
3. Assert: error shown or form does not close

---

## Common Assertions
```typescript
// Navigation
await expect(page).toHaveURL(/expense-notes\/categories/);

// Sub-link
await expect(page.getByRole('link', { name: /catégories de dépenses/i }).first()).toBeVisible();

// New record in table
await expect(page.getByText(`TestCat-${timestamp}`)).toBeVisible();

// Table renders
await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 10_000 });
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/notes-de-frais/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Agent: `agent-notes-de-frais`
- Tag every test: `@TWIN-XXXXX`
- Use `Date.now()` suffix for all test record names to avoid collisions

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/notes-de-frais/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/notes-de-frais.page.ts` | POM |
| `tests/e2e/notes-de-frais/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/notes-de-frais/`. NEVER change: AUTH_FILE path, timestamp generators.
When a spec in `tests/e2e/notes-de-frais/` is updated, sync TC structure here and update MODULE.md coverage table.
