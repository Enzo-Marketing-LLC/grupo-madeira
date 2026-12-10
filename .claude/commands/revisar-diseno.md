---
description: Revisa el diseño con capturas contra la guía de diseño y la dirección visual
---

Revisa el diseño del sitio compilado:

1. `npm run build && npm run capturas` (o `npm run capturas -- <rutas>` para las páginas que cambiaron). Si Playwright no está instalado, dilo y revisa el código.
2. Mira las capturas de `capturas/` en 390 px y 1440 px.
3. Compáralas con `docs/decisiones/0002-direccion-visual.md` y con la tabla de patrones prohibidos de `docs/diseno.md`. Busca también:
   - secciones seguidas con la misma estructura;
   - textos genéricos o datos sin fuente en `docs/`;
   - que la primera pantalla en móvil lleve a la acción principal del brief;
   - contraste, tamaños de toque (≥ 44 px) y foco visible;
   - errores de consola que reporta el script.
4. Entrega una lista priorizada (problema, página, captura, corrección propuesta). Corrige solo lo que sea claramente de la guía; lo que sea una decisión de diseño, pregúntalo.
5. Para el PR: indica qué capturas conviene poner en la descripción.
