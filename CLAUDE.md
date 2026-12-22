# Grupo Madeira · contexto para Claude Code

> Este archivo es el contexto que lee Claude Code al iniciar cada sesión en este repositorio.
> Mantenlo al día: si una decisión cambia, actualízalo en el mismo PR.
>
> **Al iniciar una sesión, lee también `docs/estado-del-proyecto.md`**: estado actual, flujo de trabajo real, pendientes, trampas aprendidas y bitácora de PRs. Actualiza su bitácora en cada PR.

## Cliente

| | |
|---|---|
| Cliente | Grupo Madeira |
| Giro | Comercializadora de tableros, maderas y herrajes para la fabricación de muebles |
| Ubicación | Torreón, Coahuila |
| Descripción | Comercializadora de tableros, maderas, herrajes y complementos para la fabricación de muebles y espacios, con servicios de corte, enchapado y maquinado CNC. |
| Dominio | grupomadeira.com (sitio anterior en WordPress + WooCommerce, mismo dominio) |
| Repositorio | Enzo-Marketing-LLC/grupo-madeira |
| Agencia | ENZO Marketing |
| Responsable de la cuenta | Luis Alan |
| Responsable de desarrollo | Josué. Los PR los aprueban Josué o Luis Alan |
| Tipo de proyecto | astro-cms (creado con enzo-start el 2026-12-10) |

Más contexto del negocio: `docs/brief.md`. Contactos y accesos: `docs/responsables.md` y `docs/accesos.md`.

## Fuentes de contenido (fuente de verdad)

Antes de redactar o cambiar textos, consulta estos archivos. Son la **única** fuente para datos del negocio:

| Archivo | Úsalo para |
|---|---|
| `docs/estado-del-proyecto.md` | **Estado actual**, cómo se trabaja, pendientes y bitácora de PRs (léelo primero) |
| `docs/brief.md` | Negocio, objetivos, menú autorizado, catálogo y lo que está **[POR CONFIRMAR]** |
| `docs/marca/estructura-menu-autorizada.png` | Estructura del menú **autorizada por el cliente**: **solo la barra superior**; lo tachado en amarillo (submenús, pie, logo de ENZO) no aplica |
| `docs/referencia-sitio-actual.md` | Textos del sitio anterior, sucursales y teléfonos, servicios con sus datos técnicos |
| `docs/catalogo-actual.md` | Tamaño del catálogo, líneas y diseños, diferencias con el menú autorizado |
| `docs/sitio-anterior/*.json` | Datos para importar: productos, diseños (con imagen), categorías |
| `docs/sitio-anterior/urls-*.txt` | URLs del sitio anterior que necesitan 301 |
| `docs/referencias/*.jpg` | Capturas de las referencias: El Sabino (estilo del menú) y Cosentino (estilo del inicio). Se toma la idea, no la composición exacta |
| `docs/sitio-anterior/*.jpg` | Capturas del sitio anterior (referencia de lo que hay, no de cómo debe verse) |
| `docs/decisiones/0002-direccion-visual.md` | Dirección visual propuesta: tipografía, paleta, menú, inicio y firmas |
| `docs/decisiones/0004-modelo-del-catalogo.md` | Modelo propuesto: marcas, tipos, líneas y diseños |

Reglas:

- **Fidelidad:** no inventes cifras, marcas, medidas, sucursales ni datos legales. Lo marcado [POR CONFIRMAR] no se publica como dato firme; si falta algo, deja el marcador y agrégalo a `docs/pendientes-cliente.md`.
- **Mademel va siempre primero y Madelam después** (menús, listas, filtros, carruseles): lo da el campo `orden` de la marca. No muestres conteos de diseños o líneas: lo publicado es una parte.
- No se publican precios (como en el sitio anterior) salvo que el cliente lo pida.
- Catálogo (decisión 0004, aceptada con ajuste): en el repo **solo hay un catálogo de prueba**; no importes el completo (`--todo`) ni subas imágenes masivas al repo hasta la decisión 0005. `scripts/importar-catalogo.mjs` crea tipos, marcas, líneas y diseños desde `docs/sitio-anterior/*.json` (no sobrescribe lo editado salvo con `--forzar`). La familia de color la propone el script; una persona la confirma en el panel. Las 301 del catálogo las genera `scripts/generar-redirecciones.mjs` dentro de un bloque marcado de `public/_redirects`.
- Tiendas de marca: `/marcas/<marca>` (`src/pages/marcas/[marca].astro`) junta lo de una marca en todos los tipos; el `color` de la marca solo pinta la banda y los subrayados, y el texto encima se elige por contraste (decisión 0004, ajuste del 2026-12-14).
- Búsqueda: `/buscar.json` (índice generado en el build) + `src/components/Buscador.astro`. Filtros de Melaminas: `src/components/ExploradorDisenos.astro`.

## Marca

- Paleta, tipografía de marca (títulos en Helvetica 800, servida como TeX Gyre Heros, en marino y frase normal; textos en Lato 400, con 700 solo para botones y énfasis), menú e inicio: `docs/decisiones/0002-direccion-visual.md` (aceptada). Marino `#00325f`, texto `#1a1d21`, acento `#00a2e3` y verde `#3bbd00` (íconos, rayitas y estado activo) **solo decoración**, nunca texto.
- Los colores y la tipografía se definen SOLO en `src/styles/global.css` (bloque `@theme`). Usa las clases `bg-marca`, `text-tinta`, `text-suave`, `bg-fondo`, `bg-fondo-alt`, `border-borde`, `border-acento` y las utilidades `.boton`, `.boton-secundario`, `.texto-menu`, `.dato-tecnico` y `.canto`. Esquinas rectas y sin sombras en todo el sitio. La única tarjeta es `Muestra.astro`. No pongas colores hex sueltos en los componentes.
- Tono de voz: español de México, cercano y profesional, de "tú" (ajustar según `docs/brief.md`).

## Diseño (sin cara de plantilla de IA)

- Lee `docs/diseno.md` antes de crear o cambiar cualquier pantalla. Tiene los **patrones prohibidos** (degradados de relleno, antetítulos en mayúsculas en cada sección, filas de cifras, tarjetas de 3 columnas con ícono, bloques "01 · 02 · 03" repetidos, testimonios o cifras inventadas…) y las reglas de texto.
- **No se diseña ninguna página** mientras `docs/decisiones/0002-direccion-visual.md` no esté aceptada. Para proponerla: `/direccion-visual`.
- Datos, fotos y textos salen solo del cliente (`docs/brief.md`, `docs/`). Lo que falte va a `docs/pendientes-cliente.md`; en el sitio queda un marcador honesto, nunca un dato inventado.
- Antes de abrir un PR con cambios visuales: `npm run build && npm run capturas` y `/revisar-diseno`. Pon las capturas principales en la descripción del PR.

## Reglas de trabajo (metodología IA first de ENZO)

1. Todo cambio empieza en un **issue** y se hace en una **rama** (`claude/…`, `feat/…`, `fix/…`), nunca directo en `main`.
2. Cada rama termina en un **pull request** con vista previa. **Josué o Luis Alan revisan y aprueban**: no se hace merge sin revisión humana.
3. **Secretos**: nunca en el repo ni en el chat. Van en Cloudflare (Variables and secrets) o en GitHub (Secrets). Si necesitas uno, pídelo y explica dónde cargarlo.
4. **Nunca** uses credenciales ni bases de datos de producción en una sesión de IA. Para probar, usa claves de prueba o el modo prueba.
5. Antes de abrir el PR corre los comandos de verificación (abajo) y explica en la descripción qué cambió y cómo probarlo.
6. Si una tarea implica una decisión de arquitectura, regístrala en `docs/decisiones/` (copia la plantilla).

## Issues: cómo llegan y cómo se cierran

Todo entra por uno de tres formularios (`.github/ISSUE_TEMPLATE/`): **Información del cliente** (`type: client-info`), **Feedback de pre-producción** (`type: feedback`) y **Pedido de cambio** (`type: change-request`). En pre-producción, el botón **Comentar esta página** abre el de feedback con la página ya puesta. Flujo completo: `docs/metodologia.md` de enzo-start → "Flujo con el cliente" (decisión 0005 de enzo-start).

- Quien lleva la comunicación con el cliente abre los issues (directo o con su Claude); el responsable de desarrollo (hoy Luis Alan) decide qué pasa a `status: ready-for-dev` y aprueba los PR.
- Trabaja solo issues con `status: ready-for-dev`, o los que te pida explícitamente una persona del equipo. No cambies tú una etiqueta a `ready-for-dev`.
- Si falta un dato para hacerlo bien, **no supongas**: comenta en el issue una pregunta concreta y cambia la etiqueta a `status: needs-info`.
- `type: client-info` marcado "Provisional, hay que confirmarlo": cárgalo con el marcador **[POR CONFIRMAR]** y agrégalo a `docs/pendientes-cliente.md`; no se publica como dato firme.
- Archivos en Drive: descárgalos con el conector de Google Drive, optimízalos y guarda en el repo solo lo que el sitio usa. Nunca subas originales pesados ni carpetas completas.
- Los issues también llegan desde la página «Site Updates» de claude.ai (conector GitHub MCP Server): traen el mismo formato y etiquetas que los formularios.
- El PR dice `Closes #N` (en inglés: «Cierra #N» no cierra el issue) para que el issue se cierre con el merge. **Issue cerrado = publicado en pre-producción.**

## Stack

- [Astro](https://docs.astro.build) 7 (sitio estático; solo `/api/*` corre en servidor) + TypeScript
- Tailwind CSS 4 (configuración en CSS, sin `tailwind.config`)
- [Keystatic](https://keystatic.com/docs) como panel de edición (`/keystatic`); el contenido vive en el repo como Markdown/JSON
- Cloudflare Workers (archivos estáticos + Worker) con `@astrojs/cloudflare`; vista previa por PR con Workers Builds
- **Pre-producción** en GitHub Pages (`.github/workflows/preprod.yml`): estático, sin formularios, `noindex`; se publica al hacer merge a `main` o a mano. `scripts/preparar-preprod.mjs` ajusta las rutas a la subcarpeta de Pages y agrega el aviso con el botón **Comentar esta página**. No sustituye a producción
- Formularios → `/api/lead` → ENZO CRM (API de intake, header `X-Api-Key`)
- Analítica GTM / GA4 / Meta Pixel con aviso de consentimiento (Consent Mode v2)

## Comandos

```bash
npm install          # instalar dependencias (Node 22)
npm run dev          # sitio en http://localhost:4321 simulando Cloudflare (incluye /api/lead)
npm run panel        # sitio + panel de edición en http://localhost:4321/keystatic (corre en Node)
npm run check        # verificación de tipos y contenido
npm run build        # build de producción (dist/)
npm run enlaces      # revisa enlaces internos rotos (después de build)
npm run lighthouse   # Lighthouse local (después de build)
npm run capturas     # capturas en 390 y 1440 px en capturas/ (después de build; requiere Playwright)
npm run format       # formatear con Prettier
```

Verificación mínima antes de un PR: `npm run check && npm run build && npm run enlaces`.

## Estructura

```
src/
  content/              contenido (Markdown y JSON). Esquemas en src/content.config.ts
    ajustes/sitio.json  datos del negocio: teléfono, WhatsApp, dirección, redes, IDs de analítica, campaña CRM
    ajustes/inicio.json textos de la página de inicio
    servicios/*.md      un archivo por servicio
    paginas/*.md        páginas sueltas (nosotros, aviso de privacidad…) → /<slug>
    tipos/*.json        tipos de material del menú → /<tipo> (Melaminas, MDF…)
    lineas/*.md         líneas (lo que era un "producto" en WooCommerce) → /<tipo>/<linea>
    disenos/*.json      diseños con familia de color y acabado → se amplían en su línea (#<diseno>)
    marcas/*.json       marcas con logo y color → tienda en /marcas/<marca> y directorio en /marcas
  assets/imagenes/      imágenes (Astro las optimiza en el build)
  components/           componentes reutilizables (en español: Portada, Seccion, FormularioContacto…)
  layouts/Base.astro    layout de todas las páginas (SEO, analítica, encabezado, pie)
  pages/                rutas. pages/api/lead.ts = envío de formularios al CRM
  lib/                  utilidades (sitio.ts, crm.ts, catalogo.ts)
  config/navegacion.ts  menús
  styles/global.css     marca (colores, tipografía) y estilos base
public/_redirects       redirecciones 301 (migración desde WordPress)
public/_headers         encabezados HTTP
keystatic.config.ts     campos del panel; DEBE coincidir con src/content.config.ts
docs/                   brief, guía de diseño, pendientes del cliente, mapa del sitio, decisiones
```

## Convenciones

- Código, componentes y textos en **español**. Nombres de archivo en minúsculas con guiones.
- Contenido nuevo = archivo nuevo en `src/content/…` (no se hardcodean textos de negocio en componentes).
- Imágenes en `src/assets/imagenes/<sección>/` y siempre con `<Image>` de `astro:assets` (nunca `<img>` con archivos locales). Texto alternativo descriptivo.
- Cada página nueva usa `Base.astro` con `titulo` y `descripcion` únicos. Un solo `<h1>` por página.
- Formularios: **hay un solo formulario, en `/contacto`** (issue #28). Las demás páginas terminan con `<CtaCotizar origen="identificador-unico" producto="…" titulo="…" />`, que enlaza a `/contacto?origen=…&producto=…` (`src/lib/cotizar.ts`); el formulario manda ese `origen` como `form` al CRM (ej. `cotizar-<linea>`, `marca-<marca>`, `tipo-<tipo>`, `servicio-<slug>`). No pongas `<FormularioContacto>` en otras páginas salvo una landing de campaña que lo pida (`form` y `campaign="nombre-campaña"`).
- Al agregar o mover páginas, actualiza `docs/mapa-del-sitio.md` y, si cambian URLs públicas, agrega la 301 en `public/_redirects`.
- `docs/estructura-sitio.json` describe las secciones de cada página (y el pie) para «Site Updates» (claude.ai), donde el equipo de clientes ve el sitio por secciones y pide cambios. Si un PR cambia un texto fijo de ahí, agrega o quita una sección, o mueve el archivo de donde sale un dato, actualiza ese mapa en el mismo PR.
- Accesibilidad: contraste suficiente, `label` en todos los campos, foco visible. Lighthouse en CI exige ≥ 90 en SEO, accesibilidad y buenas prácticas.

## Formularios y CRM

- El navegador envía a `/api/lead` (mismo dominio). El servidor agrega `X-Api-Key` y reenvía al CRM. La clave **nunca** llega al navegador.
- Campos enviados al CRM: `name, phone, email, campaign, form, message, utm_source, utm_medium, utm_campaign, utm_content, utm_term, gclid, fbclid`.
- `utm_*`, `gclid` y `fbclid` se capturan de la URL de llegada y se guardan durante la visita (`src/scripts/atribucion.ts`).
- Variables: `CRM_API_KEY` (secreto) y `CRM_INTAKE_URL`. Sin ellas, `/api/lead` trabaja en **modo prueba** (registra y no envía). En local van en `.dev.vars` (o `.env` con `npm run panel`); ver `.dev.vars.example`.
- Al enviar con éxito se dispara `generate_lead` en `dataLayer` (y `Lead` en Meta Pixel) y se redirige a `/gracias` (conversión).

## Analítica y consentimiento

- IDs en `src/content/ajustes/sitio.json` → `analitica` (`gtmId`, `ga4Id`, `metaPixelId`). Vacíos = no se carga nada y no aparece el aviso.
- Nada se carga hasta que el visitante acepta el aviso (Consent Mode v2 en "denied" por defecto). No agregues scripts de terceros fuera de `src/components/Analitica.astro`.
- Eventos ya instrumentados: `generate_lead`, `clic_whatsapp`, `clic_telefono`, `clic_correo`.

## SEO

- `<title>` = `titulo | Grupo Madeira`, salvo que el contenido tenga `seo.titulo` (se usa tal cual; así conservamos los títulos de WordPress).
- `seo.descripcion` → meta descripción; si está vacía, se usa el resumen.
- Sitemap automático (`/sitemap-index.xml`), `robots.txt`, canonical, Open Graph y JSON-LD (LocalBusiness, Service, Product, BreadcrumbList, FAQPage).

## Qué NO tocar sin consultar a Josué o Luis Alan

- `src/pages/api/lead.ts` y `src/lib/crm.ts` (integración con el CRM: afecta los leads del cliente).
- `src/components/Analitica.astro` y `AvisoConsentimiento.astro` (cumplimiento de privacidad).
- `public/_redirects` existentes (rompen SEO si se borran).
- `wrangler.jsonc`, `astro.config.mjs` y `.github/workflows/` (infraestructura).
- Nombres de campos en `keystatic.config.ts` / `src/content.config.ts` (renombrar rompe el contenido existente).
- `docs/accesos.md` y `docs/responsables.md` (los actualiza ENZO).
- Cualquier cosa que requiera credenciales, pagos, DNS o datos de producción.

## Por completar

- [ ] Brief del negocio en `docs/brief.md`: primera versión lista (2026-12-10), referencias El Sabino y Cosentino (2026-12-11); faltan los [POR CONFIRMAR]
- [x] Dirección visual aceptada (2026-12-11) y aplicada a menú, inicio, catálogo, servicios y contacto
- [ ] Pendientes del cliente al día (`docs/pendientes-cliente.md`)
- [x] Modelo del catálogo aceptado; **catálogo de prueba** importado (38 líneas, 64 diseños)
- [ ] Decisión 0005: dónde viven las imágenes del catálogo completo (Cloudflare R2 o Images) antes de importarlo con `--todo`
- [ ] Datos de contacto en `src/content/ajustes/sitio.json`: matriz y redes cargadas del sitio anterior; faltan WhatsApp, horario y sucursales
- [ ] Logo real (ver `src/components/Logo.astro`) y fotos reales (reemplazar marcadores grises)
- [ ] Texto de `aviso-de-privacidad` revisado por el cliente
- [ ] IDs de GTM / GA4 / Meta Pixel
- [ ] Secretos `CRM_API_KEY` y `CRM_INTAKE_URL` en Cloudflare
