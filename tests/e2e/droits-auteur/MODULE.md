---
name: droits-auteur
description: Author rights (droits d'auteur) management — configuration, table, contracts, proofs, 273S declarations, fiches 281.45
metadata:
  type: module
---

# Module: Droits d'Auteur

## Purpose
Manages author rights payments for clients — a Belgian tax mechanism allowing part of remuneration to be taxed as author rights. Covers configuration, the DA table, contract documents, proof of works, 273S tax declarations, and fiches 281.45 generation.

## URLs
| Route | Purpose |
|---|---|
| `/droits-auteur/config` | Configuration DA |
| `/droits-auteur/table` | Tableau DA (author rights table) |
| `/droits-auteur/contracts` | Documents / Contrats |
| `/droits-auteur/proofs` | Preuves (proofs of works) |
| `/droits-auteur/declarations-273s` | Déclarations 273S |
| `/droits-auteur/fiches-281-45` | Fiches 281.45 |

## Sidebar Navigation
```typescript
// IMPORTANT: Use partial match — curly apostrophe in "Droits d'Auteur" causes encoding issues
await page.locator('[aria-label*="Auteur"]').first().click();
```

## Auth Files
- Admin session: `.auth/user.json`

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full access — configure, upload documents, generate declarations |
| ROLE_USER | Access depends on privilege configuration |

## Page Objects
- `tests/pages/droits-auteur.page.ts`

## Key Selectors
```typescript
configLink          = page.getByRole('link', { name: /configuration da/i }).first()
tableLink           = page.getByRole('link', { name: /tableau da/i }).first()
contractsLink       = page.getByRole('link', { name: /documents.*contrats/i }).first()
proofsLink          = page.getByRole('link', { name: /preuves/i }).first()
declarations273sLink= page.getByRole('link', { name: /déclarations 273s/i }).first()
fiches28145Link     = page.getByRole('link', { name: /fiches 281\.45/i }).first()
```

## Dashboard Widget
The dashboard shows a `Droits d'auteurs` summary widget:
```typescript
page.getByText(/droits d'auteurs/i).first()
```

## Test Data
- Contracts require PDF file uploads — use a fixture PDF for automation
- 273S declarations are linked to specific fiscal years
- Known client with DA data: CHIK PROF CONSTRUCT (verify before using in tests)

## Playwright Agent
```
name: agent-droits-auteur
testMatch: **/droits-auteur/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `droits-auteur.spec.ts` | — | Navigation to all 6 sub-sections, table DA loads |

## Notes
- **CRITICAL**: Always use `[aria-label*="Auteur"]` (partial) for sidebar click — never exact match due to apostrophe encoding
- Droits d'Auteur declarations are "273S" — distinct from the "273" workflow declarations
- Fiches 281.45 uses escaped dot in regex: `/fiches 281\.45/i`
- Contracts sub-section matches both "documents" and "contrats": `/documents.*contrats/i`
