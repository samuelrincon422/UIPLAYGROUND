import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('the user is on the button name update page', async ({ page }) => {
  // Arrange: ubicar al usuario en el módulo Text Input.
  await page.goto('/textinput');

  await expect(page.locator('#newButtonName')).toBeVisible();
  await expect(page.locator('#updatingButton')).toBeVisible();
});

When('the user provides a valid button name', async ({ page }) => {
  // Act: ingresar un texto válido y aplicar el cambio.
  await page.locator('#newButtonName').fill('Guardar');
  await page.locator('#updatingButton').click();
});

Then('the button displays the provided name', async ({ page }) => {
  // Assert: verificar que el botón refleja el texto ingresado.
  await expect(page.locator('#updatingButton')).toHaveText('Guardar');
});

When('the user provides no button name', async ({ page }) => {
  // Act: dejar el campo vacío e intentar aplicar el cambio.
  await page.locator('#newButtonName').fill('');
  await page.locator('#updatingButton').click();
});

Then('the button keeps its original name', async ({ page }) => {
  // Assert: verificar que el botón conserva su texto inicial.
  await expect(page.locator('#updatingButton')).toHaveText(
    "Button That Should Change it's Name Based on Input Value"
  );
});