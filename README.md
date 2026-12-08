# ✈️ MundoViajes — Agencia de Viajes | Semana 07

**Francisco Henríquez — PFY2202 — Experiencia 3**

Continuación de Semana 06: se conservan las funcionalidades y se amplían las pruebas Jest, React Testing Library y MSW, incorporando Cypress E2E.

Aplicación web desarrollada con **React y Vite** que permite explorar destinos turísticos y consultar información de vuelos y hoteles mediante una interfaz intuitiva, moderna y adaptable a diferentes dispositivos.

El proyecto integra una **API REST simulada mediante Mock Service Worker (MSW)** para consultar destinos turísticos y un **servicio GraphQL simulado**, utilizando **Apollo Client**, para obtener información detallada de vuelos y hoteles.

## 🌐 Repositorio y publicación

**Aplicación publicada en GitHub Pages (funcionamiento verificado manualmente):**

https://franciscohenriquezalvarez.github.io/Bimestre_09_DFII_Exp3_S7_FranciscoHenriquez/

**Repositorio GitHub:**

https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_Exp3_S7_FranciscoHenriquez

## Características principales

- Exploración de destinos turísticos internacionales.
- Visualización de información y actividades de cada destino.
- Navegación entre páginas mediante React Router.
- Consultas HTTP utilizando la API Fetch.
- Simulación de servicios REST mediante Mock Service Worker.
- Consultas GraphQL mediante Apollo Client.
- Visualización de vuelos y hoteles asociados a cada destino.
- Presentación de precios, fechas y disponibilidad.
- Gestión de estados de carga, error y ausencia de resultados.
- Manejo de errores y posibilidad de reintentar consultas.
- Optimización de solicitudes REST mediante caché en memoria.
- Cancelación de solicitudes mediante AbortController.
- Cambio entre modo claro y oscuro, conservando la preferencia del usuario.
- Diseño adaptable a dispositivos móviles, tabletas y computadores.
- Pruebas automatizadas de servicios, consultas GraphQL y componentes React.
- Publicación en GitHub Pages mediante `gh-pages`.

## Tecnologías utilizadas

- **React 19:** desarrollo de componentes e interfaces de usuario.
- **Vite 8:** entorno de desarrollo y compilación.
- **JavaScript:** lógica y funcionalidades de la aplicación.
- **React Router:** navegación y gestión de rutas.
- **CSS3:** estilos y diseño adaptable.
- **Mock Service Worker (MSW):** simulación de servicios REST y GraphQL.
- **Fetch API:** realización de solicitudes HTTP.
- **GraphQL:** consultas estructuradas de vuelos y hoteles.
- **Apollo Client 4:** ejecución de consultas GraphQL y gestión de resultados.
- **Jest:** ejecución de pruebas automatizadas y medición de cobertura.
- **Babel y jsdom:** transformación de JSX y entorno de pruebas DOM.
- **React Testing Library:** pruebas de componentes e interacciones.
- **Cypress 16.5.1:** pruebas de extremo a extremo en Electron.
- **ESLint:** análisis estático y verificación del código.
- **gh-pages:** publicación de la aplicación en GitHub Pages.

## Requisitos previos

Para ejecutar el proyecto es necesario contar con:

- Node.js compatible con Vite 8 y las dependencias instaladas.
- npm.
- Un navegador web moderno.

## Instalación y ejecución

**1. Clonar el repositorio**

```bash
git clone https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_Exp3_S7_FranciscoHenriquez.git
```

**2. Acceder al directorio del proyecto**

```bash
cd Bimestre_09_DFII_Exp3_S7_FranciscoHenriquez
```

**3. Instalar las dependencias**

```bash
npm ci
```

**4. Iniciar el entorno de desarrollo**

```bash
npm run dev
```

La aplicación estará disponible en la dirección local indicada por Vite.

El proyecto incluye el archivo `public/mockServiceWorker.js`, necesario para el funcionamiento de Mock Service Worker.

### Vista previa de producción

Para generar los archivos de producción:

```bash
npm run build
```

Para ejecutar una vista previa:

```bash
npm run preview
```

Se debe abrir la dirección completa indicada por Vite, incluyendo la ruta base del repositorio.

### Publicación en GitHub Pages

Para publicar la aplicación:

```bash
npm run deploy
```

Este comando ejecuta automáticamente:

1. `predeploy`, que genera los archivos de producción mediante `npm run build`.
2. `deploy`, que publica la carpeta `dist` utilizando `gh-pages`.

La publicación utiliza la rama `gh-pages` y la carpeta raíz `/(root)`. El despliegue de Semana 07 finalizó con el mensaje `Published` y se confirmó manualmente el funcionamiento de la aplicación publicada.

## Estructura del proyecto

```text
evidencias/
├── 01_Catalogo_Edge_Chrome.png
├── 02_Inicio_Edge_Chrome.png
├── 03_Vuelos_Edge_Chrome.png
├── 04_Hoteles_Edge_Chrome.png
├── 05_Modo_Oscuro_Edge_Chrome.png
├── 06_Responsividad_Tablet_Edge_Chrome.png
├── 07_Responsividad_Movil_Edge_Chrome.png
├── 08_Detalle_Movil_Edge_Chrome.png
├── 09_Pruebas_Jest.png
├── 10_Cobertura_Jest.png
├── 11_Informe_Cobertura_HTML.png
├── 12_Semana07_Cypress_E2E.png
├── 13_Semana07_Pruebas_Jest.png
├── 14_Semana07_Cobertura_Jest.png
├── 15_Semana07_ESLint.png
└── 16_Semana07_Build.png

cypress/
├── e2e/
│   └── mundoviajes.cy.js
└── support/
    └── e2e.js

public/
├── 404.html
├── favicon.svg
├── icons.svg
└── mockServiceWorker.js

src/
├── components/
│   └── DestinoCard.jsx
├── graphql/
│   ├── client.js
│   └── queries.js
├── mocks/
│   ├── browser.js
│   ├── handlers.js
│   └── server.js
├── pages/
│   ├── Inicio.jsx
│   ├── Destinos.jsx
│   ├── DetalleDestino.jsx
│   └── NotFound.jsx
├── services/
│   └── destinosService.js
├── test/
│   ├── setup.js
│   ├── polyfills.cjs
│   ├── destinosService.test.js
│   ├── Destinos.test.jsx
│   ├── graphqlQueries.test.js
│   ├── DetalleDestino.test.jsx
│   ├── App.test.jsx
│   ├── integracionGraphQL.test.js
│   └── styleMock.cjs
├── App.css
├── App.jsx
├── index.css
└── main.jsx

index.html
package.json
package-lock.json
babel.config.cjs
jest.config.cjs
cypress.config.js
eslint.config.js
.gitignore
vite.config.js
README.md
```

### Organización

- **evidencias:** capturas de compatibilidad, diseño responsivo y pruebas automatizadas.
- **public:** archivos estáticos, iconos y recursos para GitHub Pages y MSW.
- **components:** componentes reutilizables de la interfaz.
- **graphql:** configuración de Apollo Client y consultas GraphQL.
- **mocks:** configuración y controladores de los servicios simulados.
- **pages:** componentes correspondientes a las distintas páginas.
- **services:** funciones de comunicación con la API REST.
- **test:** configuración y pruebas automatizadas de servicios, consultas y componentes.
- **App.jsx:** configuración general de la aplicación y sus rutas.
- **index.css:** estilos globales.
- **main.jsx:** punto de entrada de React.
- **vite.config.js:** configuración de Vite y la ruta base de publicación.

## API REST simulada

La aplicación utiliza Mock Service Worker para interceptar solicitudes HTTP y proporcionar respuestas basadas en datos ficticios.

### Consultar destinos turísticos

```http
GET /api/destinos
```

Obtiene el listado de destinos turísticos disponibles.

Cada destino incluye:

- Identificador.
- Nombre.
- País.
- Descripción.
- Actividades turísticas.

Los destinos disponibles son **París, Roma, Tokio y Cancún**.

La información se obtiene dinámicamente mediante la API REST simulada.

En GitHub Pages, el endpoint utiliza la ruta base del repositorio para mantener la compatibilidad con el alojamiento.

## Servicio GraphQL simulado

La aplicación utiliza Apollo Client para ejecutar consultas GraphQL y obtener información relacionada con los destinos turísticos.

Mock Service Worker intercepta las consultas y proporciona respuestas simuladas.

### Consultar vuelos por destino

**Operación:** `ObtenerVuelos`

```graphql
query ObtenerVuelos($destinoId: ID!) {
  vuelos(destinoId: $destinoId) {
    id
    aerolinea
    origen
    destino
    precio
    duracion
    fechaSalida
    fechaLlegada
    asientosDisponibles
  }
}
```

Obtiene los vuelos asociados al destino seleccionado, incluyendo precios, duración, fechas y disponibilidad de asientos.

### Consultar hoteles por destino

**Operación:** `ObtenerHoteles`

```graphql
query ObtenerHoteles($destinoId: ID!) {
  hoteles(destinoId: $destinoId) {
    id
    nombre
    ciudad
    estrellas
    precioNoche
    fechaEntrada
    fechaSalida
    habitacionesDisponibles
  }
}
```

Obtiene los hoteles asociados al destino seleccionado, incluyendo categoría, precio por noche, fechas y disponibilidad de habitaciones.

Ambas consultas utilizan el identificador del destino para recuperar la información correspondiente.

## Gestión de solicitudes

La comunicación con los servicios REST y GraphQL contempla diferentes situaciones:

- **Carga:** se informa al usuario mientras se procesa una solicitud.
- **Consulta exitosa:** se presentan los datos obtenidos.
- **Error:** se muestra un mensaje y una opción para reintentar.
- **Sin resultados:** se informa cuando no existen datos disponibles.
- **Destino inexistente:** se presenta un mensaje cuando el destino solicitado no existe.

Además, el servicio REST utiliza una caché en memoria para reutilizar información previamente consultada y `AbortController` para gestionar la cancelación de solicitudes.

Apollo Client administra las consultas GraphQL y su caché de resultados.

## Interfaz y navegación

La aplicación dispone de las siguientes secciones:

- **Inicio:** presentación de MundoViajes y acceso a los destinos turísticos.
- **Destinos:** catálogo de destinos turísticos con información, actividades y acceso a vuelos y hoteles.
- **Detalle del destino:** presentación de vuelos y hoteles asociados al destino seleccionado.
- **Página no encontrada:** manejo de rutas inexistentes.
- **Modo claro y oscuro:** opción de cambio de tema desde el encabezado.

## Pruebas automatizadas — Semana 07

Se conservan las 25 pruebas de Semana 06 (migradas desde Vitest a Jest) y se incorporan 18 casos nuevos. MSW utiliza `setupServer` en Jest y `setupWorker` en el navegador. El servidor de pruebas rechaza solicitudes no interceptadas, restablece los handlers después de cada prueba y se cierra al finalizar. React Testing Library verifica el DOM y las interacciones.

| Suite | Escenarios | Aprobadas |
| --- | --- | ---: |
| `destinosService.test.js` | Éxito, HTTP 404/500, conexión, cancelación, caché, solicitudes compartidas y respuestas inválidas | 12 |
| `Destinos.test.jsx` | Carga, resultados, error, reintento y lista vacía | 5 |
| `graphqlQueries.test.js` | Operaciones, campos, identificador, fechas y disponibilidad | 5 |
| `DetalleDestino.test.jsx` | Vuelos, hoteles, variables, ausencia de datos, errores, recuperación y disponibilidad | 10 |
| `App.test.jsx` | Navegación, persistencia del tema y recuperación de rutas inexistentes | 3 |
| `integracionGraphQL.test.js` | Cliente Apollo real, handlers originales MSW, filtrado, disponibilidad y listas vacías | 8 |
| **Total** | **6 suites** | **43** |

### Ejecución

```bash
npm test -- --runInBand
npm run test:watch
npm run test:coverage
```

### Resultados de cobertura

| Indicador | Semana 06 | Semana 07 inicial | Semana 07 final | Mínimo S7 |
| --- | ---: | ---: | ---: | ---: |
| Statements | 74,09 % | 90,06 % | **97,51 %** | 60 % |
| Branches | 72,07 % | 89,18 % | **89,18 %** | No exigido |
| Functions | 60,86 % | 86,66 % | **100 %** | 60 % |
| Lines | 74,84 % | 89,87 % | **97,46 %** | 60 % |

Resultado del 8 de diciembre de 2026: 6 suites y 43 pruebas aprobadas, ninguna fallida. Los tres indicadores exigidos superan también el objetivo del 90 % de la rúbrica. El umbral automático de Jest permanece en 60 %. Se excluyen los archivos de pruebas y configuración de pruebas, así como `src/main.jsx` y `src/mocks/browser.js` (arranque ejercitado indirectamente por Cypress). Los porcentajes corresponden a ese alcance, no a todos los archivos del proyecto. El informe HTML se genera en `coverage/index.html` y `coverage/lcov-report/index.html`.

## Pruebas E2E — Cypress

Con Vite ejecutándose en una primera terminal (`npm run dev`, puerto 5173), abrir otra terminal en la raíz:

```bash
npm run e2e:open
```

Seleccionar **E2E Testing**, **Electron** y `mundoviajes.cy.js`. Para ejecución sin interfaz interactiva:

```bash
npm run e2e:run
```

Las pruebas utilizan el frontend real y las respuestas REST y GraphQL simuladas por el worker MSW, sin backend externo.

| Caso | Resultado observado |
| --- | --- |
| Explorar catálogo REST desde inicio | Aprobado |
| Consultar vuelos y hoteles de París y volver al catálogo | Aprobado |
| Seleccionar Roma y verificar resultados específicos | Aprobado |
| Cambiar tema, recargar y conservar preferencia | Aprobado |
| Recuperar navegación desde destino inexistente | Aprobado |
| **Total** | **5 de 5 aprobadas** |

En Ubuntu 24.04 bajo WSL 2 fue necesario instalar bibliotecas del sistema para Cypress:

```bash
sudo apt update
sudo apt install -y libnspr4 libnss3 libgtk-3-0t64 libgbm1 libnotify4 libasound2t64 libxtst6 libxss1 libx11-xcb1 xvfb xauth
npx cypress verify
```

### Validación técnica final

- Jest: 43/43 pruebas aprobadas; Cypress: 5/5 en modo interactivo (48 pruebas aprobadas en conjunto).
- `npm run lint`: sin errores ni advertencias.
- `npm run build`: exitoso, Vite 8.3.8, 694 módulos, 871 ms en la validación inicial y 1,09 s durante el despliegue; advertencia no bloqueante por un chunk de 604,92 kB minificado.
- Auditoría completa: 18 vulnerabilidades moderadas pendientes; ninguna alta ni crítica reportada tras `npm audit fix` y `npm audit fix --force`. No se ha verificado por separado la auditoría de producción de Semana 07.
- La auditoría forzada cambió Cypress de 13.17.0 a 16.5.1, Jest a 30.4.2 y Babel-Jest a 30.4.1. Las pruebas y compilación posteriores fueron satisfactorias. Se debe conservar el `package-lock.json` local actualizado; no ejecutar otra actualización forzada sin evaluar compatibilidad.
- La consigna exige el nombre `pruebas-e2e-nombre-apellido-siglaCurso`; se mantiene la convención del bimestre para el repositorio creado. Su aceptación corresponde al docente.

Las pruebas automatizadas complementan las verificaciones manuales históricas de Semana 05, no las sustituyen.

## Pruebas de compatibilidad entre navegadores — antecedentes Semana 05

Como complemento a la entrega de la Semana 05, se documentan las pruebas manuales de la aplicación publicada en GitHub Pages, utilizando Microsoft Edge y Google Chrome.

### Metodología

Se compararon las vistas de la aplicación en ambos navegadores, abiertos simultáneamente, utilizando el mismo destino (París) para las consultas de vuelos y hoteles. Se revisaron la presentación de los contenidos, la navegación entre las vistas, los resultados de los servicios simulados y la visualización del modo oscuro.

Para las pruebas de diseño responsivo se utilizaron las herramientas de desarrollador de ambos navegadores, configurando las mismas dimensiones de pantalla. En las capturas, Microsoft Edge se encuentra a la izquierda y Google Chrome a la derecha.

### Resultados de compatibilidad

| Verificación | Microsoft Edge | Google Chrome | Evidencia |
| --- | --- | --- | --- |
| Visualización del catálogo de destinos | Correcta | Correcta | 01 |
| Visualización de la página de inicio | Correcta | Correcta | 02 |
| Presentación de vuelos de París | Correcta | Correcta | 03 |
| Presentación de hoteles de París | Correcta | Correcta | 04 |
| Visualización del modo oscuro | Correcta | Correcta | 05 |
| Activación de Mock Service Worker | Confirmada | Confirmada | 06–08 |
| Solicitud REST `GET /api/destinos` | 200 OK | 200 OK | 06–08 |
| Consulta GraphQL `ObtenerVuelos` | 200 OK | 200 OK | 06–08 |
| Consulta GraphQL `ObtenerHoteles` | 200 OK | 200 OK | 06–08 |

Los registros visibles en las consolas de desarrollo muestran la activación de MSW y respuestas exitosas de las operaciones REST y GraphQL simuladas. Los registros corresponden a las consultas realizadas durante la sesión de navegación; no implican que cada cambio de tamaño de pantalla genere una nueva solicitud.

## Pruebas de diseño responsivo

### Dimensiones evaluadas

| Formato | Dimensiones de la vista | Método |
| --- | --- | --- |
| Escritorio | Ventanas de navegador en paralelo | Visualización directa |
| Tablet | 768 × 1024 px | Emulación mediante DevTools |
| Móvil | 390 × 844 px | Emulación mediante DevTools |

Las pruebas de tablet y móvil se realizaron en orientación vertical mediante emulación de pantalla, no en dispositivos físicos.

### Resultados de responsividad

| Vista evaluada | Microsoft Edge | Google Chrome | Observación |
| --- | --- | --- | --- |
| Escritorio: catálogo y detalle | Correcta | Correcta | Tarjetas distribuidas en dos columnas en las vistas capturadas. |
| Tablet: detalle de París | Correcta | Correcta | Tarjetas de vuelos reorganizadas en una columna. |
| Móvil: inicio | Correcta | Correcta | Encabezado reorganizado, textos ajustados y botón de exploración visible. |
| Móvil: detalle de París | Correcta | Correcta | Encabezado y contenido ajustados al ancho disponible, con tarjetas en una columna. |

En las áreas visibles de las capturas no se observan desbordamientos horizontales ni diferencias relevantes de distribución entre los navegadores. El contenido que excede la altura de la pantalla se presenta mediante desplazamiento vertical.

## Evidencias visuales

Las capturas se encuentran en la carpeta `evidencias/`, ubicada en la raíz del proyecto. Las capturas 01–08 muestran la versión de Semana 05 publicada en GitHub Pages, con Microsoft Edge a la izquierda y Google Chrome a la derecha. Las capturas 09–11 corresponden a las pruebas automatizadas de Semana 06. Las capturas 12–16 corresponden a Semana 07: Cypress, Jest, cobertura, ESLint y compilación de producción.

### 01. Catálogo de destinos en escritorio

Se observa la presentación de destinos, países, descripciones, actividades y botones de acceso al detalle.

![Catálogo de destinos en escritorio: Microsoft Edge y Google Chrome](evidencias/01_Catalogo_Edge_Chrome.png)

### 02. Página de inicio en escritorio

Se observa el encabezado, la navegación, el botón de exploración y el pie de página.

![Página de inicio en escritorio: Microsoft Edge y Google Chrome](evidencias/02_Inicio_Edge_Chrome.png)

### 03. Consulta de vuelos en escritorio

Se presentan los vuelos de París con aerolíneas, origen, destino, duración, fechas, disponibilidad y precios coincidentes.

![Consulta de vuelos en escritorio: Microsoft Edge y Google Chrome](evidencias/03_Vuelos_Edge_Chrome.png)

### 04. Consulta de hoteles en escritorio

Se presentan los hoteles de París con categoría, fechas, disponibilidad y precio por noche.

![Consulta de hoteles en escritorio: Microsoft Edge y Google Chrome](evidencias/04_Hoteles_Edge_Chrome.png)

### 05. Modo oscuro en escritorio

Se observa la aplicación del tema oscuro en la vista de vuelos de París en ambos navegadores.

![Modo oscuro en escritorio: Microsoft Edge y Google Chrome](evidencias/05_Modo_Oscuro_Edge_Chrome.png)

### 06. Responsividad en tablet (768 × 1024 px)

Se observa el detalle de París con las tarjetas de vuelos en una columna y los registros exitosos de MSW en las consolas.

![Responsividad en tablet (768 × 1024 px): Microsoft Edge y Google Chrome](evidencias/06_Responsividad_Tablet_Edge_Chrome.png)

### 07. Responsividad en móvil (390 × 844 px)

Se observa la página de inicio con el encabezado reorganizado, el texto ajustado y el botón de exploración visible.

![Responsividad en móvil (390 × 844 px): Microsoft Edge y Google Chrome](evidencias/07_Responsividad_Movil_Edge_Chrome.png)

### 08. Detalle del destino en móvil (390 × 844 px)

Se observa el detalle de París y la sección de vuelos adaptados al ancho de pantalla, con los registros de las consultas en las consolas.

![Detalle del destino en móvil (390 × 844 px): Microsoft Edge y Google Chrome](evidencias/08_Detalle_Movil_Edge_Chrome.png)

### 09. Ejecución de pruebas Jest — Semana 06

Las cuatro suites y las 25 pruebas finalizaron correctamente, sin fallos.

![Pruebas Jest aprobadas](evidencias/09_Pruebas_Jest.png)

### 10. Cobertura Jest en terminal — Semana 06

La cobertura global alcanza 74,09 % de sentencias, 72,07 % de ramificaciones, 60,86 % de funciones y 74,84 % de líneas.

![Cobertura Jest en terminal](evidencias/10_Cobertura_Jest.png)

### 11. Informe HTML de cobertura — Semana 06

El informe generado por Jest presenta los resultados globales y el desglose por directorio.

![Informe HTML de cobertura](evidencias/11_Informe_Cobertura_HTML.png)

### 12. Cypress E2E — Semana 07

Cinco pruebas aprobadas en Electron, sin fallos.

![Cypress E2E: cinco pruebas aprobadas](evidencias/12_Semana07_Cypress_E2E.png)

### 13. Ejecución de pruebas Jest — Semana 07

Resultado registrado: seis suites y 43 pruebas aprobadas, sin fallos.

![Pruebas Jest de Semana 07](evidencias/13_Semana07_Pruebas_Jest.png)

### 14. Cobertura Jest — Semana 07

Cobertura final registrada: 97,51 % de sentencias, 89,18 % de ramificaciones, 100 % de funciones y 97,46 % de líneas, dentro del alcance de medición declarado.

![Cobertura Jest de Semana 07](evidencias/14_Semana07_Cobertura_Jest.png)

### 15. Validación ESLint — Semana 07

La ejecución de `npm run lint` finalizó sin errores ni advertencias.

![Validación ESLint de Semana 07](evidencias/15_Semana07_ESLint.png)

### 16. Compilación de producción — Semana 07

La compilación mediante Vite finalizó correctamente, con la advertencia no bloqueante de tamaño de chunk indicada en la validación técnica.

![Compilación de producción de Semana 07](evidencias/16_Semana07_Build.png)

## Revisión de cumplimiento — Semana 07

La actividad exige continuar la aplicación anterior, utilizar Jest y RTL, simular todas las integraciones con MSW, alcanzar al menos 60 % en Statements, Functions y Lines, y crear al menos cuatro pruebas Cypress E2E. Los resultados registrados satisfacen estos requisitos técnicos. ESLint también fue ejecutado correctamente.

| Criterio de la pauta | Respaldo | Puntaje estimado |
| --- | --- | ---: |
| Implementación y utilización de Jest | 6 suites, 43 pruebas aprobadas | 15/15 |
| Implementación y utilización de RTL | Interacciones, navegación y flujos de datos en componentes | 15/15 |
| Cobertura del código | Statements 97,51 %, Functions 100 %, Lines 97,46 % | 20/20 |
| Implementación y utilización de Cypress | Configuración y ejecución satisfactoria en Electron | 20/20 |
| Creación de pruebas E2E | Cinco escenarios aprobados de navegación, consultas, tema y recuperación | 30/30 |
| **Total estimado** | **Completamente Logrado (CL)** | **100/100** |

Esta autoevaluación no constituye una calificación oficial. El criterio de cobertura se interpreta según los tres indicadores explícitos de la actividad; Branches alcanza 89,18 % y la pauta no precisa si debe incluirse en su objetivo del 90 %. Se mantienen las exclusiones de cobertura declaradas y la diferencia de nomenclatura del repositorio respecto de la consigna, cuya aceptación corresponde al docente. La entrega requiere compartir la URL del repositorio con el docente.

## Conclusiones de las pruebas

Las evidencias documentadas muestran resultados consistentes en Microsoft Edge y Google Chrome para las vistas y operaciones evaluadas. Se observa la presentación de los datos REST y GraphQL simulados, la visualización del modo oscuro y la adaptación de la interfaz a las dimensiones de escritorio, tablet y móvil indicadas.

## Conclusión Semana 06

La migración a Jest conserva los 25 escenarios y supera los umbrales de cobertura exigidos. La aplicación fue publicada correctamente en GitHub Pages y su funcionamiento en el navegador fue verificado.

## Conclusión Semana 07

La ampliación de pruebas conserva los escenarios anteriores, cubre los componentes señalados en la retroalimentación y valida los servicios simulados con Apollo Client y Cypress. Se registraron 43 pruebas Jest y 5 E2E aprobadas, con cobertura superior al 90 % en los tres indicadores exigidos dentro del alcance declarado. La publicación de Semana 07 en GitHub y GitHub Pages finalizó correctamente y el funcionamiento de la aplicación publicada fue verificado manualmente. Las 48 pruebas aprobadas y las validaciones de ESLint y compilación respaldan el cierre técnico de la actividad.
