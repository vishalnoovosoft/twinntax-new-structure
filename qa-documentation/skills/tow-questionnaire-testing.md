# TOW Questionnaire Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/tow-questionnaire/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests the Twinntax-on-Web questionnaire workflow for citizen clients: listing page, status tabs (En cours/Terminé), filter functionality, and questionnaire initiation. This module runs WITHOUT saved session and requires slowMo: 2000.

---

## Pre-conditions
- Auth: **NO saved session** — this agent manages its own login
- `test.use` config: `launchOptions: { slowMo: 2000 }` (set in playwright.config.ts)
- Agent: `agent-tow-questionnaire` (NO dependencies — no setup project)
- Page object: `tests/pages/tow-questionnaire.page.ts`

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Questionnaire listing loads | TC: goto `/tow-questionnaire/client-citizens` → assert heading visible |
| Status tabs are visible | TC: assert En cours + Terminé tabs visible |
| Filter can be added | TC: click Ajouter filtre → assert filter row appears |
| Questionnaire can be started | TC: select client → click Démarrer le questionnaire → assert status changes |
| Tab switching works | TC: click En cours tab → waitForNetworkIdle → assert content changes |
| Questionnaire status shows correctly | TC: navigate → assert status badge on row matches expected value |

---

## Test Structure

### TC01 — Questionnaire listing loads @smoke
1. Navigate to `/tow-questionnaire/client-citizens`
2. `waitForLoadState('networkidle')`
3. Assert: `page.getByRole('heading', { name: /questionnaire tow/i })` visible

### TC02 — All tabs visible @smoke
1. Navigate to `/tow-questionnaire/client-citizens`
2. Assert: Clients citoyens tab, En cours tab, Terminé tab all visible

### TC03 — Filter button works
1. Navigate to `/tow-questionnaire/client-citizens`
2. Click `getByRole('button', { name: /ajouter filtre/i })`
3. Assert: filter input row appears

### TC04 — Tab navigation changes content
1. Navigate to `/tow-questionnaire/client-citizens`
2. Click En cours tab
3. `waitForLoadState('networkidle')`
4. Assert: content changes (different rows or empty state with message)
5. Click Terminé tab → assert content updates

### TC05 — Start questionnaire button is accessible
1. Navigate to `/tow-questionnaire/client-citizens`
2. If citizen rows exist, assert `getByRole('button', { name: /démarrer le questionnaire/i })` visible or accessible per row

---

## Common Assertions
```typescript
// Page heading
await expect(page.getByRole('heading', { name: /questionnaire tow/i }).first()).toBeVisible();

// Tabs
await expect(page.getByRole('tab', { name: /en cours/i }).first()).toBeVisible();
await expect(page.getByRole('tab', { name: /terminé/i }).first()).toBeVisible();

// Filter button
await expect(page.getByRole('button', { name: /ajouter filtre/i }).first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/tow-questionnaire/TWIN-XXXXX-story-name.spec.ts`
- Auth: **NO storageState** — `test.use` is NOT set here; the agent config handles slowMo
- Agent: `agent-tow-questionnaire` (timeout: 90000, slowMo: 2000, no dependencies)
- Tag every test: `@TWIN-XXXXX`

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/tow-questionnaire/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/tow-questionnaire.page.ts` | POM |
| `tests/e2e/tow-questionnaire/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/tow-questionnaire/`. NEVER change: slowMo config, absence of storageState.
When a spec in `tests/e2e/tow-questionnaire/` is updated, sync TC structure here and update MODULE.md coverage table.
