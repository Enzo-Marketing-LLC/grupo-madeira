// Opciones de filtro del catálogo. Deben coincidir con los `select` de keystatic.config.ts.

export const FAMILIAS_COLOR = {
  blancos: 'Blancos',
  'grises-y-negros': 'Grises y negros',
  'maderas-claras': 'Maderas claras',
  'maderas-medias': 'Maderas medias',
  'maderas-oscuras': 'Maderas oscuras',
  piedras: 'Piedras y mármoles',
  colores: 'Colores',
} as const;

export const ACABADOS = {
  mate: 'Mate',
  texturizado: 'Texturizado',
  'alto-brillo': 'Alto brillo',
  supermate: 'Supermate',
  espejo: 'Espejo',
} as const;
