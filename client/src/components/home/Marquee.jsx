import { Star } from '@/components/common/Marks';

const WORDS = ['Brand design', 'Websites', 'Mobile apps', 'Shopify', 'WordPress', 'Social media', 'Ads & campaigns', 'SEO'];

export default function Marquee() {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <li key={w} className="flex items-center">
          <span className="px-8 font-display text-3xl italic sm:text-5xl">{w}</span>
          <Star className="h-4 w-7 text-red sm:h-5 sm:w-9" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="What we do" className="overflow-hidden border-y border-white/10 bg-ink py-6 text-white sm:py-8">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
