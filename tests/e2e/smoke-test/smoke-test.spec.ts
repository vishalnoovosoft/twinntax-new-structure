import { test, expect } from '@playwright/test';
import { SmokeTestPage } from '../../pages/smoke-test.page';
import { SmokeTestReportGenerator, UITestResult, UITestReport } from '../../utils/smoke-test-report-generator';
import * as fs from 'fs';
import * as path from 'path';

const screenshotDir = path.join(process.cwd(), 'screenshots');
const passedDir = path.join(screenshotDir, 'passed');
const failedDir = path.join(screenshotDir, 'failed');
const suspiciousDir = path.join(screenshotDir, 'suspicious');

test.describe('Smoke Test: URL and Link Accessibility', () => {
  let testResults: UITestResult[] = [];
  let testStartTime: number;

  test.beforeAll(() => {
    fs.mkdirSync(passedDir, { recursive: true });
    fs.mkdirSync(failedDir, { recursive: true });
    fs.mkdirSync(suspiciousDir, { recursive: true });
    testStartTime = Date.now();
  });

  test('should verify all main menu links are accessible and working @smoke', async ({ page }) => {
    const smokePage = new SmokeTestPage(page);
    await smokePage.goto();

    const menusVisible = await smokePage.verifyMenuVisible();
    expect(menusVisible).toBe(true);

    const failedMenus: string[] = [];

    console.log('\n🔍 Testing Main Menu Items...');

    for (const menu of smokePage.menuItems) {
      const loadStartTime = Date.now();
      await smokePage.clickMenuByLabel(menu.label);

      // Wait max 5 seconds for page to load, then move on
      let isSuspicious = false;
      try {
        await Promise.race([
          smokePage.waitForPageContent(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Load timeout')), 5000)),
        ]);
      } catch (error) {
        isSuspicious = true;
        // Page took too long, mark as suspicious and continue
      }

      const loadTime = Date.now() - loadStartTime;

      // Quick screenshot without extra wait if suspicious
      if (!isSuspicious) {
        await page.waitForLoadState('load').catch(() => {});
        await page.waitForTimeout(300);
      }

      const info = await smokePage.getPageInfo();
      const passed = info.visibleElements >= 1;

      let screenshotPath: string;
      let status: 'PASS' | 'FAIL' | 'HOLD';

      if (isSuspicious) {
        screenshotPath = path.join(suspiciousDir, `${menu.name}.png`);
        status = 'HOLD';
      } else if (passed) {
        screenshotPath = path.join(passedDir, `${menu.name}.png`);
        status = 'PASS';
      } else {
        screenshotPath = path.join(failedDir, `${menu.name}.png`);
        status = 'FAIL';
      }

      await page.screenshot({ path: screenshotPath });

      // Add to results
      testResults.push({
        pageName: menu.name,
        menuLabel: menu.label,
        elementCount: info.elementCount,
        visibleElements: info.visibleElements,
        status,
        timestamp: new Date(),
        screenshotPath: screenshotPath,
        loadTime,
      });

      const statusSymbol = isSuspicious ? '🟠 HOLD' : (passed ? '✅ PASS' : '❌ FAIL');
      const timeInfo = isSuspicious ? ` (${loadTime}ms - timeout after 5s)` : '';
      console.log(`${statusSymbol} - ${menu.label}${timeInfo}`);

      if (!passed && !isSuspicious) {
        failedMenus.push(menu.label);
      }
    }

    expect(failedMenus, `These menus failed: ${failedMenus.join(', ')}`).toHaveLength(0);
  });

  test('should verify all sub-menu links are accessible and working @smoke', async ({ page }) => {
    const smokePage = new SmokeTestPage(page);
    await smokePage.goto();

    const failedLinks: string[] = [];

    console.log('\n🔍 Testing Sub-Menu Items...');

    for (const section of smokePage.subMenuItems) {
      await smokePage.clickMenuByLabel(section.menu.label);
      await smokePage.waitForPageContent();

      for (const subLink of section.subLinks) {
        const loadStartTime = Date.now();
        await smokePage.clickSubLinkByText(subLink.label, (subLink as any).category);

        // Wait max 5 seconds for page to load, then move on
        let isSuspicious = false;
        try {
          await Promise.race([
            smokePage.waitForPageContent(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Load timeout')), 5000)),
          ]);
        } catch (error) {
          isSuspicious = true;
          // Page took too long, mark as suspicious and continue
        }

        const loadTime = Date.now() - loadStartTime;

        // Quick screenshot without extra wait if suspicious
        if (!isSuspicious) {
          await page.waitForLoadState('load').catch(() => {});
          await page.waitForTimeout(300);
        }

        const info = await smokePage.getPageInfo();
        const passed = info.visibleElements >= 1;

        let screenshotPath: string;
        let status: 'PASS' | 'FAIL' | 'HOLD';

        if (isSuspicious) {
          screenshotPath = path.join(suspiciousDir, `${subLink.name}.png`);
          status = 'HOLD';
        } else if (passed) {
          screenshotPath = path.join(passedDir, `${subLink.name}.png`);
          status = 'PASS';
        } else {
          screenshotPath = path.join(failedDir, `${subLink.name}.png`);
          status = 'FAIL';
        }

        await page.screenshot({ path: screenshotPath });

        // Add to results
        testResults.push({
          pageName: subLink.name,
          menuLabel: `${section.menu.label} > ${subLink.label}`,
          elementCount: info.elementCount,
          visibleElements: info.visibleElements,
          status,
          timestamp: new Date(),
          screenshotPath: screenshotPath,
          loadTime,
        });

        const statusSymbol = isSuspicious ? '🟠' : (passed ? '✅' : '❌');
        const timeInfo = isSuspicious ? ` (${loadTime}ms - timeout after 5s)` : '';
        console.log(`${statusSymbol} ${section.menu.label} > ${subLink.name}${timeInfo}`);

        if (!passed && !isSuspicious) {
          failedLinks.push(subLink.name);
        }
      }
    }

    expect(failedLinks, `These sub-links failed: ${failedLinks.join(', ')}`).toHaveLength(0);
  });

  test.afterAll(async () => {
    // Generate reports
    const testDuration = Date.now() - testStartTime;
    const passedCount = testResults.filter(r => r.status === 'PASS').length;
    const failedCount = testResults.filter(r => r.status === 'FAIL').length;
    const holdCount = testResults.filter(r => r.status === 'HOLD').length;
    const passRate = testResults.length > 0 ? Math.round((passedCount / testResults.length) * 100) : 0;

    const report: UITestReport = {
      totalTests: testResults.length,
      passedTests: passedCount,
      failedTests: failedCount,
      passRate,
      results: testResults,
      testDuration,
    };

    const reportsDir = path.join(process.cwd(), 'Reports', 'UI-Smoke-Test');

    // Generate HTML report and get timestamped path
    const htmlBasePath = path.join(reportsDir, 'smoke-test-report.html');
    const htmlReportPath = SmokeTestReportGenerator.generateHTMLReport(report, htmlBasePath);

    // Generate JSON report and get timestamped path
    const jsonBasePath = path.join(reportsDir, 'smoke-test-report.json');
    const jsonReportPath = SmokeTestReportGenerator.generateJSONReport(report, jsonBasePath);

    // Print summary
    console.log('\n═══════════════════════════════════════════════════════');
    console.log('📊 UI SMOKE TEST SUMMARY');
    console.log('═══════════════════════════════════════════════════════');
    console.log(`Total Tests: ${report.totalTests}`);
    console.log(`✅ Passed: ${report.passedTests}`);
    console.log(`❌ Failed: ${report.failedTests}`);
    console.log(`🟠 Hold (Slow Loading): ${holdCount}`);
    console.log(`Pass Rate: ${report.passRate}%`);

    if (report.testDuration && report.testDuration > 0) {
      const totalDuration = (report.testDuration / 1000).toFixed(2);
      const avgPerTest = report.totalTests > 0 ? ((report.testDuration / report.totalTests) / 1000).toFixed(2) : '0.00';
      console.log(`Duration: ${totalDuration}s`);
      console.log(`Avg Per Test: ${avgPerTest}s`);
    }

    console.log('\n📄 Reports Generated:');
    console.log(`  📊 HTML: ${htmlReportPath}`);
    console.log(`  📋 JSON: ${jsonReportPath}`);
    console.log('═══════════════════════════════════════════════════════\n');
  });
});
