// Menú principal: solo la barra superior autorizada por el cliente, sin submenús
// (docs/brief.md y docs/decisiones/0002-direccion-visual.md). Las URLs de los tipos de material
// salen de src/content/tipos/ (el nombre del archivo es la URL).
export const menuPrincipal = [
  { texto: 'Melaminas', href: '/melaminas' },
  { texto: 'MDF', href: '/mdf' },
  { texto: 'Aglomerado', href: '/aglomerado' },
  { texto: 'Triplay', href: '/triplay' },
  { texto: 'Maderas', href: '/maderas' },
  { texto: 'Piedras y Cuarzo', href: '/piedras-y-cuarzo' },
  { texto: 'Herrajes y complementos', href: '/herrajes-y-complementos' },
  { texto: 'Más productos', href: '/mas-productos' },
  { texto: 'Servicios', href: '/servicios' },
  { texto: 'Ambientes', href: '/ambientes' },
  { texto: 'Contacto', href: '/contacto' },
];

export const menuLegal = [{ texto: 'Aviso de privacidad', href: '/aviso-de-privacidad' }];
