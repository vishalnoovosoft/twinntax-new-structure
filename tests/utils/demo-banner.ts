import { Page } from '@playwright/test';

function injectBanner(text: string) {
  const existing = document.getElementById('qa-demo-banner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'qa-demo-banner';
  banner.style.cssText = `
    position: fixed;
    top: 14px;
    right: 14px;
    z-index: 2147483647;
    max-width: 62vw;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    background: linear-gradient(135deg, #1e2a3a 0%, #2d3f56 100%);
    color: #f1f5f9;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.2px;
    border-radius: 10px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.1);
    pointer-events: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  `;

  const dot = document.createElement('span');
  dot.style.cssText = `
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #38bdf8;
    box-shadow: 0 0 6px #38bdf8;
    flex-shrink: 0;
  `;

  const label = document.createElement('span');
  label.textContent = text;
  label.style.cssText = 'overflow: hidden; text-overflow: ellipsis;';

  banner.append(dot, label);
  document.documentElement.appendChild(banner);
}

/**
 * Overlays a styled banner with the current test case name on the page, for demo recordings.
 * Persists across navigations/reloads within the test (registered via addInitScript).
 * Waits `dwellMs` afterward so the banner stays readable before the next action runs.
 */
export async function showTestBanner(page: Page, text: string, dwellMs = 2500) {
  await page.addInitScript(injectBanner, text);
  await page.evaluate(injectBanner, text).catch(() => {});
  await page.waitForTimeout(dwellMs);
}
