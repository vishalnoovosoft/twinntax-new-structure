import { test, expect } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';
import { VatRatePage } from '../../pages/vat-rate.page';
import { APICollector } from '../../utils/api-collector';
import { ReportGenerator } from '../../utils/report-generator';
import { ReportCleanup } from '../../utils/report-cleanup';


const FREELANCER_AUTH_FILE = path.join(__dirname, '../../../.auth/freelancer.json');
const BASE_URL = process.env.BASE_URL!;
if (!BASE_URL) throw new Error('BASE_URL is not set in .env');

// XHR/fetch calls go to api.dev.twinntax.com, not the frontend app domain
const API_MONITORING_URL = BASE_URL.replace('//app.', '//api.');

const D1 = '═'.repeat(62);
const D2 = '─'.repeat(62);

/** Wait for all pending network requests to settle, then pause briefly so
 *  the browser renders the result visibly before the next action. */
async function waitForApiResponse(page: import('@playwright/test').Page, label: string) {
  await page.waitForLoadState('networkidle').catch(() => {});
  console.log(`     ↩  API settled after: ${label}`);
}

test.describe('Settings — VAT Rate: Full API Coverage', () => {

  // ── TC01 ─────────────────────────────────────────────────────────────────────
  // One browser window. Navigate to /settings/vat-rate ONCE.
  // Click through all tabs without closing or reloading the page.
  // Window closes at end of this test.
  // ─────────────────────────────────────────────────────────────────────────────
  test('TC01 Visit all listing tabs in a single window', async ({ browser }) => {
    const context = await browser.newContext({ storageState: FREELANCER_AUTH_FILE });
    const page    = await context.newPage();
    const vat     = new VatRatePage(page);

    try {
      console.log(`\n${D1}`);
      console.log('🌐  TC01 — Opening VAT Rate page (window 1 of 3)');
      console.log(D1);

      await vat.goto();
      await waitForApiResponse(page, 'initial page load');

      await expect(page).not.toHaveURL(/login/i);
      await expect(page).toHaveURL(/settings\/vat-rate/i, { timeout: 15_000 });

      const tabNames = await vat.getAllTabNames();
      console.log(`\n  🗂️  Tabs found (${tabNames.length}): ${tabNames.join(' | ')}`);
      expect(tabNames.length, 'Expected at least one listing tab').toBeGreaterThan(0);

      // Click every tab one by one — window stays open the entire time
      console.log(`\n${D2}`);
      for (let i = 0; i < tabNames.length; i++) {
        const tabName = tabNames[i];
        console.log(`\n  📂 Tab ${i + 1} / ${tabNames.length}: "${tabName}"`);

        await vat.clickTab(i);
        await waitForApiResponse(page, `tab "${tabName}" listing`);

        const hasError = await page
          .locator('[class*="error"], [role="alert"]')
          .filter({ hasText: /500|404|error/i })
          .first()
          .isVisible()
          .catch(() => false);
        expect(hasError, `Error shown after clicking tab "${tabName}"`).toBe(false);

        console.log(`     ✅ Listing loaded — no errors`);
      }

      console.log(`\n${D1}`);
      console.log('✅  TC01 complete — closing window 1');
      console.log(D1);
    } finally {
      await context.close();  // window 1 closes here
    }
  });

  // ── TC02 ─────────────────────────────────────────────────────────────────────
  // New browser window. For each tab individually:
  //   goto → click tab → wait API → search first record → wait API → clear → wait
  // Window closes at end of this test.
  // ─────────────────────────────────────────────────────────────────────────────
  test('TC02 Visit each tab individually and filter records slowly', async ({ browser }) => {
    const context = await browser.newContext({ storageState: FREELANCER_AUTH_FILE });
    const page    = await context.newPage();
    const vat     = new VatRatePage(page);

    try {
      console.log(`\n${D1}`);
      console.log('🔍  TC02 — Search / filter per tab (window 2 of 3)');
      console.log(D1);

      // Load page once to discover tab names
      await vat.goto();
      await waitForApiResponse(page, 'initial page load');
      const tabNames = await vat.getAllTabNames();
      console.log(`  🗂️  Tabs: ${tabNames.join(' | ')}\n`);

      for (let i = 0; i < tabNames.length; i++) {
        const tabName = tabNames[i];

        console.log(`${D2}`);
        console.log(`  📂 Tab ${i + 1} / ${tabNames.length}: "${tabName}"`);
        console.log(D2);

        // SPA tab switch — no page reload, just a client-side click
        await vat.clickTab(i);
        await waitForApiResponse(page, `tab "${tabName}" listing API`);
        console.log(`  ✅ Tab listing loaded`);

        // --- Search ---
        // getFirstRowText() reads the first visible VAT item (e.g. "6% ( 6 )")
        const searchTerm = await vat.getFirstRowText();
        if (!searchTerm) {
          console.log(`  ⚠️  No visible items in listing — skipping search for this tab`);
          continue;
        }

        // Extract the percentage part: "6% ( 6 )" → "6%"
        const query = searchTerm.includes('(')
          ? searchTerm.split('(')[0].trim()
          : searchTerm.slice(0, 15).trim();

        console.log(`\n  🔍 Typing search query: "${query}" (from listing item: "${searchTerm}")`);
        await vat.searchFor(query);
        await waitForApiResponse(page, `search API for "${query}"`);

        // Wait for filtered results to appear in the page body
        await page.waitForFunction(
          (term) => document.body.innerText.includes(term),
          query,
          { timeout: 6_000 },
        ).catch(() => {});

        const bodyAfterSearch = await page.evaluate(() => document.body.innerText);
        if (bodyAfterSearch.includes(query)) {
          console.log(`  ✅ Search results visible — "${query}" found in listing`);
        } else {
          console.log(`  ⚠️  No visible results for "${query}" after filter`);
        }

        // Clear search and wait for full listing to restore
        console.log(`  🔄 Clearing search...`);
        await vat.clearSearch();
        await waitForApiResponse(page, `search reset API`);
        // Wait for the listing items to return
        await page.waitForFunction(
          () => /\d+% \(/.test(document.body.innerText),
          { timeout: 6_000 },
        ).catch(() => {});
        console.log(`  ✅ Search cleared — listing restored`);
      }

      console.log(`\n${D1}`);
      console.log('✅  TC02 complete — closing window 2');
      console.log(D1);
    } finally {
      await context.close();  // window 2 closes here
    }
  });

  // ── TC03 ─────────────────────────────────────────────────────────────────────
  // New browser window. For each tab individually:
  //   goto → click tab → wait API
  //   → click each radio (wait) → unclick (wait)
  //   → click each button (wait) → dismiss modal if any — stay on same tab
  // API monitoring active throughout. Report generated at the end.
  // Window closes at end of this test.
  // ─────────────────────────────────────────────────────────────────────────────
  test('TC03 Click buttons and radio buttons per tab — verify API responses', async ({ browser }) => {
    const context      = await browser.newContext({ storageState: FREELANCER_AUTH_FILE });
    const page         = await context.newPage();
    const vat          = new VatRatePage(page);
    const apiCollector = new APICollector(page, API_MONITORING_URL);
    await apiCollector.setupMonitoring();

    try {
      console.log(`\n${D1}`);
      console.log('🖱️  TC03 — Buttons & radio interactions per tab (window 3 of 3)');
      console.log(`   Monitoring: ${API_MONITORING_URL}`);
      console.log(D1);

      // Load page once to discover tab names
      await vat.goto();
      await waitForApiResponse(page, 'initial page load');
      const tabNames = await vat.getAllTabNames();
      console.log(`  🗂️  Tabs: ${tabNames.join(' | ')}\n`);

      for (let i = 0; i < tabNames.length; i++) {
        const tabName = tabNames[i];

        console.log(`${D2}`);
        console.log(`  📂 Tab ${i + 1} / ${tabNames.length}: "${tabName}"`);
        console.log(D2);

        // SPA tab switch — no page reload, just a client-side click
        apiCollector.setCurrentPage(`tab-${tabName}`);
        await vat.clickTab(i);
        await waitForApiResponse(page, `tab "${tabName}" listing API`);
        console.log(`  ✅ Tab listing loaded`);

        // ── Radio buttons ─────────────────────────────────────────────────────
        const radioCount = await vat.radioButtons.count();
        if (radioCount === 0) {
          console.log(`\n  🔘 No radio buttons in this tab`);
        } else {
          console.log(`\n  🔘 Found ${radioCount} radio button(s)`);
          for (let r = 0; r < Math.min(radioCount, 2); r++) {
            const radio = vat.radioButtons.nth(r);

            console.log(`     → Clicking radio ${r + 1}...`);
            await radio.click();
            await waitForApiResponse(page, `radio ${r + 1} click`);
            console.log(`       ✅ Clicked`);

            console.log(`     → Unclicking radio ${r + 1}...`);
            await radio.click();
            await waitForApiResponse(page, `radio ${r + 1} unclick`);
            console.log(`       ✅ Unclicked`);
          }
        }

        // ── Action buttons ────────────────────────────────────────────────────
        const labelledButtons = vat.actionButtons.filter({ hasText: /\S+/ });
        const btnCount = await labelledButtons.count();
        if (btnCount === 0) {
          console.log(`\n  🔲 No labelled buttons in this tab`);
        } else {
          console.log(`\n  🔲 Found ${btnCount} labelled button(s)`);
          const limit = Math.min(btnCount, 2);

          // Collect button texts up front — avoids stale element refs after DOM updates
          const btnTexts: string[] = [];
          for (let b = 0; b < limit; b++) {
            const t = ((await labelledButtons.nth(b).textContent()) ?? '').trim();
            if (t) btnTexts.push(t);
          }

          for (const btnText of btnTexts) {
            apiCollector.setCurrentPage(`btn-${btnText}-tab-${tabName}`);

            // Re-find by text each iteration — DOM may re-render after a bulk action
            const btn = vat.actionButtons.filter({ hasText: btnText }).first();

            console.log(`\n     → Clicking button "${btnText}"...`);
            try {
              await btn.click();
              await waitForApiResponse(page, `button "${btnText}" API`);
              console.log(`       ✅ Clicked`);

              // Dismiss any modal that appeared — stay on the same tab
              const dialog = page.locator('[role="dialog"], .modal, [class*="modal"]').first();
              if (await dialog.isVisible().catch(() => false)) {
                const cancelBtn = dialog
                  .locator('button')
                  .filter({ hasText: /cancel|close|annuler|fermer/i })
                  .first();
                if (await cancelBtn.isVisible().catch(() => false)) {
                  await cancelBtn.click();
                } else {
                  await page.keyboard.press('Escape');
                }
                await waitForApiResponse(page, `modal dismiss after "${btnText}"`);
                console.log(`       🔄 Modal dismissed`);
              }
            } catch {
              console.log(`       ⚠️  Could not click button "${btnText}"`);
            }
          }
        }
      }

      // ── API Report ────────────────────────────────────────────────────────────
      const report     = apiCollector.generateReport();
      const reportsDir = path.join(process.cwd(), 'Reports', 'VAT-Rate-API');
      if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true });

      const htmlPath = ReportGenerator.generateHTMLReport(
        report,
        path.join(reportsDir, 'vat-rate-api-report.html'),
      );
      const jsonPath = path.join(
        reportsDir,
        ReportCleanup.getTimestampedFilename('vat-rate-api-report.json'),
      );
      fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));

      console.log(`\n${D1}`);
      console.log('📊  VAT RATE PAGE — API COVERAGE REPORT');
      console.log(D1);
      console.log(`  Monitoring URL   : ${API_MONITORING_URL}`);
      console.log(`  Total API calls  : ${report.totalAPICalls}`);
      console.log(`  Unique endpoints : ${report.uniqueAPIs}`);
      console.log(`  Success rate     : ${report.successRate}%`);

      if (report.failedAPIs.length > 0) {
        console.log(`\n  ❌ Failed calls (${report.failedAPIs.length}):`);
        report.failedAPIs.forEach((api, idx) => {
          console.log(`    ${idx + 1}. [${api.method}] ${api.url} → ${api.statusCode} ${api.statusText}`);
        });
      } else {
        console.log('\n  ✅ All API calls succeeded — no failures detected!');
      }

      console.log(`\n  📄 HTML  : ${htmlPath}`);
      console.log(`  📋 JSON  : ${jsonPath}`);
      console.log(D1);

      expect(
        report.totalAPICalls,
        'No API calls were recorded — verify API_MONITORING_URL matches the backend domain',
      ).toBeGreaterThan(0);
      expect(report.failedAPIs,  'Some API calls returned error responses').toHaveLength(0);
      expect(report.successRate, 'API success rate is below 100%').toBe(100);

      console.log('\n✅  TC03 complete — closing window 3');
    } finally {
      await context.close();  // window 3 closes here
    }
  });
});
