'use client';

import { forwardRef } from 'react';

/** Small building blocks shared by the sign-in screens. */
// forwardRef: react-hook-form's register() passes a ref that must reach the <input>
export const AuthField = forwardRef(function AuthField({ id, label, error, ...props }, ref) {
  return (
    <div>
      <label htmlFor={id} className="label text-ink/60">{label}</label>
      <input id={id} ref={ref} className="field" aria-invalid={!!error} {...props} />
      {error && <p className="mt-2 text-sm text-red" role="alert">{error}</p>}
    </div>
  );
});

export function FormAlert({ tone = 'error', children }) {
  if (!children) return null;
  return (
    <p role={tone === 'error' ? 'alert' : 'status'} className={`border-l-2 pl-4 text-sm ${tone === 'error' ? 'border-red text-red' : 'border-ink text-ink'}`}>
      {children}
    </p>
  );
}
