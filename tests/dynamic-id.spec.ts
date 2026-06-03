import { test, expect } from '@playwright/test';

test.describe('RF-02 - Módulo Dynamic ID', () => {
  test('TC-003 - El botón con ID dinámico se localiza por texto visible', async ({ page }) => {
    // Arrange: abrir la página y localizar el botón sin depender de su ID
    await page.goto('/dynamicid');

    const botonConIdDinamico = page.getByRole('button', {
      name: 'Button with Dynamic ID',
    });

    // Act: interactuar con el botón localizado por su rol y texto visible
    await botonConIdDinamico.click();

    // Assert: verificar que el botón estaba disponible para interacción
    await expect(botonConIdDinamico).toBeVisible();
  });

  test('TC-004 - El ID del botón cambia entre cargas de la página', async ({ page }) => {
    // Arrange: abrir la página y capturar el primer ID generado
    await page.goto('/dynamicid');

    const botonInicial = page.getByRole('button', {
      name: 'Button with Dynamic ID',
    });

    const primerId = await botonInicial.getAttribute('id');

    // Act: recargar la página para forzar la generación de un nuevo ID
    await page.reload();

    const botonRecargado = page.getByRole('button', {
      name: 'Button with Dynamic ID',
    });

    const segundoId = await botonRecargado.getAttribute('id');

    // Assert: verificar que ambos IDs existen y que no son iguales
    expect(primerId).toBeTruthy();
    expect(segundoId).toBeTruthy();
    expect(primerId).not.toBe(segundoId);
  });

  test('TC-005 - El botón conserva su texto visible aunque cambie el ID', async ({ page }) => {
    // Arrange: abrir la página y localizar el botón por texto visible
    await page.goto('/dynamicid');

    const botonConIdDinamico = page.getByRole('button', {
      name: 'Button with Dynamic ID',
    });

    await expect(botonConIdDinamico).toHaveText('Button with Dynamic ID');

    // Act: recargar la página para cambiar el ID dinámico
    await page.reload();

    const botonDespuesDeRecargar = page.getByRole('button', {
      name: 'Button with Dynamic ID',
    });

    // Assert: verificar que el botón sigue siendo localizable por su texto visible
    await expect(botonDespuesDeRecargar).toBeVisible();
    await expect(botonDespuesDeRecargar).toHaveText('Button with Dynamic ID');
  });
});