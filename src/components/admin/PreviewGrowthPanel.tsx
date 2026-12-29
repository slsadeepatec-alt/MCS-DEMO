'use client';

import { useEffect, useState } from 'react';
import {
  Bell,
  Calculator,
  Check,
  Coins,
  Eye,
  Plus,
  Sparkles,
  Tag,
  Trash2,
} from 'lucide-react';
import {
  DemoCoupon,
  usePreviewCatalog,
} from '@/components/providers/PreviewCatalogProvider';
import { Button } from '@/components/ui/Button';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { useToast } from '@/components/ui/ToastProvider';

const POPUP_KEY = 'mcs_preview_popup_cfg_v1';
const PRICES_KEY = 'mcs_preview_division_prices_v1';

interface PopupCfg {
  enabled: boolean;
  badge: string;
  title: string;
  message: string;
  ctaLabel: string;
  ctaHref: string;
}

interface DivisionPrice {
  id: string;
  division: 'engineering' | 'travels' | 'vitanature';
  name: string;
  unit: string;
  priceLkr: number;
}

const DEFAULT_POPUP: PopupCfg = {
  enabled: true,
  badge: 'Welcome to MCS Group',
  title: 'Special Seasonal Travel & VitaNature Offers',
  message:
    'Use code VITA12 for 12% off VitaNature natural foods, or MCS10 for 10% off selected MCS Ceylon Travels & Engineering enquiries.',
  ctaLabel: 'Explore VitaNature Products',
  ctaHref: '/vitanature/products',
};

const DEFAULT_PRICES: DivisionPrice[] = [
  { id: 'ep-1', division: 'engineering', name: 'Residential Solar PV System (5 kW)', unit: 'Turnkey', priceLkr: 1450000 },
  { id: 'ep-2', division: 'engineering', name: 'Commercial HVAC Servicing', unit: 'Per Zone', priceLkr: 18500 },
  { id: 'ep-3', division: 'engineering', name: 'Plumbing & Waterproofing Audit', unit: 'Site Visit', priceLkr: 12500 },
  { id: 'tp-1', division: 'travels', name: 'Buddhist Pilgrimage Tour (2 Days)', unit: 'Per Person', priceLkr: 42500 },
  { id: 'tp-2', division: 'travels', name: 'Relaxing Hill Country Tour (3 Days)', unit: 'Per Person', priceLkr: 64500 },
  { id: 'tp-3', division: 'travels', name: 'Nature & Wildlife Safari (2 Days)', unit: 'Per Person', priceLkr: 56000 },
  { id: 'vp-1', division: 'vitanature', name: 'Dehydrated Tropical Mango', unit: '250g Pack', priceLkr: 1450 },
  { id: 'vp-2', division: 'vitanature', name: 'Moringa Leaf Powder', unit: '200g Jar', priceLkr: 1650 },
  { id: 'vp-3', division: 'vitanature', name: 'Tropical Mango Juice', unit: '300ml Bottle', priceLkr: 720 },
];

export function PreviewGrowthPanel() {
  const { showToast } = useToast();
  const { coupons, setCoupons } = usePreviewCatalog();
  const [subTab, setSubTab] = useState<'popup' | 'coupons' | 'prices' | 'logs'>('popup');

  const [popup, setPopup] = useState<PopupCfg>(DEFAULT_POPUP);
  const [prices, setPrices] = useState<DivisionPrice[]>(DEFAULT_PRICES);
  const [newCode, setNewCode] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newType, setNewType] = useState<'percent' | 'fixed'>('percent');
  const [newVal, setNewVal] = useState('15');
  const [newMin, setNewMin] = useState('500');

  useEffect(() => {
    try {
      const p = localStorage.getItem(POPUP_KEY);
      if (p) setPopup({ ...DEFAULT_POPUP, ...JSON.parse(p) });
      const pr = localStorage.getItem(PRICES_KEY);
      if (pr) setPrices(JSON.parse(pr));
    } catch {
      // Ignore storage errors
    }
  }, []);

  function savePopup() {
    try {
      localStorage.setItem(POPUP_KEY, JSON.stringify(popup));
    } catch {
      // Ignore
    }
    showToast({
      variant: 'success',
      title: 'Welcome Popup Saved (Demo)',
      message: popup.enabled ? 'Popup config updated in local demo state.' : 'Popup disabled in demo state.',
    });
  }

  function savePrices(next: DivisionPrice[]) {
    setPrices(next);
    try {
      localStorage.setItem(PRICES_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  function addCoupon(e: React.FormEvent) {
    e.preventDefault();
    const code = newCode.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!code) return;
    const item: DemoCoupon = {
      id: `cpn-${Date.now()}`,
      code,
      label: newLabel.trim() || `${code} Offer`,
      discountType: newType,
      discountValue: Math.max(1, Number(newVal) || 10),
      minAmount: Math.max(0, Number(newMin) || 0),
      active: true,
    };
    setCoupons([item, ...coupons.filter((c) => c.code !== code)]);
    setNewCode('');
    setNewLabel('');
    showToast({ variant: 'success', title: 'Coupon Created', message: `${code} is now live on product pages.` });
  }

  const demoLogs = [
    { id: 'ql-1', channel: 'WhatsApp', division: 'VitaNature', customer: 'Amali Perera', detail: 'Dehydrated Tropical Mango × 2 (Code: VITA12)', total: 'LKR 2,552', time: 'Today, 10:15 AM' },
    { id: 'ql-2', channel: 'Calculator', division: 'Ceylon Travels', customer: 'Rohan Silva', detail: 'Kandy → Nuwara Eliya → Ella (4 Adults, 3 Days)', total: 'LKR 232,200', time: 'Today, 09:40 AM' },
    { id: 'ql-3', channel: 'Email', division: 'Engineering', customer: 'Nuwan Fernando', detail: '5 kW Residential Solar PV Enquiry', total: 'LKR 1,425,000', time: 'Yesterday' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'popup' as const, label: 'Welcome Popup', icon: Bell },
          { id: 'coupons' as const, label: `Coupon Codes (${coupons.length})`, icon: Tag },
          { id: 'prices' as const, label: 'Division Prices', icon: Coins },
          { id: 'logs' as const, label: 'Quotation Logs', icon: Calculator },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-[#142747] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-[#142747] hover:border-[#274A9B]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {t.label}
            </button>
          );
        })}
      </div>

      {subTab === 'popup' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#142747]">
                Welcome / Offer Popup Editor (Demo)
              </h3>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#174D32]">
                <input
                  type="checkbox"
                  checked={popup.enabled}
                  onChange={(e) => setPopup({ ...popup, enabled: e.target.checked })}
                  className="h-4 w-4 accent-[#2E7D32]"
                />
                Enabled
              </label>
            </div>
            <FormInput id="pp-badge" label="Top Badge" value={popup.badge} onChange={(e) => setPopup({ ...popup, badge: e.target.value })} />
            <FormInput id="pp-title" label="Headline" value={popup.title} onChange={(e) => setPopup({ ...popup, title: e.target.value })} />
            <TextareaField id="pp-msg" label="Offer Message" rows={3} value={popup.message} onChange={(e) => setPopup({ ...popup, message: e.target.value })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <FormInput id="pp-cta" label="Button Label" value={popup.ctaLabel} onChange={(e) => setPopup({ ...popup, ctaLabel: e.target.value })} />
              <FormInput id="pp-href" label="Button Link" value={popup.ctaHref} onChange={(e) => setPopup({ ...popup, ctaHref: e.target.value })} />
            </div>
            <Button variant="primary" size="sm" onClick={savePopup}>
              Save Popup Config (Demo)
            </Button>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-100 p-6 flex flex-col justify-center">
            <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#667085]">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Live Popup Preview
            </p>
            <div className="rounded-3xl border border-[#79A94B]/30 bg-white p-6 shadow-xl space-y-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#2E7D32]/10 px-3 py-1 text-[11px] font-bold text-[#174D32]">
                <Sparkles className="h-3 w-3 text-[#2E7D32]" aria-hidden="true" />
                {popup.badge || 'Offer'}
              </span>
              <h4 className="font-display text-xl font-extrabold text-[#142747]">
                {popup.title}
              </h4>
              <p className="text-sm text-[#667085] leading-relaxed">{popup.message}</p>
              <Button href={popup.ctaHref || '/vitanature/products'} variant="vitanature" size="sm">
                {popup.ctaLabel || 'Explore'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {subTab === 'coupons' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <h3 className="font-display text-lg font-bold text-[#142747]">
            Manage Discount &amp; Promo Codes
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {coupons.map((c) => (
              <div key={c.id} className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div>
                  <p className="font-mono text-base font-extrabold text-[#174D32]">{c.code}</p>
                  <p className="text-xs text-[#667085]">{c.label}</p>
                  <p className="mt-1 text-[11px] font-semibold text-[#142747]">
                    {c.discountType === 'percent' ? `${c.discountValue}% off` : `LKR ${c.discountValue.toLocaleString()} off`} · Min LKR {c.minAmount.toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCoupons(coupons.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                      c.active ? 'bg-[#2E7D32] text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {c.active ? 'ACTIVE' : 'PAUSED'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoupons(coupons.filter((x) => x.id !== c.id))}
                    className="text-red-600 p-1 hover:bg-red-50 rounded cursor-pointer"
                    aria-label={`Delete ${c.code}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={addCoupon} className="grid gap-3 sm:grid-cols-6 border-t border-slate-100 pt-4">
            <FormInput id="gr-code" label="Code" placeholder="FESTIVE15" value={newCode} onChange={(e) => setNewCode(e.target.value.toUpperCase())} />
            <div className="sm:col-span-2">
              <FormInput id="gr-label" label="Description" placeholder="Seasonal promo" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} />
            </div>
            <SelectInput
              id="gr-type"
              label="Type"
              value={newType}
              onChange={(e) => setNewType(e.target.value as 'percent' | 'fixed')}
              options={[
                { value: 'percent', label: 'Percent %' },
                { value: 'fixed', label: 'Fixed LKR' },
              ]}
            />
            <FormInput id="gr-val" label="Value" type="number" min={1} value={newVal} onChange={(e) => setNewVal(e.target.value)} />
            <div className="flex items-end">
              <Button type="submit" variant="primary" size="sm" iconRight={<Plus className="h-3.5 w-3.5" aria-hidden="true" />}>
                Add
              </Button>
            </div>
          </form>
        </div>
      )}

      {subTab === 'prices' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-[#142747]">
              Editable Division Price List (Engineering, Travels &amp; VitaNature)
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Auto-saved locally
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
                  <th className="py-2.5 pr-4">Division</th>
                  <th className="py-2.5 px-4">Item</th>
                  <th className="py-2.5 px-4">Unit</th>
                  <th className="py-2.5 pl-4">Price (LKR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {prices.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4 capitalize text-xs font-bold text-[#274A9B]">
                      {item.division}
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#142747]">{item.name}</td>
                    <td className="py-3 px-4 text-xs text-[#667085]">{item.unit}</td>
                    <td className="py-3 pl-4">
                      <input
                        type="number"
                        min={0}
                        value={item.priceLkr}
                        onChange={(e) => {
                          const v = Math.max(0, Number(e.target.value) || 0);
                          savePrices(prices.map((p) => (p.id === item.id ? { ...p, priceLkr: v } : p)));
                        }}
                        className="w-36 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-bold text-[#142747] focus:border-[#2E7D32] focus:outline-none"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'logs' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-[#142747]">
            WhatsApp, Email &amp; Cost Calculator Logs (Demo)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
                  <th className="py-2.5 pr-4">Channel</th>
                  <th className="py-2.5 px-4">Division</th>
                  <th className="py-2.5 px-4">Customer</th>
                  <th className="py-2.5 px-4">Summary</th>
                  <th className="py-2.5 px-4">Estimate</th>
                  <th className="py-2.5 pl-4">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {demoLogs.map((l) => (
                  <tr key={l.id}>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-[#142747]/10 px-2.5 py-0.5 text-xs font-bold text-[#142747]">
                        {l.channel}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#2E7D32]">{l.division}</td>
                    <td className="py-3 px-4 font-medium text-[#142747]">{l.customer}</td>
                    <td className="py-3 px-4 text-xs text-[#667085]">{l.detail}</td>
                    <td className="py-3 px-4 font-bold text-[#142747]">{l.total}</td>
                    <td className="py-3 pl-4 text-xs text-[#667085]">{l.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
