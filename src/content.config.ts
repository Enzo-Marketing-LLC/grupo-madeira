// Esquemas del contenido del sitio. Todo el contenido vive en src/content/ como Markdown o JSON.
// IMPORTANTE: estos esquemas deben coincidir con keystatic.config.ts (el panel de edición).
// Si cambias un campo aquí, cámbialo también allá.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
      resumen: z.string(),
      imagen: image().nullish(),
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

const categorias = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categorias' }),
  schema: z.object({
    nombre: z.string(),
    descripcion: z.string().optional().default(''),
    orden: z.number().default(99),
  }),
});

const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/productos' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      resumen: z.string(),
      categoria: reference('categorias'),
      imagen: image(),
      galeria: z.array(image()).default([]),
      // Precio opcional en MXN. Vacío = "Cotizar".
      precio: z.number().nullable().optional(),
      caracteristicas: z.array(z.string()).default([]),
      destacado: z.boolean().default(false),
      orden: z.number().default(99),
      seo,
    }),
});

export const collections = {
  sitio,
  inicio,
  servicios,
  paginas,
  categorias,
  productos,
};
