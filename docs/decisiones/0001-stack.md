# 0001 · Stack del proyecto

- **Fecha:** 2026-12-10
- **Estado:** aceptada (estándar de ENZO para sitios con panel de edición)
- **Decide:** Luis Alan

## Decisión

Astro 7 + Tailwind CSS 4 + Keystatic, publicado en Cloudflare Workers con integración Git (vista previa por PR). Formularios al ENZO CRM vía `/api/lead`.

## Por qué

- Sin costo de plugins por cliente (a diferencia de WordPress) y sin servidor que mantener.
- Sitio estático: rápido, seguro y con buen SEO por defecto.
- Todo el contenido y el contexto viven en el repo, lo que permite trabajar con Claude Code y revisar cada cambio en un PR.

Detalle de la metodología y alternativas: repositorio `enzo-start` → `docs/stack-por-tipo.md`.
