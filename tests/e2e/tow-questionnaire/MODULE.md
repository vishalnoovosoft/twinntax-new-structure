---
name: tow-questionnaire
description: TOW (Twinntax-on-Web) questionnaire — client citizen questionnaire management with tabs and filters
metadata:
  type: module
---

# Module: TOW Questionnaire

## Purpose
Manages the Twinntax-on-Web (TOW) questionnaire workflow for citizen clients. Displays questionnaire status across tabs (En cours / Terminé), supports filtering, and allows starting new questionnaires for clients. This module runs without the standard saved session — it uses its own login flow.

## URLs
| Route | Purpose |
|---|---|
| `/tow-questionnaire/client-citizens` | Main questionnaire listing (clients citoyens) |
| `/tow-questionnaire/client-citizens?status=in-progress` | En cours tab |
| `/tow-questionnaire/client-citizens?status=done` | Terminé tab |

## Auth Strategy
This agent runs **without storageState** and uses `slowMo: 2000` for TOW-specific auth timing:
```typescript
// playwright.config.ts
name: 'agent-tow-questionnaire'
use: { launchOptions: { slowMo: 2000 } }
// No storageState — handles its own login
```

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Can view all questionnaires, start new ones |
| ROLE_USER | Access depends on privileges |

## Page Objects
- `tests/pages/tow-questionnaire.page.ts`

## Key Selectors
```typescript
pageHeading            = page.getByRole('heading', { name: /questionnaire tow/i }).first()
tabClientsCitoyens     = page.getByRole('tab', { name: /clients citoyens/i }).first()
tabEnCours             = page.getByRole('tab', { name: /en cours/i }).first()
tabTermine             = page.getByRole('tab', { name: /terminé/i }).first()
addFilterButton        = page.getByRole('button', { name: /ajouter filtre/i }).first()
startQuestionnaireButton = page.getByRole('button', { name: /démarrer le questionnaire/i }).first()
```

## Test Data
- Questionnaire data is citizen-client specific — use existing citizen clients
- Status values: "en cours" (in progress) / "terminé" (completed)
- Filters available: by client, by tax year, by status

## Playwright Agent
```
name: agent-tow-questionnaire
testMatch: **/tow-questionnaire/**/*.spec.ts
timeout: 90000
use: { launchOptions: { slowMo: 2000 } }
# No dependencies — no saved session
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `tow-questionnaire.spec.ts` | — | Page loads at `/tow-questionnaire/client-citizens`, tabs visible, filter button accessible |

## Notes
- `slowMo: 2000` is required — TOW has slower page transitions than other modules
- This module also appears under Workflows → "Questionnaire TOW" (`/workflows/questionnaire-tow`)
- Direct URL `/tow-questionnaire/client-citizens` is the primary entry point for this agent
