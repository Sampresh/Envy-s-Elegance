import { site } from '@/lib/site';

// Route handler for the same reason as robots.txt/route.js.
export const dynamic = 'force-static';

const PAGES = [
  ['/', '1.0', 'monthly'],
  ['/services', '0.9', 'monthly'],
  ['/about', '0.7', 'yearly'],
  ['/contact', '0.8', 'yearly'],
  ['/privacy', '0.2', 'yearly'],
  ['/terms', '0.2', 'yearly'],
];

export function GET() {
  const lastmod = new Date().toISOString();
  const urls = PAGES.map(
    ([path, priority, freq]) =>
      `  <url><loc>${site.url}${path === '/' ? '' : path}</loc><lastmod>${lastmod}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`,
  ).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
