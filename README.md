# UI Testing Playground — BDD

Tests E2E automatizados sobre [UI Testing Playground](http://www.uitestingplayground.com/) usando **Playwright**, **TypeScript**, **pnpm** y **playwright-bdd** (Gherkin / BDD).

---

## Requisitos

- Node.js >= 18
- pnpm >= 9
- Chromium (instalado con `pnpm exec playwright install chromium`)

---

## Estructura del proyecto

```
ui-testing-playground-bdd/
├── features/                    # Suite BDD — escenarios Gherkin
│   └── <modulo>/
│       ├── <modulo>.feature     # Escenarios en lenguaje natural
│       └── steps/
│           └── <modulo>.steps.ts
├── tests/                       # Suite E2E — casos técnicos tradicionales
│   └── <modulo>.spec.ts
├── .features-gen/               # Generado automáticamente por bddgen — NO editar
├── playwright.config.ts
└── package.json
```

---

## Dos suites de pruebas

El proyecto tiene dos suites que conviven bajo la misma configuración de Playwright:

| Suite | Proyecto Playwright | Directorio | Estilo |
|-------|-------------------|-----------|--------|
| **BDD** | `bdd` | `.features-gen/` | Gherkin / lenguaje natural |
| **E2E tradicional** | `e2e` | `tests/` | Playwright `.spec.ts` |

---

## Comandos

| Comando | Descripción |
|---------|-------------|
| `pnpm test:bdd` | Suite BDD en headless |
| `pnpm test:bdd:headed` | Suite BDD con navegador visible |
| `pnpm test:bdd:ui` | Suite BDD en modo UI interactivo |
| `pnpm test:e2e` | Suite E2E tradicional en headless |
| `pnpm test:e2e:headed` | Suite E2E tradicional con navegador visible |
| `pnpm test:e2e:ui` | Suite E2E tradicional en modo UI interactivo |
| `pnpm exec playwright show-report` | Abre el reporte HTML del último run |

---

## Flujo de desarrollo BDD

El ciclo BDD tiene cuatro pasos:

### 1. Escribir el escenario (`.feature`)

Crea o edita un archivo en `features/<modulo>/`. Describe **qué** debe hacer la app en lenguaje natural:

```gherkin
Feature: Botón con ID dinámico

  Scenario: Hacer clic en el botón con ID dinámico
    Given que navego a la página de Dynamic ID
    When hago clic en el botón
    Then el botón debe haber sido presionado
```

### 2. Implementar los pasos (`features/<modulo>/steps/*.steps.ts`)

Por cada frase `Given / When / Then`, escribe la función de Playwright correspondiente:

```typescript
import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { Given, When, Then } = createBdd();

Given("que navego a la página de Dynamic ID", async ({ page }) => {
  await page.goto("/dynamicid");
});
```

> `page.goto('/ruta')` usa la `baseURL` configurada: `http://www.uitestingplayground.com`.

### 3. Generar los specs (`bddgen`)

playwright-bdd convierte los `.feature` en archivos `.spec.js` que Playwright puede ejecutar:

```bash
pnpm exec bddgen
```

Este paso ocurre automáticamente al usar cualquiera de los scripts `test`, `test:bdd`, `test:headed` o `test:ui`.

### 4. Ejecutar los tests

```bash
pnpm test:bdd
```

---

## Flujo de desarrollo E2E tradicional

Los archivos en `tests/` son specs estándar de Playwright. No requieren `bddgen`.

```bash
pnpm test:e2e
```

Para añadir un nuevo caso: crea o edita el `.spec.ts` correspondiente en `tests/` y ejecuta directamente.

---

## Ciclo de trabajo diario (BDD)

```
1. Escribir / modificar el .feature
2. Escribir / completar los steps en .steps.ts
3. pnpm test:bdd  →  ver resultado
4. Si falla: corregir steps o lógica
5. Repetir hasta verde ✓
```

---

## Añadir una nueva feature BDD

1. Crea `features/<nombre>/<nombre>.feature` con los escenarios.
2. Crea `features/<nombre>/steps/<nombre>.steps.ts` con las implementaciones.
3. Ejecuta `pnpm test:bdd` — bddgen detecta el nuevo `.feature` automáticamente.
