'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { nav } from '@/lib/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const active = (href) => !href.includes('#') && (pathname === href || pathname.startsWith(href + '/'));

  return (
    <header className="sticky top-0 z-[100] h-[var(--nav-h)] bg-ink text-white">
      <div className="container-x flex h-full items-center justify-between">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap md:flex lg:gap-8">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? 'page' : undefined}
              className="label relative py-1 text-white/80 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-red after:transition-transform hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-red px-4 py-2.5">Start a project</Link>
        </nav>
        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[var(--nav-h)] bg-ink transition-[opacity,visibility] duration-300 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <nav aria-label="Mobile" className="container-x flex h-full flex-col justify-between py-10">
          <ul className="space-y-2">
            {nav.map((l, i) => (
              <li key={l.href} className="border-b border-white/10">
                <Link href={l.href} className="flex items-baseline justify-between py-4 font-display text-4xl" onClick={() => setOpen(false)}>
                  {l.label}
                  <span className="label text-red">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-red w-full py-4" onClick={() => setOpen(false)}>Start a project</Link>
        </nav>
      </div>
    </header>
  );
}
