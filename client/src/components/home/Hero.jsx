'use client';

import ComebackPoster from '@/components/ui/comeback-poster';

// brand palette: black ink, red poppies, white paper and robe
const PALETTE = {
  paper: '#f4f2ee',
  ink: '#0b0b0b',
  poppy: '#d4141c',
  field: '#191816',
  haze: '#a9a59e',
  robe: '#eeede9',
  mark: '#ffffff',
};

// each word is ≤ 9 letters so the decoded title fits the masthead
const KEYWORDS = [
  'Design', 'Branding', 'Websites', 'Apps', 'Shopify', 'WordPress',
  'Social', 'Campaigns', 'Content', 'SEO',
  'Growth', 'Elegance',
];

const TOP_NOTE =
  "Envy's Elegance is a design, app and web development and digital marketing studio in Kathmandu. " +
  'We build clean apps and sites on the latest technologies, launch Shopify and WordPress stores, manage social media and run campaigns that bring in customers.';

const FOOT_NOTE =
  'Every brand starts quietly: one good page, one honest post, one campaign that works. Then the whole field turns red. ' +
  'Hover a word to read what we do. Click the field to plant something. Then tell us what you want to grow.';

export default function Hero() {
  return (
    <ComebackPoster
      title="Elegance"
      keywords={KEYWORDS}
      from="27.71.N"
      to="85.32.E"
      topNote={TOP_NOTE}
      footNote={FOOT_NOTE}
      edition="Studio / Kathmandu, Nepal"
      palette={PALETTE}
      poppies={240}
      seed={11}
      fontHref={null}
      displayFont='var(--font-display), "Bodoni 72", Didot, Georgia, serif'
      scriptFont='var(--font-script), "Snell Roundhand", cursive'
      labelFont='var(--font-label), "Helvetica Neue", Arial, sans-serif'
      height="calc(100svh - var(--nav-h))"
    />
  );
}
