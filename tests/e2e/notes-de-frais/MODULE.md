---
name: notes-de-frais
description: Expense notes management — categories, projects, payment methods, vehicles, cost categories
metadata:
  type: module
---

# Module: Notes de Frais

## Purpose
Configuration module for expense note management. Allows admins to define expense categories, link them to projects, configure payment methods, register vehicles (for mileage), and set cost categories used in expense reporting.

## URLs
| Route | Purpose |
|---|---|
| `/expense-notes/categories` | Catégories de dépenses |
| `/expense-notes/projects` | Projets |
| `/expense-notes/payment-methods` | Méthodes de paiement |
| `/expense-notes/vehicles` | Véhicules |
| `/expense-notes/cost-categories` | Catégories de frais |

## Sidebar Navigation
```typescript
await page.locator('[aria-label="Notes de frais"]').first().click();
```

## Auth Files
- Admin session: `.auth/user.json`

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full CRUD on all expense configuration |
| ROLE_USER | Read access; may submit expense notes depending on privileges |

## Page Objects
- `tests/pages/notes-de-frais.page.ts`

## Key Selectors
```typescript
categoriesLink     = page.getByRole('link', { name: /catégories de dépenses/i }).first()
projectsLink       = page.getByRole('link', { name: /projets/i }).first()
paymentMethodsLink = page.getByRole('link', { name: /méthodes de paiement/i }).first()
vehiclesLink       = page.getByRole('link', { name: /véhicules/i }).first()
costCategoriesLink = page.getByRole('link', { name: /catégories de frais/i }).first()
```

## Common UI Patterns
- Most sub-pages show a listing table with an "Ajouter" or "+" button for creating entries
- Standard CRUD: list → add → fill form → save → assert in table
- Table rows: `page.locator('table tbody tr')`
- Add button: `page.locator('button').filter({ hasText: /ajouter|add|\+/i }).first()`

## Test Data
- Vehicle tests: use `{ name: 'TestVehicle-{timestamp}', type: 'car', rate: 0.42 }` pattern
- Category tests: use `{ name: 'TestCat-{timestamp}', code: 'TC' }` pattern

## Playwright Agent
```
name: agent-notes-de-frais
testMatch: **/notes-de-frais/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `notes-de-frais.spec.ts` | — | Navigation to all 5 sub-sections, page loads correctly |

## Notes
- "Catégories de dépenses" and "Catégories de frais" are different concepts — be precise with link selectors
- Vehicles module is important for mileage expense calculations — verify fuel type and rate fields
- Projects link to clients — test data may need an existing client to attach a project to
