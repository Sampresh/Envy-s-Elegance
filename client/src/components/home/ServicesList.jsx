import Link from 'next/link';
import { services } from '@/lib/site';
import { Arrow, Eyebrow } from '@/components/common/Marks';

export default function ServicesList({ withHeader = true }) {
  return (
    <section id="services" className="bg-paper pb-24 sm:pb-32">
      <div className="container-x">
        {withHeader && (
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow no="02">Services</Eyebrow>
              <h2 className="mt-6 font-display text-5xl sm:text-7xl">What we do</h2>
            </div>
            <Link href="/services" className="btn btn-line self-start sm:self-auto">All services</Link>
          </div>
        )}
        <ul className="border-t border-ink">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-ink/25">
              <Link
                href={`/services#${s.slug}`}
                className="group relative grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-7 transition-colors duration-300 hover:bg-ink hover:text-white sm:grid-cols-[5rem_1.1fr_1.4fr_auto] sm:gap-8 sm:py-9 sm:pl-4 sm:pr-6"
              >
                <span className="label text-red">{s.no}</span>
                <span className="font-display text-2xl leading-tight sm:text-4xl">{s.title}</span>
                <span className="hidden text-[15px] leading-relaxed text-ink/70 transition-colors group-hover:text-white/75 sm:block">{s.short}</span>
                <Arrow dir="ne" className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 group-hover:text-red" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
