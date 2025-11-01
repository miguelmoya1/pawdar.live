import {expect, test} from '@playwright/test';

test.describe('Login', () => {
  test.beforeEach(async ({page}) => {
    await page.goto('/pets');
    await page.waitForLoadState('networkidle');
  })

});
