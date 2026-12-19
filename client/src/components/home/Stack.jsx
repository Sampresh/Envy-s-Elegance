import { stack } from '@/lib/site';
import { Eyebrow } from '@/components/common/Marks';

export default function Stack() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow no="04">Tools</Eyebrow>
          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">Built on the latest, chosen for the job.</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink/70">
            Modern frameworks for custom work, trusted platforms when you need to run things yourself.
          </p>
        </div>
        <ul className="grid grid-cols-2 border-l border-t border-ink/20 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
          {stack.map((t, i) => (
            <li key={t} className="group flex aspect-[5/3] flex-col justify-between border-b border-r border-ink/20 p-4 transition-colors hover:bg-ink hover:text-white sm:p-5">
              <span className="label text-ink/40 group-hover:text-red">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-display text-xl sm:text-2xl">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
