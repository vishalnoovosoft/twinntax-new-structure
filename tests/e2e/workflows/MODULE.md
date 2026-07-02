---
name: workflows
description: Workflow management — UBO, declarations, fiches, TOW questionnaires, simulations, assemblées, Peppol, TVA, NBB/PCC campaigns
metadata:
  type: module
---

# Module: Workflows

## Purpose
Orchestration layer for all client-facing compliance workflows. Covers tax declarations (273, 274, TVA), UBO register management, fiches 281, Twinntax-on-Web (TOW) questionnaires, simulations, assemblées générales, Peppol e-invoicing, and NBB/PCC campaigns.

## URLs
| Route | Purpose |
|---|---|
| `/workflows/ubo` | UBO register management |
| `/workflows/remunerations` | Remuneration workflow |
| `/workflows/declarations-274` | Déclarations 274 |
| `/workflows/declarations-273` | Déclarations 273 (one-shot) |
| `/workflows/fiches-281` | Fiches 281 |
| `/workflows/tow` | Twinntax-on-Web (TOW) |
| `/workflows/simulations` | Simulations |
| `/workflows/questionnaires` | Questionnaire management |
| `/workflows/questionnaire-tow` | TOW Questionnaire |
| `/workflows/assemblees-generales` | Assemblées générales (AG) |
| `/workflows/publications` | Publications / Moniteur |
| `/workflows/peppol` | Peppol e-invoicing portal |
| `/workflows/declarations-tva` | TVA declarations |
| `/workflows/nbb-campaign` | NBB / PCC campaigns |

## Sidebar Navigation
```typescript
await page.locator('[aria-label="Workflows"]').first().click();
```

## Auth Files
- Admin session: `.auth/user.json`
- PCC-specific: uses its own credentials (`SMOKETEST_ADMIN_EMAIL`)

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full access to all workflow types |
| ROLE_USER | Access depends on privilege configuration |

## Page Objects
- `tests/pages/workflows.page.ts`

## Key Selectors
```typescript
uboLink              = page.getByRole('link', { name: /ubo.*registres/i }).first()
remunerationsLink    = page.getByRole('link', { name: /gestion des rémunérations/i }).first()
declarations274Link  = page.getByRole('link', { name: /déclarations 274/i }).first()
declarations273Link  = page.getByRole('link', { name: /déclarations 273.*one-shot/i }).first()
fiches281Link        = page.getByRole('link', { name: /fiches 281/i }).first()
towLink              = page.getByRole('link', { name: /twinntax on web/i }).first()
simulationsLink      = page.getByRole('link', { name: /simulations/i }).first()
questionnairesLink   = page.getByRole('link', { name: /questionnaires/i }).first()
agLink               = page.getByRole('link', { name: /assemblées générales/i }).first()
peppolLink           = page.getByRole('link', { name: /portails peppol/i }).first()
tvaDeclLink          = page.getByRole('link', { name: /déclarations tva$/i }).first()
campaignesPCCLink    = page.getByRole('link', { name: /campagnes pcc/i }).first()
```

## Test Data
- PCC campaigns require specific campaign data (company, date range, type)
- TOW questionnaire uses client-citizens data

## Playwright Agent
```
name: agent-workflows
testMatch: **/workflows/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json

# PCC-specific agent (no auth dependency)
name: agent-pcc
testMatch: **/workflows/campagnes-pcc.spec.ts
viewport: 1920x1080
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `workflows.spec.ts` | — | Navigation to all workflow sub-sections |
| `campagnes-pcc.spec.ts` | — | PCC campaign selection, list with date format |

## Notes
- `déclarations 273` link name includes "one-shot" — use regex `/déclarations 273.*one-shot/i` to distinguish from Droits d'Auteur's 273s
- PCC agent uses `viewport: { width: 1920, height: 1080 }` — some campaign tables need full width
- TVA link name ends with `$` to avoid matching "Déclarations TVA — PCC" variant
- TOW questionnaire is also accessible directly at `/tow-questionnaire/client-citizens`
