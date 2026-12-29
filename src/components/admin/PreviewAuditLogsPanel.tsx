'use client';

import { useState } from 'react';
import { History, ShieldCheck } from 'lucide-react';
import { SearchField } from '@/components/ui/Pagination';

const DEMO_AUDIT_EVENTS = [
  { id: 'au-1', actor: 'Super Admin (Demo)', action: 'VITANATURE_CATALOG_SYNCED', entity: 'products', detail: '24 products & 85 packaging photos loaded', time: 'Just now' },
  { id: 'au-2', actor: 'Super Admin (Demo)', action: 'COUPON_ACTIVATED', entity: 'coupons', detail: 'Activated promo code VITA12 (12% off)', time: '12 mins ago' },
  { id: 'au-3', actor: 'Admin Editor (Demo)', action: 'CATEGORY_IMAGES_UPDATED', entity: 'product_categories', detail: 'Updated 6 AI editorial category cover images', time: '28 mins ago' },
  { id: 'au-4', actor: 'Super Admin (Demo)', action: 'SITE_CMS_UPDATED', entity: 'site_settings', detail: 'Updated header CTA & footer Admin Portal link', time: '2 hours ago' },
  { id: 'au-5', actor: 'System', action: 'ENQUIRY_RECEIVED', entity: 'product_enquiries', detail: 'New wholesale mango powder enquiry logged', time: 'Yesterday' },
  { id: 'au-6', actor: 'Super Admin (Demo)', action: 'ADMIN_USER_LOGIN', entity: 'auth', detail: 'Signed in to Admin Panel Demo session', time: 'Yesterday' },
];

export function PreviewAuditLogsPanel() {
  const [query, setQuery] = useState('');

  const filtered = DEMO_AUDIT_EVENTS.filter((e) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      e.action.toLowerCase().includes(q) ||
      e.actor.toLowerCase().includes(q) ||
      e.detail.toLowerCase().includes(q) ||
      e.entity.toLowerCase().includes(q)
    );
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#142747]">
            <History className="h-5 w-5 text-[#274A9B]" aria-hidden="true" />
            Security &amp; Activity Log (Demo)
          </h2>
          <p className="mt-1 text-xs text-[#667085]">
            Immutable audit trail tracking admin sign-ins, content updates, price changes, and exports.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Audit Active
        </span>
      </div>

      <SearchField
        value={query}
        onChange={setQuery}
        placeholder="Filter by action, user, or detail..."
      />

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
              <th className="py-2.5 pr-4">Action</th>
              <th className="py-2.5 px-4">Actor</th>
              <th className="py-2.5 px-4">Entity</th>
              <th className="py-2.5 px-4">Details</th>
              <th className="py-2.5 pl-4">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((ev) => (
              <tr key={ev.id}>
                <td className="py-3 pr-4 font-mono text-xs font-bold text-[#142747]">
                  {ev.action}
                </td>
                <td className="py-3 px-4 text-xs font-medium text-[#274A9B]">{ev.actor}</td>
                <td className="py-3 px-4 text-xs text-[#667085]">{ev.entity}</td>
                <td className="py-3 px-4 text-xs text-[#19263A]">{ev.detail}</td>
                <td className="py-3 pl-4 text-xs text-[#667085] whitespace-nowrap">{ev.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
