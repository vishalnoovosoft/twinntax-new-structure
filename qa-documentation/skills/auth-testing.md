# Auth Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/auth/MODULE.md` first for full context (URLs, selectors, roles), then follow this guide.

---

## Purpose
Tests all entry-point flows: credential login, Azure SSO (manual only), registration via invite link, forgot password, and session persistence. Auth tests run WITHOUT a saved session.

---

## Pre-conditions
- Auth tests MUST use a clean context: `test.use({ storageState: { cookies: [], origins: [] } })`
- Credentials: `USERS.admin.email` / `USERS.admin.password` from `tests/utils/test-data.ts` — backed by `process.env.DEV_ACCOUNTANT_EMAIL` / `DEV_ACCOUNTANT_PASSWORD` / `DEV_ACCOUNTANT_NAME` (dev environment; the `.env` file separates `DEV_*` and `STAGING_*` credential sections, never mix them)
- Base URL: `process.env.BASE_URL`
- Mailpit: `MAILPIT_BASE_URL`, `MAILPIT_USERNAME`, `MAILPIT_PASSWORD` (for registration email flow)

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| User can log in with valid credentials | TC: fill email + password → click Login → assert URL not `/login`, assert greeting visible |
| Invalid credentials are rejected | TC: fill wrong password → click Login → assert stays on `/login` |
| Empty fields are rejected | TC: click Login without filling → assert stays on `/login` |
| Forgot password sends email | TC: click Forgot Password → fill email → submit → check Mailpit for email |
| Registration via invite | TC: receive invite email → click link → answer accountant question → fill form → complete |
| Session persists after reload | TC: login → reload → assert still on dashboard (not redirected to login) |

---

## Test Structure

### TC01 — Login page renders correctly
1. Navigate to `/login`
2. Assert: email input visible, password input visible, Login button visible, Forgot Password link visible

### TC02 — Valid login redirects to dashboard
1. Navigate to `/login`
2. Fill `USERS.admin.email` and `USERS.admin.password`
3. Click Login button (`button[type="submit"]`)
4. `waitForURL(url => !url.includes('/login'))`
5. Assert: URL does not contain `/login`
6. Assert: `page.getByText(/hello michel/i)` is visible

### TC03 — Invalid credentials stay on login page
1. Navigate to `/login`
2. Fill valid email, wrong password
3. Click Login
4. Wait 5s
5. Assert: URL still contains `/login`

### TC04 — Empty form submission stays on login page
1. Navigate to `/login`
2. Click Login without filling any field
3. Assert: URL still contains `/login`

### TC05 — Forgot password link is navigable
1. Navigate to `/login`
2. Click Forgot Password link
3. Assert: URL changes or modal appears with email input

### TC06 — Registration via invite email (full flow)
1. Invite a user from Configuration → Users (prerequisite: use TC from configuration-testing)
2. Open Mailpit with Basic Auth context
3. Search for invite email
4. Wait up to 2 min for email to arrive
5. Open email → extract invite link
6. Open invite link in fresh unauthenticated context
7. Answer "Yes — accountant" question
8. Fill email and strong password on Create Account form
9. Submit → `waitForURL('**/register/user')`
10. Assert: `/register/user` URL, first name and last name pre-filled

---

## Common Assertions
```typescript
// Redirected from login
await expect(page).not.toHaveURL(/login/);

// Dashboard greeting
await expect(page.getByText(/hello michel/i)).toBeVisible();

// Still on login (negative)
await expect(page).toHaveURL(/login/);

// Registration page
await expect(page).toHaveURL(/\/register\/user/);
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/auth/TWIN-XXXXX-story-name.spec.ts`
- Auth: `test.use({ storageState: { cookies: [], origins: [] } })` — NEVER use saved session
- Page object: `tests/pages/login.page.ts`
- Agent: `agent-auth` in `playwright.config.ts`
- Tag every test: `@TWIN-XXXXX`
- Use `LoginPage` POM from `tests/pages/login.page.ts`
- After Cloudflare/Turnstile pages: use `waitForURL` NOT `networkidle`

---

## Success Criteria
| Check | Expected |
|---|---|
| Valid login redirects away from /login | ✅ |
| Dashboard greeting shows admin name | ✅ |
| Invalid credentials rejected | ✅ |
| Empty form rejected | ✅ |
| Registration flow completes | ✅ |

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/auth/TWIN-XXXXX-*.spec.ts` | Spec (create per story) |
| `tests/pages/login.page.ts` | POM |
| `tests/e2e/auth/MODULE.md` | Module context |
| `.env` | Credentials |

---

## Sync Rules
When this skill file is updated, sync the most recent spec in `tests/e2e/auth/`. Update TC titles, step logic, and assertions. NEVER change: `test.use()` storageState override, import paths, beforeAll/afterAll.
When a spec in `tests/e2e/auth/` is updated, sync this skill's TC structure and add the spec to MODULE.md coverage table.
