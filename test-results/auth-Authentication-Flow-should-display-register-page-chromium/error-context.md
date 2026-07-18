# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> Authentication Flow >> should display register page
- Location: tests\auth.spec.ts:13:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h1, h2')
Expected pattern: /register|sign up/i
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('h1, h2')

```

```yaml
- text: Create an account The first account created becomes an admin; later accounts are staff. Name
- textbox "Name"
- text: Email
- textbox "Email"
- text: Password
- textbox "Password"
- text: Avatar URL (optional)
- textbox "Avatar URL (optional)":
  - /placeholder: https://example.com/avatar.png
- button "Create account"
- paragraph:
  - text: Already have an account?
  - link "Sign in":
    - /url: /login
- alert
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Authentication Flow', () => {
  4  |   test('should display login page', async ({ page }) => {
  5  |     await page.goto('/login');
  6  | 
  7  |     await expect(page.locator('h1, h2')).toContainText(/login|sign in/i);
  8  |     await expect(page.locator('input[type="email"], input[name*="email"]')).toBeVisible();
  9  |     await expect(page.locator('input[type="password"], input[name*="password"]')).toBeVisible();
  10 |     await expect(page.locator('button[type="submit"]')).toBeVisible();
  11 |   });
  12 | 
  13 |   test('should display register page', async ({ page }) => {
  14 |     await page.goto('/register');
  15 | 
> 16 |     await expect(page.locator('h1, h2')).toContainText(/register|sign up/i);
     |                                          ^ Error: expect(locator).toContainText(expected) failed
  17 |     await expect(page.locator('input[type="email"], input[name*="email"]')).toBeVisible();
  18 |     await expect(page.locator('input[type="password"], input[name*="password"]')).toBeVisible();
  19 |   });
  20 | 
  21 |   test('should have link to register from login', async ({ page }) => {
  22 |     await page.goto('/login');
  23 | 
  24 |     const registerLink = page.locator('a:has-text("register"), a:has-text("sign up"), a[href*="register"]');
  25 |     await expect(registerLink).toBeVisible();
  26 |   });
  27 | 
  28 |   test('should have link to login from register', async ({ page }) => {
  29 |     await page.goto('/register');
  30 | 
  31 |     const loginLink = page.locator('a:has-text("login"), a:has-text("sign in"), a[href*="login"]');
  32 |     await expect(loginLink).toBeVisible();
  33 |   });
  34 | 
  35 |   test('should validate email field', async ({ page }) => {
  36 |     await page.goto('/login');
  37 | 
  38 |     const emailInput = page.locator('input[type="email"], input[name*="email"]').first();
  39 |     const submitBtn = page.locator('button[type="submit"]');
  40 | 
  41 |     // Try with empty email
  42 |     await submitBtn.click();
  43 |     await expect(page).toHaveURL('/login');
  44 |   });
  45 | 
  46 |   test('should show form inputs are required', async ({ page }) => {
  47 |     await page.goto('/login');
  48 | 
  49 |     const emailInput = page.locator('input[type="email"], input[name*="email"]').first();
  50 |     await expect(emailInput).toHaveAttribute('type', 'email');
  51 |   });
  52 | 
  53 |   test('should redirect unauthenticated user to login', async ({ page }) => {
  54 |     await page.goto('/dashboard', { waitUntil: 'networkidle' });
  55 | 
  56 |     // Should redirect to login page
  57 |     await expect(page).toHaveURL(/login|auth/i);
  58 |   });
  59 | });
  60 | 
```