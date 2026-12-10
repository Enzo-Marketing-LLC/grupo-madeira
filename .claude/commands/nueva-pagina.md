---
description: Crea una página nueva del sitio a partir de una descripción
argument-hint: <descripción de la página>
---

Crea una página nueva para este sitio: $ARGUMENTS

Pasos:

1. Lee `CLAUDE.md`, `docs/brief.md` y `docs/mapa-del-sitio.md`.
2. Si es una página de texto (tipo "Nosotros"), crea `src/content/paginas/<slug>.md` siguiendo el esquema de `src/content.config.ts`. Si necesita un diseño propio (landing de campaña), crea `src/pages/<slug>.astro` usando `Base.astro` y los componentes existentes (Portada, Seccion, Beneficios, PreguntasFrecuentes, LlamadoAccion…). No crees componentes nuevos si uno existente sirve.
3. Si lleva formulario, usa `<FormularioContacto form="<identificador>" />` (y `campaign` si es de una campaña).
4. Título y meta descripción únicos. Imágenes con `<Image>` en `src/assets/imagenes/`.
5. Agrega la página al menú (`src/config/navegacion.ts`) solo si se pidió, y actualiza `docs/mapa-del-sitio.md`.
6. Corre `npm run check && npm run build && npm run enlaces` y corrige errores.
7. Resume qué archivos creaste y qué texto falta confirmar con el cliente.
