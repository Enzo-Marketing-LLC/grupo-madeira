# Pendientes del cliente · Grupo Madeira

> Lo que necesitamos de Grupo Madeira para terminar el proyecto. Mientras no llegue, el sitio usa marcadores honestos ("Pronto" o un recuadro gris), nunca datos inventados.
> Responsable de pedirlo: Luis Alan. Marca ✅ al recibirlo y anota dónde quedó.

## Bloqueantes

| Pendiente | Para qué fase | Dónde se carga | Estado |
|---|---|---|---|
| Referencias visuales | Dirección visual | `docs/brief.md` | ✅ El Sabino (menú) y Cosentino (inicio), vía Luis Alan 2026-12-11. Falta saber qué **no** le gusta al cliente y sus competidores |
| Logo en vector (SVG o PDF) y manual de marca, si existe | Dirección visual | `src/assets/marca/` | ⏳ |
| Fotos propias con derechos de uso (producto, lugar, equipo) | Diseño | `src/assets/imagenes/<sección>/` | ⏳ |
| Datos de contacto, dirección, horarios y redes confirmados | Lanzamiento | `src/content/ajustes/sitio.json` | ⏳ |
| Acceso a Search Console o lista de las URLs con más tráfico | Migración | `public/_redirects` | ⏳ |
| Revisión del aviso de privacidad | Lanzamiento | `src/content/paginas/` | ⏳ |
| Cómo se cotiza: ¿formulario al CRM, WhatsApp o ambos? Número de WhatsApp y a quién llega cada sucursal | Diseño | `src/content/ajustes/sitio.json` | ⏳ |
| Paleta oficial: ¿el azul marino `#00325F`, el azul `#00A2E3` y el verde `#3BBD00` del sitio actual son los colores de marca? | Dirección visual | `src/styles/global.css` | ⏳ |
| **Video institucional** para el inicio (hoy hay un recuadro gris "Aquí va un video"). Formato horizontal 16:9; si es largo, ¿se sube a YouTube o Vimeo? | Diseño | `src/pages/index.astro` (sección Quiénes somos) | ⏳ (pedido por Manolo, issue #25) |
| Fotos de ambientes (cocinas, clósets, baños, comercios) hechas con sus materiales: la portada estilo Cosentino depende de ellas | Diseño | `src/assets/imagenes/ambientes/` | ⏳ |
| ¿Cada diseño necesita página propia o basta con la cuadrícula con ampliación? | Catálogo | decisión `0004-modelo-del-catalogo.md` | ⏳ |
| Qué catálogos de proveedores se publican completos (hoy hay 226 diseños; podrían ser hasta ~2,000) | Catálogo | `docs/catalogo-actual.md` | ⏳ |
| Permiso para usar las imágenes de fabricantes (muestras y ambientes) y los renders de Brucco | Catálogo | `src/assets/imagenes/` | ⏳ |
| Nombres de 11 diseños que en el sitio anterior se llamaban "Nuevo" o repetían otro nombre: se tomaron del archivo de la imagen (Arauco: Espiga, Malta, Oporto, Terra, Turmalina; Vesto: Vizcaya, Marmara, Nougat, Cocoa; Rauvisio Brilliant: Gabbiano, Biggio) | Catálogo | `src/content/disenos/` | ⏳ |
| Familia de color de los diseños: la propuso el importador por el color promedio; revisarla en el panel (casilla "Familia de color revisada") | Catálogo | panel → Diseños | ⏳ |
| Descripción de **Teca**: en el sitio anterior es copia de la de Pino Radiata | Catálogo | `src/content/lineas/teca.md` | ⏳ |
| Qué va en **Más productos** (hoy vacío) y si **Piedras y Cuarzo** = lambrín WPC + placa PVC mármol | Catálogo | `src/content/lineas/` | ⏳ |
| Fotos de la portada: 3 son ambientes de fabricantes (Arauco/Vesto, Gizir) y 1 de producto, tomadas del sitio actual; confirmar permiso o cambiarlas | Diseño | panel → Página de inicio | ⏳ |
| Material de **Brucco** (diseños y renders) y de **lambrín acústico** y **cuarzo**: hoy no están en el sitio | Catálogo | `src/content/` | ⏳ |
| Tiendas de marca: permiso para usar los **logos** de las marcas (se tomaron del muro de logos del sitio actual), una **descripción** de cada marca (hoy solo Mademel y Resistol, con textos del sitio actual) y confirmar el **color** de cada una (se sacó del logo) | Catálogo | panel → Marcas | ⏳ |
| Paleta oficial: el sitio actual usa `#00325F`, `#00A2E3` y `#3BBD00` (tema de Elementor). Confirmar si son los oficiales | Dirección visual | `src/styles/global.css` | ⏳ |

## Contenido y marca

| Pendiente | Dónde se carga | Estado |
|---|---|---|
| **Helvetica** comprada (la pasa Josué): archivo de la negrita y licencia que cubra uso web. El repositorio es público: decidir antes si pasa a privado o de dónde se sirve la fuente. Mientras, TeX Gyre Heros | `@font-face` de `src/styles/global.css` | ⏳ |
| Competidores y cliente ideal (carpintero, fabricante, despacho, público general) | `docs/brief.md` | ⏳ |
| Si **Madelam** también es marca propia (como Mademel) | `docs/brief.md` | ⏳ |
| Vigencia y condiciones de "Envíos a todo México" | `docs/brief.md` | ⏳ |
| Horarios de cada sucursal y número de WhatsApp | `src/content/ajustes/sitio.json` | ⏳ |
| «Lo más nuevo» del inicio: cuáles líneas son realmente novedad (hoy, provisionales: Gizir Technomatt, Lambrín WPC, Placa PVC mármol, Make Mirror y Mademel, elegidas por tener foto de ambiente) y, si quieren, una frase por tarjeta | panel: Página de inicio → Lo más nuevo | ⏳ |
| Galería de inspiración del inicio: confirmar que la licencia de las 12 fotos de banco (Adobe Stock y Shutterstock) de «La inspiración que necesitas» del sitio anterior cubre el sitio nuevo, y si hay fotos de proyectos propios para sumar o reemplazarlas | `src/assets/imagenes/inspiracion/` · panel: Página de inicio → Galería de inspiración | ⏳ |
| **Madelam** en el submenú de Melaminas: sus tableros son MDF con laca UV, no melamina; hoy lleva a su tienda. Confirmar si se queda ahí | menú | ⏳ |
| **MDF** quedó solo con Duraplay, Arauco, Trupan y Guararapes. Alto brillo y mate, espejo, enchapados y panel ranurado pasaron a «Más productos»: confirmar que es su lugar | Catálogo | ⏳ |
| Tecnotabla, Dexter y Lumin salen en el muro de marcas del sitio actual pero no tienen productos: qué se vende de cada una | panel → Marcas | ⏳ |
| Lista oficial de marcas que manejan, con logos en vector | `src/assets/imagenes/marcas/` | ⏳ |
| Fichas técnicas en PDF por línea (el sitio actual tiene "Descargar ficha técnica") | `public/documentos/` | ⏳ |
| Razón social y datos fiscales para el pie y los avisos legales | `src/content/ajustes/sitio.json` | ⏳ |

## Ya recibido

| Dato | Dónde está |
|---|---|
| Estructura del menú autorizada por el cliente (vía Manolo, 2026-12-09) | `docs/marca/estructura-menu-autorizada.png` ✅ |
| Contacto, sucursales, servicios y textos del sitio actual | `docs/referencia-sitio-actual.md` ✅ |
| Catálogo del sitio actual: 74 productos, 226 diseños, imágenes y URLs | `docs/sitio-anterior/` ✅ |
| Logo en PNG (sitio actual) | `docs/marca/logo-sitio-anterior.png` ✅ |
