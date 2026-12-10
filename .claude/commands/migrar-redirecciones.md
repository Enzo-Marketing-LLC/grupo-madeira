---
description: Genera redirecciones 301 desde URLs del sitio anterior
argument-hint: <lista de URLs viejas o archivo>
---

A partir de estas URLs del sitio anterior: $ARGUMENTS

1. Para cada URL vieja, busca la página equivalente del sitio nuevo (revisa `docs/mapa-del-sitio.md` y `src/content/`).
2. Agrega las líneas a `public/_redirects` con el formato `/ruta-vieja /ruta-nueva 301` (sin dominio; sin redirecciones en cadena).
3. Las URLs sin equivalente claro: lístalas para que ENZO decida (no las mandes al inicio en automático).
4. Actualiza la tabla de redirecciones de `docs/mapa-del-sitio.md`.
5. `npm run build` y confirma que `dist/client/_redirects` contiene las reglas.
