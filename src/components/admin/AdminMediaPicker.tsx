'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, Image as ImageIcon, Search } from 'lucide-react';
import { BUILT_IN_MEDIA_ASSETS } from '@/lib/cms/site-cms';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { Modal } from '@/components/ui/Modal';

export function AdminMediaBrowser({
  selectedUrl,
  onSelect,
}: {
  selectedUrl?: string;
  onSelect?: (url: string) => void;
}) {
  const [groupFilter, setGroupFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const groups = useMemo(
    () => ['All', ...Array.from(new Set(BUILT_IN_MEDIA_ASSETS.map((item) => item.group)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BUILT_IN_MEDIA_ASSETS.filter((item) => {
      const groupOk = groupFilter === 'All' || item.group === groupFilter;
      const queryOk =
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q);
      return groupOk && queryOk;
    });
  }, [groupFilter, search]);

  function handleCopy(url: string) {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 1600);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
        <strong>Preview Media Library:</strong> Choose any built-in asset below or paste a custom image path/URL into any image field. Direct Supabase Storage upload is active in the full-stack production app.
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {groups.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setGroupFilter(grp)}
              className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                groupFilter === grp
                  ? 'bg-[#142747] text-white'
                  : 'bg-slate-100 text-[#19263A] hover:bg-slate-200'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search images..."
            className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs"
          />
        </div>
      </div>

      <div className="grid max-h-[400px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item) => {
          const isSelected = selectedUrl === item.url;
          return (
            <div
              key={item.url}
              className={`overflow-hidden rounded-xl border bg-white ${
                isSelected ? 'border-[#274A9B] ring-2 ring-[#274A9B]/30' : 'border-slate-200'
              }`}
            >
              <div className="relative h-24 w-full bg-slate-100">
                <ImageWithFallback
                  src={item.url}
                  alt={item.label}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="p-2.5 space-y-2">
                <p className="truncate text-xs font-bold text-[#142747]">{item.label}</p>
                <div className="flex items-center gap-1.5">
                  {onSelect && (
                    <button
                      type="button"
                      onClick={() => onSelect(item.url)}
                      className="flex-1 rounded-lg bg-[#274A9B] px-2 py-1 text-[11px] font-semibold text-white hover:bg-[#142747] cursor-pointer"
                    >
                      {isSelected ? 'Selected' : 'Use Image'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCopy(item.url)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold cursor-pointer"
                  >
                    {copiedUrl === item.url ? (
                      <Check className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {!onSelect && (copiedUrl === item.url ? 'Copied' : 'Copy')}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AdminMediaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[#142747]">{label}</label>
      <div className="flex items-center gap-2">
        <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
          {value ? (
            <ImageWithFallback
              src={value}
              alt={label}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <ImageIcon className="h-4 w-4" />
            </div>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs text-[#19263A]"
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-[#274A9B]/30 bg-[#F5F7FB] px-3 text-xs font-semibold text-[#274A9B] hover:bg-[#274A9B] hover:text-white cursor-pointer"
        >
          <ImageIcon className="h-3.5 w-3.5" />
          Browse
        </button>
      </div>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Preview Media Library"
        maxWidthClass="max-w-4xl"
      >
        <AdminMediaBrowser
          selectedUrl={value}
          onSelect={(url) => {
            onChange(url);
            setOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}
