---
name: logs
description: System logs — document, email, event, bot, and XML activity logs for audit and monitoring
metadata:
  type: module
---

# Module: Logs

## Purpose
Read-only audit and monitoring views for all system activity. Provides five log categories: Documents, Emails, Events, Bots, and XML. Used by admins to debug issues, verify bot activity, and audit communications.

## URLs
| Route | Purpose |
|---|---|
| `/logs/documents` | Document processing logs |
| `/logs/emails` | Email send/receive logs |
| `/logs/events` | Application event logs |
| `/logs/bots` | Bot scraping activity logs |
| `/logs/xml` | XML file generation/exchange logs |

## Sidebar Navigation
```typescript
await page.locator('[aria-label="Logs"]').first().click();
```

## Auth Files
- Admin session: `.auth/user.json`

## User Roles
| Role | Access |
|---|---|
| ROLE_ADMIN / OWNER | Full access to all log categories |
| ROLE_USER | May have restricted access depending on privileges |

## Page Objects
- `tests/pages/logs.page.ts`

## Key Selectors
```typescript
documentLogsLink = page.getByRole('link', { name: /document logs/i }).first()
emailLogsLink    = page.getByRole('link', { name: /email logs/i }).first()
eventLogsLink    = page.getByRole('link', { name: /event logs/i }).first()
botsLogsLink     = page.getByRole('link', { name: /bots logs/i }).first()
xmlLogsLink      = page.getByRole('link', { name: /xml logs/i }).first()
logRows          = page.locator('table tbody tr')
```

## Test Data
- Log data is system-generated — tests should assert table renders (count > 0) rather than specific values
- Filter inputs (date range, search) vary per log type

## Playwright Agent
```
name: agent-logs
testMatch: **/logs/**/*.spec.ts
dependencies: ['setup']
storageState: .auth/user.json
```

## Existing Test Coverage
| Spec File | Jira | What is Tested |
|---|---|---|
| `logs.spec.ts` | — | Navigation to each log sub-section, table renders with rows |

## Notes
- All log pages are read-only — no create/edit/delete actions
- Logs can have large datasets — avoid asserting exact row counts
- Date filters use French date format (DD/MM/YYYY)
- Bot logs are most relevant for CSAM / scraping-related stories
