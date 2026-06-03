import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given } = createBdd();

Given('the UI Testing Playground application is accessible', async ({ page }) => {
  // Arrange: verificar que la aplicación base responde.
  await page.goto('/');
  await expect(page).toHaveTitle(/UI Test Automation Playground/);
});