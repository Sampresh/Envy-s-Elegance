import { Contours, Star } from '@/components/common/Marks';

export const metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({ children }) {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--nav-h))] items-center justify-center overflow-hidden bg-paper px-5 py-16">
      <Contours lines={44} />
      <div className="relative w-full max-w-md border border-ink/20 bg-white p-8 sm:p-10">
        <Star className="h-4 w-7 text-red" />
        {children}
      </div>
    </section>
  );
}
