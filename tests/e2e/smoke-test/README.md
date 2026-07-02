# Smoke Test: URL and Link Accessibility

## Purpose

The smoke test suite is designed to verify that:
- ✅ All main menu links are working and accessible
- ✅ All pages load without errors
- ✅ No 404 or 500 error pages are returned
- ✅ All pages are accessible (with proper permissions)
- ✅ Page objects/content are visible after navigation
- ✅ The application is in a healthy, accessible state

## Test Scenarios

### 1. Main Menu Link Verification
- Tests all 8 main sidebar menu items
- Verifies each link navigates to the correct URL
- Checks for error messages and error pages
- Confirms content is loaded on each page
- Validates element count and visible elements

**Menu items tested:**
1. Accueil (Dashboard)
2. Configuration
3. Clients
4. Logs
5. Workflows
6. Rémunérations
7. Notes de frais
8. Droits d'Auteur

### 2. Droits d'Auteur Special Test
- Separate test for Droits d'Auteur due to special apostrophe character
- Uses partial matching to locate the menu item
- Verifies accessibility and content loading

### 3. Error-Free Navigation
- Tests each page systematically
- Checks for error elements, error messages
- Verifies page titles don't contain "404" or "Error"
- Ensures all pages load successfully after menu click

### 4. Page Content Verification
- Verifies main content area is visible
- Checks that pages have sufficient visible elements
- Validates page loads completely before moving to next link
- Uses `networkidle` wait to ensure all resources are loaded

## How It Works

```typescript
// Flow for each menu item:
1. Click menu button
2. Wait for page to load (networkidle + 500ms)
3. Verify URL changed correctly
4. Check for errors on page
5. Verify page has content (elements and visible objects)
6. Move to next menu item
```

## Running the Tests

### Run all smoke tests
```bash
npx playwright test --project=agent-smoke-test --headed
```

### Run only the main menu verification test
```bash
npx playwright test --grep "should verify all main menu links" --headed
```

### Run with verbose output
```bash
npx playwright test --project=agent-smoke-test --headed --reporter=verbose
```

### Debug a specific test
```bash
npx playwright test --project=agent-smoke-test --debug --grep "URL and Link Accessibility"
```

## Test Configuration

The smoke test agent is configured in `playwright.config.ts`:
```typescript
{
  name: 'agent-smoke-test',
  testMatch: '**/smoke-test/**/*.spec.ts',
  ...agentConfig,
  use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
  dependencies: ['setup'],
},
```

## What Gets Tested

### ✅ URL Accessibility
- Each menu link navigates to the correct route
- URLs match expected fragments (e.g., `/configuration`, `/logs`)

### ✅ Error Detection
- Checks for error message elements
- Looks for "alert-danger" class elements
- Scans page title for 404 or Error indicators
- Returns detailed error list if found

### ✅ Content Loading
- Verifies main content area is visible
- Counts total elements on page
- Counts visible elements (not hidden/display:none)
- Ensures minimum element counts are met

### ✅ Page Performance
- Uses `networkidle` to wait for all network requests
- Adds 500ms buffer for rendering
- Validates page loads within timeout (10000ms)

## Extending the Tests

To add a new menu item test:

1. Add the menu to `SmokeTestPage.menuItems` array
2. Add a test case in `smoke-test.spec.ts`
3. Include the expected URL fragment
4. Follow the existing pattern:
   ```typescript
   await smokeTest.clickMenuByLabel('New Menu');
   await smokeTest.waitForPageContent();
   await expect(page).toHaveURL(/expected-route/i);
   const errors = await smokeTest.checkForErrors();
   expect(errors).toHaveLength(0);
   ```

## Troubleshooting

### Test fails with "Menu not found"
- Check if the menu label matches the aria-label attribute
- For special characters (like apostrophes), use partial matching with `aria-label*=`

### Test fails with "Page did not load"
- Increase the timeout in `waitForPageContent()` or before `expect()`
- Check if the route has changed in the application
- Verify user has permissions to access that page

### Test shows errors but page seems fine visually
- The error detection checks for:
  - Elements with `error` or `alert-danger` in class name
  - Page titles containing "404" or "Error"
  - You may need to add more specific selectors if custom error UI exists

## Logs and Output

Each test provides detailed console output:
```
📍 Step 1: Navigating to dashboard...
📍 Step 2: Verifying all menu items are visible...
📍 Step 3: Testing each main menu link...

  🔗 Testing menu: Configuration
     ✓ URL verified: configuration
     ✓ No errors found
     ✓ Page loaded: Configuration - TwinnTax (42 visible elements)
     ✓ Content verified

✅ All main menu links are accessible and working!
```

## Related Files

- `tests/pages/smoke-test.page.ts` - Page object for smoke testing
- `tests/e2e/smoke-test/smoke-test.spec.ts` - Test specifications
- `tests/utils/helpers.ts` - Helper functions (waitForPageReady, etc.)
- `playwright.config.ts` - Playwright configuration with agent-smoke-test project
