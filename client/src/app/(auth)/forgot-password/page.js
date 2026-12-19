'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { authService } from '@/services';
import { errorMessage } from '@/services/api';
import { AuthField, FormAlert } from '@/components/common/AuthForm';

const schema = z.object({ email: z.string().trim().email('Enter a valid email') });

export default function ForgotPasswordPage() {
  const [done, setDone] = useState('');
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { email: '' } });

  const onSubmit = async (values) => {
    setError('');
    try {
      setDone(await authService.forgotPassword(values));
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <>
      <h1 className="mt-6 font-display text-4xl">Reset password</h1>
      {done ? (
        <div className="mt-8 space-y-6">
          <FormAlert tone="ok">{done}</FormAlert>
          <Link href="/login" className="btn btn-line w-full">Back to sign in</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-6">
          <p className="text-sm text-ink/60">Enter your email and we will send a link to set a new password.</p>
          <AuthField id="email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
          <FormAlert>{error}</FormAlert>
          <button type="submit" className="btn btn-ink w-full" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send reset link'}</button>
          <Link href="/login" className="label inline-block text-ink/60 hover:text-red">Back to sign in</Link>
        </form>
      )}
    </>
  );
}
