---
description: Auditoría SEO y de accesibilidad del sitio compilado
---

Haz una revisión SEO y de accesibilidad:

1. `npm run build && npm run enlaces`.
2. Revisa en `dist/client/**/*.html`: un `<title>` único por página (≤ 60 caracteres), meta descripción única (≤ 160), un solo `<h1>`, `alt` en imágenes, canonical, y que las páginas importantes estén en `sitemap-0.xml`.
3. Corre `npm run lighthouse` y resume los puntajes y los problemas principales.
4. Revisa `public/_redirects` contra `docs/mapa-del-sitio.md`.
5. Entrega una lista priorizada de correcciones (no las apliques sin confirmación).
