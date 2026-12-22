// Panel de edición de contenido (Keystatic) → http://localhost:4321/keystatic
// IMPORTANTE: los campos de aquí deben coincidir con src/content.config.ts (los esquemas de Astro).
//
// Modo de almacenamiento (variable PUBLIC_KEYSTATIC_STORAGE):
//   local  → (por defecto) edita los archivos de tu computadora; el panel solo existe con `npm run dev`.
//   github → el panel se publica en /keystatic; cada cambio es un commit en una rama "contenido/…".
//            Requiere GitHub App y secretos KEYSTATIC_* (ver docs/decisiones/0003-cms.md).
//   cloud  → Keystatic Cloud: los editores entran sin cuenta de GitHub (PUBLIC_KEYSTATIC_CLOUD_PROJECT).
import { config, collection, singleton, fields } from '@keystatic/core';

const modo = import.meta.env.PUBLIC_KEYSTATIC_STORAGE ?? 'local';

const storage =
  modo === 'github'
    ? ({ kind: 'github', repo: 'Enzo-Marketing-LLC/grupo-madeira', branchPrefix: 'contenido/' } as const)
    : modo === 'cloud'
      ? ({ kind: 'cloud' } as const)
      : ({ kind: 'local' } as const);

// ---------- Campos reutilizables ----------

const seo = fields.object(
  {
    titulo: fields.text({
      label: 'Título SEO',
      description: 'Opcional. Si lo llenas, se usa TAL CUAL en Google (ideal: 50-60 caracteres).',
    }),
    descripcion: fields.text({
      label: 'Meta descripción',
      description: 'Opcional. Texto que aparece en Google (ideal: 140-160 caracteres).',
      multiline: true,
    }),
  },
  { label: 'SEO (avanzado)' },
);

/** Contenido en Markdown (.md) con imágenes dentro de src/assets. */
const contenido = (carpeta: string) =>
  fields.markdoc({
    label: 'Contenido',
    extension: 'md',
    options: {
      image: {
        directory: `src/assets/imagenes/${carpeta}`,
        publicPath: `../../assets/imagenes/${carpeta}/`,
      },
    },
  });

const imagen = (carpeta: string, label = 'Imagen', description?: string) =>
  fields.image({
    label,
    description,
    directory: `src/assets/imagenes/${carpeta}`,
    publicPath: `../../assets/imagenes/${carpeta}/`,
  });

const orden = fields.integer({
  label: 'Orden',
  description: 'Número menor = aparece primero.',
  defaultValue: 99,
});

const texto = (
  label: string,
  opciones: { multiline?: boolean; description?: string; requerido?: boolean } = {},
) =>
  fields.text({
    label,
    multiline: opciones.multiline,
    description: opciones.description,
    validation: opciones.requerido ? { length: { min: 1 } } : undefined,
  });

// ---------- Configuración ----------

export default config({
  storage,
  ...(modo === 'cloud' ? { cloud: { project: import.meta.env.PUBLIC_KEYSTATIC_CLOUD_PROJECT ?? '' } } : {}),
  locale: 'es-ES',
  ui: {
    brand: { name: 'Grupo Madeira' },
    navigation: {
      Contenido: ['inicio', 'servicios', 'paginas'],
      Catálogo: ['disenos', 'lineas', 'tipos', 'marcas'],
      Ajustes: ['sitio'],
    },
  },

  singletons: {
    inicio: singleton({
      label: 'Página de inicio',
      path: 'src/content/ajustes/inicio',
      format: { data: 'json' },
      schema: {
        seo,
        hero: fields.object(
          {
            titulo: texto('Título principal', { requerido: true }),
            subtitulo: texto('Subtítulo', { multiline: true, requerido: true }),
            ctaTexto: texto('Texto del botón', { requerido: true }),
            ctaEnlace: texto('Enlace del botón', { description: 'Ej. /contacto', requerido: true }),
            imagen: fields.image({
              label: 'Imagen de fondo',
              description: 'Horizontal, mínimo 1600×1000 px.',
              directory: 'src/assets/imagenes/inicio',
              publicPath: '../../assets/imagenes/inicio/',
              validation: { isRequired: true },
            }),
          },
          { label: 'Portada' },
        ),
        portada: fields.array(
          fields.object({
            texto: texto('Palabra (en mayúsculas en el sitio)', { requerido: true }),
            enlace: texto('Enlace', { description: 'Ej. /melaminas', requerido: true }),
            imagen: fields.image({
              label: 'Foto de fondo',
              description:
                'Horizontal, mínimo 2000 px de ancho. Foto real del material o de un ambiente con él.',
              directory: 'src/assets/imagenes/inicio',
              publicPath: '../../assets/imagenes/inicio/',
              validation: { isRequired: true },
            }),
            descripcion: texto('Descripción de la foto', {
              description: 'Para personas que no ven la imagen.',
              requerido: true,
            }),
          }),
          {
            label: 'Lista grande de la portada (2 a 4 palabras)',
            itemLabel: (p) => p.fields.texto.value || 'Palabra',
          },
        ),
        novedades: fields.array(
          fields.object({
            linea: fields.relationship({
              label: 'Línea',
              collection: 'lineas',
              validation: { isRequired: true },
            }),
            titulo: texto('Título de la tarjeta', {
              description:
                'Opcional. Vacío = nombre de la línea. Ej. «Gizir Technomatt: alto brillo sin huellas».',
            }),
          }),
          {
            label: 'Lo más nuevo (líneas recientes, de 3 a 8)',
            itemLabel: (p) => p.fields.titulo.value || p.fields.linea.value || 'Línea',
          },
        ),
        galeria: fields.array(
          fields.object({
            imagen: fields.image({
              label: 'Foto',
              description: 'Foto de un ambiente terminado, mínimo 1200 px de ancho. Se recorta en cuadrado.',
              directory: 'src/assets/imagenes/inspiracion',
              publicPath: '../../assets/imagenes/inspiracion/',
              validation: { isRequired: true },
            }),
            descripcion: texto('Descripción de la foto', {
              description: 'Se muestra al ampliar la foto y la leen quienes no ven la imagen.',
              requerido: true,
            }),
            espacio: fields.select({
              label: 'Espacio (pestaña)',
              options: [
                { label: 'Cocinas', value: 'cocinas' },
                { label: 'Clósets y vestidores', value: 'closets' },
                { label: 'Recámaras', value: 'recamaras' },
                { label: 'Baños', value: 'banos' },
                { label: 'Otros interiores', value: 'otros' },
              ],
              defaultValue: 'cocinas',
            }),
          }),
          {
            label: 'Galería de inspiración',
            itemLabel: (p) => p.fields.descripcion.value || 'Foto',
          },
        ),
        beneficios: fields.array(
          fields.object({
            titulo: texto('Título', { requerido: true }),
            texto: texto('Texto', { multiline: true }),
          }),
          {
            label: 'Beneficios (¿Por qué elegirnos?)',
            itemLabel: (p) => p.fields.titulo.value || 'Beneficio',
          },
        ),
        testimonios: fields.array(
          fields.object({
            nombre: texto('Nombre', { requerido: true }),
            texto: texto('Testimonio', { multiline: true }),
          }),
          { label: 'Testimonios', itemLabel: (p) => p.fields.nombre.value || 'Testimonio' },
        ),
        preguntas: fields.array(
          fields.object({
            pregunta: texto('Pregunta', { requerido: true }),
            respuesta: texto('Respuesta', { multiline: true }),
          }),
          { label: 'Preguntas frecuentes', itemLabel: (p) => p.fields.pregunta.value || 'Pregunta' },
        ),
        ctaFinal: fields.object(
          { titulo: texto('Título', { requerido: true }), texto: texto('Texto', { multiline: true }) },
          { label: 'Llamado a la acción final' },
        ),
      },
    }),

    sitio: singleton({
      label: 'Ajustes del sitio',
      path: 'src/content/ajustes/sitio',
      format: { data: 'json' },
      schema: {
        nombre: texto('Nombre del negocio', { requerido: true }),
        descripcion: texto('Descripción corta', { multiline: true, requerido: true }),
        telefono: texto('Teléfono', { description: '10 dígitos, sin espacios.' }),
        whatsapp: texto('WhatsApp', { description: '10 dígitos, sin espacios. Vacío = sin botón.' }),
        mensajeWhatsapp: texto('Mensaje prellenado de WhatsApp'),
        email: texto('Correo de contacto'),
        direccion: fields.object(
          {
            calle: texto('Calle y número'),
            colonia: texto('Colonia'),
            ciudad: texto('Ciudad', { requerido: true }),
            estado: texto('Estado', { requerido: true }),
            codigoPostal: texto('Código postal'),
          },
          { label: 'Dirección' },
        ),
        horario: texto('Horario'),
        sucursales: fields.array(
          fields.object({
            nombre: texto('Nombre', { requerido: true }),
            direccion: texto('Dirección completa', { requerido: true }),
            telefonos: fields.array(texto('Teléfono', { description: '10 dígitos, sin espacios.' }), {
              label: 'Teléfonos',
              itemLabel: (p) => p.value || 'Teléfono',
            }),
            correo: texto('Correo'),
          }),
          { label: 'Sucursales', itemLabel: (p) => p.fields.nombre.value || 'Sucursal' },
        ),
        redes: fields.object(
          {
            facebook: fields.url({ label: 'Facebook' }),
            instagram: fields.url({ label: 'Instagram' }),
            tiktok: fields.url({ label: 'TikTok' }),
            linkedin: fields.url({ label: 'LinkedIn' }),
            youtube: fields.url({ label: 'YouTube' }),
          },
          { label: 'Redes sociales' },
        ),
        analitica: fields.object(
          {
            gtmId: fields.text({
              label: 'Google Tag Manager',
              description: 'Formato GTM-XXXXXXX. Vacío = desactivado.',
              validation: { pattern: { regex: /^(GTM-[A-Z0-9]+)?$/, message: 'Formato GTM-XXXXXXX' } },
            }),
            ga4Id: fields.text({
              label: 'Google Analytics 4',
              description:
                'Formato G-XXXXXXXXXX. Si usas GTM, configura GA4 dentro de GTM y deja esto vacío.',
              validation: { pattern: { regex: /^(G-[A-Z0-9]+)?$/, message: 'Formato G-XXXXXXXXXX' } },
            }),
            metaPixelId: fields.text({
              label: 'Meta Pixel',
              description: 'Solo números. Si usas GTM, configúralo dentro de GTM y deja esto vacío.',
              validation: { pattern: { regex: /^(\d+)?$/, message: 'Solo números' } },
            }),
          },
          { label: 'Analítica (se activa solo con consentimiento del visitante)' },
        ),
        crm: fields.object(
          { campania: texto('Campaña por defecto en el CRM', { requerido: true }) },
          { label: 'ENZO CRM' },
        ),
      },
    }),
  },

  collections: {
    servicios: collection({
      label: 'Servicios',
      slugField: 'titulo',
      path: 'src/content/servicios/*',
      format: { contentField: 'contenido' },
      entryLayout: 'content',
      columns: ['titulo', 'orden'],
      schema: {
        titulo: fields.slug({ name: { label: 'Título' } }),
        resumen: texto('Resumen', {
          multiline: true,
          requerido: true,
          description: 'Una o dos frases. Para buscadores y al compartir la página.',
        }),
        subtitulo: texto('Frase corta', {
          description: 'Debajo del título en /servicios. Ej. «Menos tableros por proyecto».',
        }),
        imagen: imagen('servicios', 'Imagen para compartir', 'Horizontal, 1200×800 px recomendado.'),
        fotos: fields.array(
          fields.object({
            imagen: fields.image({
              label: 'Foto',
              description:
                'Foto real del servicio (máquina, taller o trabajo terminado), mínimo 1200 px de ancho.',
              directory: 'src/assets/imagenes/servicios',
              publicPath: '../../assets/imagenes/servicios/',
              validation: { isRequired: true },
            }),
            descripcion: texto('Descripción de la foto', {
              description: 'Para personas que no ven la imagen.',
              requerido: true,
            }),
          }),
          {
            label: 'Fotos (1 o 2; la primera sale grande)',
            itemLabel: (p) => p.fields.descripcion.value || 'Foto',
          },
        ),
        orden,
        destacado: fields.checkbox({ label: 'Mostrar en la página de inicio', defaultValue: false }),
        seo,
        contenido: contenido('servicios'),
      },
    }),

    paginas: collection({
      label: 'Páginas',
      slugField: 'titulo',
      path: 'src/content/paginas/*',
      format: { contentField: 'contenido' },
      entryLayout: 'content',
      schema: {
        titulo: fields.slug({ name: { label: 'Título' } }),
        descripcion: texto('Descripción', { multiline: true, requerido: true }),
        imagen: imagen('paginas'),
        mostrarFormulario: fields.checkbox({
          label: 'Mostrar formulario de contacto al final',
          defaultValue: false,
        }),
        seo,
        contenido: contenido('paginas'),
      },
    }),

    // ---------- Catálogo (decisión 0004). Debe coincidir con src/content.config.ts ----------

    tipos: collection({
      label: 'Tipos de material (menú)',
      slugField: 'nombre',
      path: 'src/content/tipos/*',
      format: { data: 'json' },
      columns: ['nombre', 'orden'],
      schema: {
        nombre: fields.slug({
          name: { label: 'Nombre' },
          slug: {
            label: 'URL',
            description: 'Cambiarla rompe enlaces: agrega una 301 en public/_redirects.',
          },
        }),
        descripcion: texto('Descripción', {
          multiline: true,
          description: 'Una o dos frases bajo el título.',
        }),
        orden,
      },
    }),

    marcas: collection({
      label: 'Marcas',
      slugField: 'nombre',
      path: 'src/content/marcas/*',
      format: { data: 'json' },
      columns: ['nombre'],
      schema: {
        nombre: fields.slug({ name: { label: 'Nombre' } }),
        logo: fields.image({
          label: 'Logo',
          description: 'SVG o PNG con fondo transparente, del fabricante.',
          directory: 'src/assets/imagenes/marcas',
          publicPath: '../../assets/imagenes/marcas/',
        }),
        color: fields.text({
          label: 'Color de la marca',
          description:
            'El color principal del logo, en formato #rrggbb (ej. #f26522). Se usa solo como franja decorativa en la página de la marca.',
          validation: { pattern: { regex: /^(#[0-9a-fA-F]{6})?$/, message: 'Usa el formato #rrggbb' } },
        }),
        propia: fields.checkbox({ label: 'Marca propia de Grupo Madeira', defaultValue: false }),
        orden: fields.integer({
          label: 'Orden',
          description: 'Mademel 1 y Madelam 2: van primero en todo el sitio. Las demás, 99 (alfabético).',
          defaultValue: 99,
        }),
        descripcion: texto('Descripción', { multiline: true }),
      },
    }),

    lineas: collection({
      label: 'Líneas',
      slugField: 'nombre',
      path: 'src/content/lineas/*',
      format: { contentField: 'contenido' },
      entryLayout: 'content',
      columns: ['nombre', 'tipo', 'grupo'],
      schema: {
        nombre: fields.slug({
          name: { label: 'Nombre' },
          slug: {
            label: 'URL',
            description: 'Cambiarla rompe enlaces: agrega una 301 en public/_redirects.',
          },
        }),
        tipo: fields.relationship({
          label: 'Tipo de material',
          collection: 'tipos',
          validation: { isRequired: true },
        }),
        grupo: texto('Grupo dentro del tipo', {
          description: 'Ej. "Alto brillo y supermate", "Enchapados". Vacío = sin grupo.',
        }),
        marca: fields.relationship({ label: 'Marca', collection: 'marcas' }),
        resumen: texto('Resumen', {
          multiline: true,
          requerido: true,
          description: 'Una frase. Se usa en listados y en Google.',
        }),
        imagen: fields.image({
          label: 'Imagen',
          description: 'Foto del tablero o de la línea, mínimo 900 px.',
          directory: 'src/assets/imagenes/lineas',
          publicPath: '../../assets/imagenes/lineas/',
        }),
        ficha: fields.array(
          fields.object({
            dato: texto('Dato', { requerido: true }),
            valor: texto('Valor', { requerido: true }),
          }),
          {
            label: 'Ficha técnica',
            description: 'Ej. Formato · 1.22 m x 2.44 m; Espesores · 9 / 12 / 15 / 18 mm.',
            itemLabel: (p) => `${p.fields.dato.value}: ${p.fields.valor.value}`,
          },
        ),
        orden,
        urlAnterior: texto('URL en el sitio anterior', {
          description: 'Para la redirección 301. No la cambies.',
        }),
        seo,
        contenido: contenido('lineas'),
      },
    }),

    disenos: collection({
      label: 'Diseños',
      slugField: 'nombre',
      path: 'src/content/disenos/*',
      format: { data: 'json' },
      columns: ['nombre', 'linea', 'familiaColor', 'revisado'],
      schema: {
        nombre: fields.slug({ name: { label: 'Nombre' } }),
        linea: fields.relationship({
          label: 'Línea',
          collection: 'lineas',
          validation: { isRequired: true },
        }),
        familiaColor: fields.select({
          label: 'Familia de color',
          options: [
            { label: 'Blancos', value: 'blancos' },
            { label: 'Grises y negros', value: 'grises-y-negros' },
            { label: 'Maderas claras', value: 'maderas-claras' },
            { label: 'Maderas medias', value: 'maderas-medias' },
            { label: 'Maderas oscuras', value: 'maderas-oscuras' },
            { label: 'Piedras y mármoles', value: 'piedras' },
            { label: 'Colores', value: 'colores' },
          ],
          defaultValue: 'blancos',
        }),
        revisado: fields.checkbox({
          label: 'Familia de color revisada',
          description: 'La importación la propone sola; márcalo cuando una persona la confirme.',
          defaultValue: false,
        }),
        acabado: fields.select({
          label: 'Acabado',
          options: [
            { label: 'Sin definir', value: '' },
            { label: 'Mate', value: 'mate' },
            { label: 'Texturizado', value: 'texturizado' },
            { label: 'Alto brillo', value: 'alto-brillo' },
            { label: 'Supermate', value: 'supermate' },
            { label: 'Espejo', value: 'espejo' },
          ],
          defaultValue: '',
        }),
        imagen: fields.image({
          label: 'Muestra',
          description: 'Cuadrada, mínimo 900 px, el material de frente y sin sombras.',
          directory: 'src/assets/imagenes/disenos',
          publicPath: '../../assets/imagenes/disenos/',
          validation: { isRequired: true },
        }),
        orden,
      },
    }),
  },
});
