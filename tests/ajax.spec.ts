import { test, expect } from '@playwright/test';

test.describe('RF-03 - Módulo Ajax Data', () => {
  test('TC-006 - Al hacer clic se muestra el spinner durante la carga AJAX', async ({ page }) => {
    // Arrange: abrir la página y localizar botón y spinner
    await page.goto('/ajax');

    const botonAjax = page.locator('#ajaxButton');
    const indicadorCarga = page.locator('#spinner');

    await expect(indicadorCarga).toBeHidden();

    // Act: hacer clic para iniciar la petición AJAX
    await botonAjax.click();

    // Assert: verificar que el indicador de carga aparece durante el procesamiento
    await expect(indicadorCarga).toBeVisible();
  });

  test('TC-007 - Después de la carga AJAX aparece el texto esperado', async ({ page }) => {
    // Arrange: abrir la página y localizar el botón que dispara la petición AJAX
    await page.goto('/ajax');

    const botonAjax = page.locator('#ajaxButton');
    const textoCargado = page.locator('#content .bg-success');

    // Act: iniciar la carga AJAX
    await botonAjax.click();

    // Assert: esperar el resultado observable generado por la petición
    await expect(textoCargado).toHaveText('Data loaded with AJAX get request.', {
      timeout: 20_000,
    });
  });

  test('TC-008 - El spinner desaparece después de cargarse el dato AJAX', async ({ page }) => {
    // Arrange: abrir la página y localizar los elementos relevantes
    await page.goto('/ajax');

    const botonAjax = page.locator('#ajaxButton');
    const indicadorCarga = page.locator('#spinner');
    const textoCargado = page.locator('#content .bg-success');

    // Act: iniciar la petición AJAX
    await botonAjax.click();

    // Assert: verificar primero que el dato se cargó correctamente
    await expect(textoCargado).toHaveText('Data loaded with AJAX get request.', {
      timeout: 20_000,
    });

    // Assert: verificar que el indicador de carga desapareció al finalizar
    await expect(indicadorCarga).toBeHidden();
  });

  test('TC-009 - Antes de activar AJAX no hay dato cargado en el contenedor', async ({ page }) => {
    // Arrange: abrir la página antes de realizar cualquier acción
    await page.goto('/ajax');

    const textoCargado = page.locator('#content .bg-success');

    // Act: no se ejecuta ninguna acción porque se valida el estado inicial

    // Assert: verificar que todavía no existe contenido cargado por AJAX
    await expect(textoCargado).toHaveCount(0);
  });
});