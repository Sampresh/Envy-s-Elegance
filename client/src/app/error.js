'use client';

import { useEffect } from 'react';
import { Star } from '@/components/common/Marks';

export default function Error({ error, reset }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="flex min-h-[calc(100svh-var(--nav-h))] items-center bg-paper">
      <div className="container-x text-center">
        <Star className="mx-auto h-6 w-10 text-red" />
        <h1 className="mt-8 font-display text-5xl sm:text-7xl">Something broke.</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-ink/70">Sorry about that. Try again, and if it keeps happening, email us.</p>
        <button type="button" onClick={reset} className="btn btn-ink mt-10">Try again</button>
      </div>
    </section>
  );
}
