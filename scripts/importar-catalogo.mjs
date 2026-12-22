// Importa el catálogo del sitio anterior (WooCommerce) al modelo de la decisión 0004:
// tipos, marcas, líneas y diseños. Fuente: docs/sitio-anterior/*.json.
//
//   node scripts/importar-catalogo.mjs            → catálogo DE PRUEBA: ~20 líneas y hasta 6 diseños por línea
//   node scripts/importar-catalogo.mjs --todo     → catálogo completo. NO usarlo mientras las imágenes vivan en el
//                                                    repo: el catálogo real espera la decisión sobre dónde guardar
//                                                    las imágenes (Cloudflare R2 o Images). Ver decisión 0004.
//   node scripts/importar-catalogo.mjs --forzar   → vuelve a escribir todo (pierde ediciones del panel)
//   node scripts/importar-catalogo.mjs --recortar → quita la franja con el nombre de las fotos de línea ya descargadas
//
// Descarga la primera imagen de cada línea y la muestra de cada diseño, las reduce a 900 px
// y propone la familia de color con el color promedio de la muestra. La familia de color
// queda con `revisado: false` hasta que una persona la confirme en el panel.
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { TIPOS, LINEAS } from './catalogo-anterior.mjs';

const raiz = path.resolve(import.meta.dirname, '..');
const forzar = process.argv.includes('--forzar');
const todo = process.argv.includes('--todo');

// Catálogo de prueba para diseñar (decisión 0004, ajuste del 2026-12-11): pocas líneas de cada sección del
// menú y pocos diseños por línea, para no llenar el repo de imágenes.
const PRUEBA = new Set([
  'arauco',
  'mademel',
  'vesto',
  'mdf-duraplay',
  'mdf-arauco',
  'mdf-trupan',
  'mdf-guararapes',
  'madelam-uv-2',
  'madelam-uv-soft-touch-mate',
  'kronospan',
  'swiss-krono',
  'gizir-technomatt',
  'make-mirror',
  'mdf-nogal',
  'panel-ranurado',
  'aglomerado-duraplay',
  'aglomerado-arauco',
  'okume',
  'cimbra',
  'nogal',
  'parota',
  'camaru',
  'placa-pvc-marmol',
  'lambrin-wpc',
  'blum',
  'hafele',
  'resistol',
  // Las demás marcas de complementos: el cliente pidió mostrar todas (2026-12-22)
  'handyhome',
  'herrasa',
  'ducasse',
  'rish',
  'formica',
  'mlm',
  'ralph-wilson',
  'rehau',
  'presto',
  'siler',
  'trupper',
]);
const DISENOS_POR_LINEA = todo ? Infinity : 6;
const leer = async (r) => JSON.parse(await readFile(path.join(raiz, r), 'utf8'));
const existe = (r) =>
  access(path.join(raiz, r)).then(
    () => true,
    () => false,
  );

const slugificar = (t = '') =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' y ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const MARCAS_PROPIAS = new Set(['Mademel']);

// ---------- Ficha técnica: datos que el sitio anterior trae en texto corrido ----------
const ETIQUETAS = [
  ['Formato', /Formato(?: en)? (?:mts|metros|m)\s*:?\s*([0-9.,]+\s*m?\s*x\s*[0-9.,]+\s*m?)/i],
  ['Medidas', /Medidas\s*:?\s*([0-9.,]+\s*cm\s*x\s*[0-9.,]+\s*m)/i],
  ['Sustrato', /Sustrato\s*:?\s*([A-Za-zÁÉÍÓÚáéíóú]+(?:\s*\/\s*[A-Za-zÁÉÍÓÚáéíóú]+)?)/],
  ['Espesores', /Espesor(?:es)?(?: en)?(?: mm)?\s*:?\s*((?:[0-9.,]+\s*(?:mm|″|")?\s*[/\-–]?\s*)+)/i],
];

function ficha(texto) {
  const datos = [];
  for (const [dato, re] of ETIQUETAS) {
    const m = texto.match(re);
    if (m) {
      let valor = m[1]
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/[/\-–]\s*$/, '')
        .trim();
      if (dato === 'Espesores' && !/mm|″|"/.test(valor)) valor += ' mm';
      datos.push({ dato, valor });
    }
  }
  return datos;
}

function limpiarDescripcion(texto) {
  return texto
    .replace(/^Descripci[oó]n [Gg]eneral\s*/, '')
    .replace(/\s+–\s+/g, '\n- ')
    .trim();
}

function resumen(texto) {
  const t = limpiarDescripcion(texto).split('\n')[0];
  const frase = t.match(/^.{20,220}?[.!?](\s|$)/);
  return (frase ? frase[0] : t.slice(0, 200)).trim();
}

// ---------- Familia de color por el color promedio de la muestra ----------
function familiaDeColor([r, g, b]) {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  const s = max === min ? 0 : l > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min);
  let h = 0;
  if (max !== min) {
    if (max === R) h = ((G - B) / (max - min)) % 6;
    else if (max === G) h = (B - R) / (max - min) + 2;
    else h = (R - G) / (max - min) + 4;
    h = (h * 60 + 360) % 360;
  }
  if (l > 0.8 && s < 0.25) return 'blancos';
  if (s < 0.12) return 'grises-y-negros';
  if (h >= 10 && h <= 55)
    return l > 0.62 ? 'maderas-claras' : l > 0.38 ? 'maderas-medias' : 'maderas-oscuras';
  return 'colores';
}

function nombreDesdeArchivo(url) {
  const base = decodeURIComponent(url.split('/').pop())
    .normalize('NFC')
    .replace(/\.[a-z]+$/i, '')
    .replace(/-\d+x\d+$/, '')
    .replace(/-e\d{6,}$/, '')
    .replace(/^Dise(ñ|n)o-/i, '')
    .replace(/-\d+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  return base.charAt(0).toUpperCase() + base.slice(1).toLowerCase();
}

// Las fotos de línea del sitio anterior traen abajo una franja blanca con el nombre o el logo.
// Devuelve el alto sin esa franja (o el alto completo si no la encuentra).
async function altoSinFranja(entrada) {
  const { data, info } = await sharp(entrada).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  // Un renglón de la franja es casi todo blanco aunque tenga letras encima.
  const blanco = (y) => {
    let n = 0;
    for (let x = 0; x < w; x++) if (data[y * w + x] > 232) n++;
    return n / w > 0.6;
  };
  let corte = h;
  for (let y = h - 1, foto = 0; y > h * 0.6; y--) {
    foto = blanco(y) ? 0 : foto + 1;
    if (foto >= 6) {
      corte = y + 6;
      break;
    }
  }
  const banda = h - corte;
  return banda > h * 0.03 && banda < h * 0.32 ? corte : h;
}

async function quitarFranja(archivo) {
  const buffer = await readFile(archivo);
  const { width, height } = await sharp(buffer).metadata();
  const alto = await altoSinFranja(buffer);
  if (alto >= height) return false;
  await writeFile(
    archivo,
    await sharp(buffer)
      .extract({ left: 0, top: 0, width, height: alto })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer(),
  );
  return true;
}

async function descargar(url, destino) {
  const archivo = path.join(raiz, destino);
  if (!forzar && (await existe(destino))) return sharp(archivo);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} al descargar ${url}`);
  const buffer = Buffer.from(await r.arrayBuffer());
  await mkdir(path.dirname(archivo), { recursive: true });
  await sharp(buffer)
    .flatten({ background: '#ffffff' })
    .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(archivo);
  return sharp(archivo);
}

async function escribir(ruta, contenido) {
  if (!forzar && (await existe(ruta))) return false;
  await mkdir(path.dirname(path.join(raiz, ruta)), { recursive: true });
  await writeFile(path.join(raiz, ruta), contenido);
  return true;
}

const yaml = (v) => JSON.stringify(v); // JSON es YAML válido y escapa comillas

// ---------- Importación ----------
const productos = (await leer('docs/sitio-anterior/catalogo-woocommerce.json')).filter(
  (p) => todo || PRUEBA.has(p.slug),
);
const disenosPorLinea = await leer('docs/sitio-anterior/disenos-por-linea.json');
const cuenta = { tipos: 0, marcas: 0, lineas: 0, disenos: 0, sinImagen: [], nombreDeArchivo: [] };

for (const [i, [slug, nombre]] of TIPOS.entries()) {
  if (
    await escribir(
      `src/content/tipos/${slug}.json`,
      JSON.stringify({ nombre, descripcion: '', orden: i + 1 }, null, 2) + '\n',
    )
  )
    cuenta.tipos++;
}

const marcas = new Set(productos.map((p) => LINEAS[p.slug]?.[3]).filter(Boolean));
for (const nombre of marcas) {
  const datos = { nombre, propia: MARCAS_PROPIAS.has(nombre), descripcion: '' };
  if (await escribir(`src/content/marcas/${slugificar(nombre)}.json`, JSON.stringify(datos, null, 2) + '\n'))
    cuenta.marcas++;
}

const orden = {};
for (const p of productos) {
  const destino = LINEAS[p.slug];
  if (!destino) throw new Error(`Producto sin destino en LINEAS: ${p.slug}`);
  const [id, tipo, grupo, marca] = destino;
  orden[tipo] = (orden[tipo] ?? 0) + 1;

  let imagen = null;
  if (p.imagenes?.[0]) {
    try {
      const ruta = `src/assets/imagenes/lineas/${id}/imagen.jpg`;
      const nueva = forzar || !(await existe(ruta));
      await descargar(p.imagenes[0], ruta);
      if (nueva || process.argv.includes('--recortar')) await quitarFranja(path.join(raiz, ruta));
      imagen = `../../assets/imagenes/lineas/${id}/imagen.jpg`;
    } catch (e) {
      cuenta.sinImagen.push(`${id}: ${e.message}`);
    }
  }

  const frontmatter = [
    '---',
    `nombre: ${yaml(p.nombre)}`,
    `tipo: ${tipo}`,
    `grupo: ${yaml(grupo)}`,
    marca ? `marca: ${slugificar(marca)}` : null,
    `resumen: ${yaml(resumen(p.descripcion))}`,
    imagen ? `imagen: ${imagen}` : null,
    'ficha:',
    ...ficha(p.descripcion).flatMap((f) => [`  - dato: ${yaml(f.dato)}`, `    valor: ${yaml(f.valor)}`]),
    `orden: ${orden[tipo]}`,
    `urlAnterior: ${yaml(new URL(p.url).pathname)}`,
    'seo:',
    "  titulo: ''",
    "  descripcion: ''",
    '---',
    '',
    limpiarDescripcion(p.descripcion),
    '',
  ]
    .filter((l) => l !== null)
    .join('\n')
    .replace('ficha:\norden', 'ficha: []\norden');
  if (await escribir(`src/content/lineas/${id}.md`, frontmatter)) cuenta.lineas++;

  const grupoDisenos = disenosPorLinea.find((d) => d.slug === p.slug);
  const lista = grupoDisenos?.disenos ?? [];
  const repetidos = lista.filter((d, k) => lista.findIndex((x) => x.nombre.trim() === d.nombre.trim()) !== k);
  const imagenesVistas = new Set();
  for (const [j, d] of lista.slice(0, DISENOS_POR_LINEA).entries()) {
    if (imagenesVistas.has(d.imagen)) continue; // la misma muestra publicada dos veces
    imagenesVistas.add(d.imagen);
    // En el sitio anterior algunos diseños se llaman "Nuevo" (era la etiqueta) o repiten el nombre de
    // otro con distinta muestra. En esos casos el nombre real está en el archivo de la imagen.
    const primero = lista.findIndex((x) => x.nombre.trim() === d.nombre.trim()) === j;
    const dudoso =
      /^nuevo$/i.test(d.nombre.trim()) ||
      (!primero && repetidos.some((x) => x.nombre.trim() === d.nombre.trim()));
    const nombre = dudoso ? nombreDesdeArchivo(d.imagen) : d.nombre.trim();
    if (dudoso) cuenta.nombreDeArchivo.push(`${id}: "${d.nombre.trim()}" → "${nombre}"`);
    const idDiseno = `${id}-${slugificar(nombre)}`;
    const ruta = `src/content/disenos/${idDiseno}.json`;
    if (!forzar && (await existe(ruta))) continue;
    try {
      const img = await descargar(d.imagen, `src/assets/imagenes/disenos/${idDiseno}/imagen.jpg`);
      const { channels } = await img.stats();
      const promedio = channels.slice(0, 3).map((c) => c.mean);
      const datos = {
        nombre,
        linea: id,
        familiaColor: familiaDeColor(promedio),
        revisado: false,
        acabado: '',
        imagen: `../../assets/imagenes/disenos/${idDiseno}/imagen.jpg`,
        orden: j + 1,
      };
      await escribir(ruta, JSON.stringify(datos, null, 2) + '\n');
      cuenta.disenos++;
    } catch (e) {
      cuenta.sinImagen.push(`${idDiseno}: ${e.message}`);
    }
  }
}

console.log(
  `Importados: ${cuenta.tipos} tipos, ${cuenta.marcas} marcas, ${cuenta.lineas} líneas, ${cuenta.disenos} diseños.`,
);
if (cuenta.nombreDeArchivo.length)
  console.log(
    `Nombre tomado del archivo de la imagen (revisar con el cliente):\n- ${cuenta.nombreDeArchivo.join('\n- ')}`,
  );
if (cuenta.sinImagen.length)
  console.log(`Sin imagen (${cuenta.sinImagen.length}):\n- ${cuenta.sinImagen.join('\n- ')}`);
