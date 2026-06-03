import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('the user is on the data loading page', async ({ page }) => {
  // Arrange: ubicar al usuario en el módulo Ajax Data.
  await page.goto('/ajax');
  await expect(page.locator('#ajaxButton')).toBeVisible();
});

When('the user requests the data', async ({ page }) => {
  // Act: solicitar la carga de datos.
  await page.locator('#ajaxButton').click();
});

Then('the page displays the loaded data message', async ({ page }) => {
  // Assert: verificar el resultado observable de la carga.
  await expect(page.locator('#content .bg-success')).toHaveText(
    'Data loaded with AJAX get request.',
    { timeout: 25_000 }
  );
});