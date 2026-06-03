import { test, expect } from '@playwright/test';

test.describe('RF-05 - Módulo Visibility', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange común: abrir la página y activar el botón Hide
    await page.goto('/visibility');

    const botonOcultar = page.locator('#hideButton');

    // Act común: aplicar la acción que modifica la visibilidad de los botones
    await botonOcultar.click();
  });

  test('TC-014 - El botón Removed desaparece del DOM', async ({ page }) => {
    // Arrange: localizar el botón que debería ser eliminado
    const botonEliminado = page.locator('#removedButton');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar que el elemento ya no existe en el DOM
    await expect(botonEliminado).toHaveCount(0);
  });

  test('TC-015 - El botón Zero Width queda con ancho cero', async ({ page }) => {
    // Arrange: localizar el botón que debe conservarse con ancho cero
    const botonAnchoCero = page.locator('#zeroWidthButton');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar que recibe la clase esperada y que su ancho es cero
    await expect(botonAnchoCero).toHaveClass(/zerowidth/);

    const cajaDelBoton = await botonAnchoCero.boundingBox();

    expect(cajaDelBoton).not.toBeNull();
    expect(cajaDelBoton!.width).toBe(0);
  });

  test('TC-016 - El botón Overlapped queda cubierto por una capa', async ({ page }) => {
    // Arrange: localizar el botón cubierto y la capa que lo superpone
    const botonCubierto = page.locator('#overlappedButton');
    const capaSuperpuesta = page.locator('#hidingLayer');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar que ambos elementos existen y son visibles
    await expect(botonCubierto).toBeVisible();
    await expect(capaSuperpuesta).toBeVisible();

    const cajaBoton = await botonCubierto.boundingBox();
    const cajaCapa = await capaSuperpuesta.boundingBox();

    expect(cajaBoton).not.toBeNull();
    expect(cajaCapa).not.toBeNull();

    // Assert: verificar que la capa tiene dimensiones suficientes para cubrir el botón
    expect(cajaCapa!.width).toBeGreaterThanOrEqual(cajaBoton!.width);
    expect(cajaCapa!.height).toBeGreaterThanOrEqual(cajaBoton!.height);
  });

  test('TC-017 - El botón Opacity 0 queda transparente', async ({ page }) => {
    // Arrange: localizar el botón que debe quedar transparente
    const botonTransparente = page.locator('#transparentButton');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar que la opacidad del elemento es 0
    await expect(botonTransparente).toHaveCSS('opacity', '0');
  });

  test('TC-018 - El botón Visibility Hidden queda oculto por CSS', async ({ page }) => {
    // Arrange: localizar el botón que debe quedar oculto con visibility:hidden
    const botonInvisible = page.locator('#invisibleButton');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar la regla CSS aplicada y su estado de visibilidad
    await expect(botonInvisible).toHaveCSS('visibility', 'hidden');
    await expect(botonInvisible).toBeHidden();
  });

  test('TC-019 - El botón Display None queda no renderizado', async ({ page }) => {
    // Arrange: localizar el botón que debe quedar con display:none
    const botonNoMostrado = page.locator('#notdisplayedButton');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar que el elemento no se renderiza visualmente
    await expect(botonNoMostrado).toHaveCSS('display', 'none');
    await expect(botonNoMostrado).toBeHidden();
  });

  test('TC-020 - El botón Offscreen queda fuera del área visible', async ({ page }) => {
    // Arrange: localizar el botón que debe ser desplazado fuera de pantalla
    const botonFueraDePantalla = page.locator('#offscreenButton');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar que recibe la clase esperada
    await expect(botonFueraDePantalla).toHaveClass(/offscreen/);

    const cajaDelBoton = await botonFueraDePantalla.boundingBox();

    expect(cajaDelBoton).not.toBeNull();

    // Assert: verificar que sus coordenadas lo ubican fuera del área visible principal
    expect(cajaDelBoton!.x).toBeLessThan(0);
    expect(cajaDelBoton!.y).toBeLessThan(0);
  });

  test('TC-021 - El botón Hide permanece visible después de ocultar los demás botones', async ({ page }) => {
    // Arrange: localizar el botón principal que ejecuta la acción Hide
    const botonOcultar = page.locator('#hideButton');

    // Act: la acción Hide ya fue ejecutada en beforeEach

    // Assert: verificar que el botón Hide permanece visible
    await expect(botonOcultar).toBeVisible();
  });
});