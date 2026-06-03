import { test, expect } from '@playwright/test';

test.describe('RF-01 - Módulo Click', () => {
  test('TC-001 - El botón cambia a verde después de un clic físico del usuario', async ({ page }) => {
    // Arrange: preparar la página y localizar el botón bajo prueba
    await page.goto('/click');

    const botonPrincipal = page.locator('#badButton');

    await expect(botonPrincipal).toBeVisible();
    await expect(botonPrincipal).toHaveClass(/btn-primary/);

    // Act: ejecutar la acción real del usuario
    await botonPrincipal.click();

    // Assert: verificar que el botón cambió al estado esperado
    await expect(botonPrincipal).toHaveClass(/btn-success/);
  });

  test('TC-002 - El botón no debe cambiar de color usando un clic artificial por DOM', async ({ page }) => {
    // Arrange: preparar la página y confirmar el estado inicial del botón
    await page.goto('/click');

    const botonPrincipal = page.locator('#badButton');

    await expect(botonPrincipal).toBeVisible();
    await expect(botonPrincipal).toHaveClass(/btn-primary/);

    // Act: ejecutar un clic artificial directamente desde el DOM
    await botonPrincipal.evaluate((elemento: HTMLElement) => {
      elemento.click();
    });

    // Assert: verificar que el clic artificial no produjo el cambio visual esperado
    await expect(botonPrincipal).toHaveClass(/btn-primary/);
    await expect(botonPrincipal).not.toHaveClass(/btn-success/);
  });
});