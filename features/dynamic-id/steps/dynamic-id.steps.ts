import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

let initialButtonId: string | null = null;

Given('the user is on the dynamic control page', async ({ page }) => {
  // Arrange: ubicar al usuario en el módulo Dynamic ID y guardar el identificador inicial.
  await page.goto('/dynamicid');

  const dynamicButton = page.getByRole('button', {
    name: 'Button with Dynamic ID',
  });

  await expect(dynamicButton).toBeVisible();

  initialButtonId = await dynamicButton.getAttribute('id');

  expect(initialButtonId).toBeTruthy();
});

When('the page is loaded again', async ({ page }) => {
  // Act: recargar la página para generar un nuevo identificador.
  await page.reload();
});

Then('the user can still recognize the same control', async ({ page }) => {
  // Assert: verificar que el botón sigue siendo reconocible por su texto visible
  // y que su identificador cambió después de recargar.
  const dynamicButton = page.getByRole('button', {
    name: 'Button with Dynamic ID',
  });

  await expect(dynamicButton).toBeVisible();
  await expect(dynamicButton).toHaveText('Button with Dynamic ID');

  const reloadedButtonId = await dynamicButton.getAttribute('id');

  expect(reloadedButtonId).toBeTruthy();
  expect(reloadedButtonId).not.toBe(initialButtonId);
});