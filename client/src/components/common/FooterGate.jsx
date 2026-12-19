'use client';

import { usePathname } from 'next/navigation';

const BARE = ['/admin', '/login', '/forgot-password', '/reset-password'];

/** Hides the marketing footer on admin and sign-in screens. */
export default function FooterGate({ footer }) {
  const pathname = usePathname();
  return BARE.some((p) => pathname === p || pathname.startsWith(p + '/')) ? null : footer;
}
