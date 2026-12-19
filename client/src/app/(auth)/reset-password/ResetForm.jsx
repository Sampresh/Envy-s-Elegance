'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { authService } from '@/services';
import { errorMessage } from '@/services/api';
import { AuthField, FormAlert } from '@/components/common/AuthForm';

const schema = z
  .object({
    password: z.string().min(10, 'Use at least 10 characters').refine((v) => new TextEncoder().encode(v).length <= 72, 'Use at most 72 characters'),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { message: 'Passwords do not match', path: ['confirm'] });

export default function ResetForm() {
  const token = useSearchParams().get('token') || '';
  const [done, setDone] = useState('');
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { password: '', confirm: '' } });

  if (!token) {
    return (
      <div className="mt-6 space-y-6">
        <h1 className="font-display text-4xl">Link missing</h1>
        <FormAlert>This page needs the link from your reset email.</FormAlert>
        <Link href="/forgot-password" className="btn btn-line w-full">Request a new link</Link>
      </div>
    );
  }

  const onSubmit = async ({ password }) => {
    setError('');
    try {
      setDone(await authService.resetPassword({ token, password }));
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <>
      <h1 className="mt-6 font-display text-4xl">New password</h1>
      {done ? (
        <div className="mt-8 space-y-6">
          <FormAlert tone="ok">{done}</FormAlert>
          <Link href="/login" className="btn btn-ink w-full">Sign in</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-6">
          <AuthField id="password" label="New password" type="password" autoComplete="new-password" error={errors.password?.message} {...register('password')} />
          <AuthField id="confirm" label="Repeat it" type="password" autoComplete="new-password" error={errors.confirm?.message} {...register('confirm')} />
          <FormAlert>{error}</FormAlert>
          <button type="submit" className="btn btn-ink w-full" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save password'}</button>
        </form>
      )}
    </>
  );
}
