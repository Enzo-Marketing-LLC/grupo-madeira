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
      Catálogo: ['productos', 'categorias'],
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
          description: 'Una o dos frases. Se muestra en las tarjetas.',
        }),
        imagen: imagen('servicios', 'Imagen', 'Horizontal, 1200×800 px recomendado.'),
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

    categorias: collection({
      label: 'Categorías',
      slugField: 'nombre',
      path: 'src/content/categorias/*',
      format: { data: 'json' },
      columns: ['nombre', 'orden'],
      schema: {
        nombre: fields.slug({ name: { label: 'Nombre' } }),
        descripcion: texto('Descripción', { multiline: true }),
        orden,
      },
    }),

    productos: collection({
      label: 'Productos',
      slugField: 'nombre',
      path: 'src/content/productos/*',
      format: { contentField: 'contenido' },
      entryLayout: 'content',
      columns: ['nombre', 'categoria', 'precio'],
      schema: {
        nombre: fields.slug({ name: { label: 'Nombre' } }),
        resumen: texto('Resumen', { multiline: true, requerido: true }),
        categoria: fields.relationship({
          label: 'Categoría',
          collection: 'categorias',
          validation: { isRequired: true },
        }),
        imagen: fields.image({
          label: 'Imagen principal',
          description: 'Cuadrada o 4:3, mínimo 1000 px.',
          directory: 'src/assets/imagenes/productos',
          publicPath: '../../assets/imagenes/productos/',
          validation: { isRequired: true },
        }),
        galeria: fields.array(imagen('productos', 'Imagen'), { label: 'Galería', itemLabel: () => 'Imagen' }),
        precio: fields.number({
          label: 'Precio (MXN)',
          description: 'Opcional. Vacío = se muestra "Cotizar".',
        }),
        caracteristicas: fields.array(texto('Característica'), {
          label: 'Características',
          itemLabel: (p) => p.value || 'Característica',
        }),
        destacado: fields.checkbox({ label: 'Mostrar en la página de inicio', defaultValue: false }),
        orden,
        seo,
        contenido: contenido('productos'),
      },
    }),
  },
});
