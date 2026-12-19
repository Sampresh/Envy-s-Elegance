import Link from 'next/link';
import { nav, services, site } from '@/lib/site';
import { Arrow, Contours, Star, SwashWord } from './Marks';
import Logo from './Logo';

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Contours lines={26} className="text-white" />
      <div className="container-x relative pb-8 pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">{site.tagline}</p>
            <a href={`mailto:${site.email}`} className="mt-8 inline-flex items-center gap-2 font-display text-2xl transition-colors hover:text-red sm:text-3xl">
              {site.email}
              <Arrow dir="ne" className="h-4 w-4" />
            </a>
          </div>
          <div className="md:col-span-3">
            <p className="label text-white/50">Services</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services#${s.slug}`} className="text-white/80 hover:text-red">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label text-white/50">Studio</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {nav.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-white/80 hover:text-red">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label text-white/50">Find us</p>
            <p className="mt-5 text-sm text-white/80">{site.city}</p>
            {socials.length > 0 && (
              <ul className="mt-4 space-y-2.5 text-sm">
                {socials.map(([name, url]) => (
                  <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="capitalize text-white/80 hover:text-red">{name}</a></li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="relative mt-20 select-none text-center text-[15vw] leading-none text-white md:text-[12.5vw]" aria-hidden>
          <SwashWord word="Elegance" />
          <Star className="absolute left-1/2 top-1/2 h-[0.3em] w-[0.5em] -translate-x-1/2 -translate-y-1/2 text-red" />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">© {new Date().getFullYear()} {site.name} · Kathmandu</p>
          <div className="label flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
