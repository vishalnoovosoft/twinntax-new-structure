import { test, expect, Page } from '@playwright/test';
import * as path from 'path';
import { ClientsPage } from '../../pages/clients.page';
import { showTestBanner } from '../../utils/demo-banner';

// TWIN-11454: [BE] Optimisation for bulk assign responsible
// AC: bulk assigning responsible users works correctly, supports multiple clients and users, and completes quickly.

const AUTH_FILE = path.join(__dirname, '../../../.auth/user.json');

const TARGET_CLIENTS = ['CHIK PROF CONSTRUCT', 'ARCHI-TEK ARCHI-TEK', 'FC Corporate'];
const CONTROL_CLIENT = 'Josh Enterprise'; // left unselected — verifies the action doesn't leak beyond the chosen clients

const OWNER = 'Jassos jagga';
const RESPONSIBLE = 'John Cena';
const ASSISTANT = 'Maxwell romen';

const CONFIRM_TIMEOUT_MS = 10_000;

// One shared page for the whole file — demo runs stay in a single browser window
// instead of Playwright's default fresh window/context per test.
test.describe.serial('@TWIN-11454 Bulk assign responsible', () => {
  let page: Page;
  let clients: ClientsPage;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext({ storageState: AUTH_FILE });
    page = await context.newPage();
    clients = new ClientsPage(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('scopes the bulk action to only the selected clients @TWIN-11454', async ({}, testInfo) => {
    await clients.goto();
    await page.waitForLoadState('networkidle');
    await showTestBanner(page, `TWIN-11454 · ${testInfo.title}`);

    await clients.deselectAllRows();
    for (const name of TARGET_CLIENTS) {
      await clients.selectClientRow(name);
    }

    const dialog = await clients.openAssignRoleDialog();
    await expect(dialog).toBeVisible();
    await expect(clients.assignRoleAppliesToAllWarning(dialog)).toBeHidden();

    await clients.cancelAssignRole(dialog);
    await expect(dialog).toBeHidden();
  });

  test('bulk-assigns owner, responsible and assistant to multiple selected clients @TWIN-11454', async ({}, testInfo) => {
    await clients.goto();
    await page.waitForLoadState('networkidle');
    await showTestBanner(page, `TWIN-11454 · ${testInfo.title}`);

    const controlBefore = {
      owner: await clients.getRoleAssignees(CONTROL_CLIENT, 'owner'),
      responsible: await clients.getRoleAssignees(CONTROL_CLIENT, 'responsible'),
      assistant: await clients.getRoleAssignees(CONTROL_CLIENT, 'assistant'),
    };

    await clients.deselectAllRows();
    for (const name of TARGET_CLIENTS) {
      await clients.selectClientRow(name);
    }

    const dialog = await clients.openAssignRoleDialog();
    await expect(clients.assignRoleAppliesToAllWarning(dialog)).toBeHidden();

    await clients.selectAssignRoleUser(dialog, 'Propriétaire', OWNER);
    await clients.selectAssignRoleUser(dialog, 'Responsable', RESPONSIBLE);
    await clients.selectAssignRoleUser(dialog, 'Assistant', ASSISTANT);

    // confirmAssignRole clicks Confirmer, then accepts the second "irréversible" Oui/Non prompt
    const start = Date.now();
    await clients.confirmAssignRole(dialog);
    await expect(dialog).toBeHidden({ timeout: CONFIRM_TIMEOUT_MS });
    const elapsedMs = Date.now() - start;

    // AC: bulk assign should work "optimally and quickly"
    expect(elapsedMs).toBeLessThan(CONFIRM_TIMEOUT_MS);

    await page.reload();
    await page.waitForLoadState('networkidle');
    await showTestBanner(page, `TWIN-11454 · ${testInfo.title}`);

    for (const name of TARGET_CLIENTS) {
      expect(await clients.getRoleAssignees(name, 'owner')).toContain(OWNER);
      expect(await clients.getRoleAssignees(name, 'responsible')).toContain(RESPONSIBLE);
      expect(await clients.getRoleAssignees(name, 'assistant')).toContain(ASSISTANT);
    }

    // Control client was never selected — its assignees must be untouched
    expect(await clients.getRoleAssignees(CONTROL_CLIENT, 'owner')).toBe(controlBefore.owner);
    expect(await clients.getRoleAssignees(CONTROL_CLIENT, 'responsible')).toBe(controlBefore.responsible);
    expect(await clients.getRoleAssignees(CONTROL_CLIENT, 'assistant')).toBe(controlBefore.assistant);
  });
});
