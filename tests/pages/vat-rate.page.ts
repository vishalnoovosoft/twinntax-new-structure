import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { waitForPageReady } from '../utils/helpers';

export class VatRatePage extends BasePage {
  readonly url = '/settings/vat-rate';

  readonly tabs: Locator = this.page.getByRole('tab');
  // id="search" confirmed via DOM inspection; fallbacks for other pages
  readonly searchInput: Locator = this.page
    .locator('input#search, input[placeholder*="Recherch" i], input[placeholder*="search" i], input[placeholder*="filter" i]')
    .first();
  readonly tableRows: Locator = this.page.locator('tbody tr, [role="row"]:not([role="columnheader"])');
  readonly radioButtons: Locator = this.page.locator('input[type="radio"], [role="radio"]');
  readonly actionButtons: Locator = this.page.locator('button:visible').filter({
    hasNotText: /delete|supprimer|remove|annuler|cancel/i,
  });

  async goto() {
    await this.page.goto(this.url);
    await waitForPageReady(this.page);
  }

  async getAllTabNames(): Promise<string[]> {
    await this.tabs.first().waitFor({ state: 'visible', timeout: 10_000 }).catch(() => {});
    const count = await this.tabs.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = (await this.tabs.nth(i).textContent()) ?? '';
      names.push(text.trim());
    }
    return names;
  }

  async clickTab(index: number): Promise<void> {
    const tab = this.tabs.nth(index);
    await tab.waitFor({ state: 'visible', timeout: 15_000 });
    await tab.click();
    await waitForPageReady(this.page);
  }

  async getFirstRowText(): Promise<string> {
    // The VAT listing renders items as "6% ( 6 )", "12% ( 12 )" etc. in MUI components
    // — not inside <tbody><tr> which are config summary rows with wrong labels.
    const vatItem = this.page.getByText(/\d+% \(/).first();
    if (await vatItem.isVisible().catch(() => false)) {
      return (await vatItem.textContent() ?? '').trim();
    }
    return '';
  }

  async searchFor(value: string): Promise<void> {
    const isVisible = await this.searchInput.isVisible().catch(() => false);
    if (!isVisible) return;
    await this.searchInput.click();
    await this.searchInput.selectText();
    // pressSequentially fires individual keydown/input/keyup events that React handles correctly
    await this.searchInput.pressSequentially(value, { delay: 50 });
    await this.page.waitForTimeout(300); // allow debounce to fire
    await waitForPageReady(this.page);
  }

  async clearSearch(): Promise<void> {
    const isVisible = await this.searchInput.isVisible().catch(() => false);
    if (!isVisible) return;
    await this.searchInput.click();
    await this.searchInput.selectText();
    await this.searchInput.fill('');
    await this.page.waitForTimeout(300);
    await waitForPageReady(this.page);
  }

  async clickAndUnclickRadio(index: number): Promise<void> {
    const count = await this.radioButtons.count();
    if (index >= count) return;
    const radio = this.radioButtons.nth(index);
    await radio.click();
    await waitForPageReady(this.page);
    await radio.click();
    await waitForPageReady(this.page);
  }

  async clickSafeButton(button: Locator): Promise<void> {
    await button.click();
    await waitForPageReady(this.page);
    // Dismiss any confirmation dialog or modal that appeared
    const dialog = this.page.locator('[role="dialog"], .modal, [class*="modal"]').first();
    if (await dialog.isVisible().catch(() => false)) {
      const cancelBtn = dialog
        .locator('button')
        .filter({ hasText: /cancel|close|annuler|fermer/i })
        .first();
      if (await cancelBtn.isVisible().catch(() => false)) {
        await cancelBtn.click();
        await waitForPageReady(this.page);
      } else {
        await this.page.keyboard.press('Escape');
        await waitForPageReady(this.page);
      }
    }
  }
}
