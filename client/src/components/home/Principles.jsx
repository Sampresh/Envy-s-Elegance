import { principles } from '@/lib/site';
import { Eyebrow, Spark } from '@/components/common/Marks';

export default function Principles() {
  return (
    <section className="bg-red py-24 text-white sm:py-28">
      <div className="container-x">
        <Eyebrow no="05" className="text-white/80">Our promise</Eyebrow>
        <ul className="mt-12 grid gap-px bg-white/30 md:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} className="bg-red py-8 md:px-8 md:first:pl-0">
              <Spark className="h-5 w-5 text-ink" />
              <h3 className="mt-6 font-display text-3xl leading-tight">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-white/85">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
