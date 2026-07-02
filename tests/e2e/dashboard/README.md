# Agent: Dashboard

**Module:** Home Dashboard  
**URL:** `https://app.dev.twinntax.com/`  
**Spec file:** `dashboard.spec.ts`  
**Page Object:** `tests/pages/dashboard.page.ts`

---

## Features Covered

### 1. Welcome Section
- Verify greeting message: `Hello Michel`
- Verify subtitle: `Bienvenue sur le Dashboard de TwinnTax`
- Verify `Actualiser` (Refresh) button is present and functional

### 2. Dashboard Widgets
Each widget is a summary card with a "Voir tout" (See all) link:

| Widget | Description |
|--------|-------------|
| **Notifications** | Recent system notifications list |
| **Rémunérations dirigeants** | Monthly remuneration progress (Feb / Mar / Apr) with Déclarants mensuels / trimestriels / Inactifs counts |
| **Registres UBO** | UBO registry status — beneficiaries to validate, documents missing, registres des actions |
| **TwinnTax-on-Web** | TOW progress bar — Collecte de données / En préparation / Prêts à envoyer / Envoi sur TOW / Déclarations terminées |
| **Déclarations 273** | 273 declaration counts — date passée / date future / en cours de dépôt |
| **Fiches Fiscales 281.xx** | Suggested / new / in-progress fiches |
| **Droits d'auteurs** | Monthly DA progress (Feb / Mar / Apr) |
| **Nouveautés** | Latest TwinnTax news / release notes feed |

### 3. Sidebar Navigation
- All 8 sidebar menu icons are visible and labeled:
  - `Accueil`, `Configuration`, `Clients`, `Logs`, `Workflows`, `Rémunérations`, `Notes de frais`, `Droits d'Auteur`
- Each icon expands a sub-navigation on click
- Profile and Lock icons at the bottom of the sidebar

### 4. Refresh Functionality
- Click `Actualiser` button
- Verify dashboard data reloads
- Verify page stays on `/`

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | Greeting visible, widgets visible, sidebar menus |
| `@regression` | All widget counts, refresh, navigation |

---

## Run Commands
```bash
npx playwright test --project=agent-dashboard
npx playwright test --project=agent-dashboard --grep @smoke --headed
```
