# Agent: TOW Questionnaire

**Module:** Questionnaire TOW (Twinntax on Web)  
**Spec file:** `tow-questionnaire.spec.ts`  
**Page Object:** `tests/pages/tow-questionnaire.page.ts`

---

## Sub-sections

- Clients Citoyens
- En Cours
- Terminé

---

## Features to Test

### 1. Login & Navigation
- Login with admin credentials
- Navigate to Workflows sidebar
- Click Questionnaire Tow link
- Verify page loads correctly

### 2. Tabs
- Clients Citoyens tab — list of citizen clients pending questionnaire
- En Cours tab — questionnaires currently in progress
- Terminé tab — completed questionnaires

### 3. Filters & Actions
- Add filter button
- Start questionnaire flow (Démarrer le questionnaire)

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | Login, navigate to TOW Questionnaire, verify tabs visible |
| `@regression` | All tabs, filters, and questionnaire actions |

---

## Run Commands
```bash
npx playwright test --project=agent-tow-questionnaire --headed
npx playwright test --project=agent-tow-questionnaire --grep @smoke --headed
```
