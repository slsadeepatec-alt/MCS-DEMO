'use client';

import { useMemo, useState } from 'react';
import { EngineeringCategory } from '@/types';
import { ENGINEERING_SERVICES } from '@/data/engineering';
import { ServiceCard } from '@/components/cards/DomainCards';
import { SearchField } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/States';
import { MotionReveal } from '@/components/ui/MotionReveal';

const CATEGORIES: Array<'All' | EngineeringCategory> = [
  'All',
  'Plumbing',
  'HVAC',
  'Electrical',
  'Solar',
  'Fire Protection',
  'Civil Construction',
  'Steel Fabrication',
  'Retail Items',
];

export function EngineeringServicesExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EngineeringCategory>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ENGINEERING_SERVICES.filter((svc) => {
      const matchesCat =
        selectedCategory === 'All' || svc.category === selectedCategory;
      const matchesQuery =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.summary.toLowerCase().includes(q) ||
        svc.scopeItems.some((item) => item.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, search]);

  return (
    <div className="space-y-8">
      <MotionReveal yOffset={14}>
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="relative min-w-0 flex-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-white to-transparent"
            />
            <div
              className="thin-slider flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 pr-6"
              role="group"
              aria-label="Filter services by category"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#274A9B] text-white shadow-xs'
                        : 'bg-[#F5F7FB] text-[#19263A] hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <SearchField
            value={search}
            onChange={setSearch}
            placeholder="Search services (e.g., solar, HVAC, BOQ)..."
            label="Search engineering services"
            className="w-full shrink-0 lg:w-72"
          />
        </div>
      </MotionReveal>

      {filtered.length === 0 ? (
        <MotionReveal yOffset={16} effect="scale">
          <EmptyState
            title="No matching engineering services"
            description="Try clearing your search term or selecting 'All' categories to view all eight engineering service divisions."
            actionLabel="Reset Filters"
            onAction={() => {
              setSelectedCategory('All');
              setSearch('');
            }}
          />
        </MotionReveal>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, idx) => (
            <ServiceCard key={service.id} service={service} delay={(idx % 3) * 0.06} />
          ))}
        </div>
      )}
    </div>
  );
}
