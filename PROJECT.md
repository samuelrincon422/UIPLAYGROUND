# Ejercicio Practica de Calidad y Testing

## SUT Seleccionado

Se eligió UITestingPlayground por su enfoque práctico y orientado específicamente al aprendizaje de automatización de pruebas de interfaz. Esta plataforma está diseñada para simular problemas reales que suelen presentarse en aplicaciones web, como identificadores dinámicos, cargas asíncronas, tiempos de espera, elementos ocultos y dificultades en la interacción con componentes.
Además, permite trabajar directamente sobre el frontend, que es el área donde el equipo posee mayor experiencia, lo que facilita el uso de herramientas para testing y mejora el proceso de desarrollo de pruebas. Otro elemento importante es que la página organiza los casos de prueba de manera clara, ofreciendo ejemplos

## Plan de pruebas

En alcance del presente Plan se encuentran los siguientes módulos de UI Testing Playground: Click, Dynamic ID, Ajax Data, Visibility y Text Input. El módulo Click se incluye porque constituye el caso de prueba más fundamental de interacción con la UI y permite verificar el comportamiento del automatizador ante elementos reactivos. El módulo Dynamic ID se incluye porque simula un escenario real y frecuente en aplicaciones modernas donde los identificadores de los elementos cambian en cada render, lo que obliga al equipo a aplicar estrategias de localización robustas con Playwright. El módulo Ajax Data se incluye porque permite practicar la gestión de esperas asíncronas, uno de los puntos más críticos en la automatización de pruebas de UI. El módulo Visibility se incluye porque cubre la detección de elementos ocultos o condicionales, un patrón habitual en formularios y componentes dinámicos. El módulo Text Input se incluye porque permite validar la interacción con campos de entrada y la verificación de estados resultantes después de una acción del usuario.
Quedan fuera del alcance del presente Plan los siguientes aspectos: la integración con APIs externas o back-end, dado que UITestingPlayground es un SUT exclusivamente orientado a la capa de presentación y no expone endpoints REST documentados; las pruebas de rendimiento o carga, ya que el SUT no dispone de entornos controlados ni datos de volumen que permitan mediciones representativas; los módulos de Scrollbars, Shadow DOM y Mouse Over, porque su nivel de dificultad técnica supera la curva de aprendizaje esperada para esta etapa del proyecto; y las pruebas de accesibilidad, dado que el equipo no cuenta con herramientas ni formación específica en este tipo de evaluación dentro del marco del curso.

## Objetivos

1. Confirmar que los componentes de interacción directa de UI Testing Playground responden correctamente a acciones básicas del usuario, como hacer clic sobre un botón o modificar el texto visible de un elemento de la interfaz.
2. Verificar que la página mantiene un comportamiento funcional estable aun cuando los elementos presenten identificadores dinámicos, de manera que el usuario pueda interactuar con ellos sin depender de atributos internos fijos.
3. Comprobar que los módulos con carga asíncrona muestran la información esperada después del procesamiento correspondiente, sin presentar resultados incompletos, mensajes ausentes o estados visuales inconsistentes.
4. Validar que los diferentes mecanismos de visibilidad del SUT representan correctamente los estados esperados de los elementos en pantalla, incluyendo elementos eliminados, ocultos, transparentes, desplazados fuera del área visible o no renderizados.
5. Evaluar que los módulos seleccionados del SUT ofrecen respuestas observables, consistentes y verificables ante entradas válidas, entradas vacías y cambios de estado generados por la interacción del usuario.

## Requisitos Funcionales

A partir de la exploración directa de UITestingPlayground y el alcance declarado, se identificaron los siguientes requisitos funcionales del sistema bajo prueba. Estos requisitos se derivan del comportamiento observable de los componentes incluidos en el alcance y servirán como base para el diseño del catálogo de casos de prueba.

1. **Click físico efectivo**: El sistema debe cambiar el botón del módulo Click a estado visual exitoso únicamente cuando recibe una interacción de click físico o equivalente con coordenadas de pantalla válidas.
2. **Identificador dinámico robusto**: El sistema debe renderizar el botón del módulo Dynamic ID con un identificador variable entre cargas, de modo que las pruebas no dependan del atributo id.
3. **Carga AJAX con espera visible**: El sistema debe iniciar una petición AJAX al presionar el botón, mostrar un indicador de carga y presentar el texto de respuesta cuando el servidor responde.
4. **Actualización de texto por entrada válida**: El sistema debe actualizar el texto del botón en Text Input cuando el usuario ingresa un valor válido y ejecuta la acción de actualización.
5. **Validación diferenciada de visibilidad**: El sistema debe aplicar y permitir verificar distintos mecanismos de ocultamiento o no visibilidad en el módulo Visibility: eliminación del DOM, ancho cero, superposición, opacidad cero, visibility hidden, display none y desplazamiento fuera de pantalla.
6. **Click físico efectivo**: El sistema debe cambiar el botón del módulo Click a estado visual exitoso únicamente cuando recibe una interacción de click físico o equivalente con coordenadas de pantalla válidas.

## Catalogo de pruebas

### Distribución del Catálogo

| Técnica                     | Casos | IDs                                    | Aplicada a                                                  |
| --------------------------- | ----- | -------------------------------------- | ----------------------------------------------------------- |
| Particiones de equivalencia | 8     | TC-001 al TC-006, TC-012               | Tipos de interacción (click), selectores, entradas de texto |
| Valores límite              | 4     | TC-009, TC-010, TC-011, TC-013, TC-014 | Tiempos de espera AJAX, longitud de texto en input          |
| Transición de estados       | 3     | TC-003, TC-007, TC-008                 | Estado visual del botón Click, ciclo de carga AJAX          |
| Tabla de decisión           | 7     | TC-015 al TC-021                       | Mecanismos de ocultamiento en /visibility                   |

---

### Casos de Prueba

--

#### TC-001 — Click físico cambia el botón a estado exitoso

| Campo                  | Detalle                                                                                                                                                               |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-001                                                                                                                                                                |
| **Técnica**            | Particiones de equivalencia — representante válido de interacción                                                                                                     |
| **Precondición**       | Navegador abierto en `/click`. El botón conserva su clase inicial `btn-primary`.                                                                                      |
| **Datos de entrada**   | Tipo de interacción: click físico del usuario o click de Playwright que emule coordenadas reales.                                                                     |
| **Pasos**              | 1. Navegar a `/click`. 2. Ubicar el botón "Button That Ignores DOM Click Event". 3. Ejecutar un click real sobre el botón. 4. Observar la clase y el color del botón. |
| **Resultado esperado** | El botón cambia de clase visual `btn-primary` a `btn-success` y se muestra en color verde.                                                                            |
| **Postcondición**      | El botón permanece en estado exitoso hasta recargar la página.                                                                                                        |
| **Trazabilidad**       | RF-01                                                                                                                                                                 |

---

#### TC-002 — Click programático DOM es ignorado por el botón

| Campo                  | Detalle                                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-002                                                                                                                                             |
| **Técnica**            | Particiones de equivalencia — representante inválido de interacción                                                                                |
| **Precondición**       | Navegador abierto en `/click`. El botón conserva su clase inicial `btn-primary`.                                                                   |
| **Datos de entrada**   | Tipo de interacción: evento DOM click programático sin coordenadas reales (`element.click()`).                                                     |
| **Pasos**              | 1. Navegar a `/click`. 2. Ubicar el botón por su id `badButton`. 3. Ejecutar un click programático DOM. 4. Observar la clase y el color del botón. |
| **Resultado esperado** | El botón no cambia a `btn-success` y conserva el estado visual `btn-primary`.                                                                      |
| **Postcondición**      | El botón permanece en estado inicial.                                                                                                              |
| **Trazabilidad**       | RF-01                                                                                                                                              |

---

#### TC-003 — Transición del botón Click de inicial a exitoso

| Campo                  | Detalle                                                                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-003                                                                                                                             |
| **Técnica**            | Transición de estados                                                                                                              |
| **Precondición**       | Navegador abierto en `/click`. Estado inicial: botón azul con clase `btn-primary`.                                                 |
| **Datos de entrada**   | Evento: click físico válido.                                                                                                       |
| **Pasos**              | 1. Verificar estado inicial `btn-primary`. 2. Ejecutar click físico sobre el botón. 3. Verificar el nuevo estado visual del botón. |
| **Resultado esperado** | El estado cambia de `Inicial/btn-primary` a `Exitoso/btn-success`.                                                                 |
| **Postcondición**      | Estado Exitoso activo.                                                                                                             |
| **Trazabilidad**       | RF-01                                                                                                                              |

---

#### TC-004 — Dynamic ID genera identificador diferente al recargar

| Campo                  | Detalle                                                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-004                                                                                                                                                                     |
| **Técnica**            | Particiones de equivalencia — atributo volátil                                                                                                                             |
| **Precondición**       | Navegador disponible. No se requiere sesión.                                                                                                                               |
| **Datos de entrada**   | Página: `/dynamicid`. Acción: recargar o abrir dos veces la página.                                                                                                        |
| **Pasos**              | 1. Abrir `/dynamicid`. 2. Leer el atributo `id` del botón "Button with Dynamic ID". 3. Recargar la página. 4. Leer nuevamente el atributo `id`. 5. Comparar ambos valores. |
| **Resultado esperado** | Los valores de `id` no deben asumirse estables entre cargas. El segundo `id` puede ser diferente al primero porque el servidor lo genera dinámicamente.                    |
| **Postcondición**      | Página cargada con un `id` generado para esa carga.                                                                                                                        |
| **Trazabilidad**       | RF-02                                                                                                                                                                      |

---

#### TC-005 — Botón Dynamic ID puede localizarse sin usar el atributo id

| Campo                  | Detalle                                                                                                                                      |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-005                                                                                                                                       |
| **Técnica**            | Particiones de equivalencia — selector robusto válido                                                                                        |
| **Precondición**       | Navegador abierto en `/dynamicid`.                                                                                                           |
| **Datos de entrada**   | Selector robusto: texto visible "Button with Dynamic ID" o rol `button` con nombre accesible.                                                |
| **Pasos**              | 1. Abrir `/dynamicid`. 2. Localizar el botón por texto visible o rol, no por `id`. 3. Hacer click sobre el botón.                            |
| **Resultado esperado** | El botón es localizado correctamente aunque su `id` sea dinámico. La acción de click se ejecuta sin depender de un valor de `id` específico. |
| **Postcondición**      | Sin cambios funcionales persistentes.                                                                                                        |
| **Trazabilidad**       | RF-02                                                                                                                                        |

---

#### TC-006 — Selector basado en id capturado previamente no es confiable

| Campo                  | Detalle                                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-006                                                                                                                                   |
| **Técnica**            | Particiones de equivalencia — selector frágil inválido                                                                                   |
| **Precondición**       | Se conoce un `id` capturado en una carga anterior de `/dynamicid`.                                                                       |
| **Datos de entrada**   | Selector: `id` capturado previamente. Acción: usarlo después de recargar.                                                                |
| **Pasos**              | 1. Abrir `/dynamicid` y guardar el `id` del botón. 2. Recargar la página. 3. Intentar localizar el botón usando el `id` guardado.        |
| **Resultado esperado** | El selector basado en el `id` anterior no debe considerarse confiable; si el `id` cambió, el elemento no se localizará con ese selector. |
| **Postcondición**      | Se confirma la necesidad de un selector robusto.                                                                                         |
| **Trazabilidad**       | RF-02                                                                                                                                    |

---

#### TC-007 — Ajax muestra spinner al iniciar la carga

| Campo                  | Detalle                                                                                                                     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-007                                                                                                                      |
| **Técnica**            | Transición de estados                                                                                                       |
| **Precondición**       | Navegador abierto en `/ajax`. El contenedor `content` está vacío y el spinner está oculto.                                  |
| **Datos de entrada**   | Acción: click en "Button Triggering AJAX Request".                                                                          |
| **Pasos**              | 1. Abrir `/ajax`. 2. Verificar que no hay texto cargado. 3. Hacer click en el botón AJAX. 4. Observar el indicador spinner. |
| **Resultado esperado** | El spinner se vuelve visible después del click, indicando transición de estado `Sin carga` → `Cargando`.                    |
| **Postcondición**      | La página queda esperando la respuesta AJAX.                                                                                |
| **Trazabilidad**       | RF-03                                                                                                                       |

---

#### TC-008 — Ajax muestra el texto cargado después de la respuesta

| Campo                  | Detalle                                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-008                                                                                                                                                                       |
| **Técnica**            | Transición de estados                                                                                                                                                        |
| **Precondición**       | Navegador abierto en `/ajax`. Se acaba de disparar la petición AJAX.                                                                                                         |
| **Datos de entrada**   | Respuesta esperada: `Data loaded with AJAX get request.`                                                                                                                     |
| **Pasos**              | 1. Hacer click en el botón AJAX. 2. Esperar hasta que aparezca un párrafo dentro del contenedor `content`. 3. Leer el texto del párrafo. 4. Verificar el estado del spinner. |
| **Resultado esperado** | Aparece el texto `Data loaded with AJAX get request.` y el spinner queda oculto.                                                                                             |
| **Postcondición**      | Estado Cargado con resultado visible.                                                                                                                                        |
| **Trazabilidad**       | RF-03                                                                                                                                                                        |

---

#### TC-009 — Ajax no debe mostrar resultado antes del límite inferior de espera

| Campo                  | Detalle                                                                                                                                              |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-009                                                                                                                                               |
| **Técnica**            | Valores límite — tiempo n-1                                                                                                                          |
| **Precondición**       | Navegador abierto en `/ajax`. No hay datos cargados.                                                                                                 |
| **Datos de entrada**   | Tiempo de observación: 14 segundos después del click.                                                                                                |
| **Pasos**              | 1. Abrir `/ajax`. 2. Hacer click en el botón AJAX. 3. Esperar 14 segundos. 4. Verificar el contenido mostrado.                                       |
| **Resultado esperado** | Antes del tiempo esperado de respuesta, no debe estar visible el texto `Data loaded with AJAX get request.`; el sistema continúa en estado de carga. |
| **Postcondición**      | La petición puede seguir pendiente.                                                                                                                  |
| **Trazabilidad**       | RF-03                                                                                                                                                |

---

#### TC-010 — Ajax muestra resultado al cumplirse el tiempo objetivo

| Campo                  | Detalle                                                                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-010                                                                                                                                    |
| **Técnica**            | Valores límite — tiempo n                                                                                                                 |
| **Precondición**       | Navegador abierto en `/ajax`. No hay datos cargados.                                                                                      |
| **Datos de entrada**   | Tiempo de observación: aproximadamente 15 segundos después del click.                                                                     |
| **Pasos**              | 1. Abrir `/ajax`. 2. Hacer click en el botón AJAX. 3. Esperar hasta 15 segundos o hasta que aparezca el texto. 4. Verificar el contenido. |
| **Resultado esperado** | El texto `Data loaded with AJAX get request.` aparece al completarse la respuesta asíncrona.                                              |
| **Postcondición**      | Resultado visible en el contenedor `content`.                                                                                             |
| **Trazabilidad**       | RF-03                                                                                                                                     |

---

#### TC-011 — Ajax conserva resultado visible después del margen superior

| Campo                  | Detalle                                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-011                                                                                                         |
| **Técnica**            | Valores límite — tiempo n+1                                                                                    |
| **Precondición**       | Navegador abierto en `/ajax`. No hay datos cargados.                                                           |
| **Datos de entrada**   | Tiempo de observación: 16 segundos después del click.                                                          |
| **Pasos**              | 1. Abrir `/ajax`. 2. Hacer click en el botón AJAX. 3. Esperar 16 segundos. 4. Verificar el texto y el spinner. |
| **Resultado esperado** | El texto `Data loaded with AJAX get request.` está visible y el spinner no está visible.                       |
| **Postcondición**      | Resultado visible.                                                                                             |
| **Trazabilidad**       | RF-03                                                                                                          |

---

#### TC-012 — Text Input cambia el botón con texto válido

| Campo                  | Detalle                                                                                                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-012                                                                                                                                                                 |
| **Técnica**            | Particiones de equivalencia — entrada válida                                                                                                                           |
| **Precondición**       | Navegador abierto en `/textinput`. Botón con texto inicial "Button That Should Change it's Name Based on Input Value".                                                 |
| **Datos de entrada**   | Texto: `Guardar`                                                                                                                                                       |
| **Pasos**              | 1. Abrir `/textinput`. 2. Escribir `Guardar` en el campo "Set New Button Name" usando entrada de teclado. 3. Hacer click en el botón azul. 4. Leer el texto del botón. |
| **Resultado esperado** | El texto del botón cambia a `Guardar`.                                                                                                                                 |
| **Postcondición**      | Botón con texto `Guardar`.                                                                                                                                             |
| **Trazabilidad**       | RF-04                                                                                                                                                                  |

---

#### TC-013 — Text Input acepta longitud mínima válida

| Campo                  | Detalle                                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-013                                                                                                      |
| **Técnica**            | Valores límite — longitud 1                                                                                 |
| **Precondición**       | Navegador abierto en `/textinput`. Botón en texto inicial.                                                  |
| **Datos de entrada**   | Texto: `A`                                                                                                  |
| **Pasos**              | 1. Abrir `/textinput`. 2. Escribir `A` en el campo. 3. Hacer click en el botón. 4. Leer el texto del botón. |
| **Resultado esperado** | El texto del botón cambia a `A`, validando el borde mínimo de una entrada no vacía.                         |
| **Postcondición**      | Botón con texto `A`.                                                                                        |
| **Trazabilidad**       | RF-04                                                                                                       |

---

#### TC-014 — Text Input no actualiza el botón con entrada vacía

| Campo                  | Detalle                                                                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-014                                                                                                                        |
| **Técnica**            | Valores límite — longitud 0                                                                                                   |
| **Precondición**       | Navegador abierto en `/textinput`. Botón en texto inicial.                                                                    |
| **Datos de entrada**   | Texto: vacío                                                                                                                  |
| **Pasos**              | 1. Abrir `/textinput`. 2. Dejar vacío el campo "Set New Button Name". 3. Hacer click en el botón. 4. Leer el texto del botón. |
| **Resultado esperado** | El botón conserva su texto inicial, porque no existe un valor de entrada válido para asignar.                                 |
| **Postcondición**      | Botón sin cambio de texto.                                                                                                    |
| **Trazabilidad**       | RF-04                                                                                                                         |

---

#### TC-015 — Visibility elimina del DOM el botón Removed

| Campo                  | Detalle                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-015                                                                                                                                      |
| **Técnica**            | Tabla de decisión — mecanismo Removed                                                                                                       |
| **Precondición**       | Navegador abierto en `/visibility`. Todos los botones están en su estado inicial.                                                           |
| **Datos de entrada**   | Acción: click en Hide. Elemento evaluado: `removedButton`.                                                                                  |
| **Pasos**              | 1. Abrir `/visibility`. 2. Verificar que `removedButton` existe. 3. Hacer click en Hide. 4. Consultar nuevamente `removedButton` en el DOM. |
| **Resultado esperado** | `removedButton` ya no existe en el DOM.                                                                                                     |
| **Postcondición**      | Página en estado posterior a Hide.                                                                                                          |
| **Trazabilidad**       | RF-05                                                                                                                                       |

---

#### TC-016 — Visibility reduce a ancho cero el botón Zero Width

| Campo                  | Detalle                                                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-016                                                                                                                                  |
| **Técnica**            | Tabla de decisión — mecanismo Zero Width                                                                                                |
| **Precondición**       | Navegador abierto en `/visibility`. Todos los botones están visibles inicialmente.                                                      |
| **Datos de entrada**   | Acción: click en Hide. Elemento evaluado: `zeroWidthButton`.                                                                            |
| **Pasos**              | 1. Abrir `/visibility`. 2. Verificar que `zeroWidthButton` existe. 3. Hacer click en Hide. 4. Consultar ancho visible o clase aplicada. |
| **Resultado esperado** | `zeroWidthButton` permanece en el DOM, pero queda con ancho cero o clase `zerowidth`.                                                   |
| **Postcondición**      | Botón no visible por dimensión nula.                                                                                                    |
| **Trazabilidad**       | RF-05                                                                                                                                   |

---

#### TC-017 — Visibility cubre el botón Overlapped con una capa

| Campo                  | Detalle                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-017                                                                                                                                                  |
| **Técnica**            | Tabla de decisión — mecanismo Overlapped                                                                                                                |
| **Precondición**       | Navegador abierto en `/visibility`. Todos los botones están visibles inicialmente.                                                                      |
| **Datos de entrada**   | Acción: click en Hide. Elemento evaluado: `overlappedButton` y `hidingLayer`.                                                                           |
| **Pasos**              | 1. Abrir `/visibility`. 2. Verificar que `overlappedButton` existe. 3. Hacer click en Hide. 4. Verificar que `hidingLayer` cubre la posición del botón. |
| **Resultado esperado** | `overlappedButton` permanece en el DOM, pero queda cubierto por `hidingLayer` y no debe considerarse interactuable directamente.                        |
| **Postcondición**      | Botón cubierto por una capa.                                                                                                                            |
| **Trazabilidad**       | RF-05                                                                                                                                                   |

---

#### TC-018 — Visibility hace transparente el botón Opacity 0

| Campo                  | Detalle                                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-018                                                                                                                                |
| **Técnica**            | Tabla de decisión — mecanismo Opacity 0                                                                                               |
| **Precondición**       | Navegador abierto en `/visibility`. Todos los botones están visibles inicialmente.                                                    |
| **Datos de entrada**   | Acción: click en Hide. Elemento evaluado: `transparentButton`.                                                                        |
| **Pasos**              | 1. Abrir `/visibility`. 2. Verificar que `transparentButton` existe. 3. Hacer click en Hide. 4. Consultar la propiedad CSS `opacity`. |
| **Resultado esperado** | `transparentButton` permanece en el DOM, pero su opacidad calculada es `0`.                                                           |
| **Postcondición**      | Botón transparente.                                                                                                                   |
| **Trazabilidad**       | RF-05                                                                                                                                 |

---

#### TC-019 — Visibility oculta el botón con visibility hidden

| Campo                  | Detalle                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-019                                                                                                                                 |
| **Técnica**            | Tabla de decisión — mecanismo Visibility Hidden                                                                                        |
| **Precondición**       | Navegador abierto en `/visibility`. Todos los botones están visibles inicialmente.                                                     |
| **Datos de entrada**   | Acción: click en Hide. Elemento evaluado: `invisibleButton`.                                                                           |
| **Pasos**              | 1. Abrir `/visibility`. 2. Verificar que `invisibleButton` existe. 3. Hacer click en Hide. 4. Consultar la propiedad CSS `visibility`. |
| **Resultado esperado** | `invisibleButton` permanece en el DOM, pero su propiedad `visibility` es `hidden`.                                                     |
| **Postcondición**      | Botón oculto por `visibility: hidden`.                                                                                                 |
| **Trazabilidad**       | RF-05                                                                                                                                  |

---

#### TC-020 — Visibility oculta el botón con display none

| Campo                  | Detalle                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-020                                                                                                                                 |
| **Técnica**            | Tabla de decisión — mecanismo Display None                                                                                             |
| **Precondición**       | Navegador abierto en `/visibility`. Todos los botones están visibles inicialmente.                                                     |
| **Datos de entrada**   | Acción: click en Hide. Elemento evaluado: `notdisplayedButton`.                                                                        |
| **Pasos**              | 1. Abrir `/visibility`. 2. Verificar que `notdisplayedButton` existe. 3. Hacer click en Hide. 4. Consultar la propiedad CSS `display`. |
| **Resultado esperado** | `notdisplayedButton` permanece en el DOM, pero su propiedad `display` es `none` y no se renderiza.                                     |
| **Postcondición**      | Botón no renderizado.                                                                                                                  |
| **Trazabilidad**       | RF-05                                                                                                                                  |

---

#### TC-021 — Visibility desplaza fuera de pantalla el botón Offscreen

| Campo                  | Detalle                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                 | TC-021                                                                                                                                              |
| **Técnica**            | Tabla de decisión — mecanismo Offscreen                                                                                                             |
| **Precondición**       | Navegador abierto en `/visibility`. Todos los botones están visibles inicialmente.                                                                  |
| **Datos de entrada**   | Acción: click en Hide. Elemento evaluado: `offscreenButton`.                                                                                        |
| **Pasos**              | 1. Abrir `/visibility`. 2. Verificar que `offscreenButton` existe. 3. Hacer click en Hide. 4. Consultar la posición del botón respecto al viewport. |
| **Resultado esperado** | `offscreenButton` permanece en el DOM, pero queda fuera del área visible de la pantalla.                                                            |
| **Postcondición**      | Botón desplazado fuera de pantalla.                                                                                                                 |
| **Trazabilidad**       | RF-05                                                                                                                                               |

---

### Resumen de Trazabilidad

| Requisito | Casos asociados                                        |
| --------- | ------------------------------------------------------ |
| RF-01     | TC-001, TC-002, TC-003                                 |
| RF-02     | TC-004, TC-005, TC-006                                 |
| RF-03     | TC-007, TC-008, TC-009, TC-010, TC-011                 |
| RF-04     | TC-012, TC-013, TC-014                                 |
| RF-05     | TC-015, TC-016, TC-017, TC-018, TC-019, TC-020, TC-021 |
