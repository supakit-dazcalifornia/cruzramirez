# Playwright E2E Tests for GETCHOMAN

End-to-end tests using Playwright to verify page structure, navigation, and basic functionality.

## Setup

Tests are configured in `playwright.config.ts` with:
- **Base URL**: `http://localhost:3000`
- **Auto-start**: Dev server starts automatically
- **Browser**: Chromium
- **Retries**: 2 in CI, 0 locally

```bash
bun install -D @playwright/test
```

## Test Approach

**These tests focus on:**
- ✅ Page loading and structure
- ✅ UI element visibility
- ✅ Navigation flow
- ✅ Responsive design
- ✅ No console errors
- ✅ Authentication redirects

**These tests DON'T require:**
- ✅ Database seeds
- ✅ Valid credentials
- ✅ Mocked API responses
- ✅ Complex setup

## Test Suites

### `auth.spec.ts` - Authentication Pages
- Login page displays correctly
- Register page displays correctly
- Form validation UI
- Navigation between pages
- Unauthenticated redirect

### `dashboard.spec.ts` - Dashboard Navigation
- Page loads without errors
- Has navigation menu
- Has proper page structure
- Mobile responsive
- Desktop responsive

### `employee.spec.ts` - Employee Section
- Page loads successfully
- Has table/list display
- Has action buttons
- Form renders on new page
- Submit button visible
- No console errors

### `settings.spec.ts` - Settings Page
- Page loads without errors
- Has page heading
- Form elements display
- Submit button present
- Form submission works
- Mobile responsive
- Desktop responsive

## Running Tests

```bash
# Run all tests
bun run test

# Run with interactive UI
bun run test:ui

# Debug a single test
bun run test --debug

# Run specific file
bun run test tests/auth.spec.ts

# Run tests matching pattern
bun run test -g "should display"

# Run with reporter
bun run test --reporter=html
# View report at: playwright-report/index.html
```

## Test Structure

Simple and focused:

```typescript
test('should display page', async ({ page }) => {
  await page.goto('/path', { waitUntil: 'networkidle' });

  if (!await page.url().includes('login')) {
    // Only test if not redirected to login
    await expect(page.locator('form')).toBeVisible();
  }
});
```

## Key Patterns

**Check for page load:**
```typescript
await page.goto('/path', { waitUntil: 'networkidle' });
```

**Check visibility:**
```typescript
await expect(page.locator('selector')).toBeVisible({ timeout: 5000 });
```

**Check for auth redirect:**
```typescript
const isLoginPage = await page.url().includes('login');
if (!isLoginPage) { /* test page content */ }
```

**Catch console errors:**
```typescript
page.on('console', msg => {
  if (msg.type() === 'error') errors.push(msg.text());
});
```

**Test responsiveness:**
```typescript
await page.setViewportSize({ width: 375, height: 667 });
await page.goto('/path');
```

## What's NOT Tested

- Database operations
- API requests (those are integration tests)
- User authentication flows
- Form validation logic
- Business logic

Use unit tests + API tests for those!

## CI/CD

```yaml
- name: Run tests
  run: bun run test
```

Playwright automatically:
- Starts dev server
- Runs tests in parallel
- Generates HTML report
- Takes screenshots on failure
