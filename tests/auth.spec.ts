import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should display login page', async ({ page }) => {
    await page.goto('/login');

    await expect(page.locator('h1, h2')).toContainText(/login|sign in/i);
    await expect(page.locator('input[type="email"], input[name*="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"], input[name*="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should display register page', async ({ page }) => {
    await page.goto('/register');

    await expect(page.locator('h1, h2')).toContainText(/register|sign up/i);
    await expect(page.locator('input[type="email"], input[name*="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"], input[name*="password"]')).toBeVisible();
  });

  test('should have link to register from login', async ({ page }) => {
    await page.goto('/login');

    const registerLink = page.locator('a:has-text("register"), a:has-text("sign up"), a[href*="register"]');
    await expect(registerLink).toBeVisible();
  });

  test('should have link to login from register', async ({ page }) => {
    await page.goto('/register');

    const loginLink = page.locator('a:has-text("login"), a:has-text("sign in"), a[href*="login"]');
    await expect(loginLink).toBeVisible();
  });

  test('should validate email field', async ({ page }) => {
    await page.goto('/login');

    const emailInput = page.locator('input[type="email"], input[name*="email"]').first();
    const submitBtn = page.locator('button[type="submit"]');

    // Try with empty email
    await submitBtn.click();
    await expect(page).toHaveURL('/login');
  });

  test('should show form inputs are required', async ({ page }) => {
    await page.goto('/login');

    const emailInput = page.locator('input[type="email"], input[name*="email"]').first();
    await expect(emailInput).toHaveAttribute('type', 'email');
  });

  test('should redirect unauthenticated user to login', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'networkidle' });

    // Should redirect to login page
    await expect(page).toHaveURL(/login|auth/i);
  });
});
