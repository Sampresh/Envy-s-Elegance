import { site } from '@/lib/site';

// A route handler rather than app/robots.js: Next 14's metadata loader breaks
// when the project path contains an apostrophe (e.g. "Envy's Elegance Website").
export const dynamic = 'force-static';

export function GET() {
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /login',
    'Disallow: /forgot-password',
    'Disallow: /reset-password',
    '',
    `Host: ${site.url}`,
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
