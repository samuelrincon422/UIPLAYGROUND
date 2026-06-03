import { test, expect } from '@playwright/test';

test.describe('RF-04 - Módulo Text Input', () => {
  test('TC-010 - El botón cambia su texto usando una entrada válida', async ({ page }) => {
    // Arrange: abrir la página y localizar el campo de texto y el botón
    await page.goto('/textinput');

    const campoNuevoNombre = page.locator('#newButtonName');
    const botonActualizable = page.locator('#updatingButton');

    // Act: ingresar un texto válido y hacer clic en el botón
    await campoNuevoNombre.fill('Guardar');
    await botonActualizable.click();

    // Assert: verificar que el botón adopta exactamente el texto ingresado
    await expect(botonActualizable).toHaveText('Guardar');
  });

  test('TC-011 - El botón cambia su texto usando un valor mínimo de un carácter', async ({ page }) => {
    // Arrange: abrir la página y localizar los elementos bajo prueba
    await page.goto('/textinput');

    const campoNuevoNombre = page.locator('#newButtonName');
    const botonActualizable = page.locator('#updatingButton');

    // Act: ingresar un único carácter como valor límite mínimo válido
    await campoNuevoNombre.fill('A');
    await botonActualizable.click();

    // Assert: verificar que el botón cambia al texto mínimo ingresado
    await expect(botonActualizable).toHaveText('A');
  });

  test('TC-012 - El botón no cambia si el campo queda vacío', async ({ page }) => {
    // Arrange: abrir la página y guardar el texto inicial del botón
    await page.goto('/textinput');

    const campoNuevoNombre = page.locator('#newButtonName');
    const botonActualizable = page.locator('#updatingButton');

    const textoInicialDelBoton = await botonActualizable.innerText();

    // Act: dejar el campo vacío y hacer clic en el botón
    await campoNuevoNombre.fill('');
    await botonActualizable.click();

    // Assert: verificar que el botón conserva su texto original
    await expect(botonActualizable).toHaveText(textoInicialDelBoton);
  });

  test('TC-013 - El botón conserva exactamente el texto ingresado con espacios internos', async ({ page }) => {
    // Arrange: abrir la página y localizar campo de texto y botón
    await page.goto('/textinput');

    const campoNuevoNombre = page.locator('#newButtonName');
    const botonActualizable = page.locator('#updatingButton');

    const textoEsperado = 'Mi Botón Principal';

    // Act: ingresar un texto válido con espacios internos
    await campoNuevoNombre.fill(textoEsperado);
    await botonActualizable.click();

    // Assert: verificar que el texto del botón coincide exactamente con la entrada
    await expect(botonActualizable).toHaveText(textoEsperado);
  });
});