import { Page } from '@playwright/test';

/**
 * Helper functions for Firebase Auth in E2E tests
 *
 * Firebase Auth Emulator provides a special UI for testing that allows
 * automatic account creation during sign-in flow.
 */

/**
 * Simulates Google login using Firebase Auth Emulator
 *
 * This helper automates the login flow by:
 * 1. Going to /pets page (or any page that shows login button)
 * 2. Clicking the login button in the toolbar (top right)
 * 3. Waiting for the Firebase Auth emulator popup window
 * 4. Interacting with the emulator's test UI to create/select a user
 * 5. Completing the authentication flow
 *
 * @param page - Playwright page object
 * @param options - Login options
 * @param options.email - User email (default: test@example.com)
 * @param options.displayName - User display name (default: Test User)
 * @param options.waitForNavigation - Wait for navigation after login (default: true)
 *
 * @example
 * ```ts
 * await loginWithGoogle(page, {
 *   email: 'johndoe@example.com',
 *   displayName: 'John Doe'
 * });
 * ```
 */
export async function loginWithGoogle(
  page: Page,
  options: {
    email?: string;
    displayName?: string;
    waitForNavigation?: boolean;
  } = {},
) {
  const {
    email = 'test@example.com',
    displayName = 'Test User',
    waitForNavigation = true,
  } = options;

  // Go to /pets page where the login button is visible
  await page.goto('/pets');
  await page.waitForLoadState('networkidle');

  // Click the login button in the toolbar (top right)
  const loginButton = page.locator('[data-testid="auth-login-button"]');
  await loginButton.waitFor({ state: 'visible', timeout: 5000 });

  // Set up popup listener BEFORE clicking the button
  const popupPromise = page.waitForEvent('popup', { timeout: 10000 });

  // Click the login button - this will open Firebase Auth popup
  await loginButton.click();

  // Wait for the popup window to open
  const popup = await popupPromise;

  // Wait for the Firebase Auth Emulator widget to load
  await popup.waitForLoadState('domcontentloaded');

  try {
    // The Firebase Auth Emulator shows a special test UI
    // Look for "Add new account" button (appears when there are existing accounts)
    const addAccountButton = popup.getByRole('button', { name: /add new account/i });
    const hasExistingAccounts = await addAccountButton
      .isVisible({ timeout: 2000 })
      .catch(() => false);

    if (hasExistingAccounts) {
      await addAccountButton.click();
      await popup.waitForTimeout(500); // Wait for form to appear
    }

    // Fill in email - the emulator creates the account automatically
    const emailInput = popup
      .locator('input[type="email"]')
      .or(popup.locator('input[name="email"]'));
    await emailInput.waitFor({ state: 'visible', timeout: 5000 });
    await emailInput.fill(email);

    // Fill in display name if the field exists
    const nameInput = popup
      .locator('input[name="displayName"]')
      .or(popup.locator('input[placeholder*="name" i]'));
    const hasNameField = await nameInput.isVisible({ timeout: 1000 }).catch(() => false);

    if (hasNameField) {
      await nameInput.fill(displayName);
    }

    // Click the sign-in button
    const signInButton = popup.getByRole('button', { name: /sign in with google/i });
    await signInButton.click();

    // Wait for the popup to close (indicates successful auth)
    await popup.waitForEvent('close', { timeout: 10000 });
  } catch (error) {
    // If popup interaction fails, try to get more info
    console.error('Login flow error:', error);

    // Take a screenshot for debugging
    await popup.screenshot({ path: 'test-results/login-popup-error.png' }).catch(() => {});

    throw new Error(`Failed to complete login: ${error}`);
  }

  // Wait for navigation to complete if requested
  if (waitForNavigation) {
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // Verify we're logged in by checking for profile icon
  const profileIcon = page.locator('[data-testid="nav-profile-link"]');
  await profileIcon.waitFor({ state: 'visible', timeout: 10000 });
}

/**
 * Logs out the current user
 *
 * @param page - Playwright page object
 */
export async function logout(page: Page) {
  // Navigate to profile or settings where logout is available
  await page.goto('/profile');
  await page.waitForLoadState('networkidle');

  // Find and click logout button (adjust selector based on your UI)
  const logoutButton = page
    .locator('button:has-text("Logout")')
    .or(page.locator('mat-icon:has-text("logout")').locator('..'));

  if (await logoutButton.isVisible()) {
    await logoutButton.click();
    await page.waitForLoadState('networkidle');
  }
}

/**
 * Checks if user is logged in
 *
 * @param page - Playwright page object
 * @returns true if user is logged in
 */
export async function isLoggedIn(page: Page): Promise<boolean> {
  const profileIcon = page.locator('[data-testid="nav-profile-link"]');
  return profileIcon.isVisible();
}

/**
 * Creates a test user directly via Firebase Auth Emulator API
 * This is faster than using the UI but requires the emulator to be running
 *
 * @param email - User email
 * @param displayName - User display name
 * @param options - Additional user options
 */
export async function createTestUser(
  email: string,
  displayName: string,
  options: {
    photoURL?: string;
    emailVerified?: boolean;
  } = {},
) {
  const { photoURL, emailVerified = true } = options;

  const response = await fetch(
    'http://localhost:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=fake-api-key',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password: 'password123', // Emulator doesn't enforce password strength
        displayName,
        photoUrl: photoURL,
        emailVerified,
        returnSecureToken: true,
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to create test user: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}
