import type { Metadata } from 'next';
import { AdminDashboardShell } from '@/components/admin/AdminDashboardShell';

export const metadata: Metadata = {
  title: 'Admin Dashboard | MCS Group',
  description: 'Administration portal for MCS Group Sri Lanka.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboardShell />;
}
