import Link from 'next/link';
import PageHeader from '@/components/common/PageHeader';
import { Arrow, Star } from '@/components/common/Marks';
import Process from '@/components/home/Process';
import { services } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Services',
  path: '/services',
  description: 'Brand and UI design, web and app development, Shopify and WordPress, social media management and ad campaigns from a Kathmandu studio.',
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Services"
        intro="Six things we do well, often together. Pick one, or let us run the whole thing from first sketch to the campaign that brings in customers."
      />
      <section className="bg-paper">
        <div className="container-x">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid scroll-mt-[calc(var(--nav-h)+1rem)] gap-8 border-b border-ink/20 py-16 sm:py-20 lg:grid-cols-12">
              <div className="lg:col-span-2">
                <span className="font-display text-7xl text-red">{s.no}</span>
              </div>
              <div className="lg:col-span-5">
                <h2 className="font-display text-4xl leading-tight sm:text-5xl">{s.title}</h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">{s.short}</p>
                <Link href="/contact" className="group label mt-8 inline-flex items-center gap-3 border-b border-ink pb-1 hover:border-red hover:text-red">
                  Ask about {s.title.toLowerCase()}
                  <Arrow dir="ne" className="h-3 w-3" />
                </Link>
              </div>
              <div className="lg:col-span-5">
                <p className="label text-ink/50">What you get</p>
                <ul className="mt-5 border-t border-ink/20">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-4 border-b border-ink/20 py-3.5">
                      <span className={`square-mark ${i % 2 ? 'bg-red border-red' : 'bg-ink'}`} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Process />
      <section className="bg-paper py-24 text-center">
        <div className="container-x">
          <Star className="mx-auto h-6 w-10 text-red" />
          <h2 className="mx-auto mt-8 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Not sure which one you need?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink/70">Tell us the goal. We will suggest the smallest thing that gets you there.</p>
          <Link href="/contact" className="btn btn-ink mt-10">Start a conversation</Link>
        </div>
      </section>
    </>
  );
}
