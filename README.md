# twinntax-new-structure

Playwright automation for the Twinntax accounting app (dev: https://app.dev.twinntax.com, staging: https://app.staging.twinntax.com).

## Setup

```bash
npm install
npx playwright install
cp .env.example .env   # fill in real QA credentials
```

## Running tests

```bash
npm test               # headless
npm run test:headed    # headed
npm run test:debug     # debug mode
npm run test:report    # open last HTML report
```

## Structure

- `tests/pages/` — Page Object Model base and per-page classes
- `tests/fixtures/` — auth setup (logs in once, saves session to `.auth/`)
- `tests/utils/` — shared helpers, test data, routes
- `tests/e2e/<module>/` — specs per app module, each with a `MODULE.md` describing URLs, auth, and known quirks
- `qa-documentation/` — manual test scenarios/cases/bugs (`.txt`/`.csv`) and skill files per module, per `CLAUDE.md` conventions

See `CLAUDE.md` for the full Jira-story-to-spec workflow and module → file mapping.
