'use client';

import { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { usePreviewCatalog } from '@/components/providers/PreviewCatalogProvider';

import type { CouponDivision } from '@/lib/commerce/types';

interface CouponBoxProps {
  division?: CouponDivision;
  basePriceLkr: number;
  label?: string;
  compact?: boolean;
  onApply?: (result: { code: string | null; discountLkr: number; finalLkr: number }) => void;
}

export function CouponBox({
  basePriceLkr,
  label = 'Apply Discount Code',
  compact = false,
  onApply,
}: CouponBoxProps) {
  const { applyCoupon } = usePreviewCatalog();
  const [input, setInput] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApply = () => {
    const res = applyCoupon(input, basePriceLkr);
    if (res.valid && res.coupon) {
      setAppliedCode(res.coupon.code);
      setDiscount(res.discountAmountLkr);
      setFeedback({ ok: true, text: res.message });
      onApply?.({
        code: res.coupon.code,
        discountLkr: res.discountAmountLkr,
        finalLkr: res.finalAmountLkr,
      });
    } else {
      setAppliedCode(null);
      setDiscount(0);
      setFeedback({ ok: false, text: res.message });
      onApply?.({ code: null, discountLkr: 0, finalLkr: basePriceLkr });
    }
  };

  const handleClear = () => {
    setInput('');
    setAppliedCode(null);
    setDiscount(0);
    setFeedback(null);
    onApply?.({ code: null, discountLkr: 0, finalLkr: basePriceLkr });
  };

  const finalPrice = Math.max(0, basePriceLkr - discount);

  return (
    <div
      className={`w-full min-w-0 rounded-xl border border-dashed border-slate-300 bg-white/80 backdrop-blur-md ${
        compact ? 'p-2.5' : 'p-3 sm:p-3.5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#142747]">
        <span className="inline-flex items-center gap-1.5">
          <Tag className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
          <span>{label}</span>
        </span>
        {appliedCode && (
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
            Final: LKR {finalPrice.toLocaleString()}
          </span>
        )}
      </div>
      <div className="mt-2 flex gap-1.5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
          placeholder="CODE"
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#142747] focus:border-[#2E7D32] focus:outline-none"
        />
        {appliedCode ? (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-200 px-2.5 py-1.5 text-xs font-bold text-[#19263A] cursor-pointer"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            <span>Clear</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleApply}
            className="rounded-lg bg-[#174D32] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#2E7D32] cursor-pointer"
          >
            Apply
          </button>
        )}
      </div>
      {feedback && (
        <p
          className={`mt-1.5 text-[11px] font-semibold ${
            feedback.ok ? 'text-emerald-700' : 'text-red-600'
          }`}
        >
          {feedback.text}
        </p>
      )}
    </div>
  );
}
