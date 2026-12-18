# Lecturas para Todos · Gestión de préstamos de la biblioteca

Aplicación React para la biblioteca **"Lecturas para Todos"**. Permite ver los libros por género (hasta 10 por género), con sus copias prestadas y disponibles y los usuarios que tienen cada copia, y los usuarios con los libros que han pedido y sus fechas de préstamo y devolución.

El backend es simulado con **MSW (Mock Service Worker)** y se consume por **REST** (géneros y libros) y por **GraphQL** (usuarios y préstamos). La navegación usa **React Router** y el estado global, **Redux Toolkit**. Las pruebas unitarias usan **Jest** y **React Testing Library**, y las end-to-end (E2E), **Cypress**. Las dos miden su cobertura con istanbul.

**Sitio publicado:** https://m-vargas-h.github.io/biblioteca-miguel-vargas-pfy2202/

## Resultado

| Tipo de prueba | Herramientas | Archivos | Pruebas | Cobertura (sentencias) | Requerido |
|----------------|--------------|:--------:|:-------:|:----------------------:|:---------:|
| Unitarias e integradas | Jest + React Testing Library + MSW | 30 | 115 | **100 %** | 70 % |
| End-to-end (E2E) | Cypress + MSW + istanbul/nyc | 1 | 24 | **93,6 %** | 50 % |
| Linting | ESLint | — | — | ✅ sin errores | — |

### Cobertura de las pruebas unitarias (Jest)

| Métrica | Cobertura | Requerido |
|---------|-----------|-----------|
| Sentencias (% Stmts) | **100 %** | 70 % |
| Funciones (% Funcs) | **99,44 %** | 70 % |
| Líneas (% Lines) | **100 %** | 70 % |
| Ramas (% Branch) | 99,14 % | — |

<img src="docs/capturas/cobertura/jest-terminal.png" alt="Resultado de npm run test:coverage en la terminal (inicio de la tabla)" width="700">
<img src="docs/capturas/cobertura/jest-terminal1.png" alt="Resultado de npm run test:coverage en la terminal (final de la tabla: 30 suites y 115 pruebas aprobadas)" width="700">

<img src="docs/capturas/cobertura/jest-html.png" alt="Reporte HTML de cobertura de Jest" width="700">

### Cobertura de las pruebas E2E (Cypress)

| Métrica | Cobertura | Requerido |
|---------|-----------|-----------|
| Sentencias (% Stmts) | **93,6 %** | 50 % |
| Funciones (% Funcs) | **96,15 %** | 50 % |
| Líneas (% Lines) | **94,24 %** | 50 % |
| Ramas (% Branch) | 81,01 % | — |

<img src="docs/capturas/cypress/cypress-run.png" alt="Resultado de npm run cypress:run: las 24 pruebas aprobadas, agrupadas por funcionalidad" width="700">
<img src="docs/capturas/cypress/cypress-run1.png" alt="Resultado de npm run cypress:run: resumen de cobertura de nyc y todas las pruebas aprobadas" width="700">

| Inicio, filtrado y catálogo | Detalle de libro y usuarios | Errores, inexistentes y responsivo |
|:---------------------------:|:---------------------------:|:----------------------------------:|
| <img src="docs/capturas/cypress/cypress-open.png" alt="Cypress: pruebas de inicio, filtrado por género y catálogo aprobadas" width="300"> | <img src="docs/capturas/cypress/cypress-open1.png" alt="Cypress: pruebas del detalle de libro y de usuarios aprobadas" width="300"> | <img src="docs/capturas/cypress/cypress-open2.png" alt="Cypress: pruebas de errores, recursos inexistentes y diseño responsivo aprobadas" width="300"> |

<img src="docs/capturas/cypress/cobertura-e2e-html.png" alt="Reporte HTML de cobertura de las pruebas E2E" width="700">

### Linting

<img src="docs/capturas/lint/eslint.png" alt="npm run lint sin errores" width="700">

## La aplicación

No tiene login: se entra directo a la página principal. Solo muestra información, sin crear, modificar ni eliminar datos.

| Ruta | Página | Datos |
|------|--------|-------|
| `/` | Inicio: géneros con la cantidad de libros de cada uno | REST `GET /api/generos` |
| `/libros` | Catálogo filtrado por género (máximo 10 libros por género): título, autor, ISBN, copias prestadas y disponibles, y usuarios que tienen las copias prestadas | REST `GET /api/libros?genero=` + GraphQL `ObtenerPrestamosActivos` |
| `/libros/:isbn` | Detalle del libro y tabla de usuarios con copias prestadas, con fechas y estado | REST `GET /api/libros/:isbn` + GraphQL `ObtenerPrestamosLibro` |
| `/usuarios` | Usuarios con los libros que pidieron (título, autor, ISBN) y sus fechas de préstamo y devolución | GraphQL `ObtenerUsuarios` |
| `/usuarios/:usuarioId` | Detalle del usuario: resumen (en préstamo, atrasados, devueltos) y tabla de préstamos | GraphQL `ObtenerUsuario` |
| `*` | Página no encontrada | — |

Cada préstamo muestra su estado: **vigente** (dentro del plazo), **atrasado** (pasó la fecha de devolución) o **devuelto**.

| Inicio | Libros filtrados por género |
|:------:|:---------------------------:|
| <img src="docs/capturas/app/inicio.png" alt="Página de inicio con los géneros" width="400"> | <img src="docs/capturas/app/libros-filtro.png" alt="Libros de Novela (10 de 12) con copias y usuarios" width="400"> |

| Detalle de un libro | Usuarios |
|:-------------------:|:--------:|
| <img src="docs/capturas/app/detalle-libro.png" alt="Detalle de Cien años de soledad con la tabla de préstamos" width="400"> | <img src="docs/capturas/app/usuarios.png" alt="Listado de usuarios con sus préstamos" width="400"> |

| Detalle de un usuario | Vista en celular |
|:---------------------:|:----------------:|
| <img src="docs/capturas/app/detalle-usuario.png" alt="Detalle de Camila Rojas" width="400"> | <img src="docs/capturas/app/movil.png" alt="La aplicación en un celular" width="220"> |

**Tecnologías:** HTML, CSS, JavaScript, React 19 + Vite 8, React Router 7, Redux Toolkit 2 + React Redux 9, Apollo Client 4, MSW 2 y Tailwind CSS 4.

## Navegación y estado (React Router + Redux)

- **React Router** define las rutas en `src/routes/AppRoutes.jsx`. Cada página se carga con `React.lazy` dentro de un `Layout` común con encabezado, menú y pie.
- **Redux Toolkit** guarda el estado global en `src/store/`:

| Slice | Estado | Acciones |
|-------|--------|----------|
| `generosSlice` | Géneros con la cantidad de libros de cada uno | Thunk `cargarGeneros` (REST) |
| `librosSlice` | Listas de libros por género y detalle por ISBN, cada una con `estado` (`inicial`, `cargando`, `exito`, `error`) y `error` | Thunks `cargarLibros(genero)` y `cargarLibro(isbn)` (REST) |
| `filtrosSlice` | Género seleccionado en el catálogo | `seleccionarGenero(genero)` |

- Los thunks tienen una `condition` que evita repetir una petición en curso o ya respondida. Así, al volver a una página, los datos salen del store sin pedirlos de nuevo. Tras un error sí se vuelve a pedir ("Reintentar").
- Los errores se guardan en Redux como objetos planos (`serializarError`), porque el store solo acepta datos serializables.
- Como el género elegido está en Redux, el filtro se mantiene al entrar al detalle de un libro y volver, o al pasar por otra sección del menú.
- Los hooks `useGeneros`, `useLibros` y `useLibro` piden los datos con `dispatch` y los leen con `useSelector`.

<img src="docs/capturas/integracion/redux-devtools.png" alt="Redux DevTools con las acciones de carga de libros y del filtro por género" width="700">

## Integración con el backend mock (REST + GraphQL)

Los handlers de `src/mocks/handlers.js` responden en el navegador (worker de MSW, `src/mocks/browser.js`) y en Jest (`src/mocks/server.js`). Los datos están en `src/mocks/datos/`: 5 géneros, 38 libros, 10 usuarios y 24 préstamos. Las copias prestadas de un libro se calculan contando sus préstamos sin devolver, así que las cifras siempre coinciden con los préstamos.

| API | Endpoint / consulta | Respuesta |
|-----|---------------------|-----------|
| REST | `GET /api/generos` | Géneros con `totalLibros` |
| REST | `GET /api/libros` | Hasta 10 libros de cada género |
| REST | `GET /api/libros?genero=novela` | Hasta 10 libros del género, o 404 si el género no existe |
| REST | `GET /api/libros/:isbn` | Un libro con `copiasTotales`, `copiasPrestadas` y `copiasDisponibles`, o 404 |
| GraphQL | `query ObtenerUsuarios` | Usuarios con sus préstamos (fechas, `devuelto` y libro) |
| GraphQL | `query ObtenerUsuario($id: ID!)` | Un usuario con sus préstamos, o error `NOT_FOUND` |
| GraphQL | `query ObtenerPrestamosActivos` | Préstamos sin devolver de todos los libros, con el usuario |
| GraphQL | `query ObtenerPrestamosLibro($isbn: ID!)` | Préstamos sin devolver de un libro, con el usuario, o error `NOT_FOUND` |

- **REST:** `src/api/clienteApi.js` hace las peticiones con tiempo límite y traduce cada falla (404, 5xx, sin conexión, tiempo agotado, respuesta que no es JSON) a un `ErrorApi` con título y sugerencia. `src/api/bibliotecaApi.js` valida el formato de cada respuesta antes de guardarla en Redux.
- **GraphQL:** Apollo Client (`src/graphql/cliente.js`) envía las consultas de `src/graphql/consultas.js`, que comparten el fragmento `CamposPrestamo`. Los libros se identifican en la caché por su ISBN (`keyFields`). `src/graphql/errores.js` traduce los errores de Apollo al mismo `ErrorApi`, así la interfaz muestra los errores REST y GraphQL con los mismos componentes.
- **Catálogo REST + GraphQL:** los libros llegan por REST y quién tiene cada copia, por GraphQL. Si falla GraphQL, los libros se siguen mostrando con un aviso y un botón para reintentar.

<img src="docs/capturas/integracion/network-rest-graphql.png" alt="DevTools: peticiones REST a /api y GraphQL a /graphql" width="700">

## Ejecutar las pruebas

```bash
npm install
```

### Linting (ESLint)

```bash
npm run lint
```

### Pruebas unitarias (Jest)

```bash
npm test                  # ejecuta todas las pruebas
npm run test:coverage     # pruebas + reporte de cobertura
```

La tabla se muestra en la terminal y el reporte HTML queda en `coverage/lcov-report/index.html`.

### Pruebas E2E (Cypress) con cobertura

Se usan **dos terminales**: una con la aplicación instrumentada y otra con Cypress.

```bash
# Terminal 1: aplicación instrumentada en http://localhost:5173/biblioteca-miguel-vargas-pfy2202/
npm run dev:e2e

# Terminal 2: ejecución sin interfaz, con el resultado de las pruebas y la tabla de cobertura
npm run cypress:run

# Terminal 2: interfaz de Cypress (E2E Testing → navegador → biblioteca.cy.js)
npm run cypress:open
```

Al terminar `cypress:run`, nyc muestra la cobertura en la terminal y genera el reporte HTML en `coverage-e2e/lcov-report/index.html`. Con `npm run dev` (sin instrumentar) las pruebas E2E también funcionan, pero no se mide la cobertura.

## Pruebas E2E con Cypress

Las pruebas están en `cypress/e2e/biblioteca.cy.js`. Cada una abre la aplicación real en el navegador y la recorre como un usuario: hace clic en el menú, en los filtros y en los enlaces, y revisa lo que aparece en pantalla. Están agrupadas por funcionalidad y **cada prueba revisa una sola cosa**, así el resultado indica de inmediato qué falló.

| Grupo | Pruebas | Integración que valida |
|-------|---------|------------------------|
| Inicio | Menú y géneros con su cantidad de libros · Elegir un género abre el catálogo filtrado | REST `GET /api/generos` + Redux |
| Filtrado por género | Sin filtro: 5 géneros con un máximo de 10 libros · Elegir un género · "Todos" · "Ver solo" · El filtro se mantiene al volver del detalle · El filtro se mantiene al pasar por otra sección | REST `GET /api/libros?genero=` + Redux |
| Copias y préstamos en el catálogo | Título, autor, ISBN y copias · Usuarios con copias prestadas y estado del préstamo · Libro sin copias y libro sin préstamos | REST + GraphQL `ObtenerPrestamosActivos` |
| Detalle de un libro | Datos y copias · Usuarios con préstamo y fechas · Navegar al usuario · Libro con todas sus copias disponibles | REST `GET /api/libros/:isbn` + GraphQL `ObtenerPrestamosLibro` |
| Usuarios | Listado con libros y fechas · Detalle con resumen y tabla · Navegar al libro | GraphQL `ObtenerUsuarios` y `ObtenerUsuario` |
| Errores del backend | Error 500 de la API REST y "Reintentar" · Falla de GraphQL con los libros visibles y "Reintentar" | Manejo de errores con MSW |
| Recursos inexistentes | Libro inexistente (404) · Usuario inexistente (`NOT_FOUND`) · Ruta inexistente | REST 404, GraphQL `NOT_FOUND` y rutas |
| Diseño responsivo | Tabla de préstamos con desplazamiento horizontal en un celular | Tailwind CSS |

### Buenas prácticas aplicadas

- **Perspectiva del usuario:** se hace clic en enlaces y botones por su texto visible ("Ver detalle", "Volver a libros", "Reintentar").
- **Selectores resistentes al cambio:** los elementos clave tienen `data-testid` (`tarjeta-libro`, `seccion-genero`, `detalle-libro`, `tarjeta-usuario`, `detalle-usuario`) y el comando `cy.porTestId('...')` los busca.
- **Pruebas reproducibles e independientes:** `cy.clock` fija la fecha en el 17 de diciembre de 2026, para que los préstamos "vigentes" y "atrasados" no cambien según el día en que se ejecuten. Solo se reemplaza `Date`; los temporizadores funcionan normalmente.
- **Mocks de las dependencias externas:** las APIs las responde MSW con datos fijos, por eso se comprueban valores exactos (36 tarjetas, "10 de 12", "1 de 4 disponibles", fechas y estados).
- **Flujos exitosos y casos de error:** `cy.simularRespuesta` reemplaza la respuesta de MSW en el navegador para la próxima petición. Así se simula un error 500 de REST y una falla de GraphQL, y se comprueba la recuperación con "Reintentar".

### Cómo se mide la cobertura E2E

| Paso | Archivo | Qué hace |
|------|---------|----------|
| 1. Instrumentar | `vite.config.js` | Con `npm run dev:e2e` (modo `e2e`), un plugin instrumenta con `istanbul-lib-instrument` los archivos `.js` y `.jsx` de `src`, antes de la transformación de React, para que cada contador quede en la línea real del archivo. Los contadores se acumulan en `window.__coverage__`. `npm run dev` y el build no se instrumentan |
| 2. Recolectar | `cypress/support/e2e.js` | Guarda `window.__coverage__` de cada página que carga la prueba y, al terminar la prueba, lo envía como texto JSON a la tarea `guardarCobertura` |
| 3. Acumular | `cypress.config.js` | `guardarCobertura` suma la cobertura de cada prueba en `.nyc_output/out.json` con `istanbul-lib-coverage` |
| 4. Reportar | `cypress.config.js` + `package.json` → `"nyc"` | Al terminar `cypress run`, ejecuta `nyc report`: tabla en la terminal y reporte HTML en `coverage-e2e/` |

Se excluyen de la medición las pruebas unitarias (`src/__tests__/`, `src/test-utils/`, `src/setupTests.js`) y `src/mocks/server.js`, que solo se usa en Jest.

> Se usó esta integración propia en lugar de `@cypress/code-coverage` porque ese paquete requiere Babel 7 y webpack, mientras que el proyecto usa Babel 8 y Vite.

### Configuración de Cypress

| Archivo | Contenido |
|---------|-----------|
| `cypress.config.js` | `baseUrl` con la base del sitio (así se usa `cy.visit('/libros')`) y las tareas de cobertura |
| `cypress/e2e/biblioteca.cy.js` | Las 24 pruebas E2E |
| `cypress/support/commands.js` | Comandos `cy.porTestId(id)`, `cy.abrirLibro(isbn)` y `cy.simularRespuesta(crearHandler)` |
| `cypress/support/e2e.js` | Carga los comandos y recolecta la cobertura de cada prueba |
| `src/main.jsx` | Solo dentro de Cypress, expone MSW como `window.msw` para `cy.simularRespuesta` |
| `.gitignore` | Excluye `cypress/videos`, `cypress/screenshots`, `.nyc_output` y `coverage-e2e` |

## Pruebas unitarias e integradas (Jest + RTL)

### Configuración

| Archivo | Contenido |
|---------|-----------|
| `package.json` → `"jest"` | Entorno `jest-fixed-jsdom`, transformación con Babel, archivos incluidos en la cobertura y umbral mínimo de 70 % (`coverageThreshold`) |
| `babel.config.cjs` | Presets de Babel para Node y JSX, y reemplazo de `import.meta.env` (solo para Jest) |
| `src/setupTests.js` | Carga `jest-dom`, inicia el servidor MSW (una petición sin handler hace fallar la prueba) y fija la fecha en el 17 de diciembre de 2026, solo simulando `Date`. Da hasta 10 segundos de espera a `findBy`/`waitFor`, porque las páginas se cargan con `React.lazy` y con `--coverage` el primer render puede tardar |
| `src/test-utils/renderizar.jsx` | `renderizar(ui, { ruta, patron, estado })`: monta un componente con Redux (un store nuevo, con estado inicial opcional), Apollo (con caché vacía) y `MemoryRouter`, igual que `App`. Devuelve el store para revisar las acciones despachadas |

Archivos fuera de la cobertura de Jest:
- `src/main.jsx`: inicia el Service Worker de MSW, que solo existe en el navegador. Lo cubren las pruebas E2E.
- `src/mocks/browser.js`: es el worker de MSW para el navegador; en Jest se usa `server.js`.
- `src/setupTests.js`, `src/test-utils/` y `src/__tests__/`: son el código de las pruebas.

### Organización de las pruebas

Las pruebas están en `src/__tests__/`, con la misma estructura de carpetas que el código que prueban.

| Carpeta | Archivos | Pruebas | Qué valida |
|---------|:--------:|:-------:|------------|
| `store/` | 4 | 14 | Slices de Redux: estados de carga, éxito y error, `condition` que evita peticiones repetidas, reintento tras un error, errores serializables y selectores |
| `api/` | 3 | 19 | Cliente REST (404, 500, 502, sin conexión, tiempo agotado, respuesta que no es JSON, cancelación), rutas, validación de respuestas y `ErrorApi` |
| `graphql/` | 2 | 9 | Tiempo límite del cliente Apollo y traducción de todos los errores de GraphQL |
| `mocks/` | 1 | 10 | Backend mock: máximo 10 libros por género, cálculo de copias y las 4 consultas GraphQL (con `NOT_FOUND`) |
| `hooks/` | 1 | 1 | `useConsultaGraphql`: datos, recarga y estado "actualizando" |
| `utils/` | 3 | 11 | Formato de fechas, estado de los préstamos (vigente, atrasado, devuelto) y validaciones |
| `components/` | 9 | 21 | Estados de copias y préstamos, filtro, tarjetas, tablas, resumen, layout y componentes comunes |
| `components/pages/` | 6 | 26 | Inicio, catálogo (filtro con Redux, préstamos por GraphQL y errores de cada API), detalle de libro, usuarios, detalle de usuario y página 404 |
| `App.test.jsx` | 1 | 4 | La app completa y los recorridos por el menú, incluido que el filtro se mantenga al volver de un detalle |

Criterios seguidos:
- Los elementos se buscan **por rol y nombre accesible** (`getByRole('button', { name: 'Reintentar' })`), como los encontraría un usuario.
- Las peticiones salen realmente y MSW las responde con los mismos handlers de la app. Para probar errores, `server.use(...)` reemplaza un handler solo en esa prueba.
- Además del caso correcto, se prueban los estados de **carga, error, reintento y lista vacía**.

## Mejoras según la retroalimentación de la semana 8

| Oportunidad de mejora | Qué se hizo |
|-----------------------|-------------|
| Separar los casos E2E que combinan varias acciones en pruebas más específicas, para identificar de inmediato cuál falla | Las pruebas E2E se organizaron en 8 grupos (`describe`) con **24 pruebas**, una por funcionalidad. Por ejemplo, el filtrado por género quedó en 6 pruebas: sin filtro, elegir un género, "Todos", "Ver solo" y el filtro conservado por Redux en dos situaciones |

## Estructura del proyecto

```
cypress/
├── e2e/            Pruebas E2E (biblioteca.cy.js)
└── support/        Comandos personalizados y recolección de cobertura
src/
├── __tests__/      Pruebas unitarias e integradas (Jest + React Testing Library)
├── api/            Cliente REST, rutas de la biblioteca y errores
├── components/     Componentes reutilizables (tarjetas, tablas, estados de copias y préstamos, layout)
│   └── pages/      Home, Libros, DetalleLibro, Usuarios, DetalleUsuario, NoEncontrada
├── constants/      Configuración de la API y máximo de libros por género
├── graphql/        Cliente Apollo, consultas gql y traducción de errores
├── hooks/          useGeneros, useLibros, useLibro (Redux) y useConsultaGraphql (Apollo)
├── mocks/          Handlers REST y GraphQL, worker (navegador), server (pruebas) y datos
├── routes/         Definición de rutas
├── store/          Store de Redux y slices de géneros, libros y filtros
├── test-utils/     Render con proveedores para las pruebas
├── utils/          Formato, estado de los préstamos y validaciones
└── setupTests.js   Preparación de Jest y MSW
cypress.config.js   Configuración de Cypress y de la cobertura E2E
eslint.config.js    Configuración de ESLint
vite.config.js      Configuración de Vite e instrumentación para la cobertura E2E
```

## Instalación y ejecución

```bash
npm install
npm run dev               # servidor de desarrollo
npm run lint              # revisión con ESLint
npm run test:coverage     # pruebas unitarias con cobertura
npm run dev:e2e           # servidor instrumentado para las pruebas E2E
npm run cypress:run       # pruebas E2E con cobertura (con npm run dev:e2e corriendo)
npm run build             # build de producción
```

## Despliegue

```bash
npm run deploy
```

Genera el build y lo publica en la rama `gh-pages`. El build incluye `404.html`, para que al recargar una ruta interna en GitHub Pages siga funcionando, y `mockServiceWorker.js`, para que MSW responda las APIs también en el sitio publicado. En el repositorio: **Settings → Pages → Deploy from a branch → `gh-pages` / `(root)`**.
