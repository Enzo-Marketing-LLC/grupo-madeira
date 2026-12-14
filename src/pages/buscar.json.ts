// Índice de búsqueda del catálogo (decisión 0004): se genera en el build, sin servidor.
// Lo usa src/components/Buscador.astro. Con ~2,000 diseños sigue pesando poco.
import type { APIRoute } from 'astro';
import {
  obtenerTipos,
  obtenerLineas,
  obtenerDisenos,
  obtenerMarcas,
  urlLinea,
  urlMarca,
} from '@/lib/catalogo';

export const GET: APIRoute = async () => {
  const tipos = new Map((await obtenerTipos()).map((t) => [t.id, t.data.nombre]));
  const lineas = await obtenerLineas();
  const porId = new Map(lineas.map((l) => [l.id, l]));
  const disenos = await obtenerDisenos();

  const conLineas = new Set(lineas.map((l) => l.data.marca?.id).filter(Boolean));
  const marcas = (await obtenerMarcas()).filter((m) => conLineas.has(m.id));

  const indice = [
    ...marcas.map((m) => ({ n: m.data.nombre, d: 'Marca', u: urlMarca(m.id) })),
    ...lineas.map((l) => ({ n: l.data.nombre, d: tipos.get(l.data.tipo.id) ?? '', u: urlLinea(l) })),
    ...disenos.flatMap((d) => {
      const linea = porId.get(d.data.linea.id);
      if (!linea) return [];
      return [
        {
          n: d.data.nombre,
          d: `${linea.data.nombre} · ${tipos.get(linea.data.tipo.id) ?? ''}`,
          u: `${urlLinea(linea)}#${d.id}`,
        },
      ];
    }),
  ];
  return new Response(JSON.stringify(indice), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
