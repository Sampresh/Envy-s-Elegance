'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/store/authStore';
import { errorMessage } from '@/services/api';
import { AuthField, FormAlert } from '@/components/common/AuthForm';

const schema = z.object({
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
});

/**
 * Only same-origin paths are allowed as a post-login destination. Browsers read
 * "/\\evil.com" like "//evil.com", so backslashes and control characters are refused too.
 */
const safeNext = (v) => {
  if (!v || !v.startsWith('/') || v.startsWith('//') || /[\\\u0000-\u001f]/.test(v)) return '/admin';
  try {
    const url = new URL(v, 'https://placeholder.invalid');
    return url.origin === 'https://placeholder.invalid' ? url.pathname + url.search + url.hash : '/admin';
  } catch {
    return '/admin';
  }
};

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get('next'));
  const { status, login, bootstrap } = useAuthStore();
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { email: '', password: '' } });

  useEffect(() => { bootstrap(); }, [bootstrap]);
  useEffect(() => { if (status === 'authed') router.replace(next); }, [status, next, router]);

  const onSubmit = async (values) => {
    setError('');
    try {
      await login(values);
    } catch (err) {
      setError(errorMessage(err, 'Could not sign in.'));
    }
  };

  return (
    <>
      <h1 className="mt-6 font-display text-4xl">Studio sign in</h1>
      <p className="mt-2 text-sm text-ink/60">For the Envy’s Elegance team.</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-6">
        <AuthField id="email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
        <AuthField id="password" label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register('password')} />
        <FormAlert>{error}</FormAlert>
        <button type="submit" className="btn btn-ink w-full" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <Link href="/forgot-password" className="label mt-6 inline-block text-ink/60 hover:text-red">Forgot password?</Link>
    </>
  );
}
