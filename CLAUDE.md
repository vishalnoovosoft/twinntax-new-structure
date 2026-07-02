# QA Automation Project Defaults

## File Format Preferences for MANUAL Testing Only

These defaults apply ONLY when user explicitly requests "manual" test documentation.

### Manual Test Scenarios
- **Format**: Plain text (.txt)
- **Structure**: Scenario ID, Title, Status, Notes (separated by line breaks)
- **Applies when**: User asks for "manual test scenarios" or similar
- **Default**: Always create as .txt unless explicitly requested otherwise

### Manual Test Cases
- **Format**: CSV (.csv)
- **Delimiter**: Comma-separated values
- **Applies when**: User asks for "manual test cases" or similar
- **Default**: Always create as .csv unless explicitly requested otherwise

### Manual Bug Reports
- **Format**: CSV (.csv)
- **Delimiter**: Comma-separated values
- **Applies when**: User asks for "manual bug reports" or similar
- **Default**: Always create as .csv unless explicitly requested otherwise

## Important Note
These format preferences are for MANUAL QA documentation only. For automated testing, Playwright tests, or other automation-related requests, use appropriate formats as needed.

## Directory Structure

All QA documentation should be organized in `qa-documentation/`:
- `test-scenarios/` - Contains test scenario text files
- `test-cases/` - Contains test case CSV files
- `bugs/` - Contains bug report CSV files
- `agents/` - Contains agent configuration files
- `skills/` - Contains skills documentation

## Notes
These are the standard formats for manual testing documentation in this project. No need to specify format in requests - defaults will be applied automatically.

---

## Automation Testing Workflow

### How to Generate a Spec for a Jira Story

When given a Jira story number and module name, ALWAYS follow this sequence:

1. **Read MODULE.md** — `tests/e2e/{module}/MODULE.md` for full context (URLs, auth, known quirks)
2. **Read skill file** — `qa-documentation/skills/{module}-testing.md` for TC patterns and assertions
3. **Create spec** in `tests/e2e/{module}/TWIN-XXXXX-story-name.spec.ts`
4. Tag every test `@TWIN-XXXXX` where XXXXX is the Jira issue number
5. Never hardcode credentials — always use `process.env.DEV_ACCOUNTANT_EMAIL`, etc.

### Module → File Mapping

| Module | MODULE.md | Skill File | Spec Directory | Auth | Notes |
|--------|-----------|------------|----------------|------|-------|
| auth | `tests/e2e/auth/MODULE.md` | `qa-documentation/skills/auth-testing.md` | `tests/e2e/auth/` | No saved session | Mailpit for email |
| dashboard | `tests/e2e/dashboard/MODULE.md` | `qa-documentation/skills/dashboard-testing.md` | `tests/e2e/dashboard/` | `.auth/user.json` | |
| clients | `tests/e2e/clients/MODULE.md` | `qa-documentation/skills/clients-testing.md` | `tests/e2e/clients/` | `.auth/user.json` | Tab regex `/^tous/i` |
| configuration | `tests/e2e/configuration/MODULE.md` | `qa-documentation/skills/configuration-testing.md` | `tests/e2e/configuration/` | `.auth/user.json` | Vue quirk: fill Nom+Email before Prénom |
| logs | `tests/e2e/logs/MODULE.md` | `qa-documentation/skills/logs-testing.md` | `tests/e2e/logs/` | `.auth/user.json` | 5 log types, read-only |
| workflows | `tests/e2e/workflows/MODULE.md` | `qa-documentation/skills/workflows-testing.md` | `tests/e2e/workflows/` | `.auth/user.json` | PCC needs viewport 1920x1080 |
| remunerations | `tests/e2e/remunerations/MODULE.md` | `qa-documentation/skills/remunerations-testing.md` | `tests/e2e/remunerations/` | `.auth/user.json` | |
| notes-de-frais | `tests/e2e/notes-de-frais/MODULE.md` | `qa-documentation/skills/notes-de-frais-testing.md` | `tests/e2e/notes-de-frais/` | `.auth/user.json` | |
| droits-auteur | `tests/e2e/droits-auteur/MODULE.md` | `qa-documentation/skills/droits-auteur-testing.md` | `tests/e2e/droits-auteur/` | `.auth/user.json` | Use `[aria-label*="Auteur"]` (partial match) |
| tow-questionnaire | `tests/e2e/tow-questionnaire/MODULE.md` | `qa-documentation/skills/tow-questionnaire-testing.md` | `tests/e2e/tow-questionnaire/` | No saved session | slowMo: 2000 |
| salary | `tests/e2e/salary/MODULE.md` | `qa-documentation/skills/salary-testing.md` | `tests/e2e/salary/` | `.auth/user.json` | 3 URLs with `?i=`, never hardcode |
| fiche | `tests/e2e/fiche/MODULE.md` | `qa-documentation/skills/fiche-testing.md` | `tests/e2e/fiche/` | `.auth/user.json` | `?i=` runtime only |
| freelancer | `tests/e2e/freelancer/MODULE.md` | `qa-documentation/skills/freelancer-testing.md` | `tests/e2e/freelancer/` | `.auth/user.json` | `?i=` runtime only, 6 sub-modules |
| settings | `tests/e2e/settings/MODULE.md` | `qa-documentation/skills/settings-testing.md` | `tests/e2e/settings/` | `.auth/freelancer.json` | |
| smoke-test | `tests/e2e/smoke-test/MODULE.md` | — | `tests/e2e/smoke-test/` | smoketest auth | 69 pages health check |

### Spec File Naming Convention

```
tests/e2e/{module}/TWIN-XXXXX-short-description.spec.ts
```

Examples:
- `tests/e2e/salary/TWIN-12345-generate-payslip.spec.ts`
- `tests/e2e/clients/TWIN-12346-search-by-name.spec.ts`

### Auth Files

| Role | File | Used by |
|------|------|---------|
| Admin/Accountant | `.auth/user.json` | Most modules |
| Freelancer | `.auth/freelancer.json` | Settings, freelancer portal |
| None (login in test) | — | auth, tow-questionnaire |

### Critical Rules (NEVER break these)

- NEVER hardcode `QkRd` or any base64 `?i=` value — always read at runtime from URL
- NEVER hardcode credentials — use `process.env.DEV_ACCOUNTANT_EMAIL`, `process.env.DEV_ACCOUNTANT_PASSWORD`, etc.
- NEVER skip `waitForLoadState('networkidle')` after navigation
- Use `[aria-label*="Auteur"]` partial match for Droits d'Auteur sidebar (apostrophe encoding issue)
- Fill `Nom` and `Email` BEFORE `Prénom` in configuration forms (Vue reactivity bug)
- MODULE.md files are for actual website feature modules only — not penetration-testing, api-smoke-test, icons
