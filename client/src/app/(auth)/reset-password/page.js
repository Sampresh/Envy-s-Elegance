import { Suspense } from 'react';
import ResetForm from './ResetForm';

export const metadata = { title: "Set a new password · Envy's Elegance" };

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetForm />
    </Suspense>
  );
}
