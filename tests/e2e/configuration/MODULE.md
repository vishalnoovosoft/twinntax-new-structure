---
name: configuration
description: Company configuration — users, privileges, CSAM credentials, integrations, email templates, tags, billing, and more
metadata:
  type: module
---

# Module: Configuration

## Purpose
The administration hub for the accounting firm's own company settings. Covers user management (invite, roles), privileges, integrations, email templates, tags, segments, automations, IPP questionnaire config, chart of accounts, and billing.

## URLs
| Route | Purpose |
|---|---|
| `/company/informations-societe` | Company info / general settings |
| `/company/users` | User listing and invite collaborator |
| `/company/privileges` | Role privilege matrix |
| `/company/integrations` | Third-party integrations |
| `/company/parametres` | General app parameters |
| `/company/tags` | Tag management |
| `/company/segments` | Client segments |
| `/company/templates-email-systeme` | System email templates |
| `/company/templates-email-personnalise` | Custom email templates |
| `/company/blocs-de-texte` | Text block library |
| `/company/modeles-pv` | PV (minutes) templates |
| `/company/attestation-identite` | Identity attestation / Moniteur |
| `/company/automatisations` | Automation rules |
| `/company/questionnaire-ipp` | IPP questionnaire config |
| `/company/plan-comptable` | Chart of accounts |
| `/company/facturation` | Billing settings |
| `/company/campagnes-nbb` | NBB campaign settings |

## Sidebar Navigation
```typescript
await page.locator('[aria-label="Configuration"]').first().click();
```

## Auth Files
- Admin session: `.auth/user.json` (ROLE_ADMIN required for most settings)

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full access to all configuration sections |
| ROLE_USER | No access — redirects or hides menu |

## Page Objects
- `tests/pages/configuration.page.ts` — sidebar sub-link locators and navigation methods

## Key Selectors
```typescript
// Sub-menu links (from configuration.page.ts)
informationsSocieteLink  = page.getByRole('link', { name: /informations société/i }).first()
utilisateursLink         = page.getByRole('link', { name: /utilisateurs/i }).first()
privilegesLink           = page.getByRole('link', { name: /privilèges/i }).first()
integrationsLink         = page.getByRole('link', { name: /intégrations/i }).first()
parametresLink           = page.getByRole('link', { name: /paramètres/i }).first()
tagsLink                 = page.getByRole('link', { name: /tags/i }).first()
segmentsLink             = page.getByRole('link', { name: /segments/i }).first()
automatisationsLink      = page.getByRole('link', { name: /automatisations/i }).first()
facturationLink          = page.getByRole('link', { name: /facturation/i }).first()

// Users page
inviteButton             = page.locator('a, button, [role="button"]').filter({ hasText: /inviter un collaborateur/i }).first()
tabActifs                = page.getByRole('tab', { name: /^actifs/i })
tabInactifs              = page.getByRole('tab', { name: /^inactifs/i })
tabInvitationsEnCours    = page.getByRole('tab', { name: /invitations en cours/i })
userSearchInput          = page.getByPlaceholder(/search user/i)

// Invite form fields
inputPrenom  = page.getByRole('textbox').nth(0)
inputNom     = page.getByRole('textbox').nth(1)
inputEmail   = page.getByRole('textbox').nth(2)
roleDropdown = page.locator('tr, [class*="row"]').filter({ hasText: /rôle/i }).last()
```

## Test Data
- Invite email pattern: `testinvite.{Date.now()}@noovosoft.com`
- Invite name pattern: `First{random}` / `Last{random}` (5-char alphanumeric suffix)
- Role dropdown: select first available option with `page.locator('[role="option"]').first()`

## Playwright Agent
```
name: agent-configuration
testMatch: **/configuration/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json
launchOptions: { slowMo: 1000 }
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `invite-user.spec.ts` | — | TC01: listing with tabs + invite button; TC02: form opens with required fields; TC03: fill + submit → appears in Invitations en cours; TC04: invite email → register flow |
| `TWIN-11273-multiple-csam-login.spec.ts` | TWIN-11273 | CSAM credentials tab, add form, validation, role-based access, max 3 limit, password-only update |

## Notes
- `slowMo: 1000` is set on this agent — Vue reactive updates require slower interactions
- Invite form quirk: fill **Nom** and **Email** before **Prénom** — Vue wipes Prénom when other fields update, so fill it last
- Role dropdown uses `[role="option"]` not `<option>` — it's a custom MUI component
- Users page tabs: use `^actifs` regex to avoid matching "Inactifs"
- CSAM tab (TWIN-11273) is only visible to ROLE_ADMIN / OWNER on the Company page
