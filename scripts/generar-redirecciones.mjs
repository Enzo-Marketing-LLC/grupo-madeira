// Genera las 301 del catálogo del sitio anterior (WooCommerce) hacia las URLs nuevas (decisión 0004).
// Usa la correspondencia de scripts/catalogo-anterior.mjs y un mapa fijo de categorías. Reescribe SOLO el bloque marcado en
// public/_redirects; las demás redirecciones quedan intactas.
//   node scripts/generar-redirecciones.mjs
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { LINEAS } from './catalogo-anterior.mjs';

const raiz = path.resolve(import.meta.dirname, '..');
const INICIO = '# --- Catálogo del sitio anterior (generado por scripts/generar-redirecciones.mjs) ---';
const FIN = '# --- Fin del catálogo del sitio anterior ---';

const CATEGORIAS = {
  '/categoria-producto/maderas/': '/maderas',
  '/categoria-producto/tableros/aglomerado/': '/aglomerado',
  '/categoria-producto/arauco/': '/melaminas/arauco',
  '/categoria-producto/complementos/': '/herrajes-y-complementos',
  '/categoria-producto/tableros/kronospan/': '/melaminas/kronospan',
  '/categoria-producto/madelam/': '/marcas/madelam',
  '/categoria-producto/tableros/mademel/': '/melaminas/mademel',
  '/categoria-producto/tableros/mdf/': '/mdf',
  '/categoria-producto/tableros/mdf-grabado/': '/mas-productos/mdf-grabado',
  '/categoria-producto/tableros/melamina/': '/melaminas',
  '/categoria-producto/tableros/osb/': '/mas-productos/osb',
  '/categoria-producto/tableros/panel-ranurado/': '/mas-productos/panel-ranurado',
  '/categoria-producto/rehau-2/': '/marcas/rehau',
  '/categoria-producto/revestimiento-de-muros/': '/piedras-y-cuarzo',
  '/categoria-producto/swiss-krono/': '/melaminas/swiss-krono',
  '/categoria-producto/tableros/': '/mdf',
  '/categoria-producto/tableros/tableros-alto-brillo-y-mate/': '/mas-productos',
  '/categoria-producto/tableros/tableros-enchapados/': '/mas-productos',
  '/categoria-producto/tableros/triplay/': '/triplay',
  '/categoria-producto/vesto/': '/melaminas/vesto',
  // Páginas sueltas del sitio anterior que apuntan al catálogo
  '/tienda/': '/melaminas',
  '/catalogo/': '/melaminas',
  '/proximamente-catalogo/': '/melaminas',
  '/tableros-enchapados/': '/mas-productos',
  '/tableros-enchapados-2/': '/mas-productos',
  '/tableros-enchapados-naturales/': '/mas-productos',
  '/tableros-enchapados-preacabados/': '/mas-productos',
  '/complementos/': '/herrajes-y-complementos',
  '/blum-2/': '/herrajes-y-complementos/blum',
  '/sistemas-de-guias/': '/herrajes-y-complementos/blum',
  '/sistemas-pocket/': '/herrajes-y-complementos/blum',
  '/sistemas-de-compases-abatibles/': '/herrajes-y-complementos/blum',
  '/sistemas-de-bisagras/': '/herrajes-y-complementos/blum',
  '/sistemas-box/': '/herrajes-y-complementos/blum',
  '/carrito/': '/contacto',
  '/finalizar-compra/': '/contacto',
  '/cotizacion/': '/contacto',
  '/mi-cuenta/': '/contacto',
};

// Cada producto viejo va a su línea si está importada; si no (catálogo de prueba), a la página de su tipo.
const existeLinea = (id) => existsSync(path.join(raiz, 'src/content/lineas', `${id}.md`));
const destino = (url) => {
  const [, tipo, linea] = url.split('/');
  if (tipo === 'marcas') return url;
  return linea && !existeLinea(linea) ? `/${tipo}` : url;
};
const productos = JSON.parse(
  await readFile(path.join(raiz, 'docs/sitio-anterior/catalogo-woocommerce.json'), 'utf8'),
);
const reglas = productos.map((p) => {
  const [id, tipo] = LINEAS[p.slug];
  return [new URL(p.url).pathname, destino(`/${tipo}/${id}`)];
});
reglas.push(...Object.entries(CATEGORIAS).map(([de, a]) => [de, destino(a)]));

// Cloudflare compara la ruta exacta: se agrega la versión con y sin diagonal final.
// Nunca redirijas "/x/" a "/x" cuando "/x" es una página nueva: Cloudflare agrega la diagonal y se haría un ciclo.
const bloque = [
  INICIO,
  ...reglas.flatMap(([de, a]) => {
    const sin = de.replace(/\/$/, '');
    return sin === a ? [`${de}  ${a}  301`] : [`${de}  ${a}  301`, `${sin}  ${a}  301`];
  }),
  FIN,
].join('\n');

const archivo = path.join(raiz, 'public/_redirects');
const actual = await readFile(archivo, 'utf8');
const sinBloque = actual.includes(INICIO)
  ? actual.slice(0, actual.indexOf(INICIO)) + actual.slice(actual.indexOf(FIN) + FIN.length + 1)
  : actual;
await writeFile(archivo, `${sinBloque.trimEnd()}\n\n${bloque}\n`);
console.log(`${reglas.length} redirecciones del catálogo escritas en public/_redirects`);
