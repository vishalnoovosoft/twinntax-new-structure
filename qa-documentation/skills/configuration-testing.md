# Configuration Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/configuration/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests company administration: user management, invite flow, role assignment, CSAM credentials, privileges matrix, integrations, and all settings sub-sections. Only ROLE_ADMIN and OWNER can access most of these.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Agent: `agent-configuration` (slowMo: 1000 — required for Vue reactivity)
- Page object: `tests/pages/configuration.page.ts`
- Mailpit available for invite email testing

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Admin can navigate to section X | TC: open sidebar → click Configuration → click sub-link → assert URL |
| Invite user form shows required fields | TC: click Inviter → assert Prénom/Nom/Email/Rôle inputs visible |
| Fill + submit invite creates record | TC: fill form → submit → navigate to Invitations en cours → search → assert email visible |
| RBAC: only admin sees section X | TC: login as non-admin → assert tab/section NOT visible |
| Form validation prevents empty submit | TC: click submit without filling → assert stays on form |
| CSAM tab visible for admin | TC: goto company page → assert CSAM tab visible |
| Max limit enforced | TC: add items to limit → attempt one more → assert error message |

---

## Test Structure

### TC01 — Configuration sidebar sub-menu renders @smoke
1. `await config.openSidebar()` (click `[aria-label="Configuration"]`)
2. Assert key sub-links visible: utilisateurs, privilèges, intégrations, paramètres

### TC02 — Invite form opens with required fields
1. Navigate to `/company/users`
2. Click Inviter un collaborateur (`a, button` filtered by `/inviter un collaborateur/i`)
3. Assert: Prénom input, Nom input, Email input, Rôle dropdown, Inviter button visible

### TC03 — Full invite flow: fill → submit → verify in Invitations en cours
1. Open invite form
2. Fill Nom (nth(1)), Email (nth(2)) FIRST — Vue wipes Prénom if filled first
3. Select Rôle via custom dropdown (`[role="option"]`)
4. Fill Prénom (nth(0)) LAST
5. Click Inviter button
6. Navigate back to `/company/users` → click Invitations en cours tab
7. Search for invited email
8. Assert: invited email visible in list

### TC04 — RBAC: admin-only sections not visible for non-admin
1. Log in as non-admin user
2. Navigate to protected section (e.g., CSAM tab)
3. Assert: section/tab NOT visible or redirect occurs

---

## Critical Quirks
```typescript
// VUE REACTIVE BUG: Fill Nom + Email BEFORE Prénom — Vue wipes Prénom on dropdown change
await page.getByRole('textbox').nth(1).fill(LAST_NAME);   // Nom
await page.getByRole('textbox').nth(2).fill(EMAIL);        // Email
// Select role (triggers Vue reactive update)
await rôleRow.click();
await page.keyboard.press('ArrowDown');
await page.locator('[role="option"]').first().click();
await page.waitForLoadState('networkidle');
// Fill Prénom AFTER role selection
await page.getByRole('textbox').nth(0).fill(FIRST_NAME);  // Prénom

// Tabs: use ^ to avoid Actifs matching Inactifs
await page.getByRole('tab', { name: /^actifs/i })
await page.getByRole('tab', { name: /^inactifs/i })
```

---

## Common Assertions
```typescript
// Sub-menu link visible
await expect(page.getByRole('link', { name: /utilisateurs/i }).first()).toBeVisible();

// Invite button
await expect(page.locator('a, button').filter({ hasText: /inviter un collaborateur/i }).first()).toBeVisible();

// Email in Invitations en cours
await expect(page.getByText(INVITE_EMAIL, { exact: false })).toBeVisible();

// CSAM tab
await expect(page.getByRole('tab', { name: /csam/i }).first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/configuration/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Agent: `agent-configuration` (already has `slowMo: 1000`)
- Tag every test: `@TWIN-XXXXX`
- Dynamic test data: `const EMAIL = \`testinvite.${Date.now()}@noovosoft.com\``

---

## Success Criteria
| Check | Expected |
|---|---|
| Sidebar sub-links all visible | ✅ |
| Invite form has all required fields | ✅ |
| Invited user appears in Invitations en cours | ✅ |
| RBAC enforced for admin-only sections | ✅ |

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/configuration/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/configuration.page.ts` | POM |
| `tests/e2e/configuration/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/configuration/`. NEVER change: AUTH_FILE path, dynamic email/name generators, Mailpit context setup.
When a spec in `tests/e2e/configuration/` is updated, sync TC structure here and update MODULE.md coverage table.
