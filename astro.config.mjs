// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Panel de edición (Keystatic). Ver docs/decisiones/0003-cms.md
// - Modo "local" (por defecto): el panel solo existe con `npm run panel`, que corre en Node.js
//   para poder escribir los archivos de tu disco. No se publica.
// - Modo "github" o "cloud": el panel /keystatic también se publica en Cloudflare.
const modoKeystatic = process.env.PUBLIC_KEYSTATIC_STORAGE ?? 'local';
const modoPanel = process.argv.slice(2).join(' ').includes('--mode panel');
const conPanel = modoKeystatic !== 'local' || modoPanel;

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://grupomadeira.com',
  // Todas las páginas se generan estáticas; solo las rutas con `export const prerender = false`
  // (por ejemplo /api/lead) corren en el Worker de Cloudflare.
  output: 'static',
  adapter: modoPanel ? undefined : cloudflare({ imageService: 'compile' }),
  // El sitio no usa sesiones: evita que se cree un KV de Cloudflare innecesario.
  session: false,
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Variables del servidor. Los valores se cargan en Cloudflare (Settings → Variables and secrets)
  // o, en local, en .dev.vars (npm run dev) / .env (npm run panel). Nunca en el repo.
  env: {
    schema: {
      CRM_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CRM_INTAKE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  integrations: [
    sitemap({ filter: (pagina) => !pagina.includes('/gracias') }),
    ...(conPanel ? [react(), keystatic()] : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
