import { Contours, Eyebrow, Star, SwashWord } from './Marks';

/** Inner-page masthead: contour lines, swash title, rule, intro. */
export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <section className="relative overflow-hidden border-b border-ink/15 bg-paper">
      <Contours lines={22} />
      <div className="container-x relative pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-8 text-[17vw] text-ink sm:text-[13vw] lg:text-[10.5rem]">
          <SwashWord word={title} />
        </h1>
        <div className="mt-8 flex items-start gap-6">
          <Star className="mt-1 h-5 w-8 flex-none text-red" />
          <p className="max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">{intro}</p>
        </div>
      </div>
    </section>
  );
}
