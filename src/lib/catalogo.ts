// Catálogo (decisión 0004): tipos → líneas → diseños, y marcas.
import { getCollection, type CollectionEntry } from 'astro:content';
import { FAMILIAS_COLOR, ACABADOS } from './familias';
import { urlCotizar } from './cotizar';

export type Tipo = CollectionEntry<'tipos'>;
export type Linea = CollectionEntry<'lineas'>;
export type Diseno = CollectionEntry<'disenos'>;
export type Marca = CollectionEntry<'marcas'>;

export { FAMILIAS_COLOR, ACABADOS };

const porOrden = <T extends { data: { orden: number; nombre: string } }>(a: T, b: T) =>
  a.data.orden - b.data.orden || a.data.nombre.localeCompare(b.data.nombre, 'es');

export async function obtenerTipos() {
  return (await getCollection('tipos')).sort(porOrden);
}

export async function obtenerMarcas() {
  return (await getCollection('marcas')).sort(porOrden);
}

export async function obtenerLineas(tipo?: string) {
  // Mademel y Madelam van primero en todo el sitio (pedido del 2026-12-22): manda el orden de la marca
  // y después el de la línea.
  const lugar = new Map((await getCollection('marcas')).map((m) => [m.id, m.data.orden]));
  const deMarca = (l: Linea) => lugar.get(l.data.marca?.id ?? '') ?? 99;
  return (await getCollection('lineas', (l) => !tipo || l.data.tipo.id === tipo)).sort(
    (a, b) => deMarca(a) - deMarca(b) || porOrden(a, b),
  );
}

export async function obtenerDisenos(filtro?: { linea?: string; lineas?: string[] }) {
  return (
    await getCollection(
      'disenos',
      (d) =>
        (!filtro?.linea || d.data.linea.id === filtro.linea) &&
        (!filtro?.lineas || filtro.lineas.includes(d.data.linea.id)),
    )
  ).sort(porOrden);
}

export const urlTipo = (tipo: string) => `/${tipo}`;
export const urlLinea = (linea: Linea) => `/${linea.data.tipo.id}/${linea.id}`;

/** Agrupa las líneas de un tipo por su campo `grupo`, en el orden en que aparecen. */
export function agruparLineas(lineas: Linea[]) {
  const grupos = new Map<string, Linea[]>();
  for (const l of lineas) {
    const g = l.data.grupo || '';
    grupos.set(g, [...(grupos.get(g) ?? []), l]);
  }
  return [...grupos.entries()].map(([nombre, lineas]) => ({ nombre, lineas }));
}

/** Diseños de un tipo listos para el explorador (marca y URL resueltas). */
export async function disenosParaExplorador(tipo: string) {
  const lineas = await obtenerLineas(tipo);
  const porId = new Map(lineas.map((l) => [l.id, l]));
  const marcas = new Map((await obtenerMarcas()).map((m) => [m.id, m.data.nombre]));
  const disenos = await obtenerDisenos({ lineas: lineas.map((l) => l.id) });
  const lugar = new Map(lineas.map((l, i) => [l.id, i]));
  disenos.sort((a, b) => lugar.get(a.data.linea.id)! - lugar.get(b.data.linea.id)! || porOrden(a, b));
  return disenos.map((d) => {
    const linea = porId.get(d.data.linea.id)!;
    const marca = linea.data.marca?.id ?? linea.id;
    return {
      id: d.id,
      nombre: d.data.nombre,
      imagen: d.data.imagen,
      marca,
      marcaNombre: marcas.get(marca) ?? linea.data.nombre,
      color: d.data.familiaColor,
      linea: linea.data.nombre,
      url: `${urlLinea(linea)}#${d.id}`,
    };
  });
}

export const urlMarca = (marca: string) => `/marcas/${marca}`;

/**
 * Marcas del submenú de Melaminas: cada una lleva a su línea de melamina. Mademel y Madelam (las que tienen
 * `orden` propio) salen siempre; si no tienen melamina, llevan a su tienda.
 */
export async function marcasDelMenu() {
  const melaminas = await obtenerLineas('melaminas');
  const todas = await obtenerLineas();
  return (await obtenerMarcas()).flatMap((marca) => {
    const suya = (l: Linea) => l.data.marca?.id === marca.id;
    const linea = melaminas.find(suya);
    if (linea) return [{ marca, href: urlLinea(linea) }];
    return marca.data.orden < 99 && todas.some(suya) ? [{ marca, href: urlMarca(marca.id) }] : [];
  });
}

/**
 * Todo lo de una marca, agrupado por tipo en el orden del menú: sus líneas y los diseños de cada una.
 * Lo usan la tienda de la marca (/marcas/<marca>) y el directorio (/marcas).
 */
export async function tiendaDeMarca(marca: string) {
  const tipos = await obtenerTipos();
  const lineas = (await obtenerLineas()).filter((l) => l.data.marca?.id === marca);
  const disenos = await obtenerDisenos({ lineas: lineas.map((l) => l.id) });
  const porTipo = tipos
    .map((tipo) => {
      const suyas = lineas.filter((l) => l.data.tipo.id === tipo.id);
      return {
        tipo,
        lineas: suyas,
        disenos: suyas.flatMap((l) =>
          disenos.filter((d) => d.data.linea.id === l.id).map((d) => ({ diseno: d, linea: l })),
        ),
      };
    })
    .filter((g) => g.lineas.length > 0);
  return { lineas, disenos, porTipo };
}

/**
 * A dónde lleva el logo de una marca: a su tienda o, si aún no tiene líneas publicadas, a cotizarla.
 */
export async function destinosDeMarcas() {
  const conTienda = new Set((await obtenerLineas()).map((l) => l.data.marca?.id));
  return (marca: Marca) =>
    conTienda.has(marca.id) ? urlMarca(marca.id) : urlCotizar(`marca-${marca.id}`, marca.data.nombre);
}

/** ¿El texto blanco se lee sobre este color (contraste WCAG ≥ 4.5)? Si no, se usa el color de texto del sitio. */
export function textoBlancoSobre(hex: string) {
  const canal = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminancia = 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5);
  return 1.05 / (luminancia + 0.05) >= 4.5;
}
