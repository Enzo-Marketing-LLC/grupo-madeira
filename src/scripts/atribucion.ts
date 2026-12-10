// Captura los parámetros de campaña (utm_*, gclid, fbclid) de la URL de llegada
// y los guarda durante la visita (sessionStorage) para enviarlos con el formulario.
// Regla: si la URL trae al menos un parámetro, reemplaza lo guardado (último clic de campaña).

const CLAVE = 'enzo_atribucion';
const PARAMETROS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];

export function capturarAtribucion() {
  try {
    const url = new URL(window.location.href);
    const encontrados: Record<string, string> = {};
    for (const p of PARAMETROS) {
      const valor = url.searchParams.get(p);
      if (valor) encontrados[p] = valor.slice(0, 300);
    }
    if (Object.keys(encontrados).length > 0) {
      sessionStorage.setItem(CLAVE, JSON.stringify(encontrados));
    }
  } catch {
    // sessionStorage bloqueado (modo privado, etc.): el formulario funciona igual, sin atribución.
  }
}

export function leerAtribucion(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE) ?? '{}');
  } catch {
    return {};
  }
}
