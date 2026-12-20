import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const rawSite =
  process.env.SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  'jasonbooks.vercel.app';
const site = rawSite.startsWith('http') ? rawSite.replace(/\/$/, '') : `https://${rawSite.replace(/\/$/, '')}`;

const HUB_ALTERNATES = {
  '/pasatiempos/': ['/pasatiempos/', '/en/puzzles/'],
  '/en/puzzles/': ['/pasatiempos/', '/en/puzzles/'],
  '/humor-cubano/': ['/humor-cubano/', '/en/cuban-humor/'],
  '/en/cuban-humor/': ['/humor-cubano/', '/en/cuban-humor/'],
  '/idiomas-y-planificacion/': ['/idiomas-y-planificacion/', '/en/languages-and-planning/'],
  '/en/languages-and-planning/': ['/idiomas-y-planificacion/', '/en/languages-and-planning/'],
  '/cuentos-en-ingles/': ['/cuentos-en-ingles/', '/en/kids-books/'],
  '/en/kids-books/': ['/cuentos-en-ingles/', '/en/kids-books/'],
  '/logopedia/': ['/logopedia/', '/en/speech-therapy/'],
  '/en/speech-therapy/': ['/logopedia/', '/en/speech-therapy/'],
};

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es',
          en: 'en',
        },
      },
      serialize(item) {
        const url = new URL(item.url);
        const alternate = HUB_ALTERNATES[url.pathname];
        if (!alternate) return item;
        return {
          ...item,
          links: [
            { lang: 'es', url: `${url.origin}${alternate[0]}` },
            { lang: 'en', url: `${url.origin}${alternate[1]}` },
            { lang: 'x-default', url: `${url.origin}${alternate[0]}` },
          ],
        };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
