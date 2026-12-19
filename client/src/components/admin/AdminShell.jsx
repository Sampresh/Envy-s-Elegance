'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const LINKS = [
  { href: '/admin', label: 'Leads' },
  { href: '/admin/account', label: 'Account' },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const qc = useQueryClient();
  const { user, logout } = useAuthStore();

  const signOut = async () => {
    await logout();
    qc.clear();
    router.replace('/login');
  };

  const isActive = (href) => (href === '/admin' ? pathname === '/admin' || pathname.startsWith('/admin/leads') : pathname.startsWith(href));

  return (
    <div className="min-h-[calc(100svh-var(--nav-h))] bg-paper">
      <div className="border-b border-ink/15 bg-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-4">
          <nav aria-label="Admin" className="flex gap-6">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined} className="label py-1 text-ink/50 hover:text-ink aria-[current=page]:border-b aria-[current=page]:border-red aria-[current=page]:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-ink/60 sm:inline">{user?.email}</span>
            <button type="button" onClick={signOut} className="label inline-flex items-center gap-2 text-ink/70 hover:text-red">
              <LogOut size={13} aria-hidden /> Sign out
            </button>
          </div>
        </div>
      </div>
      <div className="container-x py-10">{children}</div>
    </div>
  );
}
