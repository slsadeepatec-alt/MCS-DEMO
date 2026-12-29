'use client';

import { Database, Download, FileJson, FileSpreadsheet } from 'lucide-react';
import { usePreviewCatalog } from '@/components/providers/PreviewCatalogProvider';
import { VITANATURE_CATEGORIES } from '@/data/vitanature';
import { ENGINEERING_SERVICES } from '@/data/engineering';
import { DESTINATIONS } from '@/data/travels';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function toCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return '';
  const headers = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = String(v ?? '').replace(/"/g, '""');
    return `"${s}"`;
  };
  return [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => esc(r[h])).join(',')),
  ].join('\n');
}

export function PreviewDataToolsPanel() {
  const { showToast } = useToast();
  const { products, coupons } = usePreviewCatalog();

  const resources = [
    {
      id: 'vitanature-products',
      label: 'VitaNature Products Catalog',
      count: products.length,
      onCsv: () => {
        downloadFile(
          'mcs-vitanature-products.csv',
          toCsv(
            products.map((p) => ({
              id: p.id,
              name: p.name,
              category: p.categoryName,
              price_lkr: p.priceLkr ?? '',
              net_weight: p.netWeight ?? '',
              cover_image: p.image,
              gallery_count: p.gallery.length,
            }))
          ),
          'text/csv;charset=utf-8'
        );
        showToast({ variant: 'success', title: 'CSV Exported', message: 'Downloaded mcs-vitanature-products.csv' });
      },
      onJson: () => {
        downloadFile('mcs-vitanature-products.json', JSON.stringify(products, null, 2), 'application/json');
        showToast({ variant: 'success', title: 'JSON Exported', message: 'Downloaded mcs-vitanature-products.json' });
      },
    },
    {
      id: 'coupons',
      label: 'Discount & Promo Codes',
      count: coupons.length,
      onCsv: () => {
        downloadFile(
          'mcs-discount-codes.csv',
          toCsv(coupons.map((c) => ({ code: c.code, label: c.label, type: c.discountType, value: c.discountValue, active: c.active }))),
          'text/csv;charset=utf-8'
        );
        showToast({ variant: 'success', title: 'CSV Exported', message: 'Downloaded mcs-discount-codes.csv' });
      },
      onJson: () => {
        downloadFile('mcs-discount-codes.json', JSON.stringify(coupons, null, 2), 'application/json');
        showToast({ variant: 'success', title: 'JSON Exported', message: 'Downloaded mcs-discount-codes.json' });
      },
    },
    {
      id: 'destinations',
      label: 'Sri Lanka Destinations',
      count: DESTINATIONS.length,
      onCsv: () => {
        downloadFile(
          'mcs-destinations.csv',
          toCsv(DESTINATIONS.map((d) => ({ name: d.name, category: d.category, region: d.region }))),
          'text/csv;charset=utf-8'
        );
        showToast({ variant: 'success', title: 'CSV Exported', message: 'Downloaded mcs-destinations.csv' });
      },
      onJson: () => {
        downloadFile('mcs-destinations.json', JSON.stringify(DESTINATIONS, null, 2), 'application/json');
        showToast({ variant: 'success', title: 'JSON Exported', message: 'Downloaded mcs-destinations.json' });
      },
    },
    {
      id: 'engineering-services',
      label: 'Engineering Services',
      count: ENGINEERING_SERVICES.length,
      onCsv: () => {
        downloadFile(
          'mcs-engineering-services.csv',
          toCsv(ENGINEERING_SERVICES.map((s) => ({ title: s.title, category: s.category, slug: s.slug }))),
          'text/csv;charset=utf-8'
        );
        showToast({ variant: 'success', title: 'CSV Exported', message: 'Downloaded mcs-engineering-services.csv' });
      },
      onJson: () => {
        downloadFile('mcs-engineering-services.json', JSON.stringify(ENGINEERING_SERVICES, null, 2), 'application/json');
        showToast({ variant: 'success', title: 'JSON Exported', message: 'Downloaded mcs-engineering-services.json' });
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#142747]">
              <Database className="h-5 w-5 text-[#274A9B]" aria-hidden="true" />
              Data Exports &amp; Backups (Demo)
            </h2>
            <p className="mt-1 text-xs text-[#667085]">
              Download real CSV or JSON backups directly from the preview Admin Panel.
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              downloadFile(
                'mcs-group-full-backup.json',
                JSON.stringify(
                  {
                    exportedAt: new Date().toISOString(),
                    vitanatureCategories: VITANATURE_CATEGORIES,
                    vitanatureProducts: products,
                    coupons,
                    engineeringServices: ENGINEERING_SERVICES,
                    destinations: DESTINATIONS,
                  },
                  null,
                  2
                ),
                'application/json'
              );
              showToast({ variant: 'success', title: 'Full Backup Downloaded', message: 'Saved mcs-group-full-backup.json' });
            }}
            iconRight={<Download className="h-4 w-4" aria-hidden="true" />}
          >
            Download Full JSON Backup
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {resources.map((r) => (
            <div key={r.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-bold text-[#142747]">{r.label}</p>
                <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-xs font-bold text-[#274A9B]">
                  {r.count} rows
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={r.onCsv}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2E7D32] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#174D32] cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  Export CSV
                </button>
                <button
                  type="button"
                  onClick={r.onJson}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#142747] hover:bg-slate-100 cursor-pointer"
                >
                  <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
                  Export JSON
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
