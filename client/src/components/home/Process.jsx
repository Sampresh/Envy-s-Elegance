import { steps } from '@/lib/site';
import { Contours, Eyebrow, Star } from '@/components/common/Marks';

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-[var(--nav-h)] overflow-hidden bg-ink py-24 text-white sm:py-32">
      <Contours lines={34} className="text-white" />
      <div className="container-x relative">
        <Eyebrow no="03" className="text-white/70">How we work</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl">
          Four steps, <span className="font-script text-[1.3em] text-red">no</span> surprises.
        </h2>
        <ol className="mt-16 grid border-t border-white/25 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((p, i) => (
            <li key={p.no} className={`relative border-b border-white/25 py-10 lg:border-b-0 ${i % 2 ? 'sm:pl-8' : 'sm:pr-8'} ${i ? 'lg:border-l lg:pl-8' : 'lg:pr-8'} lg:pr-8`}>
              <div className="flex items-center justify-between">
                <span className="font-display text-6xl text-red">{p.no}</span>
                {i < steps.length - 1 && <Star className="hidden h-3 w-5 text-white/40 lg:block" />}
              </div>
              <h3 className="label mt-8 text-sm text-white">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-white/70">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
