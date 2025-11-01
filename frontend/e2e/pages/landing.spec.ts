import { expect, test } from '@playwright/test';

/**
 * E2E tests for Landing Page
 */
test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have toolbar', async ({ page }) => {
    // Verify toolbar is present (global app component)
    const toolbar = page.locator('app-toolbar');
    await expect(toolbar).toBeVisible();
  });

  test('should have hero section with CTA link', async ({ page }) => {
    // Verify hero section
    const heroSection = page.locator('section.hero-bg');
    await expect(heroSection).toBeVisible();

    // Verify there's a main heading (h1)
    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();

    // Verify CTA link to /pets exists
    const ctaLink = page.locator('a[href="/pets"]').first();
    await expect(ctaLink).toBeVisible();
  });

  test('should have features section', async ({ page }) => {
    // Verify features section exists
    const featuresSection = page.locator('section#features');
    await expect(featuresSection).toBeVisible();

    // Verify there are feature cards (should have 3)
    const featureCards = page.locator('section#features .grid > div');
    await expect(featureCards).toHaveCount(3);
  });

  test('should have footer', async ({ page }) => {
    // Verify footer exists
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();

    // Verify footer has links
    const footerLinks = page.locator('footer a');
    await expect(footerLinks.first()).toBeVisible();
  });

  test('should navigate to pets page when clicking CTA', async ({ page }) => {
    // Click the main CTA button
    const ctaButton = page.locator('a[href="/pets"]').first();
    await ctaButton.click();

    // Verify navigation to /pets
    await expect(page).toHaveURL(/\/pets/);
  });
});
