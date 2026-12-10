---
description: Agrega un servicio nuevo al sitio
argument-hint: <nombre y descripción del servicio>
---

Agrega este servicio al sitio: $ARGUMENTS

1. Lee `CLAUDE.md` y `docs/brief.md` (tono y datos del negocio).
2. Crea `src/content/servicios/<slug>.md` con el esquema de `src/content.config.ts`: `titulo`, `resumen` (1-2 frases), `orden`, `destacado`, y un cuerpo con: qué es, qué incluye (lista), proceso y por qué elegir al negocio. No inventes datos duros (precios, años, certificaciones): márcalos como `[POR CONFIRMAR]`.
3. Si hay imagen, guárdala en `src/assets/imagenes/servicios/<slug>/imagen.jpg`.
4. Corre `npm run check && npm run build`.
5. Lista lo que quedó `[POR CONFIRMAR]`.
