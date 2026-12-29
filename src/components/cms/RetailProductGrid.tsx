'use client';

import { AlertTriangle } from 'lucide-react';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import { RETAIL_PRODUCT_CATEGORIES } from '@/data/engineering';

export function RetailProductGrid() {
  const { cms } = useSiteCms();
  const items =
    cms.pages.engineering.retailItems && cms.pages.engineering.retailItems.length > 0
      ? cms.pages.engineering.retailItems
      : RETAIL_PRODUCT_CATEGORIES.map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description,
          needsConfirmation: item.needsConfirmation,
          confirmationNote: item.confirmationNote,
        }));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((product) => (
        <div
          key={product.id}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
        >
          <h3 className="font-display text-base font-bold text-[#142747]">
            {product.name}
          </h3>
          <p className="mt-1.5 text-sm text-[#667085]">{product.description}</p>
          {product.needsConfirmation && product.confirmationNote && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <span>{product.confirmationNote}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
