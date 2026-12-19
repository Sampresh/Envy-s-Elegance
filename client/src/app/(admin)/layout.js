import AdminRoute from '@/components/common/AdminRoute';
import AdminShell from '@/components/admin/AdminShell';

export const metadata = { title: "Admin · Envy's Elegance", robots: { index: false, follow: false } };

export default function AdminLayout({ children }) {
  return (
    <AdminRoute>
      <AdminShell>{children}</AdminShell>
    </AdminRoute>
  );
}
