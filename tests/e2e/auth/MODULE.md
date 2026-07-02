---
name: auth
description: Authentication flows — login, logout, session management, registration, password reset
metadata:
  type: module
---

# Module: Auth

## Purpose
Handles all entry-point flows: credential-based login, Microsoft Azure SSO, new account registration via invite link, and password reset. This module runs WITHOUT a saved session — it tests the login flow itself.

## URLs
| Route | Purpose |
|---|---|
| `/login` | Login page (email + password or Azure SSO) |
| `/register` | New account registration |
| `/register/user` | User details step after email registration |
| `/forgot-password` | Password reset request |

## Auth Strategy
**No saved session** — auth tests must always start with a clean context:
```typescript
test.use({ storageState: { cookies: [], origins: [] } });
```

## User Roles
| Role | Credential | Notes |
|---|---|---|
| Admin | `USERS.admin.email` / `USERS.admin.password` | `micheljohn@ca.com` |
| Freelancer | `USERS.freelancer.email` / `USERS.freelancer.password` | `jelvinberin@freelancer.com` |

## Page Objects
- `tests/pages/login.page.ts` — email input, password input, submit button, error alert, forgot password link

## Key Selectors
```typescript
emailInput    = page.getByLabel(/email/i).or(page.getByPlaceholder(/email/i)).first()
passwordInput = page.getByLabel(/password/i).or(page.getByPlaceholder(/password/i)).first()
submitButton  = page.getByRole('button', { name: /login/i }).first()   // button type="submit"
azureButton   = page.getByRole('button', { name: /microsoft azure/i }).first()
errorAlert    = page.getByRole('alert').or(page.locator('[class*="error"]')).first()
```

## Test Data
- Valid admin: `micheljohn@ca.com` / `Test@123` → redirects to `/`, shows "Hello Michel"
- Invalid: any wrong password → stays on `/login`
- Invite email: generated dynamically as `testinvite.{timestamp}@noovosoft.com`

## Mailpit (Email Verification)
- URL: `process.env.MAILPIT_BASE_URL` (`https://api.dev.twinntax.com/mailpit`)
- Credentials: `MAILPIT_USERNAME` / `MAILPIT_PASSWORD`
- Use Basic Auth context: `browser.newContext({ httpCredentials: { username, password } })`

## Playwright Agent
```
name: agent-auth
testMatch: **/auth/**/*.spec.ts
no storageState dependency
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `login.spec.ts` | — | Valid login redirects to dashboard, shows "Hello Michel" greeting |

## Notes
- After successful login, dashboard shows `Hello Michel` (admin name from `DEV_ACCOUNTANT_NAME` env)
- Azure SSO login opens a Microsoft OAuth flow — not automatable in headless mode
- Registration flow: invite email → click link → answer accountant question → fill email/password → fill profile → complete
- Cloudflare Turnstile widget fires continuous requests — use `waitForURL` instead of `networkidle` after submit
- Auth server endpoint: `https://auth.dev.twinntax.com/oauth2/login`
