# Agent: Rémunérations

**Module:** Director Remuneration & Payroll Management  
**Spec file:** `remunerations.spec.ts`  
**Page Object:** `tests/pages/remunerations.page.ts`

---

## Sub-sections

- Configuration Fiche de Paie
- Tableau Salaire
- Écritures comptables
- Salaires Dirigeants
- Déclarations 274U
- Fiches 281.20

---

## Features to Test

### 1. Configuration Fiche de Paie
- Select a director to configure payslip settings
- Define payslip parameters
- Save configuration per director

### 2. Tableau Salaire (Salary Table)
- View monthly salary breakdown per director per year
- Filter by director and year
- Add notes to payslip entries
- View gross → net → take-home breakdown

### 3. Écritures comptables (Accounting Entries)
- View generated accounting journal entries
- Filter by director and year
- Export entries

### 4. Salaires Dirigeants (Director Salary Overview)
- Company-level overview of all director salaries by year
- Compare monthly values

### 5. Déclarations 274U
- View 274U declaration status per year
- Filter by declaration type
- Download summary document

### 6. Fiches 281.20
- View 281.20 fiches per year
- Generate annual tax fiche
- Download PDF

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | All sub-menus visible, navigate to Tableau Salaire and 274U |
| `@regression` | All 6 sections, year/director filters, download |
| `@declarations` | 274U declaration flow |
| `@fiches` | 281.20 fiche generation |

---

## Run Commands
```bash
npx playwright test --project=agent-remunerations --headed
npx playwright test --project=agent-remunerations --grep @smoke --headed
```
