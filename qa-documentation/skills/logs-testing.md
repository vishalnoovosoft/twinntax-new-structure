# Logs Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/logs/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests the 5 read-only log views: Documents, Emails, Events, Bots, XML. Validates navigation, table rendering, filtering, and that no errors appear. All pages are read-only — no create/edit/delete actions exist.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Agent: `agent-logs` (depends on `setup`)
- Page object: `tests/pages/logs.page.ts`

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Log type X is accessible | TC: open sidebar Logs → click sub-link → assert URL matches |
| Table renders with entries | TC: navigate → assert `table tbody tr` count > 0 |
| Filter by date works | TC: fill date range → networkidle → assert rows changed |
| Filter by keyword works | TC: fill search → networkidle → assert matching rows |
| Log entry detail opens | TC: click a row → assert detail panel or URL changes |
| Export/download works | TC: click export button → assert file download initiated |
| No errors on page | TC: navigate → assert no error alert visible |

---

## Test Structure

### TC01 — All 5 log sections are accessible @smoke
1. Open sidebar (`[aria-label="Logs"]`)
2. For each: Document Logs, Email Logs, Event Logs, Bots Logs, XML Logs
   - Click sub-link
   - `waitForLoadState('networkidle')`
   - Assert: no error alert, URL matches expected pattern

### TC02 — Log tables render with data
1. Navigate to each log URL directly:
   - `/logs/documents`, `/logs/emails`, `/logs/events`, `/logs/bots`, `/logs/xml`
2. For each: assert `table tbody tr` count ≥ 0 (table renders, even if empty)

### TC03 — Date filter applies correctly
1. Navigate to a log page (e.g., `/logs/documents`)
2. Find date filter inputs
3. Set a date range (last 30 days)
4. `waitForLoadState('networkidle')`
5. Assert: rows changed or "no results" message — no JS error

### TC04 — Log entry opens detail
1. Navigate to `/logs/events`
2. If rows exist, click first row
3. Assert: detail panel opens or URL changes to detail route

---

## Common Assertions
```typescript
// Navigation
await expect(page).toHaveURL(/logs\/documents/);

// Table renders
const rows = page.locator('table tbody tr');
await expect(rows.first()).toBeVisible({ timeout: 10_000 });

// No error on page
await expect(page.getByRole('alert')).not.toBeVisible();

// Sub-link visible
await expect(page.getByRole('link', { name: /document logs/i }).first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/logs/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Page object: `tests/pages/logs.page.ts`
- Agent: `agent-logs`
- Tag every test: `@TWIN-XXXXX`
- Log data is system-generated — assert structure, not exact values

---

## Success Criteria
| Check | Expected |
|---|---|
| All 5 log sections load | ✅ |
| Tables render without error | ✅ |
| Date filter applies | ✅ |
| No JS errors on any log page | ✅ |

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/logs/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/logs.page.ts` | POM |
| `tests/e2e/logs/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/logs/`. NEVER change: AUTH_FILE path, import paths.
When a spec in `tests/e2e/logs/` is updated, sync TC structure here and update MODULE.md coverage table.
