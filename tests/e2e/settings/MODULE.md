---
name: settings
description: Freelancer-specific settings — VAT rate configuration, profile settings
metadata:
  type: module
---

# Module: Settings (Freelancer)

## Purpose
Personal settings for freelancer users. Currently covers VAT rate configuration — allowing freelancers to set and update their applicable VAT rate. This module uses the **freelancer auth session**, not the admin session.

## URLs
| Route | Purpose |
|---|---|
| `/settings/vat-rate` | VAT rate configuration (freelancer) |
| `/settings/profile` | User profile settings |

## Auth Files
- **Freelancer session**: `.auth/freelancer.json` (NOT the admin session)
- Auth setup: `freelancer-setup` project in playwright.config.ts

## User Roles
| Role | Access |
|---|---|
| Freelancer | Full access to own settings |
| ROLE_ADMIN | Can view but not manage freelancer-specific settings |

## Page Objects
- `tests/pages/vat-rate.page.ts` — VAT rate form fields and actions

## Key Selectors
```typescript
// VAT rate page
vatRateInput    = page.locator('input[name="vatRate"], input[type="number"]').first()
saveButton      = page.getByRole('button', { name: /save|enregistrer|sauvegarder/i }).first()
successToast    = page.locator('[class*="toast"], [class*="snackbar"], [role="alert"]').first()
currentVatRate  = page.locator('[data-testid="current-vat-rate"], [class*="vat-rate-value"]').first()
```

## Test Data
- Freelancer email: `jelvinberin@freelancer.com` (from `DEV_FREELANCER_EMAIL` env)
- VAT rates to test: `0`, `6`, `12`, `21` (standard Belgian VAT rates)
- Dynamic test value: use `Date.now() % 3` to pick from valid rates

## Playwright Agent
```
name: agent-settings-vat-rate
testMatch: **/settings/**/*.spec.ts
timeout: 180000
dependencies: ['freelancer-setup']
storageState: .auth/freelancer.json
launchOptions: { slowMo: 800 }
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `vat-rate.spec.ts` | — | Full API + UI coverage for freelancer VAT Rate settings |

## Notes
- This module uses the **freelancer session** — never use admin auth for these tests
- `slowMo: 800` is set to allow form transitions to complete
- The `freelancer-setup` project must run before this agent (listed in `dependencies`)
- VAT rate is a Belgian tax concept: 0%, 6%, 12%, or 21%
