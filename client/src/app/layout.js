import { Bodoni_Moda, Inter, Pinyon_Script, Syncopate } from 'next/font/google';
import '@/styles/globals.css';
import Providers from './providers';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import FooterGate from '@/components/common/FooterGate';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

const display = Bodoni_Moda({ subsets: ['latin'], axes: ['opsz'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap', adjustFontFallback: false });
const script = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--font-script', display: 'swap' });
const label = Syncopate({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-label', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  ...buildMetadata(),
  applicationName: site.name,
  // served from public/: a file-based app/icon.svg breaks the build when the path contains an apostrophe
  icons: { icon: '/icon.svg' },
};

export const viewport = { themeColor: '#0b0b0b' };

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
  areaServed: 'Worldwide',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${label.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="label sr-only z-[200] bg-red px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <FooterGate footer={<Footer />} />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
