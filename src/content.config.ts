// Esquemas del contenido del sitio. Todo el contenido vive en src/content/ como Markdown o JSON.
// IMPORTANTE: estos esquemas deben coincidir con keystatic.config.ts (el panel de edición).
// Si cambias un campo aquí, cámbialo también allá.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { FAMILIAS_COLOR, ACABADOS, ESPACIOS } from './lib/familias';

const seo = z
  .object({
    // Si se llenan, se usan TAL CUAL en <title> y <meta description> (útil al migrar desde WordPress).
    titulo: z.string().optional().default(''),
    descripcion: z.string().optional().default(''),
  })
  .optional()
  .default({ titulo: '', descripcion: '' });

const sitio = defineCollection({
  loader: glob({ pattern: 'sitio.json', base: './src/content/ajustes' }),
  schema: z.object({
    nombre: z.string(),
    descripcion: z.string(),
    telefono: z.string().optional().default(''),
    whatsapp: z.string().optional().default(''),
    mensajeWhatsapp: z.string().optional().default(''),
    email: z.string().optional().default(''),
    direccion: z.object({
      calle: z.string().optional().default(''),
      colonia: z.string().optional().default(''),
      ciudad: z.string(),
      estado: z.string(),
      codigoPostal: z.string().optional().default(''),
    }),
    horario: z.string().optional().default(''),
    sucursales: z
      .array(
        z.object({
          nombre: z.string(),
          direccion: z.string(),
          telefonos: z.array(z.string()).default([]),
          correo: z.string().optional().default(''),
        }),
      )
      .default([]),
    redes: z.object({
      facebook: z.string().optional().default(''),
      instagram: z.string().optional().default(''),
      tiktok: z.string().optional().default(''),
      linkedin: z.string().optional().default(''),
      youtube: z.string().optional().default(''),
    }),
    analitica: z.object({
      gtmId: z
        .string()
        .regex(/^(GTM-[A-Z0-9]+)?$/, 'Formato GTM-XXXXXXX')
        .optional()
        .default(''),
      ga4Id: z
        .string()
        .regex(/^(G-[A-Z0-9]+)?$/, 'Formato G-XXXXXXXXXX')
        .optional()
        .default(''),
      metaPixelId: z
        .string()
        .regex(/^(\d+)?$/, 'Solo números')
        .optional()
        .default(''),
    }),
    crm: z.object({ campania: z.string() }),
  }),
});

const claves = <T extends Record<string, string>>(o: T) =>
  Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];

const inicio = defineCollection({
  loader: glob({ pattern: 'inicio.json', base: './src/content/ajustes' }),
  schema: ({ image }) =>
    z.object({
      seo,
      hero: z.object({
        titulo: z.string(),
        subtitulo: z.string(),
        ctaTexto: z.string(),
        ctaEnlace: z.string(),
        imagen: image(),
      }),
      // Lista grande de la portada (decisión 0002): cada palabra enlaza a su página y cambia la foto de fondo.
      portada: z
        .array(z.object({ texto: z.string(), enlace: z.string(), imagen: image(), descripcion: z.string() }))
        .default([]),
      // «Lo más nuevo» (como Novedades de Cosentino): líneas del catálogo; el título es opcional (vacío = nombre de la línea).
      novedades: z
        .array(z.object({ linea: reference('lineas'), titulo: z.string().default('') }))
        .default([]),
      // Galería de inspiración (como Cosentino): fotos de ambientes filtradas por espacio.
      galeria: z
        .array(z.object({ imagen: image(), descripcion: z.string(), espacio: z.enum(claves(ESPACIOS)) }))
        .default([]),
      beneficios: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]),
      testimonios: z.array(z.object({ nombre: z.string(), texto: z.string() })).default([]),
      preguntas: z.array(z.object({ pregunta: z.string(), respuesta: z.string() })).default([]),
      ctaFinal: z.object({ titulo: z.string(), texto: z.string() }),
    }),
});

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      // Frase corta debajo del título en /servicios.
      subtitulo: z.string().default(''),
      resumen: z.string(),
      imagen: image().nullish(),
      // Fotos del servicio en /servicios (la primera es la grande).
      fotos: z.array(z.object({ imagen: image(), descripcion: z.string() })).default([]),
      orden: z.number().default(99),
      destacado: z.boolean().default(false),
      seo,
    }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string(),
      imagen: image().nullish(),
      mostrarFormulario: z.boolean().default(false),
      seo,
    }),
});

// ---------- Catálogo (decisión 0004): tipos → líneas → diseños, y marcas ----------

/** Tipos de material: las entradas de producto del menú (Melaminas, MDF…). URL: /<tipo> */
const tipos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tipos' }),
  schema: z.object({
    nombre: z.string(),
    descripcion: z.string().optional().default(''),
    orden: z.number().default(99),
  }),
});

const marcas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/marcas' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      logo: image().nullish(),
      /** Color del logo (#rrggbb). Solo decoración en la tienda de la marca: franja y subrayado, nunca texto. */
      color: z
        .string()
        .regex(/^(#[0-9a-fA-F]{6})?$/, 'Usa el formato #rrggbb')
        .optional()
        .default(''),
      propia: z.boolean().default(false),
      /** Lugar en listas y menús: Mademel 1, Madelam 2; las demás 99 (alfabético). */
      orden: z.number().default(99),
      descripcion: z.string().optional().default(''),
    }),
});

/** Líneas: lo que en WooCommerce era un "producto" (Arauco, Gizir Technomatt…). URL: /<tipo>/<linea> */
const lineas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lineas' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      tipo: reference('tipos'),
      grupo: z.string().optional().default(''),
      marca: reference('marcas').nullish(),
      resumen: z.string(),
      imagen: image().nullish(),
      ficha: z.array(z.object({ dato: z.string(), valor: z.string() })).default([]),
      orden: z.number().default(99),
      urlAnterior: z.string().optional().default(''),
      seo,
    }),
});

/** Diseños: cada muestra de una línea, con familia de color y acabado para filtrar. */
const disenos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/disenos' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      linea: reference('lineas'),
      familiaColor: z.enum(claves(FAMILIAS_COLOR)),
      // false = la familia de color la propuso el script de importación y falta revisarla.
      revisado: z.boolean().default(false),
      acabado: z
        .union([z.enum(claves(ACABADOS)), z.literal('')])
        .optional()
        .default(''),
      imagen: image(),
      orden: z.number().default(99),
    }),
});

export const collections = {
  sitio,
  inicio,
  servicios,
  paginas,
  tipos,
  marcas,
  lineas,
  disenos,
};
