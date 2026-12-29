'use client';

import { useMemo, useState } from 'react';
import { DestinationCategory } from '@/types';
import { DESTINATION_CATEGORIES, DESTINATIONS } from '@/data/travels';
import { DestinationCard } from '@/components/cards/DomainCards';
import { SearchField } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/States';
import { MotionReveal } from '@/components/ui/MotionReveal';

const FILTER_OPTIONS: Array<'All' | DestinationCategory> = [
  'All',
  ...DESTINATION_CATEGORIES,
];

export function DestinationsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | DestinationCategory>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const catOk =
        selectedCategory === 'All' || dest.category === selectedCategory;
      const qOk =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.shortDescription.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, search]);

  return (
    <div className="space-y-8">
      <MotionReveal yOffset={14}>
        <div className="flex flex-col gap-4 rounded-2xl border border-[#E6D5B8] bg-white p-4 sm:p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="relative min-w-0 flex-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-white to-transparent"
            />
            <div
              className="thin-slider thin-slider-teal flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 pr-6"
              role="group"
              aria-label="Filter destinations by category"
            >
              {FILTER_OPTIONS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0D9488] text-white shadow-xs'
                      : 'bg-[#F7F1E5] text-[#0F4C81] hover:bg-[#E6D5B8]/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <SearchField
            value={search}
            onChange={setSearch}
            placeholder="Search destination (e.g., Kandy, Ella, Yala)..."
            label="Search destinations"
            className="w-full shrink-0 lg:w-72"
          />
        </div>
      </MotionReveal>

      {filtered.length === 0 ? (
        <MotionReveal yOffset={16} effect="scale">
          <EmptyState
            title="No destinations match your search"
            description="Clear the search field or select 'All' categories to browse all Sri Lankan destinations."
            actionLabel="Show All Destinations"
            onAction={() => {
              setSelectedCategory('All');
              setSearch('');
            }}
          />
        </MotionReveal>
      ) : (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest, idx) => (
            <DestinationCard key={dest.id} destination={dest} delay={(idx % 3) * 0.06} />
          ))}
        </div>
      )}
    </div>
  );
}
