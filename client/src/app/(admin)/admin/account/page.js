'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { authService } from '@/services';
import { errorMessage } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { AuthField, FormAlert } from '@/components/common/AuthForm';

const schema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password'),
    newPassword: z.string().min(10, 'Use at least 10 characters').refine((v) => new TextEncoder().encode(v).length <= 72, 'Use at most 72 characters'),
    confirm: z.string(),
  })
  .refine((v) => v.newPassword === v.confirm, { message: 'Passwords do not match', path: ['confirm'] });

export default function AccountPage() {
  const router = useRouter();
  const expire = useAuthStore((s) => s.expire);
  const user = useAuthStore((s) => s.user);
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { currentPassword: '', newPassword: '', confirm: '' } });

  const onSubmit = async ({ currentPassword, newPassword }) => {
    setError('');
    try {
      await authService.changePassword({ currentPassword, newPassword });
      expire();
      router.replace('/login');
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-5xl">Account</h1>
      <p className="mt-3 text-ink/60">{user?.name} · {user?.email}</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-10 space-y-6 border border-ink/15 bg-white p-8">
        <h2 className="label">Change password</h2>
        <AuthField id="currentPassword" label="Current password" type="password" autoComplete="current-password" error={errors.currentPassword?.message} {...register('currentPassword')} />
        <AuthField id="newPassword" label="New password" type="password" autoComplete="new-password" error={errors.newPassword?.message} {...register('newPassword')} />
        <AuthField id="confirm" label="Repeat new password" type="password" autoComplete="new-password" error={errors.confirm?.message} {...register('confirm')} />
        <FormAlert>{error}</FormAlert>
        <button type="submit" className="btn btn-ink" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Change password'}</button>
        <p className="text-sm text-ink/50">You will be signed out everywhere and asked to sign in again.</p>
      </form>
    </div>
  );
}
