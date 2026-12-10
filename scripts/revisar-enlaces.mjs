#!/usr/bin/env node
// Revisa enlaces internos rotos en el sitio ya compilado (dist/client).
// Uso: npm run build && npm run enlaces
// Revisa href/src que empiezan con "/" (y anclas #id dentro de la misma página).
// Los enlaces externos no se revisan aquí (cambian fuera de nuestro control).
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(process.argv[2] ?? 'dist/client');
if (!fs.existsSync(RAIZ)) {
  console.error(`No existe ${RAIZ}. Corre primero "npm run build".`);
  process.exit(1);
}

// Rutas que no son archivos estáticos (las atiende el Worker).
const IGNORAR = [/^\/api\//, /^\/keystatic/, /^\/cdn-cgi\//];

const html = [];
(function recorrer(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, e.name);
    if (e.isDirectory()) recorrer(ruta);
    else if (e.name.endsWith('.html')) html.push(ruta);
  }
})(RAIZ);

if (html.length === 0) {
  console.error(`✗ No hay páginas HTML en ${RAIZ}. ¿Falló el build?`);
  process.exit(1);
}

const ids = new Map();
const idsDe = (archivo) => {
  if (!ids.has(archivo)) {
    const contenido = fs.readFileSync(archivo, 'utf8');
    ids.set(archivo, new Set([...contenido.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return ids.get(archivo);
};

function resolver(urlPath) {
  const limpio = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const candidatos = [limpio, `${limpio}.html`, path.join(limpio, 'index.html')];
  for (const c of candidatos) {
    const archivo = path.join(RAIZ, c);
    if (fs.existsSync(archivo) && fs.statSync(archivo).isFile()) return archivo;
  }
  return null;
}

const rotos = [];
let revisados = 0;
for (const archivo of html) {
  const contenido = fs.readFileSync(archivo, 'utf8');
  for (const [, atributo, valor] of contenido.matchAll(/\s(href|src)="([^"]*)"/g)) {
    const url = valor.replace(/&amp;/g, '&');
    if (url.startsWith('#') && url.length > 1) {
      revisados++;
      if (!idsDe(archivo).has(url.slice(1))) rotos.push({ archivo, url });
      continue;
    }
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    if (IGNORAR.some((r) => r.test(url))) continue;
    revisados++;
    const destino = resolver(url);
    if (!destino) {
      rotos.push({ archivo, url, atributo });
      continue;
    }
    const ancla = url.split('#')[1];
    if (ancla && destino.endsWith('.html') && !idsDe(destino).has(ancla)) rotos.push({ archivo, url });
  }
}

if (rotos.length) {
  console.error(`✗ ${rotos.length} enlace(s) roto(s):`);
  for (const r of rotos) console.error(`  ${path.relative(RAIZ, r.archivo)} → ${r.url}`);
  process.exit(1);
}
console.log(`✓ ${revisados} enlaces internos revisados en ${html.length} páginas, sin errores.`);
