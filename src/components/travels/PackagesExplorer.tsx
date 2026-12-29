'use client';

import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import { TRAVEL_PACKAGES } from '@/data/travels';
import { PackageCard } from '@/components/cards/DomainCards';
import { SelectInput } from '@/components/ui/FormFields';
import { SearchField } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/States';
import { MotionReveal } from '@/components/ui/MotionReveal';

export function PackagesExplorer() {
  const [category, setCategory] = useState('All');
  const [destination, setDestination] = useState('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'all_ideas' | 'confirmed_only'>('all_ideas');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(TRAVEL_PACKAGES.map((p) => p.category)))],
    []
  );

  const destinationsList = useMemo(
    () => [
      'All',
      ...Array.from(new Set(TRAVEL_PACKAGES.flatMap((p) => p.destinations))),
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TRAVEL_PACKAGES.filter((pkg) => {
      if (viewMode === 'confirmed_only' && pkg.status !== 'published') {
        return false;
      }
      const catOk = category === 'All' || pkg.category === category;
      const destOk =
        destination === 'All' || pkg.destinations.includes(destination);
      const qOk =
        !q ||
        pkg.packageName.toLowerCase().includes(q) ||
        pkg.route.toLowerCase().includes(q) ||
        pkg.overview.toLowerCase().includes(q);
      return catOk && destOk && qOk;
    });
  }, [category, destination, search, viewMode]);

  return (
    <div className="space-y-8">
      {/* Transparency Notice */}
      <MotionReveal yOffset={14}>
        <div className="flex flex-col gap-3 rounded-2xl border border-[#E6D5B8] bg-[#F7F1E5] p-5 text-sm text-[#19263A] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C81]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#0F4C81]">
              Suggested Itinerary Ideas &amp; Customisable Tours
            </p>
            <p className="mt-0.5 text-slate-700">
              The four routes below are suggested tour concepts from the MCS Ceylon Travels company profile. Prices, durations, and hotel details are configured individually upon enquiry or via the Admin Dashboard once published as confirmed offers.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setViewMode('all_ideas')}
            className={`rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === 'all_ideas'
                ? 'bg-[#0F4C81] text-white'
                : 'bg-white text-[#0F4C81] border border-[#E6D5B8]'
            }`}
          >
            Suggested Routes ({TRAVEL_PACKAGES.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('confirmed_only')}
            className={`rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === 'confirmed_only'
                ? 'bg-[#0F4C81] text-white'
                : 'bg-white text-[#0F4C81] border border-[#E6D5B8]'
            }`}
          >
            Confirmed Offers (0)
          </button>
        </div>
        </div>
      </MotionReveal>

      {/* Filters */}
      <MotionReveal yOffset={14} delay={0.05}>
        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs md:grid-cols-3">
        <SelectInput
          id="pkg-category-filter"
          label="Tour Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={categories.map((c) => ({ value: c, label: c }))}
        />
        <SelectInput
          id="pkg-destination-filter"
          label="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          options={destinationsList.map((d) => ({ value: d, label: d }))}
        />
        <div className="flex flex-col justify-end">
          <SearchField
            value={search}
            onChange={setSearch}
            placeholder="Search packages or routes..."
            label="Search packages"
          />
        </div>
        </div>
      </MotionReveal>

      {viewMode === 'confirmed_only' ? (
        <MotionReveal yOffset={16} effect="scale">
          <EmptyState
            title="No Pre-Priced Confirmed Offers Published Yet"
            description="Live confirmed tour packages with verified pricing, durations, and hotel inclusions will appear here once published by the MCS Ceylon Travels administrator. In the meantime, view our suggested route ideas or send a custom enquiry."
            actionLabel="View Suggested Route Ideas"
            onAction={() => setViewMode('all_ideas')}
          />
        </MotionReveal>
      ) : filtered.length === 0 ? (
        <MotionReveal yOffset={16} effect="scale">
          <EmptyState
            title="No tour routes match these filters"
            description="Try resetting your category, destination, or search query."
            actionLabel="Reset Filters"
            onAction={() => {
              setCategory('All');
              setDestination('All');
              setSearch('');
            }}
          />
        </MotionReveal>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} delay={(idx % 2) * 0.08} />
          ))}
        </div>
      )}
    </div>
  );
}
