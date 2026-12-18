import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const raw = site?.href ?? 'https://jasonguerra.vercel.app/';
  const base = raw.replace(/\/$/, '');
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${base}/sitemap-index.xml`, ''].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
