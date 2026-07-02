# Dashboard Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/dashboard/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests the main landing page after login: welcome greeting, summary widgets, refresh button, and sidebar navigation completeness. Dashboard tests are typically fast smoke-level checks.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Base URL: `process.env.BASE_URL`
- Agent: `agent-dashboard` (depends on `setup`)
- Page object: `tests/pages/dashboard.page.ts`

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Dashboard loads for logged-in user | TC: goto `/` → assert greeting visible |
| Widget X is displayed | TC: assert `page.getByText(/widget-name/i)` visible |
| Sidebar item X is present | TC: assert `[aria-label="X"]` visible |
| Refresh button works | TC: click refresh → assert page still shows dashboard |
| Widget shows correct data | TC: assert widget text matches expected value or pattern |
| New widget added | TC: assert new widget visible + correct label |

---

## Test Structure

### TC01 — Dashboard loads with greeting @smoke
1. `await dashboard.goto()` → navigates to `/`
2. Assert: `dashboard.greeting` (getByText(/hello/i)) is visible

### TC02 — All summary widgets are visible @smoke
1. Goto `/`
2. Assert each widget visible:
   - Notifications: `page.getByText(/notifications/i).first()`
   - Rémunérations: `page.getByText(/rémunérations dirigeants/i).first()`
   - UBO: `page.getByText(/registres ubo/i).first()`
   - TOW: `page.getByText(/twinntax-on-web/i).first()`
   - Déclarations 273: `page.getByText(/déclarations 273/i).first()`
   - Droits d'Auteur: `page.getByText(/droits d'auteurs/i).first()`

### TC03 — Refresh button works
1. Goto `/`
2. Assert refresh button (`getByRole('button', { name: /actualiser|refresh/i })`) visible
3. Click refresh → `waitForLoadState('networkidle')`
4. Assert greeting still visible (page didn't crash)

### TC04 — All sidebar menu items are visible @smoke
1. Goto `/`
2. Assert each sidebar item:
```typescript
const menus = ['Accueil', 'Configuration', 'Clients', 'Logs', 'Workflows', 'Rémunérations', 'Notes de frais'];
for (const menu of menus) {
  await expect(page.locator(`[aria-label="${menu}"]`).first()).toBeVisible();
}
await expect(page.locator('[aria-label*="Auteur"]').first()).toBeVisible();
```

---

## Common Assertions
```typescript
// Greeting
await expect(page.getByText(/hello/i).first()).toBeVisible();

// Widget
await expect(page.getByText(/rémunérations dirigeants/i).first()).toBeVisible();

// Sidebar item
await expect(page.locator('[aria-label="Clients"]').first()).toBeVisible();

// Droits d'Auteur (partial match — apostrophe encoding)
await expect(page.locator('[aria-label*="Auteur"]').first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/dashboard/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Page object: `tests/pages/dashboard.page.ts`
- Agent: `agent-dashboard`
- Tag every test: `@TWIN-XXXXX`

---

## Success Criteria
| Check | Expected |
|---|---|
| Greeting visible after login | ✅ |
| All 6 widgets render | ✅ |
| Refresh button functional | ✅ |
| All sidebar items present | ✅ |

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/dashboard/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/dashboard.page.ts` | POM |
| `tests/e2e/dashboard/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/dashboard/`. Update TC titles and assertions. NEVER change: AUTH_FILE path, import paths.
When a spec in `tests/e2e/dashboard/` is updated, sync TC structure here and update MODULE.md coverage table.
