import { expect, test } from '@playwright/test';

/**
 * E2E tests for Landing Page
 */
test.describe('Landing Page', () => {
  test('should load the landing page', async ({ page }) => {
    // Navigate to landing page
    await page.goto('/');

    // Wait for page to be loaded
    await page.waitForLoadState('networkidle');

    // Verify the main heading is visible
    await expect(
      page.getByRole('heading', { name: /The community that helps you find your pet/i }),
    ).toBeVisible();

    // Verify the "Start Searching Now" link is present
    await expect(page.getByRole('link', { name: /Start Searching Now/i })).toBeVisible();
  });

  test('should navigate to pets page from landing', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Click on "Start Searching Now" button
    await page.getByRole('link', { name: /Start Searching Now/i }).click();

    // Verify we're on the pets page
    await expect(page).toHaveURL(/\/pets/);
  });

  test('should display all main sections', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Verify main sections are present
    await expect(page.getByRole('heading', { name: /A tool for every moment/i })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Find your pet in 3 simple steps/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /You can be the hero in their story/i }),
    ).toBeVisible();
  });
});
