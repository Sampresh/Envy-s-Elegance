/** Brand facts and copy in one place. Update here, not in components. */
export const site = {
  name: "Envy's Elegance",
  short: 'Envy’s Elegance',
  tagline: 'Design, development and digital marketing studio in Kathmandu.',
  description:
    "Envy's Elegance is a Kathmandu-based design, app and web development and digital marketing studio. We build clean apps and sites with the latest technologies, launch Shopify and WordPress stores, manage social media and run campaigns that bring in customers.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, ''),
  email: 'hello@envyselegance.com.np',
  city: 'Kathmandu, Nepal',
  // fill these in when the accounts exist; empty ones are hidden
  social: { instagram: '', facebook: '', linkedin: '', tiktok: '' },
};

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/#process', label: 'Process' },
  { href: '/about', label: 'Studio' },
  { href: '/contact', label: 'Contact' },
];

export const services = [
  {
    slug: 'design',
    no: '01',
    title: 'Brand & UI Design',
    short: 'Identities, interfaces and design systems that look expensive and stay easy to use.',
    deliverables: ['Logo & identity', 'UI/UX for web and apps', 'Design systems', 'Prototypes', 'Social templates'],
  },
  {
    slug: 'web',
    no: '02',
    title: 'Web Development',
    short: 'Fast, search-friendly websites and web apps built on Next.js, React and Node.',
    deliverables: ['Marketing sites', 'Web apps & dashboards', 'CMS integration', 'SEO foundations', 'Hosting & care'],
  },
  {
    slug: 'apps',
    no: '03',
    title: 'App Development',
    short: 'iOS and Android apps from one codebase, with the backend and admin they need.',
    deliverables: ['React Native apps', 'APIs & databases', 'Admin panels', 'Payments & auth', 'Store launch'],
  },
  {
    slug: 'commerce',
    no: '04',
    title: 'Shopify & WordPress',
    short: 'Stores and sites your team can run on its own, set up properly from day one.',
    deliverables: ['Shopify stores', 'WordPress sites', 'Theme customisation', 'Payment & delivery setup', 'Training'],
  },
  {
    slug: 'social',
    no: '05',
    title: 'Social Media Management',
    short: 'A steady, on-brand presence: planned calendars, shot and designed content, real replies.',
    deliverables: ['Content calendars', 'Post & reel design', 'Copywriting', 'Community management', 'Monthly reports'],
  },
  {
    slug: 'marketing',
    no: '06',
    title: 'Ads & Campaigns',
    short: 'Meta, Google and TikTok campaigns aimed at enquiries and sales, not just likes.',
    deliverables: ['Campaign strategy', 'Meta & Google Ads', 'Landing pages', 'Tracking & pixels', 'Optimisation'],
  },
];

export const steps = [
  { no: '01', title: 'Discover', body: 'We learn the business, the customer and the goal, then agree on scope, timeline and price in writing.' },
  { no: '02', title: 'Design', body: 'Moodboards, then real screens. You see the work early and often, never a surprise at the end.' },
  { no: '03', title: 'Build', body: 'Clean code on a modern stack, tested on real phones, with weekly progress you can click through.' },
  { no: '04', title: 'Grow', body: 'Launch, then campaigns, content and care that keep the site earning after it ships.' },
];

export const stack = [
  'Next.js', 'React', 'React Native', 'Node.js', 'TypeScript', 'PostgreSQL',
  'Tailwind', 'Shopify', 'WordPress', 'Figma', 'Meta Ads', 'Google Ads',
];

export const principles = [
  { title: 'Clear prices, clear timelines', body: 'A written scope before we start, and no invoices you did not expect.' },
  { title: 'You own everything', body: 'Code, designs, domains and ad accounts are yours. We hand over the keys.' },
  { title: 'Built to be measured', body: 'Analytics and tracking go in at launch, so every campaign can be judged by what it brings in.' },
];

/** Must match the server's lead validator enums exactly. */
export const leadServices = [
  'Brand & UI Design',
  'Website Development',
  'App Development',
  'Shopify Store',
  'WordPress Site',
  'Social Media Management',
  'Ads & Campaigns',
  'SEO',
];
export const leadBudgets = ['Under NPR 50k', 'NPR 50k – 1.5L', 'NPR 1.5L – 5L', 'NPR 5L+', 'Not sure yet'];
export const leadStatuses = ['NEW', 'CONTACTED', 'QUALIFIED', 'WON', 'LOST', 'SPAM'];
