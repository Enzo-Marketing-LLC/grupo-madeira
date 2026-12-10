// Acceso a los datos generales del sitio (src/content/ajustes/sitio.json).
import { getEntry } from 'astro:content';

export async function obtenerSitio() {
  const entrada = await getEntry('sitio', 'sitio');
  if (!entrada) throw new Error('Falta src/content/ajustes/sitio.json');
  return entrada.data;
}

export async function obtenerInicio() {
  const entrada = await getEntry('inicio', 'inicio');
  if (!entrada) throw new Error('Falta src/content/ajustes/inicio.json');
  return entrada.data;
}

export type Sitio = Awaited<ReturnType<typeof obtenerSitio>>;

/** Enlace de WhatsApp con mensaje prellenado. Números de México: se antepone 52. */
export function enlaceWhatsApp(numero: string, mensaje = '') {
  const limpio = numero.replace(/\D/g, '');
  if (!limpio) return '';
  const internacional = limpio.length === 10 ? `52${limpio}` : limpio;
  return `https://wa.me/${internacional}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;
}

/** 3312345678 → 33 1234 5678 */
export function formatoTelefono(numero: string) {
  const d = numero.replace(/\D/g, '');
  return d.length === 10 ? `${d.slice(0, 2)} ${d.slice(2, 6)} ${d.slice(6)}` : numero;
}

export function direccionEnTexto(sitio: Sitio) {
  const { calle, colonia, ciudad, estado, codigoPostal } = sitio.direccion;
  return [calle, colonia, codigoPostal && `C.P. ${codigoPostal}`, ciudad, estado].filter(Boolean).join(', ');
}
