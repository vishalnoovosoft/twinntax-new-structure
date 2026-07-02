import { test, expect, type Page } from '@playwright/test';
import * as path from 'path';

const AUTH_FILE = path.join(__dirname, '../../../.auth/user.json');

const USERS_URL = '/company/users';
// All invite constants evaluated once at module load so TC03 and TC04 share the same values.
const SUITE_START_TIME  = new Date();
const _rnd              = SUITE_START_TIME.getTime().toString(36).slice(-5).toUpperCase();
const INVITE_EMAIL      = `testinvite.${SUITE_START_TIME.getTime()}@noovosoft.com`;
const INVITE_FIRST_NAME = `First${_rnd}`;
const INVITE_LAST_NAME  = `Last${_rnd}`;

// "Inviter un collaborateur" renders as <a>, not <button>
const clickInviteButton = (page: Page) =>
  page.locator('a, button, [role="button"]')
    .filter({ hasText: /inviter un collaborateur/i })
    .first()
    .click();

// Find the VISIBLE input inside the row that contains the given label text.
// Uses .filter({ visible: true }) to skip the hidden native inputs MUI injects
// inside Select components.
const textInput = (page: Page, labelPattern: RegExp) =>
  page.locator('tr, [class*="row"], [class*="field"]')
    .filter({ hasText: labelPattern })
    .locator('input')
    .filter({ visible: true })
    .first();

test.describe('Configuration — Utilisateurs: Invite Collaborator', () => {
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext({ storageState: AUTH_FILE });
    page = await context.newPage();
  });

  test.afterAll(async () => {
    await page.context().close();
  });

  // TC01 ── Listing page loads with tabs and invite button ──────────────────────
  test('TC01 should display users listing with tabs and invite button @smoke', async () => {
    await page.goto(USERS_URL);
    await page.waitForLoadState('networkidle');

    // Invite button visible
    await expect(
      page.locator('a, button, [role="button"]').filter({ hasText: /inviter un collaborateur/i }).first()
    ).toBeVisible();

    // "Actifs" tab — use ^actifs to avoid matching "Inactifs" (strict mode)
    await expect(page.getByRole('tab', { name: /^actifs/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /^inactifs/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /invitations en cours/i })).toBeVisible();
  });

  // TC02 ── Clicking invite button opens the invite form page ───────────────────
  test('TC02 should open invite form when Inviter un collaborateur is clicked @smoke', async () => {
    await page.goto(USERS_URL);
    await page.waitForLoadState('networkidle');

    await clickInviteButton(page);
    await page.waitForLoadState('networkidle');

    // Form page heading
    await expect(page.getByText(/inviter un coll/i).first()).toBeVisible();

    // Required text fields visible
    await expect(textInput(page, /prénom/i)).toBeVisible();
    await expect(textInput(page, /^nom/i)).toBeVisible();
    await expect(textInput(page, /^email/i)).toBeVisible();

    // Action buttons
    await expect(page.getByRole('button', { name: /^inviter$/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /cancel/i })).toBeVisible();
  });

  // TC03 ── Fill form → submit → verify in Invitations en cours tab ─────────────
  test('TC03 should fill invite form, submit and show record in Invitations en cours', async () => {
    await page.goto(USERS_URL);
    await page.waitForLoadState('networkidle');

    // Step 1: Open invite form
    await clickInviteButton(page);
    await page.waitForLoadState('networkidle');
    await expect(page.getByText(/inviter un coll/i).first()).toBeVisible();

    // Steps 2–4: fill Nom and Email first, then Prénom last.
    // Vue's reactive state wipes Prénom whenever another field is updated,
    // so filling it after all other interactions keeps the value intact.
    await page.getByRole('textbox').nth(1).fill(INVITE_LAST_NAME);  // Nom
    await page.getByRole('textbox').nth(2).fill(INVITE_EMAIL);     // Email

    // Step 5: Select Rôle (custom dropdown — no [role="button"] inside).
    // Use .last() to target the innermost row containing "rôle", then click the
    // dropdown control and open it with ArrowDown.
    const rôleRow = page.locator('tr, [class*="row"], [class*="field"]')
      .filter({ hasText: /rôle/i })
      .last();
    await rôleRow.click();
    await page.keyboard.press('ArrowDown');

    // Use role="option" only — sidebar nav items are not [role="option"], so this
    // avoids accidentally clicking a navigation element.
    const firstOption = page.locator('[role="option"]').first();
    await firstOption.waitFor({ state: 'visible', timeout: 10_000 });
    await firstOption.click();

    // Wait for the form to re-render after the dropdown selection
    await page.waitForLoadState('networkidle');

    // Step 6: Fill Prénom — done AFTER Rôle selection so Vue's reactive updates
    // triggered by other fields cannot wipe it before submission.
    await page.getByRole('textbox').nth(0).fill(INVITE_FIRST_NAME);

    // Step 8: Submit the form
    await page.getByRole('button', { name: /^inviter$/i }).click();
    await page.waitForLoadState('networkidle');

    // Step 9: Navigate back to the users listing (form stays open after submit)
    await page.goto(USERS_URL);
    await page.waitForLoadState('networkidle');

    // Step 10: Click the 3rd tab — "Invitations en cours"
    await page.getByRole('tab', { name: /invitations en cours/i }).click();
    await page.waitForLoadState('networkidle');

    // Step 11: Filter the listing by the invited email using the search input
    await page.getByPlaceholder(/search user/i).fill(INVITE_EMAIL);
    await page.waitForLoadState('networkidle');

    // Step 12: Verify the new record appears in the filtered listing
    await expect(page.getByText(INVITE_EMAIL, { exact: false })).toBeVisible();
  });

  // TC04 ── Receive invite email → click link → select first option → fill & submit registration ─
  test('TC04 should receive invitation email, open invite link and complete registration', async ({ browser }) => {
    test.setTimeout(5 * 60 * 1000); // 5 min hard cap

    const mailpitBase = process.env.MAILPIT_BASE_URL;
    const username    = process.env.MAILPIT_USERNAME;
    const password    = process.env.MAILPIT_PASSWORD;

    if (!mailpitBase || !username || !password) {
      throw new Error('MAILPIT_BASE_URL / MAILPIT_USERNAME / MAILPIT_PASSWORD must be set in .env');
    }

    // Random strong password: mixed case + digits + special chars
    const STRONG_PASSWORD = `Twnx@${Date.now().toString(36).toUpperCase()}#Qa1!`;

    // ── Step 1: Open Mailpit with Basic Auth ────────────────────────────────────
    const mailpitContext = await browser.newContext({
      httpCredentials: { username, password },
    });
    const mailpitPage = await mailpitContext.newPage();

    await mailpitPage.goto(mailpitBase + '/');
    await mailpitPage.waitForLoadState('networkidle');

    // ── Step 2: Search for the invited email ────────────────────────────────────
    const searchInput = mailpitPage.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.waitFor({ state: 'visible', timeout: 15_000 });
    await searchInput.fill(`to:${INVITE_EMAIL}`);
    await mailpitPage.keyboard.press('Enter');
    await mailpitPage.waitForLoadState('networkidle');

    // ── Step 3: Wait up to 2 minutes for the email to arrive ───────────────────
    const emailRow = mailpitPage.locator(`text=${INVITE_EMAIL}`).first();
    const deadline = Date.now() + 2 * 60 * 1000;
    while (Date.now() < deadline) {
      if (await emailRow.isVisible()) break;
      await new Promise(resolve => setTimeout(resolve, 1_000));
    }
    await expect(
      emailRow,
      `Invitation email for "${INVITE_EMAIL}" did not arrive in Mailpit within 2 minutes`
    ).toBeVisible({ timeout: 1_000 });

    // ── Step 4: Open the email and verify invitation wording ────────────────────
    await emailRow.click();
    await mailpitPage.waitForLoadState('networkidle');

    const emailBody = mailpitPage.locator('[class*="message"], [class*="email-body"], main, article').first();
    await expect(emailBody).toContainText(/invit/i, { timeout: 10_000 });

    // ── Step 5: Extract the invite link from the email ────────────────────────
    // Mailpit's HTML tab renders the email body inline (not always in an iframe).
    // Try the iframe frame first, then fall back to the main page DOM.
    let inviteHref: string | null = null;

    if (await mailpitPage.locator('iframe').count() > 0) {
      const frame = mailpitPage.locator('iframe').first().contentFrame();
      const frameLink = frame.locator('a[href]').first();
      try {
        await frameLink.waitFor({ state: 'attached', timeout: 8_000 });
        inviteHref = await frameLink.getAttribute('href');
      } catch { /* fall through */ }
    }

    // Main-page fallback — Mailpit sometimes renders HTML inline in the panel
    if (!inviteHref) {
      const bodyLink = mailpitPage
        .locator('[class*="message"] a[href], [class*="preview"] a[href], main a[href], article a[href]')
        .first();
      if (await bodyLink.count() > 0) inviteHref = await bodyLink.getAttribute('href');
    }

    await mailpitContext.close();
    if (!inviteHref) throw new Error('Could not find any registration link in the invitation email');

    // ── Step 6: Open the registration page in a truly unauthenticated context ─────
    // Explicitly clear storageState so the project-level AUTH_FILE is NOT applied —
    // without this /register redirects to the dashboard for the already-logged-in user.
    const appContext = await browser.newContext({
      storageState: { cookies: [], origins: [] },
    });
    const appPage = await appContext.newPage();

    await appPage.goto(inviteHref);
    await appPage.waitForLoadState('networkidle');

    // ── Step 7: Select "Yes – I am an accountant or work for an accounting firm" ──
    // Registration page asks "Are you a Belgian accountant or employee of an
    // accounting firm?" with three buttons; click the first (accountant) one.
    await appPage.getByRole('button', { name: /yes.*accountant.*work.*accounting/i }).click();

    // Wait for the "Create an account" form — the page stays on /register but the
    // Cloudflare Turnstile widget fires continuous requests, so networkidle never fires.
    await appPage.locator('input#email').waitFor({ state: 'visible', timeout: 15_000 });

    // ── Step 8: "Create an account" form — fill email with the invited address ────
    await appPage.locator('input#email').fill(INVITE_EMAIL);

    // ── Step 9: Fill the password field with a strong random password ────────────
    await appPage.locator('input#password').fill(STRONG_PASSWORD);

    // ── Step 10: Submit via the "Register" button ─────────────────────────────────
    await appPage.getByRole('button', { name: /^register$/i }).click();
    // Wait for URL change — Turnstile keeps firing requests so networkidle never fires
    await appPage.waitForURL('**/register/user', { timeout: 30_000 });

    // ── Step 11: Verify the "Your information" page loaded ───────────────────────
    await expect(appPage).toHaveURL(/\/register\/user/, { timeout: 10_000 });

    // ── Step 12: Verify First Name and Last Name are auto-filled from the invite ───
    // The app should pre-populate these from the invite data sent in TC03.
    await appPage.locator('input#firstName').waitFor({ state: 'visible', timeout: 15_000 });
    await expect(appPage.locator('input#firstName')).toHaveValue(INVITE_FIRST_NAME);
    await expect(appPage.locator('input#lastName')).toHaveValue(INVITE_LAST_NAME);

    await appContext.close();
  });

});
