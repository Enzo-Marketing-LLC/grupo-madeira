// Catálogo (decisión 0004): tipos → líneas → diseños, y marcas.
import { getCollection, type CollectionEntry } from 'astro:content';
import { FAMILIAS_COLOR, ACABADOS } from './familias';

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
  return (await getCollection('marcas')).sort((a, b) => a.data.nombre.localeCompare(b.data.nombre, 'es'));
}

export async function obtenerLineas(tipo?: string) {
  return (await getCollection('lineas', (l) => !tipo || l.data.tipo.id === tipo)).sort(porOrden);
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
