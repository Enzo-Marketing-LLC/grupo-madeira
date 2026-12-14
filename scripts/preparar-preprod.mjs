// Prepara dist/client para la PRE-PRODUCCIÓN en GitHub Pages (.github/workflows/preprod.yml).
// No se usa en producción (Cloudflare). Qué hace:
//  - Antepone la subcarpeta de Pages (BASE, ej. /grupo-madeira) a los enlaces que empiezan en la raíz.
//  - Marca todo como no indexable (meta robots y robots.txt) para no competir con el sitio real en Google.
//  - Muestra un aviso fijo abajo: es pre-producción, los formularios no envían (Pages no corre /api/lead)
//    y el botón "Comentar esta página" abre el formulario de feedback en GitHub.
//  - Quita _redirects y _headers (son de Cloudflare; Pages los ignora).
//
//   BASE=/grupo-madeira REPO=Enzo-Marketing-LLC/grupo-madeira node scripts/preparar-preprod.mjs
import { readdir, readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..', 'dist/client');
const base = (process.env.BASE ?? '').replace(/\/$/, '');

// Repositorio para el botón "Comentar esta página" (en GitHub Actions viene en GITHUB_REPOSITORY).
const repo = process.env.REPO ?? process.env.GITHUB_REPOSITORY ?? '';

// Botón de feedback (decisión 0005 de enzo-start): abre el formulario "Feedback de pre-producción"
// con la página, el título y el tamaño de pantalla ya puestos. Se calcula al hacer clic.
const botonComentar = repo
  ? `<a id="comentar-preprod" href="https://github.com/${repo}/issues/new?template=2-feedback.yml" target="_blank" rel="noopener" ` +
    'style="background:#fff;color:#1a1d21;padding:7px 14px;font-weight:600;text-decoration:none;white-space:nowrap">Comentar esta página</a>' +
    '<script>document.getElementById("comentar-preprod").addEventListener("click",function(){' +
    'var w=innerWidth,h=innerHeight,u=new URL(this.href);' +
    'u.searchParams.set("title","Feedback: "+(document.title.split(" | ")[0]||location.pathname));' +
    'u.searchParams.set("url",location.href);' +
    'u.searchParams.set("pantalla",(w<640?"Celular":w<1024?"Tablet":"Computadora")+" · "+w+" × "+h);' +
    'this.href=u.toString()});</script>'
  : '';

const aviso =
  '<div style="background:#1a1d21;color:#fff;font:14px/1.4 system-ui,sans-serif;padding:6px 16px;position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;align-items:center;justify-content:center;gap:8px 20px;flex-wrap:wrap">' +
  '<span>Pre-producción para revisión interna · los formularios no envían · no se indexa en Google</span>' +
  botonComentar +
  '</div><style>body{padding-bottom:5.5rem}</style>';

async function* archivos(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, e.name);
    if (e.isDirectory()) yield* archivos(ruta);
    else yield ruta;
  }
}

// "/algo" → "<base>/algo", sin tocar "//dominio", URLs absolutas ni lo que ya tiene la base.
const prefijo = (url) =>
  base && url.startsWith('/') && !url.startsWith('//') && !url.startsWith(`${base}/`) ? base + url : url;

// Rutas que el código del navegador pide por su cuenta (en archivos .js o en scripts dentro del HTML).
const rutasDelNavegador = (t) =>
  t.replace(/(["'`])\/(buscar\.json|api\/lead)\1/g, (_, q, r) => `${q}${base}/${r}${q}`);

const urlsCss = (t) => t.replace(/url\((\/[^)]+)\)/g, (_, url) => `url(${prefijo(url)})`);

let paginas = 0;
for await (const archivo of archivos(raiz)) {
  const ext = path.extname(archivo);
  if (ext === '.html') {
    let t = await readFile(archivo, 'utf8');
    t = t.replace(
      /\b(href|src|action|poster|data-ampliar|data-linea)="([^"]*)"/g,
      (_, a, url) => `${a}="${prefijo(url)}"`,
    );
    t = t.replace(/\bsrcset="([^"]*)"/g, (_, lista) => {
      const partes = lista.split(',').map((p) => p.trim().replace(/^(\S+)/, (u) => prefijo(u)));
      return `srcset="${partes.join(', ')}"`;
    });
    t = rutasDelNavegador(urlsCss(t));
    t = t.replace(/<meta name="robots"[^>]*>/g, '');
    t = t.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
    t = t.replace(/<body([^>]*)>/, `<body$1>${aviso}`);
    await writeFile(archivo, t);
    paginas++;
  } else if (ext === '.css') {
    await writeFile(archivo, urlsCss(await readFile(archivo, 'utf8')));
  } else if (ext === '.js') {
    await writeFile(archivo, rutasDelNavegador(await readFile(archivo, 'utf8')));
  } else if (path.basename(archivo) === 'buscar.json') {
    // Índice de búsqueda: las URLs de los resultados.
    const t = await readFile(archivo, 'utf8');
    await writeFile(archivo, t.replace(/"u":"\//g, `"u":"${base}/`));
  }
}

await writeFile(path.join(raiz, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
await rm(path.join(raiz, '_redirects'), { force: true });
await rm(path.join(raiz, '_headers'), { force: true });
console.log(`Pre-producción lista: ${paginas} páginas con base "${base || '/'}", noindex y aviso.`);
