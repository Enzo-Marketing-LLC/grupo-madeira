// Un solo formulario en todo el sitio (issue #28): cada página enlaza a /contacto con su origen.
// `origen` se vuelve el campo `form` del CRM (ej. cotizar-arauco, marca-vesto, servicio-corte), así el CRM
// sigue sabiendo desde qué página llegó el prospecto. `producto` prellena el mensaje.
export const PATRON_ORIGEN = /^[a-z0-9-]{2,60}$/;

export function urlCotizar(origen: string, producto?: string) {
  const params = new URLSearchParams({ origen });
  if (producto) params.set('producto', producto);
  return `/contacto?${params}#cotizar`;
}
