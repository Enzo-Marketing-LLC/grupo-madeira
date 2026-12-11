# Catálogo actual de Grupo Madeira (inventario para la migración)

> Exportado del sitio actual el 2026-12-10 por la API pública de WooCommerce y las páginas de producto. Datos completos en `docs/sitio-anterior/`:
> - `catalogo-woocommerce.json`: 74 productos con descripción, categorías, URL e imágenes.
> - `disenos-por-linea.json`: 226 diseños (nombre, ficha técnica e imagen de muestra) dentro de 14 líneas.
> - `categorias-woocommerce.json`, `urls-productos.txt`, `urls-categorias.txt`, `urls-paginas.txt`: para las redirecciones 301.

## Tamaño

| | Cantidad |
|---|---|
| Productos (líneas, marcas o especies) | 74 |
| Diseños dentro de esas líneas | 226 |
| **Total de elementos que hoy tienen página o muestra** | **≈ 300** |
| Estimado al sumar los catálogos completos de los proveedores | hasta ~2,000 [POR CONFIRMAR qué se publica] |

## Productos por categoría de WooCommerce

| Categoría | Productos |
|---|---|
| Sin categoría (maderas sólidas: Banak, Caoba, Cedro, Cerezo, Cumarú, Encino rojo, Eucalipto, Fresno, Haya, Hickory, Maple, Nogal, Parota, Pino Nacional, Pino Radiata, Poplar, Teca, Tzalam) | 18 |
| Complementos (marcas: Blum, Hafele, Rehau, Herrasa, HandyHome, Ducasse, Truper, Rish, Ralph Wilson, Formica, MLM, Resistol, Siler, Presto) | 14 |
| Triplay | 12 |
| Tableros Alto Brillo y Mate | 7 |
| Tableros Enchapados | 7 |
| Melamina | 5 |
| MDF | 4 |
| Aglomerado | 2 |
| Revestimiento de Muros | 2 |
| MDF Grabado · OSB · Panel Ranurado | 1 cada una |

Algunas categorías son en realidad **marcas** (Arauco, Kronospan, Mademel, Madelam, Rehau, Swiss Krono, Vesto). En el sitio nuevo, marca y tipo de producto van separados.

## Diseños por línea

| Línea | Tipo | Diseños |
|---|---|---|
| Mademel (marca propia) | Melamina | 62 |
| Arauco | Melamina | 44 |
| Kronospan | Melamina | 24 |
| Vesto | Melamina | 21 |
| Swiss Krono | Melamina | 8 |
| Gizir Technomatt (Rehau) | Alto brillo y mate | 12 |
| Rauvisio Brilliant (Rehau) | Alto brillo | 10 |
| Rauvisio Crystal (Rehau) | Alto brillo | 7 |
| Gizir Ultra High Gloss (Rehau) | Alto brillo | 6 |
| Madelam UV | Alto brillo | 6 |
| Madelam UV Soft Touch Mate | Mate | 5 |
| Make Mirror | Espejo | 5 |
| Placa PVC Mármol | Revestimiento de muros | 9 |
| Lambrín WPC | Revestimiento de muros | 7 |

**159 diseños de melamina** de 5 marcas: es la sección más grande; la página de Melaminas necesita filtro por color y marca (lo pedía el submenú tachado y lo exige el tamaño).

## Diferencias con el menú autorizado

> El menú queda **solo con la barra superior** (Luis Alan, 2026-12-11). La columna "Menú autorizado" conserva lo que decían los submenús tachados como **pistas de contenido** para cada página, no como menú: se resuelven con filtros dentro de la página y se confirman con el cliente.

| Menú autorizado (y submenú tachado) | Qué hay hoy | Qué falta resolver |
|---|---|---|
| Melaminas · todos los diseños, filtro por color y marca | 159 diseños en 5 líneas | Asignar **familia de color** a cada diseño (hoy solo tienen nombre) |
| MDF · alto brillo y supermate, espejo, enchapados, triplay, MDF, aglomerado, panel ranurado, OSB | Repartido en 7 categorías | Confirmar que "Triplay" y "Aglomerado" van dentro de MDF y además como menú propio |
| Piedras y Cuarzo · lambrín acústico, lambrín WPC, PVC mármol | "Revestimiento de muros" (WPC y PVC mármol) | **Lambrín acústico** no existe hoy; ¿y el cuarzo? [POR CONFIRMAR] |
| Herrajes y complementos · Brucco: todos los diseños y renders | 14 marcas de complementos; **Brucco no aparece** | Material de Brucco (diseños y renders) [POR CONFIRMAR] |
| Maderas / Más productos · todos los tipos de madera | 18 maderas sin categoría | Confirmar qué va en "Maderas" y qué en "Más productos" |
| Ambientes | Sección de inspiración vacía | Fotos de ambientes con derechos de uso |
| Todas las marcas | Logos en Inicio | Lista oficial de marcas y logos en vector |

## Calidad de los datos

- Las imágenes de los diseños son muestras cuadradas (1024 px) de buena calidad; sirven para el sitio nuevo si hay permiso de uso [POR CONFIRMAR los derechos de las imágenes de fabricantes].
- Ningún producto tiene SKU, atributos estructurados ni precio. Formato, sustrato y espesores vienen en texto libre: hay que convertirlos en campos para poder filtrar.
- Hay nombres repetidos entre categorías (Maple, Nogal, Parota, Cedro, Tzalam, Pino Nacional existen como madera sólida y como triplay).
