# Mapa del sitio · Grupo Madeira

> URLs del catálogo **implementadas** (decisión 0004 aceptada el 2026-12-11). Basado en el menú autorizado (`docs/marca/estructura-menu-autorizada.png`) y en la decisión `0004-modelo-del-catalogo.md`.

## Menú principal

Melaminas · MDF · Aglomerado · Triplay · Maderas · Piedras y Cuarzo · Herrajes y complementos · Más productos · Servicios · Ambientes · Contacto

**Una sola barra, sin submenús** (Luis Alan, 2026-12-11). Las tiendas de marca (`/marcas`) no van en el menú: se entra desde el filtro de marca de Melaminas, la página de cada línea, el pie de página y el buscador. Cada elemento abre su página; las líneas, marcas y colores se filtran dentro de ella. Estilo de la barra: ver `docs/decisiones/0002-direccion-visual.md`.

| Elemento del menú | URL (propuesta) |
|---|---|
| Melaminas | `/melaminas` |
| MDF | `/mdf` |
| Aglomerado | `/aglomerado` |
| Triplay | `/triplay` |
| Maderas | `/maderas` |
| Piedras y Cuarzo | `/piedras-y-cuarzo` |
| Herrajes y complementos | `/herrajes-y-complementos` |
| Más productos | `/mas-productos` |
| Servicios | `/servicios` |
| Ambientes | `/ambientes` |
| Contacto | `/contacto` |

## Páginas

| URL (propuesta) | Página | Fuente del contenido | Formulario (`form`) |
|---|---|---|---|
| `/` | Inicio | `src/content/ajustes/inicio.json` | `inicio` |
| `/melaminas` | Todos los diseños de melamina, filtro por color y marca | `src/content/disenos/` | — |
| `/<tipo>` | Tipo de material (MDF, aglomerado, triplay, maderas, piedras y cuarzo, herrajes, más productos) | `src/content/tipos/` + `lineas/` | — |
| `/<tipo>/<linea>` | Línea (ej. Arauco, Gizir Technomatt) con ficha técnica y sus diseños | `src/content/lineas/<slug>.md` | `cotizar-<linea>` |
| `/<tipo>/<linea>#<diseno>` | Diseño: se amplía en la página de su línea (sin página propia mientras el cliente no lo pida) | `src/content/disenos/` | `cotizar-<linea>` |
| `/marcas` | Directorio de marcas (muro de logos); la marca propia va primero. Solo marcas con líneas publicadas | `src/content/marcas/` | — |
| `/marcas/<marca>` | Tienda de la marca: banda con su color y logo, sus líneas y diseños en todos los tipos, otras marcas | `src/content/marcas/` + `lineas/` + `disenos/` | `marca-<marca>` |
| `/servicios` (cada servicio en `/servicios#<slug>`) | Corte, dimensionado, enchapado de cantos, enchapado de tableros, CNC, todo en una página; `/servicios/<slug>` redirige con 301 a su bloque | `src/content/servicios/` | `servicio-<slug>` (y `servicios` en la banda final) |
| `/ambientes` | Ambientes: marcador honesto hasta tener fotos | `src/content/paginas/ambientes.md` | — |
| `/buscar.json` | Índice de búsqueda del catálogo (no es página) | `src/pages/buscar.json.ts` | — |
| `/nosotros` | Empresa | `src/content/paginas/nosotros.md` | — |
| `/sucursales` o dentro de `/contacto` | Matriz, Gómez Palacio, Durango, CEDIS | `src/content/ajustes/sitio.json` | — |
| `/contacto` | Contacto y cotización | `src/pages/contacto.astro` | `contacto` |
| `/aviso-de-privacidad`, `/aviso-legal`, `/cookies`, `/terminos` | Legales | `src/content/paginas/` | — |
| `/gracias` | Gracias (no indexada) | `src/pages/gracias.astro` | — |
| `/keystatic` | Panel de edición | `keystatic.config.ts` | — |

## Redirecciones desde el sitio anterior

Inventario completo en `docs/sitio-anterior/urls-paginas.txt` (32), `urls-productos.txt` (75) y `urls-categorias.txt` (20). Cada una necesita una 301 en `public/_redirects` cuando estén definidas las URLs nuevas. Prioridad: las que tengan tráfico en Search Console (pendiente del cliente).

| URL anterior (WordPress) | URL nueva | Estado |
|---|---|---|
| `/producto/<slug>/` (74) | `/<tipo>/<linea>` | ✅ `scripts/generar-redirecciones.mjs` |
| `/categoria-producto/…` (20) | `/<tipo>` o `/<tipo>/<linea>` | ✅ |
| `/tienda/`, `/catalogo/`, `/proximamente-catalogo/` | `/melaminas` | ✅ |
| `/carrito/`, `/finalizar-compra/`, `/mi-cuenta/`, `/cotizacion/` | `/contacto` | ✅ |
| `/nosotros/`, `/servicios/`, `/contacto/` | misma ruta sin diagonal | ⏳ |
| `/privacidad/`, `/aviso-legal/`, `/cookies/`, `/terminos/` | rutas legales nuevas | ⏳ |
| Páginas de herrajes y tableros (`/blum-2/`, `/sistemas-*`, `/tableros-*`, `/complementos/`) | su tipo o línea | ✅ |
| `/amerock/`, `/cubiertas/`, `/tableros-acusticos/`, `/tarjeta-de-presentacion/` | [POR DEFINIR con el cliente] | ⏳ |
