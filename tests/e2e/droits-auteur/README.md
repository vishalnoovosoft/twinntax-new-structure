# Agent: Droits d'Auteur

**Module:** Copyright & Royalty Management  
**Spec file:** `droits-auteur.spec.ts`  
**Page Object:** `tests/pages/droits-auteur.page.ts`

---

## Sub-sections

- Configuration DA (Copyright Setup)
- Tableau DA (Copyright Dashboard)
- Documents - Contrats
- Preuves (Proof Documents)
- Déclarations 273S
- Fiches 281.45

---

## Features to Test

### 1. Configuration DA
- 2-step wizard: Debtor company info → Author personal info
- Select employee to configure DA for
- Set contract start date and billing frequency
- Set monthly copyright amount and VAT %
- Set flat fee type and end date

### 2. Tableau DA
- View monthly DA status per employee per year
- Filter by employee and year
- Track bordereau/facture created, 273S declaration filed

### 3. Documents - Contrats
- View all copyright contracts per worker
- Upload signed contract PDF
- Download contract documents
- Filter by worker

### 4. Preuves (Proof Documents)
- Upload proof documents for copyright payments
- Link proof to contract
- Filter by worker

### 5. Déclarations 273S
- View 273S declarations per year
- Generate 273S XML
- Submit to MyMinFin/Belcotax
- Track submission status

### 6. Fiches 281.45
- View 281.45 fiches per year
- Generate annual tax fiche
- Preview fiche before submission
- Submit to Belcotax
- Download PDF

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | All sub-menus visible, navigate to Tableau DA and 273S |
| `@regression` | All 6 sections, form wizard, year filters |
| `@declarations` | 273S submission flow |
| `@fiches` | 281.45 generation and submission |

---

## Run Commands
```bash
npx playwright test --project=agent-droits-auteur --headed
npx playwright test --project=agent-droits-auteur --grep @smoke --headed
```
