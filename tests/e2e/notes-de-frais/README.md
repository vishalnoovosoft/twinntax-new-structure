# Agent: Notes de frais

**Module:** Expense Notes & Cost Management  
**Spec file:** `notes-de-frais.spec.ts`  
**Page Object:** `tests/pages/notes-de-frais.page.ts`

---

## Sub-sections

- Catégories de dépenses
- Projets
- Méthodes de paiement
- Véhicules
- Catégories de frais (Company Cost Categories)

---

## Features to Test

### 1. Catégories de dépenses
- List all expense categories
- Toggle active/inactive status
- Add / edit expense category
- Link to accounting account

### 2. Projets
- List all projects
- View billable flag
- Toggle active/inactive per project
- Add / edit / archive project

### 3. Méthodes de paiement
- List all payment methods
- View reimbursable flag
- Set default payment method
- Add / edit / delete payment method

### 4. Véhicules
- List all vehicles with km rate
- Set default vehicle
- Add / edit vehicle
- Deactivate vehicle

### 5. Catégories de frais (Company Cost Categories)
- List company cost categories with amount and units
- Set default cost category
- Toggle active/inactive
- Add / edit cost category

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | All sub-menus visible, navigate to Categories and Vehicles |
| `@regression` | CRUD for all 5 sections, active/inactive toggle |
| `@vehicles` | Vehicle management and km rates |

---

## Run Commands
```bash
npx playwright test --project=agent-notes-de-frais --headed
npx playwright test --project=agent-notes-de-frais --grep @smoke --headed
```
