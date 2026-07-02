# Agent: Workflows

**Module:** Business Workflows & Tax Processes  
**Spec file:** `workflows.spec.ts`  
**Page Object:** `tests/pages/workflows.page.ts`

---

## Sub-sections

- UBO & Registres des titres
- Gestion des rémunérations dirigeants
- Planification CR (Meal Vouchers)
- Correction rapide des ATN
- Déclarations 274 (one-shot)
- Gestion des Droits d'Auteur
- Déclarations 273 (one-shot)
- Fiches 281.xx
- TwinnTax on Web (IPP)
- Simulations
- Questionnaires
- Questionnaire Annuel Voitures
- Assemblées générales
- Publications au Moniteur Belge
- Campagnes PCC
- Portails Peppol
- Questionnaire TOW
- Catégories coûts comptables
- Déclarations TVA (Intervat)

---

## Features to Test

### 1. UBO & Registres
- View UBO status per client
- Trigger annual confirmation
- Download XLS
- Send reminder emails
- Launch UBO bot

### 2. Gestion des rémunérations
- Monthly grid of director remuneration status
- Validate period
- Bulk updates

### 3. Planification CR
- Plan meal voucher configuration
- Copy from previous year
- Bulk update

### 4. Correction rapide des ATN
- View benefit-in-kind correction table
- Multiple ATN type tabs

### 5. Déclarations 274 (one-shot)
- Create/manage 274U declarations
- Download provision document
- Confirm submission

### 6. Déclarations 273 (one-shot)
- Create/manage 273S declarations
- Send project by email
- Confirm submission

### 7. Fiches 281.xx
- Create/manage 281 fiches
- Generate XML
- Confirm submission to Belcotax

### 8. TwinnTax on Web
- IPP declaration pipeline
- Multiple workflow tabs

### 9. Simulations
- Create/duplicate simulations
- Comparative report

### 10. Questionnaires
- Manage client questionnaires
- Approve / reject / cancel

### 11. Assemblées générales
- Create general assembly
- Multi-step confirmation flow

### 12. Publications
- Create publication
- Track submission status

### 13. Campagnes PCC
- Send to client
- Force completion

### 14. Portails Peppol
- View freelancer client invoices
- Filter by year and portal type

### 15. Déclarations TVA
- Upload XML
- Send to Intervat
- Track status

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | Sub-menu visible, UBO / Peppol / TVA navigation |
| `@regression` | All workflow sections |
| `@peppol` | Portails Peppol |
| `@tva` | Déclarations TVA |
| `@ubo` | UBO confirmation |
| `@declarations` | 273 / 274 one-shot declarations |

---

## Run Commands
```bash
npx playwright test --project=agent-workflows --headed
npx playwright test --project=agent-workflows --grep @smoke --headed
```
