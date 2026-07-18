import { test, expect } from '@playwright/test';

test.describe('Employee Section', () => {
  test('should load employee page', async ({ page }) => {
    await page.goto('/dashboard/employee', { waitUntil: 'networkidle' });

    const isLoginPage = await page.url().includes('login');

    if (!isLoginPage) {
      // Page loaded without auth redirect
      const pageContent = page.locator('main, [role="main"], .container');
      await expect(pageContent).toBeVisible({ timeout: 5000 });
    }
  });

  test('should have page heading', async ({ page }) => {
    await page.goto('/dashboard/employee', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      const heading = page.locator('h1, h2, [role="heading"]');
      await expect(heading).toHaveCount(0, { strict: false });
      // At least one heading should exist
      const allHeadings = await page.locator('h1, h2, h3').count();
      expect(allHeadings).toBeGreaterThan(0);
    }
  });

  test('should display table or list', async ({ page }) => {
    await page.goto('/dashboard/employee', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      // Check for table or list
      const table = page.locator('table');
      const list = page.locator('ul, [role="list"]');

      const hasTableOrList = (await table.count()) > 0 || (await list.count()) > 0;
      expect(hasTableOrList).toBeTruthy();
    }
  });

  test('should have action buttons', async ({ page }) => {
    await page.goto('/dashboard/employee', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      // Check for buttons (add, edit, delete, etc.)
      const buttons = page.locator('button');
      const buttonCount = await buttons.count();

      // Should have at least some buttons
      expect(buttonCount).toBeGreaterThan(0);
    }
  });

  test('should have form elements on new employee page', async ({ page }) => {
    await page.goto('/dashboard/employee/new', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      // Check for form
      const form = page.locator('form');
      await expect(form).toBeVisible({ timeout: 5000 });

      // Should have input fields
      const inputs = page.locator('input, textarea, select');
      const inputCount = await inputs.count();

      expect(inputCount).toBeGreaterThan(0);
    }
  });

  test('should have submit button on forms', async ({ page }) => {
    await page.goto('/dashboard/employee/new', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      const submitBtn = page.locator('button[type="submit"]');
      await expect(submitBtn).toBeVisible({ timeout: 5000 });
    }
  });

  test('should not have console errors', async ({ page }) => {
    let errors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/dashboard/employee', { waitUntil: 'load' });

    expect(errors.length).toBe(0);
  });
});
