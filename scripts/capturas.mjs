// Capturas de pantalla del sitio compilado, para revisar el diseño antes de un PR.
// Uso (después de `npm run build`):
//   npm run capturas                    → hasta 12 páginas del sitemap
//   npm run capturas -- / /contacto     → solo esas rutas
//   npm run capturas -- --todas         → todas las páginas del sitemap
// Resultado: capturas/<ruta>-390.png (móvil) y capturas/<ruta>-1440.png (escritorio), página completa.
// Requiere Playwright con Chromium (no es dependencia del proyecto: instálalo aparte si no lo tienes).
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const RAIZ = 'dist/client';
const SALIDA = 'capturas';
const ANCHOS = [390, 1440];
const MAXIMO = 12;

if (!existsSync(join(RAIZ, 'index.html'))) {
  console.error(`No hay ${RAIZ}/index.html. Corre primero npm run build (y revisa que termine sin errores).`);
  process.exit(1);
}

const require = createRequire(import.meta.url);
let chromium;
for (const paquete of ['playwright', '@playwright/test']) {
  try {
    ({ chromium } = require(paquete));
    break;
  } catch {
    /* probar el siguiente */
  }
}
if (!chromium) {
  console.error(
    'No encontré Playwright. Instálalo con: npm i -D playwright && npx playwright install chromium',
  );
  process.exit(1);
}

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
};

/** Busca el archivo de una ruta: /a → a, a/index.html o a.html. */
function archivoDe(ruta) {
  const limpia = normalize(decodeURIComponent(ruta.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  for (const candidato of [limpia, join(limpia, 'index.html'), `${limpia.replace(/\/$/, '')}.html`]) {
    const archivo = join(RAIZ, candidato);
    if (existsSync(archivo) && statSync(archivo).isFile()) return archivo;
  }
  return null;
}

const servidor = createServer((req, res) => {
  const archivo = archivoDe(req.url ?? '/');
  if (!archivo) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': TIPOS[extname(archivo)] ?? 'application/octet-stream' });
  res.end(readFileSync(archivo));
});
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${servidor.address().port}`;

// Rutas: argumentos, o el sitemap
const argumentos = process.argv.slice(2);
let rutas = argumentos.filter((a) => a.startsWith('/'));
if (rutas.length === 0) {
  const sitemap = join(RAIZ, 'sitemap-0.xml');
  rutas = existsSync(sitemap)
    ? [...readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
    : ['/'];
  if (!argumentos.includes('--todas')) rutas = rutas.slice(0, MAXIMO);
}

mkdirSync(SALIDA, { recursive: true });
const navegador = await chromium.launch();
const errores = [];
for (const ancho of ANCHOS) {
  const contexto = await navegador.newContext({
    viewport: { width: ancho, height: ancho < 800 ? 844 : 900 },
  });
  const pagina = await contexto.newPage();
  pagina.on(
    'console',
    (m) => m.type() === 'error' && errores.push(`${ancho}px ${pagina.url()}: ${m.text()}`),
  );
  for (const ruta of rutas) {
    await pagina.goto(base + ruta, { waitUntil: 'networkidle' });
    // Baja por toda la página para que carguen las imágenes diferidas (loading="lazy") y vuelve arriba.
    await pagina.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await pagina.waitForLoadState('networkidle');
    await pagina.waitForTimeout(400);
    const nombre = ruta.replace(/^\/|\/$/g, '').replace(/[^a-z0-9-]+/gi, '_') || 'inicio';
    await pagina.screenshot({ path: join(SALIDA, `${nombre}-${ancho}.png`), fullPage: true });
  }
  await contexto.close();
}
await navegador.close();
servidor.close();

console.log(
  `✓ ${rutas.length * ANCHOS.length} capturas en ${SALIDA}/ (${rutas.length} páginas × ${ANCHOS.join(' y ')} px)`,
);
if (errores.length) {
  console.log('Errores de consola (los de /api/* son normales: aquí no corre el servidor):');
  for (const e of [...new Set(errores)].slice(0, 20)) console.log(`  - ${e}`);
}
