# Salary (Payslip) Module — Testing Skill

When this skill is invoked, ALWAYS read `tests/e2e/salary/MODULE.md` first for full context, then follow this guide.

---

## Purpose
Tests the full payslip lifecycle: generating salary from the client page, configuring payslip settings per user, and viewing/downloading generated payslips (PDF, complementary payslip) from the salary table. All URLs use the `?i=` base64 company parameter.

---

## Pre-conditions
- Auth: `.auth/user.json` (admin session)
- Agent: `agent-salary` (depends on `setup`)
- `?i=` param: ALWAYS read from URL at runtime — never hardcode `QkRd`
- Page object: create `tests/pages/salary.page.ts` if not exists

---

## Getting the ?i= Parameter
```typescript
// Navigate to the accountant-companies page and click into a client
await page.goto('/accountant-companies');
await page.waitForLoadState('networkidle');
await page.getByText('CHIK PROF CONSTRUCT').first().click();
await page.waitForLoadState('networkidle');
const companyParam = new URL(page.url()).searchParams.get('i');
```

---

## Three Key URLs (all need `?i=`)
| Page | URL | Purpose |
|---|---|---|
| Generate Salary | `/accountant-companies/clients?i=` | Accountant triggers salary generation |
| Payslip Config | `/company/user/payslip-configuration?i=` | Per-user payslip settings |
| Salary Table | `/payslip?i=` | View generated salaries, download PDF, complementary payslip |

---

## AC-to-TC Mapping Guide
| AC type | TC pattern |
|---|---|
| Salary can be generated | TC: navigate to clients page → click Generate salary → confirm → assert status |
| Payslip config can be saved | TC: navigate to config → fill fields → save → assert saved |
| Salary table shows generated salaries | TC: navigate to `/payslip?i=` → assert rows visible |
| PDF can be downloaded | TC: click PDF button on salary row → assert download initiated |
| Complementary payslip is accessible | TC: click complementary button → assert modal/page opens |
| Period filter works | TC: select period → networkidle → assert rows filtered |
| Per-user config applied correctly | TC: set config for user A → generate → assert config reflected in salary |

---

## Test Structure

### TC01 — Navigate to salary generation page @smoke
1. Get `companyParam` from client navigation
2. Navigate to `/accountant-companies/clients?i={companyParam}`
3. `waitForLoadState('networkidle')`
4. Assert: salary generation button or form visible

### TC02 — Salary table loads with data
1. Navigate to `/payslip?i={companyParam}`
2. `waitForLoadState('networkidle')`
3. Assert: table rows visible (previously generated salaries)

### TC03 — Payslip configuration page loads
1. Navigate to `/company/user/payslip-configuration?i={companyParam}`
2. `waitForLoadState('networkidle')`
3. Assert: configuration form visible with employee selector

### TC04 — Generate salary for a period
1. Navigate to clients page (`/accountant-companies/clients?i=`)
2. Select pay period (month/year)
3. Click Generate/Générer button
4. Confirm if dialog appears
5. `waitForLoadState('networkidle')`
6. Navigate to salary table → assert new record visible

### TC05 — Download salary PDF
1. Navigate to `/payslip?i=`
2. Assert rows exist
3. Click PDF download button on first row
4. Assert: download initiated (no error)

### TC06 — Complementary payslip accessible
1. Navigate to `/payslip?i=`
2. Click complementary payslip button/link
3. Assert: modal or page opens with complementary payslip content

---

## Common Assertions
```typescript
// Salary table has rows
await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });

// PDF button visible
await expect(page.getByRole('button', { name: /pdf|télécharger/i }).first()).toBeVisible();

// Complementary payslip
await expect(page.getByRole('button', { name: /complementary|complémentaire/i }).first()).toBeVisible();

// Config form
await expect(page.locator('form, [class*="config-form"]').first()).toBeVisible();
```

---

## Spec Generation Rules
- Spec file path: `tests/e2e/salary/TWIN-XXXXX-story-name.spec.ts`
- Auth: `storageState: AUTH_FILE` (`.auth/user.json`)
- Agent: `agent-salary`
- Tag every test: `@TWIN-XXXXX`
- ALWAYS get `?i=` param at runtime from client navigation

---

## Files Involved
| File | Purpose |
|---|---|
| `tests/e2e/salary/TWIN-XXXXX-*.spec.ts` | Spec |
| `tests/pages/salary.page.ts` | POM (create if not exists) |
| `tests/e2e/salary/MODULE.md` | Module context |

---

## Sync Rules
When this skill is updated, sync the most recent spec in `tests/e2e/salary/`. NEVER change: `?i=` runtime reading logic, AUTH_FILE paths.
When a spec in `tests/e2e/salary/` is updated, sync TC structure here and update MODULE.md coverage table.
