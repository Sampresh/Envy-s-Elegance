import Link from 'next/link';
import { Arrow, Eyebrow, Spark } from '@/components/common/Marks';

export default function Intro() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Eyebrow no="01">The studio</Eyebrow>
        </div>
        <div className="lg:col-span-9">
          <h2 className="font-display text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-6xl">
            A small Kathmandu studio that designs, builds and <span className="font-script text-[1.35em] leading-none text-red">markets</span>{' '}
            digital things with a little more care
            <Spark className="ml-2 inline-block h-[0.45em] w-[0.45em] -translate-y-[0.6em] text-red" />
          </h2>
          <div className="mt-12 grid gap-8 border-t border-ink/20 pt-8 sm:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink/80">
              We make websites and apps on the latest technologies, set up Shopify and WordPress stores your team can run
              on its own, and keep your brand busy on social with content and campaigns that bring in customers.
            </p>
            <div className="flex flex-col items-start justify-between gap-6">
              <p className="text-lg leading-relaxed text-ink/80">
                One team covers design, development and marketing, so the work shows up looking right and gets measured once it’s live.
              </p>
              <Link href="/about" className="group label inline-flex items-center gap-3 border-b border-ink pb-1 hover:border-red hover:text-red">
                Meet the studio
                <Arrow dir="ne" className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
