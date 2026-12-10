# Guía de diseño: sin cara de plantilla de IA

> Esta guía aplica a todo el diseño del proyecto. Claude Code la lee antes de crear o cambiar cualquier pantalla.
> Origen: revisión de los primeros sitios de ENZO hechos con IA y el pedido explícito de clientes de que su sitio "no se vea hecho con IA".

## Por qué importa

Cuando un modelo diseña sin restricciones, produce el promedio de internet: el mismo hero, las mismas tarjetas, las mismas cifras. El visitante lo reconoce y el sitio pierde confianza y conversión. Google no castiga un estilo visual, pero sí el contenido genérico y sin experiencia real; las dos cosas suelen venir juntas.

**Principio:** las personas deciden la dirección visual; la IA la ejecuta. No se diseña ninguna página mientras `docs/decisiones/0002-direccion-visual.md` no esté **aceptada**.

## Antes de diseñar (insumos obligatorios)

1. **Referencias visuales** (3 a 5 sitios o piezas) con lo que se toma y lo que no de cada una. Están en `docs/brief.md`.
2. **Material real del cliente:** logo en vector, fotos propias con derechos de uso, catálogos, textos y datos concretos (medidas, marcas, años, sucursales). Lo que falte va a `docs/pendientes-cliente.md`.
3. **Dirección visual aceptada** (`/direccion-visual` la propone; el responsable de la cuenta la aprueba).

## Patrones prohibidos

Salvo que la dirección visual diga explícitamente lo contrario y explique por qué:

| No hagas | En su lugar |
|---|---|
| Antetítulo en mayúsculas espaciadas (`tracking-widest`) sobre cada sección | Antetítulos solo donde orientan; la mayoría de las secciones no los necesitan |
| Títulos enormes en peso delgado como estilo por defecto | Jerarquía con la tipografía y los pesos que define la dirección visual |
| Degradados de fondo, texto con degradado, "manchas" difuminadas de relleno, vidrio esmerilado | Fondos lisos de la paleta o fotografía real |
| Tarjetas en 3 columnas con un ícono dentro de un cuadrito redondeado | Listas, tablas, fotos de producto o texto corrido, según el contenido |
| Filas de cifras ("+10,000 clientes", "30 años · 75 sucursales") | Un dato concreto dentro del texto donde importa, con su fuente |
| El mismo bloque "01 · 02 · 03" de pasos repetido en varias secciones | Un solo proceso numerado por página, y solo si el usuario realmente sigue pasos |
| Bloques 50/50 de texto + lista, uno tras otro | Variar la estructura: una sección ancha, una densa, una con foto a sangre |
| Hero centrado con pastilla "✨ Nuevo", título y dos botones | Un hero que muestre el producto o servicio real y lleve a la acción principal del brief |
| `rounded-2xl` y sombra suave en todo | La geometría que defina la dirección visual, aplicada con consistencia |
| Emojis como íconos; íconos genéricos en todas partes | Íconos solo donde ayudan a reconocer una acción (teléfono, WhatsApp, ubicación) |
| Testimonios, cifras, certificaciones o logos de clientes inventados | Solo lo que el cliente entregó con respaldo; si no hay, no hay sección |
| Inter, Roboto o la fuente del sistema "porque sí" | La tipografía de la marca o una elegida en la dirección visual |
| Marcadores con degradado o ilustraciones de relleno donde va una foto | Marcador gris neutro y honesto, y la foto en `docs/pendientes-cliente.md` |

### Textos

- Nada de frases de plantilla: "soluciones innovadoras", "transforma tu negocio", "lleva tu X al siguiente nivel", "no es solo X, es Y", "en un mundo donde…".
- Sin rayas largas (—) para encadenar ideas; usa punto, coma o dos puntos.
- Datos concretos del cliente en lugar de adjetivos: medidas, marcas, espesores, zonas de entrega, horarios.
- Las fuentes de texto son el brief y los documentos de `docs/`. No inventes.

## Reglas positivas

1. **Cada sección se gana su lugar.** Si no responde una pregunta real del visitante (qué venden, cuánto, dónde, cómo comprar), se quita.
2. **Ritmo variado.** No pongas dos secciones seguidas con la misma estructura.
3. **Una o dos "firmas" visuales propias** del cliente (un recurso gráfico de su marca, un tipo de fotografía, una forma de mostrar el producto) definidas en la dirección visual. Úsalas con consistencia.
4. **El contenido manda.** En un catálogo, el producto y sus fotos son el diseño; la interfaz se aparta.
5. **Primero móvil.** La primera pantalla en 390 px debe llevar a la acción principal del brief.

## Verificación antes del PR

1. `npm run build` y `npm run capturas` (capturas en 390 px y 1440 px en `capturas/`).
2. `/revisar-diseno`: revisa las capturas contra esta guía y contra la dirección visual, y corrige.
3. En la descripción del PR: qué páginas cambiaron y las capturas principales (antes y después si aplica).

## Skills externas

Hay skills de la comunidad para diseño (por ejemplo `frontend-design` de Anthropic, Impeccable o las guías de interfaz de Vercel). **No vienen instaladas.** Antes de usar una en este repo, alguien de ENZO la lee completa (las skills de terceros traen instrucciones y scripts que corren con los permisos del agente) y se registra en una decisión. Ninguna sustituye a la dirección visual ni al material real del cliente.
