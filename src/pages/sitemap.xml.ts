import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { services } from '../data/services';
import lastmod from '../data/lastmod.json';
import { getPosts } from '../data/blog';

export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  const paths = ['/', '/about-us/', '/services/', '/portfolio/', '/contact/', '/privacy-policy/', '/terms/',
    ...services.filter((s) => !s.draft && !s.off).map((s) => `/${s.slug}/`),
    '/featured-projects_category/commercial/', '/featured-projects_category/fb/', '/featured-projects_category/residential/',
    ...projects.map((p) => `/featured-projects/${p.id}/`)];
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  if (posts.length) paths.push('/blog/', ...posts.map((p) => `/blog/${p.id}/`));
  const lm = lastmod as Record<string, string>;
  const svc = new Set(services.map((s) => `/${s.slug}/`));
  const dateOf = (p: string) => lm[p] ?? (p === '/blog/' ? lm.blog : undefined) ?? (svc.has(p) ? lm.services : p.startsWith('/featured-projects_category/') ? lm.projects : undefined);
  const url = (p: string) => { const d = dateOf(p); return `  <url><loc>${new URL(p, site)}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`; };
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(url).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
