import Link from 'next/link';
import PageHeader from '@/components/common/PageHeader';
import { Eyebrow, Spark } from '@/components/common/Marks';
import Principles from '@/components/home/Principles';
import Stack from '@/components/home/Stack';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Studio',
  path: '/about',
  description: "About Envy's Elegance, a Kathmandu design, development and digital marketing studio.",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="The studio"
        title="Studio"
        intro="Envy’s Elegance is a Kathmandu-based studio for design, app and web development and digital marketing. We help brands look the part online, and then get found."
      />
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Why we exist</Eyebrow>
          </div>
          <div className="space-y-8 text-lg leading-relaxed text-ink/80 lg:col-span-8">
            <p className="font-display text-3xl leading-snug text-ink sm:text-4xl">
              Too many good businesses in Nepal live behind slow sites, half-finished apps and social pages nobody updates.
              We started the studio to fix that, <span className="font-script text-[1.3em] text-red">elegantly</span>.
            </p>
            <p>
              We are a small team of designers, developers and marketers. Because one team handles everything, the brand, the
              build and the campaigns all fit together, and nothing gets lost between agencies.
            </p>
            <p>
              We build custom sites and apps on modern technologies like Next.js, React and React Native. When a platform
              is the smarter choice, we set up Shopify and WordPress properly, so your own team can run them. After launch we manage social media and
              run ads on Meta, Google and TikTok, aimed at enquiries and sales.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Spark className="h-5 w-5 text-red" />
              <Link href="/contact" className="label border-b border-ink pb-1 hover:border-red hover:text-red">Work with us</Link>
            </div>
          </div>
        </div>
      </section>
      <Principles />
      <Stack />
    </>
  );
}
