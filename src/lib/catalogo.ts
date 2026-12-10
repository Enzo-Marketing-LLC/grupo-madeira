import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export function formatoPrecio(precio: number | null | undefined) {
  if (precio === null || precio === undefined) return 'Cotizar';
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(precio);
}

export async function obtenerCategorias() {
  return (await getCollection('categorias')).sort(
    (a, b) => a.data.orden - b.data.orden || a.data.nombre.localeCompare(b.data.nombre),
  );
}

export async function obtenerProductos(categoria?: string) {
  const productos = await getCollection('productos', (p) => !categoria || p.data.categoria.id === categoria);
  return productos.sort((a, b) => a.data.orden - b.data.orden || a.data.nombre.localeCompare(b.data.nombre));
}

export async function categoriaDe(producto: CollectionEntry<'productos'>) {
  return getEntry(producto.data.categoria);
}
