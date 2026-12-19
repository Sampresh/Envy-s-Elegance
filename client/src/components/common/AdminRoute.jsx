'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

/** Renders children only for a signed-in admin; everyone else goes to /login. */
export default function AdminRoute({ children }) {
  const { user, status, bootstrap } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => { bootstrap(); }, [bootstrap]);
  useEffect(() => {
    if (status === 'guest') router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [status, router, pathname]);

  if (status !== 'authed' || user?.role !== 'ADMIN') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="label animate-pulse text-mute">Checking your session…</p>
      </div>
    );
  }
  return children;
}
