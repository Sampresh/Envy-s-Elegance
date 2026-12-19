import Link from 'next/link';
import { Star } from './Marks';

/**
 * Text wordmark until the real logo arrives. To swap: drop the file in
 * public/images/ and render <Image> here; every header and footer uses this.
 */
export default function Logo({ className = '', tone = 'light' }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2 whitespace-nowrap ${className}`} aria-label="Envy's Elegance, home">
      <Star className="h-3 w-5 text-red transition-transform duration-500 group-hover:rotate-180" />
      <span className={`font-label text-[11px] font-bold uppercase tracking-[0.18em] ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
        Envy’s <span className="font-normal">Elegance</span>
      </span>
    </Link>
  );
}
