// Envío de leads al ENZO CRM (API de intake).
// Este archivo se usa SOLO del lado del servidor (src/pages/api/lead.ts):
// la clave CRM_API_KEY nunca debe llegar al navegador.

export const CAMPOS_ATRIBUCION = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
] as const;

export const CAMPOS_LEAD = [
  'name',
  'phone',
  'email',
  'campaign',
  'form',
  'message',
  ...CAMPOS_ATRIBUCION,
] as const;

export type Lead = Record<(typeof CAMPOS_LEAD)[number], string>;

const LIMITES: Partial<Record<keyof Lead, number>> = { message: 2000, name: 120, email: 160 };

/** Toma solo los campos permitidos, recorta espacios y limita longitudes. */
export function construirLead(entrada: Record<string, unknown>): Lead {
  const lead = {} as Lead;
  for (const campo of CAMPOS_LEAD) {
    const valor = typeof entrada[campo] === 'string' ? (entrada[campo] as string).trim() : '';
    lead[campo] = valor.slice(0, LIMITES[campo] ?? 300);
  }
  lead.phone = lead.phone.replace(/[^\d+]/g, '');
  return lead;
}

/** Devuelve una lista de errores en español (vacía si el lead es válido). */
export function validarLead(lead: Lead): string[] {
  const errores: string[] = [];
  if (lead.name.length < 2) errores.push('Escribe tu nombre.');
  if (!lead.phone && !lead.email) errores.push('Déjanos un teléfono o un correo para contactarte.');
  if (lead.phone && !/^\+?\d{10,13}$/.test(lead.phone)) errores.push('El teléfono debe tener 10 dígitos.');
  if (lead.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) errores.push('El correo no es válido.');
  if (!lead.form) errores.push('Falta el identificador del formulario.');
  return errores;
}

export interface ConfigCrm {
  url?: string;
  apiKey?: string;
}

export type ResultadoCrm = { ok: true; prueba: boolean } | { ok: false; estado: number; detalle: string };

/**
 * Envía el lead al CRM. Si no hay URL o clave configuradas (local, vista previa o demo),
 * trabaja en "modo prueba": registra el lead en el log y responde ok sin enviarlo.
 */
export async function enviarAlCrm(lead: Lead, config: ConfigCrm): Promise<ResultadoCrm> {
  if (!config.url || !config.apiKey) {
    console.log('[lead · modo prueba] CRM no configurado, no se envía:', JSON.stringify(lead));
    return { ok: true, prueba: true };
  }
  try {
    const respuesta = await fetch(config.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Api-Key': config.apiKey },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!respuesta.ok) {
      const detalle = (await respuesta.text()).slice(0, 300);
      console.error(`[lead] El CRM respondió ${respuesta.status}: ${detalle}`);
      return { ok: false, estado: respuesta.status, detalle };
    }
    return { ok: true, prueba: false };
  } catch (error) {
    console.error('[lead] No se pudo contactar al CRM:', error);
    return { ok: false, estado: 0, detalle: 'sin conexión con el CRM' };
  }
}
