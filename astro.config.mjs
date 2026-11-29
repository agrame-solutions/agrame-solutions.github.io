import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.PUBLIC_SITE_URL ?? 'https://agrame-solutions.github.io';
const base = process.env.PUBLIC_BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  redirects: {
    '/projets/mcs-2000-kva': '/projets/zunder-genas-1mw',
    '/projets/totalenergies-autel-chassieu': '/projets/eve-carplug-chassieu',
    '/projets/france-travail-la-poste': '/projets/marche-dae-tertiaire-public',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
