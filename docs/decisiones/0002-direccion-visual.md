# 0002 · Dirección visual

- **Fecha:** 2026-12-10
- **Estado:** propuesta (no se diseña ninguna página hasta que esté aceptada)
- **Decide:** Luis Alan

> Se llena con `/direccion-visual` a partir de `docs/brief.md`, las referencias y el material real del cliente. Reglas generales: `docs/diseno.md`.

## Contexto

- Qué tiene que lograr el sitio (del brief):
- Quién lo usa y desde dónde (móvil / escritorio):
- Material real disponible (logo, fotos, catálogos) y lo que falta:

## Referencias

| Referencia | Qué se toma | Qué no se toma y por qué |
|---|---|---|
| | | |

## Decisión

- **Carácter en una frase** (ej. "almacén de materiales ordenado, táctil, sin adornos"):
- **Tipografía:** familia de títulos y de texto, pesos y cuándo se usan mayúsculas.
- **Paleta:** colores de marca `#00325f` / `#00a2e3`, neutros, y qué color lleva cada cosa (botón principal, enlaces, fondos). Contrastes verificados (≥ 4.5 a 1 en texto).
- **Geometría:** esquinas, líneas, sombras (o su ausencia), ancho del contenedor.
- **Fotografía e imagen:** qué tipo de foto, encuadre y tratamiento; qué se hace mientras no haya fotos.
- **Firmas visuales propias** (1 o 2): recursos que solo tiene este cliente.
- **Estructura:** cómo se varía el ritmo entre secciones; qué bloques sí y cuáles no.
- **Patrones prohibidos adicionales** para este cliente (además de `docs/diseno.md`):

## Consecuencias

- Las clases y variables se definen en `src/styles/global.css`; los componentes no llevan estilos sueltos.
- Qué queda pendiente del cliente para cumplir esta dirección (va a `docs/pendientes-cliente.md`).
- Cómo se revisa: capturas en 390 px y 1440 px con `/revisar-diseno` en cada PR de diseño.
