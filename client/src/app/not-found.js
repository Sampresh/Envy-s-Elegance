import Link from 'next/link';
import { Contours, Star, SwashWord } from '@/components/common/Marks';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--nav-h))] items-center overflow-hidden bg-paper">
      <Contours lines={40} />
      <div className="container-x relative text-center">
        <p className="label text-red">Error 404</p>
        <h1 className="mt-6 text-[22vw] leading-none sm:text-[14rem]"><SwashWord word="Lost" /></h1>
        <Star className="mx-auto mt-6 h-6 w-10 text-red" />
        <p className="mx-auto mt-6 max-w-md text-lg text-ink/70">This page wandered off into the field. Let’s get you back.</p>
        <Link href="/" className="btn btn-ink mt-10">Back home</Link>
      </div>
    </section>
  );
}
