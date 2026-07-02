# Freelancer Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/freelancer/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests the freelancer portal: listing page, portal entry, and 6 invoice sub-modules (Purchase Invoice, Sales Invoice, Recurring Invoice, General Sales, Credit Note, Debit Note). The `?i=` URL parameter is base64-encoded and must always be read at runtime.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session for listing + portal access)
- Freelancer auth: `.auth/freelancer.json` (for freelancer accessing own portal) — backed by `process.env.DEV_FREELANCER_EMAIL` / `DEV_FREELANCER_PASSWORD` (dev environment; `.env` keeps `DEV_*` and `STAGING_*` credential sections separate, never mix them)
- Agent: `agent-freelancer` (depends on `setup`)
- `?i=` param: ALWAYS read from URL — never hardcode `QkRd`
- Page object: create `tests/pages/freelancer.page.ts` if not exists

---

## Getting the ?i= Parameter
```typescript
// Navigate to client first to get company param
await page.goto('/accountant-companies');
await page.waitForLoadState('networkidle');
await page.getByText('CHIK PROF CONSTRUCT').first().click();
await page.waitForLoadState('networkidle');
const companyParam = new URL(page.url()).searchParams.get('i');

// Then navigate to freelancer listing for that company
await page.goto(`/workflows/freelancer-clients?i=${companyParam}`);
```

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Freelancer listing loads | TC: navigate to `/workflows/freelancer-clients?i=` → assert table rows |
| Freelancer portal opens | TC: click freelancer name → assert portal URL + tabs visible |
| Invoice can be created | TC: open sub-module → click Add → fill form → save → assert in table |
| Invoice validation | TC: submit empty form → assert required field errors |
| Credit/Debit note links to invoice | TC: add sales invoice → create credit note → select linked invoice → save |
| Recurring invoice has schedule | TC: fill invoice → set recurrence frequency → save → assert schedule saved |
| PDF can be downloaded | TC: open invoice → click PDF button → assert download |
| RBAC: freelancer sees own portal only | TC: login as freelancer → assert can only access own data |

---

## Test Structure

### TC01 — Freelancer listing loads @smoke
1. Get `companyParam` from a client navigation (see above)
2. Navigate to `/workflows/freelancer-clients?i={companyParam}`
3. `waitForLoadState('networkidle')`
4. Assert: table rows visible (freelancers listed)

### TC02 — Freelancer portal opens with all tabs
1. From listing, click first freelancer
2. `waitForLoadState('networkidle')`
3. Assert portal tabs visible: Purchase Invoice, Sales Invoice, Recurring Invoice, General Sales, Credit Note, Debit Note

### TC03 — Create purchase invoice (happy path)
1. Enter portal → click Purchase Invoice tab
2. Click Add/Ajouter
3. Fill: supplier, amount, VAT rate, due date
4. Save → assert invoice appears in table

### TC04 — Create sales invoice (happy path)
1. Enter portal → click Sales Invoice tab
2. Click Add
3. Fill: client/customer, line items, amounts
4. Save → assert invoice in table

### TC05 — Credit note links to existing sales invoice
1. Ensure a sales invoice exists (create if needed)
2. Click Credit Note tab → Add
3. Select linked invoice from dropdown
4. Fill reason and amount
5. Save → assert credit note appears linked to invoice

### TC06 — Invoice validation: required fields
1. Click Add on any invoice sub-module
2. Click Save without filling required fields
3. Assert: validation error shown, form not closed

---

## Common Assertions
```typescript
// Freelancer listing
await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });

// Portal tabs
await expect(page.getByRole('tab', { name: /purchase invoice/i }).first()).toBeVisible();
await expect(page.getByRole('tab', { name: /sales invoice/i }).first()).toBeVisible();
await expect(page.getByRole('tab', { name: /credit note/i }).first()).toBeVisible();

// Invoice in table after save
await expect(page.getByText(`InvTest-${timestamp}`)).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/freelancer/TWIN-XXXXX-story-name.spec.ts`
- Sub-module specs: `TWIN-XXXXX-purchase-invoice.spec.ts`, `TWIN-XXXXX-sales-invoice.spec.ts`, etc.
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Agent: `agent-freelancer`
- Tag every test: `@TWIN-XXXXX`
- ALWAYS get `?i=` param at runtime — never hardcode

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/freelancer/TWIN-XXXXX-*.spec.ts` | Spec per sub-module |
| `tests/pages/freelancer.page.ts` | POM (create if not exists) |
| `tests/e2e/freelancer/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/freelancer/`. NEVER change: `?i=` runtime reading logic, AUTH_FILE paths.
When a spec in `tests/e2e/freelancer/` is updated, sync TC structure here and update MODULE.md coverage table.
