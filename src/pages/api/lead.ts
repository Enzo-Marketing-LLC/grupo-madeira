// Recibe los formularios del sitio y los reenvía al ENZO CRM.
// Corre en el servidor (Worker de Cloudflare): aquí sí se puede usar la clave secreta.
// Secretos/variables (Cloudflare → Settings → Variables and secrets; en local, archivo .dev.vars):
//   CRM_API_KEY     clave del cliente para el header X-Api-Key   (secreto)
//   CRM_INTAKE_URL  URL completa del endpoint de intake del CRM
// Se declaran en astro.config.mjs (sección env.schema).
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { construirLead, validarLead, enviarAlCrm } from '@/lib/crm';

export const prerender = false;

const json = (cuerpo: unknown, status = 200) =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

export const POST: APIRoute = async ({ request, redirect }) => {
  const tipo = request.headers.get('content-type') ?? '';
  const esJson = tipo.includes('application/json');

  // Rechaza envíos desde otros dominios.
  const origen = request.headers.get('origin');
  if (origen && new URL(origen).host !== new URL(request.url).host) {
    return json({ ok: false, errores: ['Origen no permitido.'] }, 403);
  }

  let entrada: Record<string, unknown>;
  try {
    entrada = esJson ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return json({ ok: false, errores: ['Solicitud no válida.'] }, 400);
  }

  const destino =
    typeof entrada.redireccion === 'string' && entrada.redireccion.startsWith('/')
      ? entrada.redireccion
      : '/gracias';

  // Trampa para bots: si llenaron el campo oculto, fingimos éxito y no enviamos nada.
  if (entrada.sitio_web) return esJson ? json({ ok: true }) : redirect(destino, 303);

  const lead = construirLead(entrada);
  const errores = validarLead(lead);
  if (errores.length > 0) {
    return esJson ? json({ ok: false, errores }, 422) : redirect('/contacto?error=datos', 303);
  }

  const resultado = await enviarAlCrm(lead, {
    url: getSecret('CRM_INTAKE_URL'),
    apiKey: getSecret('CRM_API_KEY'),
  });

  if (!resultado.ok) {
    const mensaje = 'No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp.';
    return esJson ? json({ ok: false, errores: [mensaje] }, 502) : redirect('/contacto?error=envio', 303);
  }
  return esJson ? json({ ok: true, prueba: resultado.prueba }) : redirect(destino, 303);
};

export const ALL: APIRoute = () => json({ ok: false, errores: ['Método no permitido.'] }, 405);
