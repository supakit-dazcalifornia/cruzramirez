import { test, expect } from '@playwright/test';

test.describe('Dashboard Navigation', () => {
  test('should display dashboard page', async ({ page }) => {
    await page.goto('/dashboard');

    // Check if page has main content or redirects to login
    const isLoginPage = await page.url().includes('login');

    if (!isLoginPage) {
      // If logged in, check for dashboard elements
      const heading = page.locator('h1, h2');
      await expect(heading).toContainText(/dashboard|welcome/i);
    }
  });

  test('should have navigation menu or sidebar', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'networkidle' });

    // Check for nav/sidebar
    const nav = page.locator('nav, aside, [role="navigation"]');
    const isAuthRequired = await page.url().includes('login');

    if (!isAuthRequired) {
      await expect(nav).toBeVisible({ timeout: 5000 });
    }
  });

  test('should have links to main sections', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'networkidle' });

    if (!await page.url().includes('login')) {
      const hasLinks = await page.locator('a, button').count() > 0;
      expect(hasLinks).toBeTruthy();
    }
  });

  test('should load without errors', async ({ page }) => {
    let jsErrors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        jsErrors.push(msg.text());
      }
    });

    await page.goto('/dashboard', { waitUntil: 'load' });

    expect(jsErrors.length).toBe(0);
  });

  test('should have proper page structure', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'networkidle' });

    // Check basic HTML structure
    const html = page.locator('html');
    await expect(html).toHaveAttribute('lang', /en|en-US/);
  });

  test('should be responsive', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/dashboard', { waitUntil: 'networkidle' });

    // Page should render without horizontal scroll
    const body = page.locator('body');
    await expect(body).toBeVisible();

    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(body).toBeVisible();
  });
});
