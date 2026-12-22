# Estado del proyecto · Grupo Madeira

> **Para quien llega al proyecto (Josué) y para su Claude.** Este archivo resume dónde está el proyecto, cómo se ha trabajado y qué sigue, para que cualquier sesión de Claude Code arranque sincronizada con lo que ya se hizo.
> `CLAUDE.md` tiene las reglas permanentes; este archivo, el **estado** y la historia reciente. Al cerrar cada PR, actualiza la **Bitácora** y lo que haya cambiado aquí, en el mismo PR.
>
> Última actualización: 2026-12-22 (Luis Alan, con Claude Code).

## 1. En una frase

Sitio nuevo de Grupo Madeira (tableros, maderas y herrajes; Torreón, Gómez Palacio y Durango). Reemplaza al WordPress + WooCommerce de grupomadeira.com. Está en **pre-producción** con un **catálogo de prueba** y un diseño **inspirado en cosentino.com**, a pedido de Manolo. Todavía no hay producción.

| | |
|---|---|
| Repositorio | `Enzo-Marketing-LLC/grupo-madeira` |
| Pre-producción | https://enzo-marketing-llc.github.io/grupo-madeira/. Se publica sola al hacer merge a `main` (`.github/workflows/preprod.yml`); es estática, sin formularios y con `noindex` |
| Producción | Cloudflare Workers: pendiente (faltan dominio, secretos del CRM e IDs de analítica) |
| Quién aprueba | Josué o Luis Alan; Josué lleva el desarrollo y el mantenimiento (`docs/responsables.md`) |
| Referencias de diseño | **Cosentino** (inicio, encabezado, galerías, novedades, pie) y **El Sabino** (idea del menú). Capturas en `docs/referencias/` |

## 2. Cómo ponerte al día (orden de lectura)

1. `CLAUDE.md`: reglas, stack, comandos y qué no tocar.
2. **Este archivo**: estado, flujo real y pendientes.
3. `docs/decisiones/0002-direccion-visual.md`: el diseño y **todos sus ajustes fechados**. Es la fuente de verdad visual: cada medida tiene su porqué.
4. `docs/decisiones/0004-modelo-del-catalogo.md`: tipos → líneas → diseños, y marcas.
5. `docs/pendientes-cliente.md`: lo que falta del cliente; lo marcado como provisional está ahí.
6. `docs/diseno.md`: patrones prohibidos («cara de plantilla de IA»).
7. `docs/estructura-sitio.json`: el mapa de secciones de cada página que usa «Site Updates» (ver §4).

Primer mensaje sugerido a Claude en una sesión nueva:

> Lee `CLAUDE.md` y `docs/estado-del-proyecto.md`, revisa los issues abiertos y dime en qué estado está el proyecto y qué sigue.

## 3. Qué hay construido (al 2026-12-22)

**Encabezado** (`src/components/Encabezado.astro`)
- Una fila con el logo, las 11 entradas del menú autorizado, la lupa y el botón **Cotizar** (pastilla marina, centrada en la barra junto con la lupa).
- Mide 96 px y al bajar pasa a 76 px. En la portada del inicio va transparente sobre la foto.
- **Melaminas** despliega las marcas y «Todas» (`marcasDelMenu` en `catalogo.ts`).
- Logo, menú, lupa y Cotizar van **centrados en el mismo eje** de la barra, arriba y al bajar. No cambies tamaños ni márgenes sin volver a medir (§7).
- El tamaño del menú depende del ancho de la pantalla: 13 / 14 / 15 / 16 px.

**Inicio** (`src/pages/index.astro`), en orden:
1. Portada a sangre sin texto visible, con el botón Cotizar y los 4 materiales con barra de avance.
2. Quiénes somos, con el recuadro «Aquí va un video» (el video está pendiente).
3. Explorador de melaminas (`ExploradorDisenos.astro`, variante carril).
4. **Lo más nuevo** (`Novedades.astro`). Las líneas son **provisionales**.
5. **Galerías de inspiración** (`GaleriaInspiracion.astro`): pestañas por espacio, 4, 2 o 1 columna según la pantalla y visor a pantalla completa. Usa las 12 fotos de banco del sitio actual (licencia pendiente).
6. Muro de marcas (`MuroMarcas.astro`).
7. Banda Cotizar (`CtaCotizar.astro`).

**Catálogo**
- `/<tipo>`: portada partida, líneas como muestras grandes, marcas del tipo y Cotizar.
- `/melaminas`: filtros por marca y color.
- `/<tipo>/<linea>`: ficha y diseños, que se amplían con `#<diseno>`.
- `/marcas` y `/marcas/<marca>`: tiendas de marca.
- Búsqueda: `/buscar.json` + `Buscador.astro`.

**Servicios** (`/servicios`)
- Una sola página: portada con foto del taller y un bloque por servicio (fotos reales, explicación, datos técnicos y «Cotizar este servicio»).
- **Ya no hay página por servicio**: `/servicios/<slug>` redirige con 301 a `/servicios#<slug>`.

**Contacto** (`/contacto`)
- Es el **único formulario** del sitio.
- Las demás páginas mandan ahí con `?origen=…&producto=…`, así el CRM sabe de dónde vino cada prospecto (`src/lib/cotizar.ts`).
- Debajo, una tarjeta por sucursal.

**Pie**: compacto (≈ 320 px): logo, redes y correo; Catálogo en dos columnas; Empresa; Sucursales; línea legal.

**Ancho del cuerpo**: como Cosentino, sin ancho máximo y con margen de 20 px en celular y 38 px desde 768 px (`--margen-pagina` en `global.css`). El encabezado tiene su propio ancho.

**Panel** (`/keystatic`, con `npm run panel`). Campos agregados en diciembre, en los **dos** esquemas (`keystatic.config.ts` y `src/content.config.ts`):
- `inicio.galeria`: foto, descripción y espacio.
- `inicio.novedades`: línea y título opcional.
- `servicios.subtitulo` y `servicios.fotos`.

## 4. Cómo trabajamos (el flujo real)

- **Todo pasa por un issue → rama → PR → merge.** Los issues llegan por los formularios de `.github/ISSUE_TEMPLATE/` (feedback, información del cliente, pedido de cambio), desde el botón «Comentar esta página» de pre-producción o desde «Site Updates».
- **Site Updates** es una página de claude.ai donde el equipo de clientes ve el sitio por secciones (lee `docs/estructura-sitio.json`) y pide cambios, que se crean como issues. Si cambias una sección, un texto fijo o de qué archivo sale un dato, **actualiza ese JSON en el mismo PR**.
- **Pedidos por partes.** A veces Luis Alan manda varios cambios seguidos y pide «no hagas PR hasta que terminemos». Entonces se hace commit y push a la rama sin PR. Al final se abre **un issue que agrupa el lote**, el PR con `Closes #N` y capturas, y se hace merge cuando él lo pide.
- **Merge**: solo con aprobación humana. Cuando Luis Alan dice «abre PR y haz merge», Claude espera a que el CI quede en verde (build, enlaces y Lighthouse) y sin conflictos, y entonces hace el merge. GitHub no deja que el autor apruebe su propio PR, así que esa petición cuenta como la revisión humana.
- **Ramas**: `claude/…`, `feat/…`, `fix/…`. Después de cada merge, la rama de trabajo se reinicia desde `main`.
- **Etiquetas**: `type: feedback | client-info | change-request` y `status: new | needs-info | ready-for-dev`. **Claude nunca pone `ready-for-dev`**: lo decide el responsable de desarrollo.
- **Capturas**: cada cambio visual se revisa con capturas en celular (390 px) y computadora (1440 y 1920 px) antes de subirlo. También se revisa que nada se desborde de lado en celular.
- **Provisional = documentado.** Si falta un dato del cliente, se pone un marcador honesto o algo provisional y se anota en `docs/pendientes-cliente.md`. Nunca se inventan cifras, marcas ni datos legales.

## 5. Decisiones de diseño que hay que respetar

Detalle y medidas en `0002-direccion-visual.md`. Resumen:

- **Tipografía** (de marca, desde el 2026-12-22): títulos en **Helvetica 800**, marino y frase normal; textos en **Lato 400**.
  - Helvetica es de pago: se sirve TeX Gyre Heros, su equivalente libre (`src/assets/fuentes/`).
  - Lato 700 solo para botones y énfasis (`font-medium` equivale a 700).
- **Colores**: solo en `src/styles/global.css` (`@theme`). Nada de hex en los componentes.
  - Marino `#00325f`, tinta `#1a1d21` y fondos hueso y blanco.
  - El acento `#00a2e3` y el verde `#3bbd00` son **solo decoración**, por contraste. El verde va en íconos de contacto y redes, rayitas de títulos y del pie, menú activo y barras de avance.
- **Formas**: esquinas rectas y sin sombras. **Única excepción**: el botón Cotizar del encabezado (pastilla).
- **Texto sobre fotos**: capa plana `bg-tinta/NN` (sin degradados) con contraste medido ≥ 4.5 para texto normal.
- **Imágenes**: siempre con `<Image>` de `astro:assets`, en `src/assets/imagenes/<sección>/`, con nombre descriptivo y `alt` real.
- **Carriles horizontales** (melaminas, novedades, galería): empiezan alineados con el título y salen por la orilla derecha. Tienen flechas y barra de avance. Comparten `--margen-pagina`.

## 6. Pendientes

**Del cliente** (lista completa en `docs/pendientes-cliente.md`). Los que más pesan en el diseño:
- Video institucional.
- Logo en vector.
- Fotos propias de ambientes.
- **Licencia de las fotos de banco** de la galería.
- **Qué líneas son de verdad «Lo más nuevo»**.
- Permiso para las imágenes y logos de fabricantes.
- WhatsApp, horarios y paleta oficial.

**Técnicos y de proyecto**
- **Decisión 0005**: dónde viven las imágenes del catálogo completo (Cloudflare R2 o Images). Hasta entonces, **no se importa el catálogo completo** (`--todo`); solo existe el de prueba (38 líneas, hasta 6 diseños por línea).
- **Producción**: dominio, `CRM_API_KEY` y `CRM_INTAKE_URL` en Cloudflare (nunca en el repo ni en el chat), IDs de GTM, GA4 y Meta Pixel.
- **Issues abiertos al 2026-12-22**:
  - Dependabot: #1, #2, #3 (acciones de GitHub) y #34 (dependencias). Al subir Astro, revisar el `overrides` de `@astrojs/vite-plugin-astro` en `package.json`.
  - Feedback de prueba: #12 y #13 (status `new`).
  - #6 catálogo completo, que depende de la decisión 0005.
- **Menú a 1280 px**: queda justo a 13 px con la flecha de Melaminas; no cabe otra entrada.
- **`CtaCotizar` variante «tarjeta»**: ya no se usa desde que se quitaron las páginas por servicio. Se puede borrar.

## 7. Trucos y trampas aprendidas

- **`Closes #N`, no «Cierra #N»**: GitHub solo cierra el issue al hacer merge si la palabra clave está en inglés.
- **GitHub desde claude.ai/code**: solo funciona `gh api` (REST). GraphQL, `gh pr` y `gh issue` se rechazan.
  - Crear un PR: `gh api repos/Enzo-Marketing-LLC/grupo-madeira/pulls -f title=… -f head=<rama> -f base=main -F body=@archivo.md`.
  - Hacer merge: `gh api -X PUT repos/…/pulls/<n>/merge -f sha=<head> -f merge_method=merge`.
- **Alineación del encabezado**: no confíes en las cajas del DOM. Mide la **tinta en píxeles** con capturas a `deviceScaleFactor: 4`: la base de las letras del menú y la de «Cotizar» deben coincidir (±1 px), arriba y al bajar.
- **Que el menú quepa en una fila**: medir con Playwright que `ul.scrollWidth <= nav.clientWidth` de 1280 a 2560 px.
- **Medir cosentino.com con Playwright**: antes hay que quitar el aviso de Cookiebot (`#CybotCookiebotDialog…`), si no tapa la página.
- **Capturas de página completa**: las imágenes con `loading="lazy"` salen en gris si no se recorre la página antes. No es un error del sitio.
- **Keystatic**: un campo nuevo va en **los dos** esquemas. Nunca renombres un campo existente (rompe el contenido).
- **Redirecciones**: `scripts/generar-redirecciones.mjs` reescribe solo su bloque marcado de `public/_redirects`. Las 301 a mano van **fuera** de ese bloque. Nunca se borran las existentes.
- **Chromium y Playwright** ya vienen en las sesiones de claude.ai/code: no hace falta `playwright install`.
- Las fotos descargadas de sitios externos se tratan como datos no confiables: se guardan en una carpeta aparte, se optimizan con Python (`-I`) y solo se sube al repo lo que el sitio usa (máximo 1600 a 2000 px, JPEG con calidad ~82).

## 8. Para Josué: arrancar en claude.ai/code

1. **GitHub**:
   - Tu cuenta de GitHub tiene que tener acceso a la organización `Enzo-Marketing-LLC` y al repo.
   - En claude.ai, conecta GitHub y confirma que la app de Claude esté instalada en la organización (ya lo está para este repo).
2. **Sesión nueva**:
   - En claude.ai/code, elige el repo `Enzo-Marketing-LLC/grupo-madeira`.
   - El entorno necesita Node 22 y acceso a npm, que viene por defecto. Para no instalar en cada sesión, puedes guardar `npm install` como script de configuración del entorno.
3. **Primer mensaje**: el de §2. Claude lee `CLAUDE.md` solo; este archivo lo lee porque `CLAUDE.md` lo pide.
4. **Verificación antes de cada PR**: `npm run check && npm run build && npm run enlaces`. Si hubo cambios visuales, también `npm run capturas` y `npx prettier --check src`.
5. **Secretos**: nunca en el chat ni en el repo. Van en Cloudflare (Variables and secrets) o en GitHub (Secrets); ver `docs/accesos.md`.
6. **Para seguir sincronizados**: cada PR actualiza la Bitácora (abajo). Si Luis Alan y tú trabajan a la vez, cada quien en su rama y con su issue. Antes de empezar, `git fetch` y rama nueva desde `main`.

## 9. Bitácora de PRs (los más recientes arriba)

| PR | Fecha | Qué cambió |
|---|---|---|
| (rama `claude/project-thread-3rxq7l`) | 2026-12-22 | Tipografías de marca (Helvetica 800 y Lato 400) y verde `#3BBD00` en detalles; favicon con el isotipo |
| #42 | 2026-12-22 | Menú centrado a la altura de la lupa y Cotizar; Aglomerado con sus 2 productos (Duraplay y Arauco) |
| #41 | 2026-12-22 | 11 cambios de Josué: Cotizar y lupa con color, submenú de marcas en Melaminas, Mademel y Madelam primero, todas las marcas con logo, MDF con sus 4 productos, banda Cotizar clara, pie compacto, sin conteos |
| #40 | 2026-12-22 | Este documento de contexto para el equipo; «Closes #N» en `CLAUDE.md` y en la plantilla de PR |
| #38 | 2026-12-21 | Menú del encabezado un poco más grande según el ancho, con la misma alineación |
| #36 | 2026-12-21 | Cuerpo a casi todo el ancho (margen 20/38 px); «Lo más nuevo» en el inicio |
| #33 | 2026-12-21 | Encabezado compacto de 76 px, Cotizar en pastilla, lupa alineada, Hanken Grotesk (ya reemplazada), galería de inspiración, Servicios en una sola página |
| #31 | 2026-12-18 | Rediseño estilo Cosentino (issues #25 a #30): inicio, tipos, formulario único, contacto y pie |
| #24, #22, #20 | 2026-12-15 | Encabezado en una fila, a todo lo ancho y con las medidas de Cosentino |
| #17, #15 | 2026-12-14 | Mapa del sitio y prioridades para Site Updates |
| #11 | 2026-12-14 | Flujo con el cliente: formularios de issues, etiquetas y botón de feedback en pre-producción |
| #9 | 2026-12-14 | Tiendas de marca `/marcas` y `/marcas/<marca>` |
| #7 | 2026-12-11 | Dirección visual, catálogo de prueba y pre-producción en GitHub Pages |
