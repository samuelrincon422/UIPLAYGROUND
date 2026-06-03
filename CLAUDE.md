# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
pnpm test:bdd                          # suite BDD headless
pnpm test:bdd:headed                   # suite BDD con navegador visible
pnpm test:bdd:ui                       # suite BDD en modo UI interactivo
pnpm test:e2e                          # suite E2E tradicional headless (sin bddgen)
pnpm test:e2e:headed                   # suite E2E tradicional con navegador visible
pnpm test:e2e:ui                       # suite E2E tradicional en modo UI interactivo

# Ejecutar un solo escenario por nombre
pnpm exec bddgen && pnpm exec playwright test --grep "nombre del escenario"

# Ejecutar todos los tests de un módulo específico
pnpm exec bddgen && pnpm exec playwright test --grep "nombre del feature"

# Ver reporte HTML del último run
pnpm exec playwright show-report
```

El proyecto tiene **dos proyectos Playwright**:
- `bdd` — ejecuta los specs generados en `.features-gen/` desde los archivos `.feature`
- `e2e` — ejecuta los specs tradicionales en `tests/*.spec.ts`

## Pipeline BDD

Los tests no se ejecutan directamente desde los `.feature`. El flujo tiene dos pasos obligatorios:

1. `bddgen` lee `features/**/*.feature` + `features/steps/**/*.ts` y genera `*.spec.js` en `.features-gen/` — **no editar esa carpeta**.
2. `playwright test` ejecuta los specs generados contra `http://www.uitestingplayground.com`.

Los scripts `test`, `test:headed` y `test:ui` ya encadenan ambos pasos.

## Patrón de step definitions (playwright-bdd v8)

En playwright-bdd v8, `Given`/`When`/`Then` **no se importan directamente** — se obtienen de `createBdd()`:

```typescript
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();
```

Importar `Given` directamente desde `playwright-bdd` causará un error en runtime.

## Módulos en alcance

El plan de pruebas (`PROJECT.md`) cubre exactamente estos cinco módulos de UITestingPlayground:

| Módulo | Ruta en el sitio |
|--------|-----------------|
| Click | `/click` |
| Dynamic ID | `/dynamicid` |
| Ajax Data | `/ajax` |
| Visibility | `/visibility` |
| Text Input | `/textinput` |

## Organización de features

Cada módulo debe tener su propio subdirectorio con el feature y sus steps:

```
features/
└── <modulo>/
    ├── <modulo>.feature
    └── steps/
        └── <modulo>.steps.ts
```
