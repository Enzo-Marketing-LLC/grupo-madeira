# Mapa del sitio · Grupo Madeira

> **Propuesta** basada en el menú autorizado (`docs/marca/estructura-menu-autorizada.png`) y en la decisión `0004-modelo-del-catalogo.md` (también propuesta). Las rutas de la plantilla (`/productos/…`) se sustituyen cuando se implemente el modelo del catálogo.

## Menú principal

Melaminas · MDF · Aglomerado · Triplay · Maderas · Piedras y Cuarzo · Herrajes y complementos · Más productos · Servicios · Ambientes · Contacto

**Una sola barra, sin submenús** (Luis Alan, 2026-12-11). Cada elemento abre su página; las líneas, marcas y colores se filtran dentro de ella. Estilo de la barra: ver `docs/decisiones/0002-direccion-visual.md`.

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
| `/<tipo>/<linea>/<diseno>` | Diseño [POR CONFIRMAR si lleva página propia] | `src/content/disenos/` | `cotizar-<linea>` |
| `/marcas` y `/marcas/<marca>` | Todas las marcas (fuera del menú; se enlaza desde el pie y desde los filtros) [POR CONFIRMAR si se publica] | `src/content/marcas/` | — |
| `/servicios` y `/servicios/<slug>` | Corte, dimensionado, enchapado de cantos, enchapado de tableros, CNC | `src/content/servicios/` | `servicio-<slug>` |
| `/ambientes` | Ambientes (inspiración) | [POR DEFINIR] | — |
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
| `/producto/<slug>/` (75) | `/<tipo>/<linea>` | ⏳ al implementar el catálogo |
| `/categoria-producto/…` (20) | `/<tipo>` o `/marcas/<marca>` | ⏳ |
| `/tienda/`, `/shop/`, `/catalogo/` | `/melaminas` o Inicio [POR DEFINIR] | ⏳ |
| `/carrito/`, `/finalizar-compra/`, `/mi-cuenta/` | `/contacto` (si no hay venta en línea) | ⏳ |
| `/nosotros/`, `/servicios/`, `/contacto/` | misma ruta sin diagonal | ⏳ |
| `/privacidad/`, `/aviso-legal/`, `/cookies/`, `/terminos/` | rutas legales nuevas | ⏳ |
| Páginas de herrajes (`/blum-2/`, `/amerock/`, `/sistemas-*`, `/tableros-*`, `/mdf/`, `/complementos/`, `/cubiertas/`) | su tipo o marca | ⏳ |
