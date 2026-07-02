# Agent: Auth

**Module:** Authentication & Session Management  
**URL:** `https://app.dev.twinntax.com/login`  
**Spec file:** `login.spec.ts`

---

## Features Covered

### 1. Login Page Load
- Verify the login page renders correctly
- Check email input field is visible
- Check password field is visible
- Check Login button is visible
- Check "Forgot Password?" link is visible
- Check "Login with Microsoft Azure" SSO button is visible

### 2. Positive Login
- Login with valid credentials (set via `DEV_ACCOUNTANT_EMAIL` / `DEV_ACCOUNTANT_PASSWORD` in `.env`)
- Verify redirect away from `/login` after successful login
- Verify dashboard greeting `Hello Michel` is visible
- Verify session is established (sidebar menus visible)

### 3. Negative Login
- Login with correct email but wrong password → stays on `/login`
- Login with empty email and password → stays on `/login`
- Login with invalid email format → validation error shown

### 4. Forgot Password
- Click "Forgot Password?" link
- Verify navigation to forgot-password page or modal

### 5. Logout
- Click Profile icon (bottom of sidebar)
- Verify logout action
- Verify redirect back to `/login`
- Verify session is cleared (cannot access dashboard without login)

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | Login page load, positive login |
| `@negative` | Wrong password, empty fields |
| `@regression` | All auth scenarios |

---

## Run Commands
```bash
# Run auth agent only
npx playwright test --project=agent-auth

# Run smoke tests only
npx playwright test --project=agent-auth --grep @smoke

# Run with visible browser
npx playwright test --project=agent-auth --headed
```

---

## Notes
- Auth tests run **without** saved session (`storageState: { cookies: [], origins: [] }`)
- All other agents depend on the saved session from `fixtures/auth.fixture.ts`
- Session is saved to `.auth/user.json` during `setup` project
