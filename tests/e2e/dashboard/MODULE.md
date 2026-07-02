---
name: dashboard
description: Main dashboard — welcome greeting, summary widgets, sidebar navigation smoke check
metadata:
  type: module
---

# Module: Dashboard

## Purpose
The landing page after login. Shows a personalised greeting and summary widgets for key modules: Notifications, Rémunérations, UBO, Twinntax-on-Web, Déclarations 273, and Droits d'Auteur. Also the entry point for verifying all sidebar menu items are present.

## URLs
| Route | Purpose |
|---|---|
| `/` | Main dashboard (home) |

## Auth Files
- Admin session: `.auth/user.json`

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full dashboard with all widgets |
| ROLE_USER | Dashboard visible, some widgets may differ |

## Page Objects
- `tests/pages/dashboard.page.ts`

## Key Selectors
```typescript
greeting              = page.getByText(/hello/i).first()
refreshButton         = page.getByRole('button', { name: /actualiser|refresh/i }).first()
notificationsWidget   = page.getByText(/notifications/i).first()
remunerationsWidget   = page.getByText(/rémunérations dirigeants/i).first()
uboWidget             = page.getByText(/registres ubo/i).first()
towWidget             = page.getByText(/twinntax-on-web/i).first()
declarations273Widget = page.getByText(/déclarations 273/i).first()
droitsAuteurWidget    = page.getByText(/droits d'auteurs/i).first()
```

## Sidebar Menu Items (aria-labels)
```
Accueil, Configuration, Clients, Logs, Workflows, Rémunérations, Notes de frais
[aria-label*="Auteur"]  ← Droits d'Auteur uses partial match due to apostrophe
```

## Test Data
- Admin greeting text: `/hello michel/i` (name from `DEV_ACCOUNTANT_NAME` env = "Michel")

## Playwright Agent
```
name: agent-dashboard
testMatch: **/dashboard/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `dashboard.spec.ts` | — | Welcome greeting, all 6 widgets visible, refresh button works, all sidebar items visible |

## Notes
- Dashboard URL is `/` — use `await super.goto('/')` in POM
- The Refresh button text is in French: "Actualiser"
- Droits d'Auteur sidebar item uses a curly apostrophe in aria-label — always match with `[aria-label*="Auteur"]` partial match to avoid encoding issues
