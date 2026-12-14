# 0004 · Modelo del catálogo (líneas y diseños)

- **Fecha:** 2026-12-10
- **Estado:** aceptada por Luis Alan el 2026-12-11, con el ajuste de abajo (mismo día)
- **Decide:** Luis Alan, con Josué

## Contexto

- El sitio actual tiene 74 productos y 226 diseños (≈ 300 elementos). Con los catálogos completos de proveedores podría llegar a ~2,000 (`docs/catalogo-actual.md`).
- El menú autorizado pide ver **todos los diseños de melamina con filtro por color y marca**, además de navegar por tipo de material.
- En WooCommerce los diseños no son productos: son una cuadrícula dentro de la página de cada línea, sin color ni acabado como dato. Marca y tipo de material están mezclados en las mismas categorías.
- La plantilla `astro-cms` trae un modelo simple: `productos` y `categorias`. No alcanza para filtrar por color y marca.
- El cliente debe poder dar de alta y baja diseños desde el panel (`docs/brief.md`).

## Opciones consideradas

1. **Todo en Keystatic dentro del repo** (contenido en archivos y las imágenes en `src/assets`).
   - A favor: es el stack estándar de ENZO, no cuesta nada extra y cada cambio queda versionado.
   - En contra: con más de ~1,000 imágenes el repositorio y el build crecen mucho (unos 150 KB por muestra).
2. **Keystatic para el contenido + imágenes de diseños en Cloudflare R2 o Cloudflare Images.**
   - A favor: el repo se mantiene ligero aunque el catálogo crezca.
   - En contra: subir imágenes sale del panel, hay un costo mensual (bajo) y es una pieza más que mantener.
3. **CMS en la nube** (Sanity, Storyblok…).
   - A favor: escala sin límite y la edición es cómoda para muchos usuarios.
   - En contra: sale del stack estándar, tiene costo por cliente y el contenido vive fuera del repo.

## Decisión

**Opción 1 mientras el catálogo publicado esté por debajo de ~1,000 diseños**, preparando el paso a la opción 2 sin cambiar el modelo:

- Colecciones nuevas (en `src/content.config.ts` **y** `keystatic.config.ts`):
  - `marcas`: nombre, logo, si es marca propia y descripción.
  - `tipos`: los tipos de material del menú (Melaminas, MDF, Aglomerado, Triplay, Maderas, Piedras y cuarzo, Herrajes y complementos…), con su orden.
  - `lineas`: lo que hoy es un "producto" (Arauco melamina, Gizir Technomatt, Triplay de Okumé…), con marca, tipo, descripción y ficha técnica estructurada (formato, sustrato, espesores, aplicaciones) y PDF.
  - `disenos`: nombre, clave del fabricante, línea, **familia de color** (blancos, grises y negros, maderas claras, maderas medias, maderas oscuras, piedras, colores), acabado (mate, texturizado, alto brillo, supermate, espejo) e imagen de muestra.
- Las páginas de listado filtran **en el navegador** con un índice JSON que se genera en el build, sin servidor ni búsqueda externa. Con 2,000 diseños el índice pesa poco (solo nombre, filtros y miniatura).
- Un script `scripts/importar-catalogo.mjs` crea las líneas y los diseños a partir de `docs/sitio-anterior/*.json`. La familia de color se propone de forma automática (color promedio de la muestra) y **una persona la revisa** en el panel.
- La URL de cada diseño: `/<tipo>/<linea>/<diseno>` [POR CONFIRMAR si cada diseño necesita página propia o basta con la cuadrícula con ampliación; esto cambia el número de páginas y el SEO].

## Consecuencias

- Hay que adaptar las colecciones `productos` y `categorias` que trae la plantilla, antes de cargar contenido. Ahora es barato; después de cargar contenido rompe el panel.
- Cada URL vieja de producto y de categoría (95 en total) necesita su 301 (`docs/mapa-del-sitio.md`).
- Si se superan ~1,000 diseños, o si el build pasa de ~5 minutos, se mueven las imágenes de diseños a R2 o Cloudflare Images (opción 2) con una nueva decisión.
- Para revertir: el modelo es contenido en archivos; se puede volver a `productos` y `categorias` con un script.

## Ajuste del 2026-12-11: catálogo de prueba y las imágenes fuera del repo

Luis Alan señaló que guardar las imágenes de todo el catálogo en el repositorio no es buena práctica. Se acepta y se ajusta así:

- **Se conserva el modelo** (tipos, marcas, líneas y diseños; filtro en el navegador; importación con script). Eso no cambia.
- **Para diseñar y probar solo hay un catálogo de prueba en el repo:** 19 líneas repartidas en todas las secciones del menú y hasta 6 diseños por línea (41 diseños, unos 3 MB de imágenes). Es lo que crea `node scripts/importar-catalogo.mjs` sin opciones.
- **El catálogo completo no se importa al repo.** Por qué:
  - cada imagen que entra a git se queda para siempre en el historial, aunque luego se borre o se reemplace;
  - con ~2,000 diseños serían ~70 MB de originales y varios miles de variantes que el build tiene que procesar cada vez;
  - el panel (Keystatic) guarda cada imagen subida como un commit, así que el repo crecería con cada cambio del cliente.
- **Antes de cargar el catálogo real** se escribe la decisión `0005` sobre dónde viven las imágenes. Lo más probable: **Cloudflare R2** (almacenamiento de archivos, ya estamos en Cloudflare) o **Cloudflare Images** (además las redimensiona). En el repo quedarían solo los datos (nombre, línea, color, URL de la imagen) y el panel o un script subiría las imágenes al almacenamiento. Hay que definir con Josué cómo sube imágenes el cliente.
- Las 301 de las 74 URLs viejas de producto ya existen: van a su línea si está en el catálogo de prueba y, si no, a la página de su tipo (`scripts/generar-redirecciones.mjs`). Al cargar el catálogo completo se vuelven a generar y apuntan a cada línea.

## Ajuste del 2026-12-14: tiendas de marca

A pedido de Luis Alan (issue #8), cada marca con líneas publicadas tiene su página en `/marcas/<marca>`, al estilo de la tienda de marca de un marketplace, y hay un directorio en `/marcas`.

- La marca es una **vista transversal** del catálogo: junta las líneas y diseños de esa marca de todos los tipos (Arauco: melaminas, MDF y aglomerado). No cambia el modelo tipo → línea → diseño ni las URLs de las líneas.
- Campo nuevo en marcas: `color` (opcional, `#rrggbb`), editable en el panel. Se usa para la banda de la cabecera de la tienda y los subrayados al pasar el cursor.
- El texto sobre la banda es blanco o del color de texto del sitio, el que tenga contraste WCAG ≥ 4.5 (`textoBlancoSobre` en `src/lib/catalogo.ts`). Es la única excepción a "acento solo decoración" de la decisión 0002: el color es de la marca, no del sitio, y el texto siempre se lee.
- Las marcas no entran al menú autorizado. Se llega desde el filtro de marca en Melaminas, el nombre de la marca en cada línea, el pie de página y el buscador.
- Formulario: `form="marca-<marca>"`.
