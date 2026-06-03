import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('the user is on the button interaction page', async ({ page }) => {
  // Arrange: ubicar al usuario en el módulo Click.
  await page.goto('/click');

  const actionButton = page.locator('#badButton');

  await expect(actionButton).toBeVisible();
  await expect(actionButton).toHaveClass(/btn-primary/);
});

When('the user interacts with the action button', async ({ page }) => {
  // Act: ejecutar la interacción principal del usuario.
  await page.locator('#badButton').click();
});

Then('the button shows that the interaction was received', async ({ page }) => {
  // Assert: verificar que el botón refleja visualmente la interacción.
  await expect(page.locator('#badButton')).toHaveClass(/btn-success/);
});