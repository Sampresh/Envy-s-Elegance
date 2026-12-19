import { site } from './site';

/** Page metadata with canonical URL and Open Graph filled in. */
export function buildMetadata({ title, description = site.description, path = '/', noIndex = false } = {}) {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · Design, Web, Apps & Marketing in Kathmandu`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: site.name, locale: 'en_US', type: 'website' },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
