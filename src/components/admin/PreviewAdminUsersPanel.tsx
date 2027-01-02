'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FormInput, SelectInput } from '@/components/ui/FormFields';
import { useToast } from '@/components/ui/ToastProvider';

const USERS_KEY = 'mcs_preview_staff_users_v1';

interface DemoStaffUser {
  id: string;
  fullName: string;
  email: string;
  role: 'super_admin' | 'admin' | 'editor';
  active: boolean;
}

const DEFAULT_STAFF: DemoStaffUser[] = [
  { id: 'u-1', fullName: 'Sadeepa Lakshan', email: 'admin@mcsengineering.lk', role: 'super_admin', active: true },
  { id: 'u-2', fullName: 'MCS Operations Manager', email: 'ops@mcsgroup.lk', role: 'admin', active: true },
  { id: 'u-3', fullName: 'VitaNature Content Editor', email: 'vitanature@mcsgroup.lk', role: 'editor', active: true },
];

export function PreviewAdminUsersPanel() {
  const { showToast } = useToast();
  const [users, setUsers] = useState<DemoStaffUser[]>(DEFAULT_STAFF);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<DemoStaffUser['role']>('editor');

  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
        try {
          const saved = localStorage.getItem(USERS_KEY);
          if (saved) setUsers(JSON.parse(saved));
        } catch {
          // Ignore
        }
    });
    return () => { mounted = false; };
  }, []);

  function persist(next: DemoStaffUser[]) {
    setUsers(next);
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    const added: DemoStaffUser = {
      id: `u-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      role,
      active: true,
    };
    persist([...users, added]);
    setFullName('');
    setEmail('');
    showToast({
      variant: 'success',
      title: 'Demo Staff Invited',
      message: `${added.fullName} added as ${added.role.replace('_', ' ')}.`,
    });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#142747]">
            <Users className="h-5 w-5 text-[#274A9B]" aria-hidden="true" />
            Admin Users &amp; Roles (RBAC Demo)
          </h2>
          <p className="mt-1 text-xs text-[#667085]">
            Simulate inviting staff, switching roles (`super_admin`, `admin`, `editor`), and enabling/disabling access.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
                <th className="py-2.5 pr-4">Staff Member</th>
                <th className="py-2.5 px-4">Email</th>
                <th className="py-2.5 px-4">Role</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 pr-4 font-semibold text-[#142747]">{u.fullName}</td>
                  <td className="py-3 px-4 text-xs text-[#667085]">{u.email}</td>
                  <td className="py-3 px-4">
                    <select
                      aria-label={`Role for ${u.fullName}`}
                      value={u.role}
                      onChange={(e) =>
                        persist(users.map((x) => (x.id === u.id ? { ...x, role: e.target.value as DemoStaffUser['role'] } : x)))
                      }
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#142747]"
                    >
                      <option value="super_admin">Super Admin</option>
                      <option value="admin">Admin</option>
                      <option value="editor">Editor</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() =>
                        persist(users.map((x) => (x.id === u.id ? { ...x, active: !x.active } : x)))
                      }
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold cursor-pointer ${
                        u.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {u.active ? 'Active' : 'Suspended'}
                    </button>
                  </td>
                  <td className="py-3 pl-4 text-right">
                    {u.role !== 'super_admin' && (
                      <button
                        type="button"
                        onClick={() => persist(users.filter((x) => x.id !== u.id))}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                        aria-label={`Remove ${u.fullName}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleInvite} className="grid gap-3 sm:grid-cols-4 border-t border-slate-100 pt-5">
          <FormInput id="adm-u-name" label="Full Name" placeholder="New Staff Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <FormInput id="adm-u-email" label="Email" type="email" placeholder="staff@mcsgroup.lk" value={email} onChange={(e) => setEmail(e.target.value)} />
          <SelectInput
            id="adm-u-role"
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value as DemoStaffUser['role'])}
            options={[
              { value: 'editor', label: 'Editor' },
              { value: 'admin', label: 'Admin' },
              { value: 'super_admin', label: 'Super Admin' },
            ]}
          />
          <div className="flex items-end">
            <Button type="submit" variant="primary" size="sm" iconRight={<Plus className="h-4 w-4" aria-hidden="true" />}>
              Invite Staff
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
