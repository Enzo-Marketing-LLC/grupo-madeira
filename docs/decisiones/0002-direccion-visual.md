# 0002 · Dirección visual

- **Fecha:** 2026-12-11
- **Estado:** aceptada por Luis Alan el 2026-12-11
- **Decide:** Luis Alan

> Reglas generales: `docs/diseno.md`. Referencias y material del cliente: `docs/brief.md`, `docs/referencias/`, `docs/sitio-anterior/`.

## Contexto

- **Qué tiene que lograr el sitio:** que un carpintero, fabricante de muebles, arquitecto o diseñador encuentre el material (tipo, línea, diseño, color) y pida cotización a la sucursal correcta. Sin venta en línea ni precios.
- **Quién lo usa y desde dónde:** carpinteros y fabricantes desde el celular, muchas veces en taller o en obra, para enseñar un diseño al cliente final; arquitectos y diseñadores en escritorio, comparando colores. [POR CONFIRMAR con Analytics del sitio actual.]
- **Material real disponible:** 226 muestras de diseño en buena calidad (1024 px, cuadradas), fotos aéreas de la matriz y del CEDIS, fotos de producto del sitio actual, logo solo en PNG. **Falta:** logo en vector, fotos de ambientes con sus materiales, permiso de uso de las imágenes de fabricantes y confirmación de la paleta (todo en `docs/pendientes-cliente.md`).
- **Indicaciones de Luis Alan (2026-12-11):** menú solo con la barra superior (sin submenús); **estilo del menú como El Sabino** y **página de inicio como Cosentino**; y que no se note que es una página hecha con IA.

## Referencias

Capturas en 1440 y 390 px en `docs/referencias/`.

| Referencia | Qué se toma | Qué no se toma y por qué |
|---|---|---|
| [Grupo El Sabino](https://www.grupoelsabino.com.mx/) (menú) | Logo centrado con las categorías en una fila debajo; mayúsculas pequeñas y espaciadas solo en el menú; encabezado transparente sobre la foto de portada que se vuelve sólido al bajar; buscador visible; en móvil: menú, logo y buscador | Barra de anuncios en carrusel, carrito (aquí no se vende en línea), flechas de desplegable (no hay submenús), íconos de redes arriba, portada en carrusel con puntos, burbuja de WhatsApp tapando contenido, Poppins |
| [Cosentino](https://www.cosentino.com/es/) (inicio) | Portada a sangre con la lista de aplicaciones en mayúsculas grandes que cambian la foto; carril de imágenes altas con pestañas; explorador de colores con marcas a la izquierda y muestras altas; galería de ambientes con pestañas; bloques partidos foto/texto que alternan; aire generoso; esquinas rectas; cero sombras | Su tipografía delgada y ancha (Madeira vende tableros, no mármol de lujo: necesita más peso), su gris-beige tal cual, boletín, bloques corporativos y de tecnología, sus fotos y textos |
| Propuesta de estructura de ENZO (`docs/marca/estructura-menu-autorizada.png`) | Orden y nombres de la barra | Submenús, pie y logo de ENZO (tachados) |
| Vitalab (otro cliente de ENZO que también parte de Cosentino) | Nada | Madeira no debe parecer hermano de Vitalab: otra tipografía, color oscuro dominante distinto y firmas propias (abajo) |

## Decisión

### Carácter en una frase

**Almacén de tableros bien ordenado:** el material a la vista, a tamaño grande, con la precisión de un taller (medidas, espesores, cantos) y la calma de una sala de exhibición.

### Tipografía

Una sola familia con eje de ancho: **Archivo** (variable, autoalojada con `@fontsource-variable/archivo/wdth.css`, ancho de 62 % a 125 %, licencia OFL). El contraste viene del **ancho**, no de mezclar fuentes:

| Uso | Ancho (`wdth`) | Peso | Tamaño (móvil → escritorio) | Notas |
|---|---|---|---|---|
| Lista de la portada (MELAMINAS / MDF / MADERAS / HERRAJES) | 125 (expandida) | 300 la inactiva, 600 la activa | 44 → 112 px | Mayúsculas. Único lugar con títulos muy grandes |
| Títulos de sección (h2) | 112 | 600 | 28 → 44 px | Frase normal, sin mayúsculas forzadas |
| Menú | 87.5 (90 desde 1440 px) | 500 | 13 px (14 px desde 1440 px) | En minúsculas desde el ajuste del 2026-12-15 (antes mayúsculas 12/13 px); así caben logo, 11 entradas y Cotizar en una fila a 1280 px |
| Texto | 100 | 400 | 17 px, interlínea 1.55 | Ancho de línea máximo 68 caracteres |
| **Datos técnicos** (medidas, espesores, formato, sustrato) | 75 (condensada) | 500 | 14 px | Números tabulares (`font-variant-numeric: tabular-nums`). Es la "letra de ficha técnica" |

**Por qué Archivo y no otra:** las fuentes que hoy delatan una página hecha con IA son Inter, Poppins, Outfit, Space Grotesk, DM Sans, Manrope, Plus Jakarta Sans, Geist, Bricolage Grotesque y la pareja "serif elegante (Fraunces, Playfair, Instrument Serif) + sans". Archivo nació para textos editoriales y técnicos, y su eje de ancho da una voz propia sin una segunda familia. No usamos fuente monoespaciada para los datos técnicos (es otro tic de "página de IA"): para eso está el ancho condensado.

> **Ajuste del 2026-12-21 (Luis Alan): tipografía como Cosentino.** Lo de arriba queda como historial. Cosentino usa **Diagramm** (fuente de pago); se compararon 5 fuentes libres con su misma composición y Luis Alan eligió **Hanken Grotesk** (variable, peso 100 a 900, OFL, `@fontsource-variable/hanken-grotesk`), la más parecida. Reemplaza a Archivo, que sale del proyecto. Como en Cosentino, la elegancia viene del **peso delgado**, no del ancho: `h1` y `h2` en **mayúsculas, peso 300**, sin espaciado extra; `h3` y `h4` en frase normal, peso 400; textos en peso normal; botones y énfasis en peso 500 (nada en 600 o más, salvo el aviso de cookies, que no se toca sin consultar). Sin eje de ancho: los datos técnicos (`.dato-tecnico`) pasan a 13 px normal con números tabulares. El menú a 13 px sigue cabiendo en una fila desde 1280 px con 14 px entre entradas (28 px desde 1440 px), y se volvió a medir la alineación del texto con la base del logo (`--descenso: 4px`).

> **Ajuste del 2026-12-22 (Josué, a pedido de su jefe): tipografías y verde de marca.** Reemplaza a Hanken Grotesk y a las mayúsculas delgadas.
>
> - **Títulos: Helvetica 800**, en marino y frase normal, como en el sitio anterior. Helvetica es de pago y Windows y Android no la traen (el sitio anterior no la carga: ahí cae a Verdana o Arial, según el equipo). Se sirve **TeX Gyre Heros Bold**, su equivalente libre (licencia GUST, `src/assets/fuentes/`). Helvetica no tiene un corte 800: se usa la negrita, igual que en el sitio anterior.
> - **Textos: Lato 400** (`@fontsource/lato`, OFL). Lato 700 solo en botones y énfasis.
> - **Verde `#3BBD00` en detalles**: línea bajo el título de cada página, menú activo, íconos de contacto y redes, rayitas del pie y barras de avance. Contraste 2.48 sobre blanco: nunca en texto sobre fondo claro. El azul `#00A2E3` queda para el foco y las marcas sin color.

### Paleta

[POR CONFIRMAR con el cliente que estos son sus colores oficiales; hoy salen del tema del sitio anterior.]

| Variable (`global.css`) | Color | Para qué | Contraste |
|---|---|---|---|
| `marca` | `#00325F` azul marino | Encabezado sólido, pie, botón principal, enlaces | Blanco sobre él 12.95; sobre hueso 11.58 |
| `tinta` | `#1A1D21` casi negro | Todo el texto | Sobre hueso 15.13 |
| `suave` | `#54595F` gris | Texto secundario, datos técnicos | Sobre hueso 6.32 |
| `fondo` | `#F4F2EE` hueso | Fondo general (cálido, como pide la propuesta de ENZO) | — |
| `fondo-alt` | `#FFFFFF` | Bandas de catálogo (las muestras se ven fieles sobre blanco) | — |
| `acento` | `#00A2E3` azul | **Solo decoración** (línea activa del menú, línea de cota, foco) | 2.89 sobre blanco: **nunca texto pequeño** |
| `verde` | `#3BBD00` verde del logo | Logo y detalles: íconos, rayitas y estado activo (5.22 sobre marino; ver ajuste del 2026-12-22) | 2.48 sobre blanco: nunca texto sobre claro |
| `borde` | `#D9D5CC` | Líneas de 1 px | — |

- El color lo ponen **las muestras y las fotos**. La interfaz se queda en hueso, blanco, marino y casi negro.
- **Corrige un error del arranque:** el generador puso `#00A2E3` como color de todo el texto (`--color-tinta`) y su contraste es 2.89 a 1. Al aplicar esta dirección, `tinta` pasa a `#1A1D21`. Ya se corrigió también en enzo-start: la pregunta del generador ahora es "color del texto" y rechaza colores sin contraste.

### Geometría

- **Esquinas rectas** en todo (tarjetas, botones, campos, imágenes). Ni una pastilla redondeada.
- **Cero sombras.** La separación se hace con líneas de 1 px (`borde`) y con cambios de fondo hueso/blanco.
- Contenedor de 1440 px con márgenes de 20 px (móvil) y 40 px (escritorio); las fotos de portada y de ambientes van **a sangre**.
- Botón principal: rectángulo marino, texto blanco en Archivo 112/600 frase normal, 48 px de alto. Botón secundario: solo texto subrayado con flecha →. Sin degradados, sin `hover` que crezca.

### Menú (estilo El Sabino, adaptado)

Escritorio (desde 1280 px):

1. **Fila 1** (72 px): buscador a la izquierda (lupa con la palabra "Buscar"; abre la búsqueda sobre el índice del catálogo), **logo centrado**, a la derecha el teléfono de la matriz y el botón **Cotizar** (→ `/contacto`).
2. **Fila 2** (48 px): las 11 entradas en una sola línea centrada, separadas 28 px, mayúsculas 13 px. La página actual lleva una línea de 2 px en `acento` debajo (no cambia de color el texto). **Sin flechas ni desplegables.**
3. **En la portada:** transparente sobre la foto con texto blanco y un velo oscuro **uniforme** de 45 % en la foto (no degradado; con 30 % el texto no se leía sobre las cocinas claras). Al bajar 80 px se vuelve sólido hueso con texto marino y la fila 1 baja de 72 a 56 px (las dos filas se conservan).
4. **En el resto de páginas:** sólido desde el inicio.

> **Ajuste del 2026-12-15 (issue #19, pedido de Manolo, "Bloquea la presentación al cliente"):** en escritorio el encabezado pasa a **una sola fila, como Cosentino**: logo a la izquierda, las 11 entradas, lupa (sin la palabra "Buscar") y **Cotizar** al final. El menú deja las mayúsculas: va en minúsculas, Archivo 500 a 13 px con ancho 87.5 % y 14 px de separación (14 px, ancho 90 % y 20 px desde 1440 px), medido para que quepa desde 1280 px. El teléfono de la matriz sale del encabezado de escritorio (sigue en el pie, en Contacto y en el panel móvil). Altura: 72 px, 56 px al bajar. Lo demás de esta sección (transparente en portada, línea `acento` en la página actual, sin desplegables, móvil) se conserva. Los puntos 1 y 2 de arriba quedan como historial.

> **Ajuste del 2026-12-15 (issue #21, Manolo):** el encabezado usa todo el ancho como Cosentino, sin espacio vacío a los lados: su propio contenedor de hasta 1680 px con 32 px de margen (el resto de la página sigue en `.contenedor` de 1440 px) y las entradas repartidas en el ancho libre entre el logo y la lupa, con un tope de 74rem para que en pantallas muy anchas no se separen de más.

> **Ajuste del 2026-12-15 (issue #23, Manolo: "lo quiero exactamente igual con mismas medidas"):** se toman las medidas del encabezado de Cosentino, medidas en su sitio a 1280, 1440 y 1920 px: barra de **96 px** (32 px arriba y abajo) que baja a 56 px al hacer scroll; menú a **13 px, peso normal**, agrupado al centro con **18 px** entre entradas (**32 px** desde 1440 px); Cotizar y lupa de **32 px** de alto; contenido de hasta 1650 px con 32 px de margen. Se conservan la tipografía (Archivo, un poco condensada para que quepan las 11 entradas desde 1280 px), los colores y las esquinas rectas de Madeira: el botón no es pastilla como el de Cosentino. Sustituye el reparto a lo ancho del ajuste anterior.

> **Ajuste del 2026-12-21 (Luis Alan):** al bajar, la barra pasa de 96 a **76 px** (no a 56 como Cosentino) para dejar ≈ 20 px libres bajo el texto del menú, como se ve en Cosentino, **sin cambiar el tamaño del logo ni la alineación del texto con su base**, que debe ser idéntica arriba de todo y al bajar.

> **Ajuste del 2026-12-21 (Luis Alan): botón Cotizar del encabezado como el de Cosentino.** Pastilla (esquinas redondas: **única excepción** a las esquinas rectas del sitio), 32 px de alto, 18 px a los lados, 13 px peso normal, sin borde. En la barra sólida, gris claro `gris-boton` (#ecece8) con texto `tinta`; sobre la foto de la portada, vidrio esmerilado con texto blanco. Cosentino usa blanco translúcido al 24 %; aquí además se oscurece lo que queda detrás (`backdrop-filter: brightness(0.5)`) porque con las fotos claras el texto blanco quedaba con contraste de 2 a 3.9 y ahora queda entre 4.9 y 8.7. La lupa y Cotizar van en la misma línea que el menú: las letras de «Cotizar» se apoyan en la misma base que las del menú y la del logo (medido en píxeles, arriba y al bajar), y la lupa queda centrada con el botón.

Móvil y tableta (menos de 1280 px; con 11 entradas no caben en una fila):

- Una fila de 60 px: menú (tres líneas) a la izquierda, logo al centro, lupa a la derecha.
- El menú abre un panel a pantalla completa en marino: las 11 entradas en Archivo 112/500 a 24 px, una por renglón con línea divisoria; abajo, teléfonos de las 4 sucursales y botón de WhatsApp. Cierra con Esc y con la X; el foco queda atrapado mientras está abierto.
- Accesibilidad: `<nav aria-label="Principal">`, `aria-current="page"`, enlace "Saltar al contenido", foco visible con contorno `acento` de 2 px.

### Página de inicio (estilo Cosentino, adaptado)

En este orden; cada sección con una estructura distinta a la anterior:

1. **Portada a sangre (100 % del alto de pantalla).** Arriba a la izquierda, una línea de texto: "Tableros, maderas y herrajes para fabricar muebles en La Laguna y Durango" [POR CONFIRMAR redacción con el cliente]. Abajo a la izquierda, la **lista grande** MELAMINAS / MDF / MADERAS / HERRAJES: cada palabra es un enlace a su página; al pasar el cursor (o cada 6 s, con pausa al interactuar y respetando `prefers-reduced-motion`) cambia la foto de fondo. Sin carrusel con puntos ni flechas. Abajo a la derecha, la descripción de la foto activa. **Fotos actuales:** 3 ambientes de fabricantes y 1 de producto tomados del sitio actual (permiso de uso pendiente); se cambian desde el panel (Página de inicio → Lista grande de la portada).
2. **Catálogo por tipo, carril de imágenes verticales 3:4** (MDF, Aglomerado, Triplay, Maderas, Piedras y Cuarzo, Herrajes…) con el número de líneas en letra de ficha técnica. Usa las fotos de línea del sitio anterior, sin la franja con el nombre. Cuando lleguen fotos de ambientes, se agrega aparte el carril de **Ambientes con pestañas** (Cocinas · Clósets · Baños · Comercios [POR CONFIRMAR]).
3. **Explorador de melaminas** (la pieza clave): a la izquierda, la lista de marcas (Todas · Arauco · …); a la derecha, una fila de **muestras altas** con nombre y "Ver diseño →"; arriba, filtros por familia de color. Usa los datos reales del catálogo (hoy, el catálogo de prueba). Enlaza a `/melaminas` con el filtro aplicado.
4. **Servicios, bloque partido:** foto real de la dimensionadora SCM de Madeira a la izquierda, a la derecha la lista de los 5 servicios con su dato técnico en letra condensada (ej. tolerancia de corte, espesor de canto) tomado de `docs/referencia-sitio-actual.md`. Lista, no tarjetas.
5. **Sucursales:** foto aérea real de la matriz a sangre y, encima en banda hueso, las 4 sucursales en tabla (ciudad, dirección, teléfono, cómo llegar). Sin mapa embebido en la portada (pesa y no aporta en móvil).
6. **Marcas:** fila de logos en gris, solo con los logos en vector que entregue el cliente. Sin ellos, no hay sección.
7. **Pie marino:** las 11 entradas del menú, sucursales con teléfono, redes, legales. Sin boletín (no hay contenido para enviar).

> **Ajuste del 2026-12-18 (issues #25 a #30, Manolo: "inspirarse mucho más en la página de Cosentino"):** los puntos 1 a 7 de arriba quedan como historial; el inicio y el catálogo cambian así:
>
> - **Inicio:** portada a sangre **sin textos encima** (el título queda solo para lectores de pantalla y buscadores): botón **Cotizar** abajo a la izquierda y, a la derecha, los nombres de los 4 materiales con una barra que avanza mientras cambia la foto. Debajo, el título y la descripción corta de la empresa con el **área del video institucional** (recuadro gris "Aquí va un video" hasta que el cliente lo mande; ver `docs/pendientes-cliente.md`). Sigue el **explorador de melaminas** como el de colores de Cosentino (marcas en letra grande a la izquierda, muestras altas con "Ver diseño →", flechas y barra de avance), el **muro de logos de marcas** y la banda **Cotizar**. Salen del inicio el carril de catálogo por tipo, **Servicios** (vive en `/servicios`) y **Sucursales** (vive en `/contacto`).
> - **Un solo formulario** en todo el sitio, en `/contacto`. Las demás páginas terminan con la banda **Cotizar** (`CtaCotizar.astro`), que enlaza a `/contacto?origen=<form>&producto=<nombre>#cotizar`: el formulario muestra "Cotizando: …", prellena el mensaje y manda al CRM el `form` de la página de origen (`cotizar-<línea>`, `marca-<marca>`, `tipo-<tipo>`, `servicio-<servicio>`, `servicios`, `inicio`), así el CRM sigue sabiendo de dónde llegó cada prospecto. Sin cambios en `/api/lead` ni en `crm.ts`.
> - **Contacto:** formulario con campos de línea inferior sobre un panel blanco y, al lado, la lista de formas de contacto; las sucursales pasan a una banda propia con una tarjeta por sucursal (dirección, todos los teléfonos, correo y "Cómo llegar").
> - **Tipos de material (`/mdf`, `/melaminas`…):** portada partida (texto, cifras y Cotizar a la izquierda; foto a la derecha), líneas como muestras grandes 4:3 con resumen y "Ver línea" (`Muestra.astro` admite `forma="horizontal"`, `resumen` y `accion`), muro de logos de las marcas del tipo y banda Cotizar. En **Melaminas**, los filtros pasan de texto a botones; los colores llevan una muestrita del primer diseño de esa familia.
> - **Pie como el de Cosentino:** logo y "Síguenos" con íconos arriba; cuatro columnas (Catálogo, Empresa, Atención al cliente, Sucursales con su teléfono) y la línea legal.
>
> **Ajuste del 2026-12-21 (Luis Alan): galería de inspiración en el inicio, como la de Cosentino.** Va después del explorador de melaminas (`GaleriaInspiracion.astro`). Título en mayúsculas delgadas y, debajo, pestañas de texto a 15 px peso 300 (la activa en peso 400 con línea inferior de 1 px), con el selector de vista a la derecha (4 columnas en dos filas, 2 columnas o 1). Las fotos son cuadradas en la vista de 4 (4:3 en la de 2 y 16:9 en la de 1), con 16 px entre ellas; la fila empieza alineada con el título y sale por el borde derecho, asomando la siguiente columna, como en Cosentino; se agregan las flechas y la barra de avance del carril de melaminas para quien no puede deslizar. En celular, una fila con la siguiente foto asomando. Al tocar una foto se abre el visor (`<dialog>`) a pantalla completa en negro: contador «3 / 6», acercar y cerrar arriba a la derecha, flechas a los lados (también con el teclado), descripción debajo y tira de miniaturas con la activa marcada en blanco; recorre solo las fotos de la pestaña elegida. Sin botón de descarga (son fotos de banco). Fotos: las 12 de «La inspiración que necesitas» del sitio anterior, editables en el panel (Página de inicio → Galería de inspiración), con espacio y descripción; la licencia está en `docs/pendientes-cliente.md`.
>
> **Ajuste del 2026-12-21 (Luis Alan): Servicios en una sola página que vende.** La lista de texto con «Ver →» no vendía. Ahora `/servicios` tiene portada con foto real del taller a todo lo ancho (oscurecida con `tinta` al 55 % para el texto blanco, sin degradado) con el título, el texto y accesos directos a cada servicio; luego un bloque por servicio con fotos reales del sitio anterior (una grande y otra angosta, de lado alterno en cada bloque y fondo alterno), nombre en mayúsculas delgadas, una frase corta, la explicación resumida del sitio anterior, los datos técnicos en filas con línea divisoria y el botón «Cotizar este servicio» (`servicio-<slug>`). Ya no hay página por servicio: `/servicios/<slug>` redirige con 301 a `/servicios#<slug>`. Campos nuevos en el panel: `subtitulo` y `fotos` (`imagen` queda para compartir la página).
>
> **Ajuste del 2026-12-21 (Luis Alan): ancho del cuerpo como Cosentino.** `.contenedor` ya no tiene ancho máximo (antes 1440 px con 40 px de margen): el contenido usa casi todo el ancho de la pantalla con un margen ligero de **20 px en celular y 38 px desde 768 px**, medido en cosentino.com de 390 a 2560 px. El margen vive en `--margen-pagina` (`global.css`) y lo usan también los carriles que salen por la orilla derecha (explorador de melaminas y galería de inspiración). El encabezado conserva su propio ancho (hasta 1650 px de contenido), como el de Cosentino.
>
> **Ajuste del 2026-12-21 (Luis Alan): «Lo más nuevo» en el inicio, como «Novedades» de Cosentino.** Va después del explorador de melaminas y antes de la galería de inspiración (que pasa a fondo blanco para alternar). Título en mayúsculas delgadas con una flecha que baja; debajo, el contador «01/05» con la barra de avance y las flechas a la derecha. Tarjetas 6:5 (4:5 en celular) con la foto de la línea a sangre, oscurecida con `tinta` al 50 % para que el texto blanco tenga contraste de 4.9 o más; arriba la marca (o el tipo) a 15 px y el nombre en mayúsculas peso 300; abajo, un círculo «+» de vidrio y la etiqueta «Nuevo» en blanco (Cosentino la usa amarilla; aquí no hay amarillo en la paleta). Tres tarjetas ocupan el ancho del contenido y la cuarta asoma (dos en tableta, una en celular). Las líneas se eligen en el panel; las actuales son provisionales (`docs/pendientes-cliente.md`).
>
> **Ajuste del 2026-12-21 (Luis Alan): menú un poco más grande.** El texto del menú (no el logo) pasa de 13 px fijos a un tamaño según el ancho, el mayor que deja las 11 entradas en una fila sin empalmarse: **13.5 px** desde 1280 px (12 px entre entradas), **14 px** desde 1366 (16 px; 22 px desde 1440), **15 px** desde 1536 (24 px) y **16 px** desde 1920 (32 px). El descenso que alinea las letras con la base del logo es proporcional al tamaño (`--descenso: tamaño × 4/13`); medido en píxeles de 1280 a 1920 px, arriba y al bajar: la base del menú, la de «Cotizar» y la del logo coinciden con 0.25 px de diferencia.

> **Ajuste del 2026-12-22 (Josué, 11 cambios al rediseño).** Donde contradiga lo anterior, manda esto:
> - **Encabezado:** Cotizar y la lupa van **centrados en la barra** (ya no en la base del menú) y con color: Cotizar marino con texto blanco (blanco con texto marino sobre la foto), 40 px de alto; la lupa, en un círculo con borde.
> - **Menú en el mismo eje** (segundo ajuste del día): el texto de las 11 entradas también va centrado en la barra, a la altura de la lupa y Cotizar. Ya no se alinea con la base del logo.
> - **Submenú solo en Melaminas:** lista de marcas con su logo y «Todas», que lleva al buscador completo. Es la única excepción a «sin desplegables». Se abre con el cursor, con la flecha o con el teclado; en celular se despliega dentro del panel. Por la flecha, el menú mide 13 px de 1280 a 1365 px.
> - **Mademel y Madelam primero en todo**, con el campo `orden` de la marca (1 y 2; las demás 99, alfabético).
> - **Logos en las muestras de línea:** el logo sustituye al nombre si la línea se llama como la marca; si no, va a la derecha del nombre.
> - **Muro de marcas:** recuadros blancos sueltos, sin marco gris, con todas las marcas. Las que no tienen líneas llevan a cotizar.
> - **Sin conteos de diseños, líneas ni marcas:** el catálogo publicado es una muestra y el número confundía.
> - **Galería:** sin selector de vista; 4 columnas en computadora, 2 en tableta y 1 en celular.
> - **Banda Cotizar** en azul claro (`marca-claro`) y **pie** marino compacto (≈ 320 px), para que no se confundan.

### Firmas visuales propias

1. **La muestra como unidad.** Cada diseño se muestra como una pieza de muestrario: imagen a sangre sin marco, y debajo una **etiqueta de muestrario** en letra condensada (nombre · línea · formato · espesores), separada por una línea de 1 px. Se usa igual en el explorador, en las páginas de tipo y en la ampliación del diseño. No hay otra forma de tarjeta en el sitio.
2. **El canto.** Una línea de 3 px en `acento` bajo el título de cada página interior, del ancho exacto del título, como el canto enchapado de un tablero (Madeira enchapa cantos). Es el único adorno del sitio; no se repite por sección.

### Patrones prohibidos adicionales (además de `docs/diseno.md`)

- Carruseles con puntos o flechas en la portada; cualquier movimiento que no respete `prefers-reduced-motion`.
- Desplegables o megamenús (el cliente pidió solo barra superior).
- Burbuja flotante de WhatsApp que tape contenido o botones en móvil: WhatsApp va en el encabezado móvil, en el panel del menú y en cada ficha.
- Bloques de "por qué elegirnos", "nuestros valores" o cifras ("+30 años", "+1,000 clientes") sin dato confirmado por el cliente.
- Fotos de banco o generadas con IA. Si no hay foto real, marcador gris liso con la nota del pendiente.
- Texto sobre foto sin el velo uniforme; texto en `acento` o en verde sobre fondo claro.
- Más mayúsculas que las del menú y la lista de la portada.

### Cómo se evita la "cara de página hecha con IA"

| Lo que delata a una página de IA | Cómo lo evita esta dirección |
|---|---|
| Inter, Poppins, Outfit, Space Grotesk; o serif elegante + sans | Archivo con su eje de ancho como única voz |
| Hero centrado, título, subtítulo y dos botones | Portada de Cosentino: lista de materiales que cambia la foto, alineada a la izquierda |
| Tarjetas redondeadas con sombra y un ícono en un cuadrito | Esquinas rectas, cero sombras, una sola forma de tarjeta: la muestra de muestrario |
| Antetítulo en mayúsculas en cada sección | Mayúsculas solo en el menú y en la lista de la portada |
| Degradados, manchas difusas, vidrio esmerilado | Hueso, blanco y marino lisos; el color lo dan las muestras |
| Secciones que se repiten con la misma estructura | Orden fijo de 7 secciones, cada una con estructura distinta |
| Cifras y testimonios de relleno | Solo datos técnicos reales (espesores, formatos, sucursales) |
| Textos genéricos ("soluciones innovadoras") | Textos del cliente y del sitio actual; [POR CONFIRMAR] donde falte |

## Consecuencias

- `src/styles/global.css` se reescribe con esta paleta y tipografía (Archivo reemplaza a la fuente actual; se agrega `@fontsource-variable/archivo`), y se quitan `rounded-full` y `shadow-sm` de `.boton`.
- El encabezado de la plantilla (`Encabezado.astro` o equivalente) se rehace con el menú de dos filas y el panel móvil; `src/config/navegacion.ts` queda con las 11 entradas planas.
- La portada y el explorador de melaminas dependen de la decisión `0004-modelo-del-catalogo.md` (índice JSON de diseños con marca y familia de color).
- **Pendientes del cliente** que condicionan esta dirección (en `docs/pendientes-cliente.md`): paleta oficial, logo en vector, fotos de ambientes, permiso de uso de imágenes de fabricantes, logos de marcas en vector.
- Cómo se revisa: `npm run build && npm run capturas` en 390 y 1440 px y `/revisar-diseno` en cada PR de diseño, comparando contra `docs/referencias/` para tomar la idea **sin** copiar la composición exacta.
