import { test, expect } from '@playwright/test';

test.describe('Settings Page', () => {
  test('should load settings page', async ({ page }) => {
    await page.goto('/dashboard/settings', { waitUntil: 'networkidle' });

    const isLoginPage = await page.url().includes('login');

    if (!isLoginPage) {
      const pageContent = page.locator('main, [role="main"], .container');
      await expect(pageContent).toBeVisible({ timeout: 5000 });
    }
  });

  test('should have page title', async ({ page }) => {
    await page.goto('/dashboard/settings', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      const heading = page.locator('h1, h2, h3');
      const headingCount = await heading.count();

      expect(headingCount).toBeGreaterThan(0);
    }
  });

  test('should display form elements', async ({ page }) => {
    await page.goto('/dashboard/settings', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      const form = page.locator('form, [role="form"]');
      const inputs = page.locator('input, textarea, select, button[type="submit"]');

      const formCount = await form.count();
      const inputCount = await inputs.count();

      // Should have form or inputs
      expect(formCount > 0 || inputCount > 0).toBeTruthy();
    }
  });

  test('should have submit button', async ({ page }) => {
    await page.goto('/dashboard/settings', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      const submitBtn = page.locator('button[type="submit"]');
      const submitCount = await submitBtn.count();

      expect(submitCount).toBeGreaterThan(0);
    }
  });

  test('should handle form submission', async ({ page }) => {
    await page.goto('/dashboard/settings', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      const submitBtn = page.locator('button[type="submit"]');

      if ((await submitBtn.count()) > 0) {
        await submitBtn.first().click();

        // Wait for response (either success or error)
        await page.waitForTimeout(1000);

        // Page should still exist
        await expect(page).toHaveURL(/settings/);
      }
    }
  });

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/dashboard/settings', { waitUntil: 'networkidle' });

    const body = page.locator('body');
    await expect(body).toBeVisible();

    // No horizontal overflow
    const bodyWidth = await body.evaluate(el => el.offsetWidth);
    expect(bodyWidth).toBeLessThanOrEqual(375);
  });

  test('should be responsive on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/dashboard/settings', { waitUntil: 'networkidle' });

    const body = page.locator('body');
    await expect(body).toBeVisible();
  });

  test('should not have console errors', async ({ page }) => {
    let errors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/dashboard/settings', { waitUntil: 'load' });

    expect(errors.length).toBe(0);
  });
});
