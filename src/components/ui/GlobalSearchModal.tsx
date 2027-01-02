'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  FolderKanban,
  GraduationCap,
  Leaf,
  MapPin,
  Search,
  Wind,
  X,
} from 'lucide-react';
import { ENGINEERING_SERVICES } from '@/data/engineering';
import { DG_ENGINEERING_PROFILE } from '@/data/dg-engineering';
import { ARTHA_ACADEMY_PROFILE } from '@/data/artha-academy';
import { DEFAULT_COMMERCE_CONFIG } from '@/lib/commerce/defaults';
import { DESTINATIONS } from '@/data/travels';
import {
  INITIAL_VITANATURE_PRODUCTS,
  VITANATURE_CATEGORIES,
} from '@/data/vitanature';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  group: 'Engineering' | 'Projects' | 'Travels' | 'VitaNature' | 'D&G HVAC' | 'Academy';
  href: string;
  image?: string;
}

const ALL_ENTRIES: SearchEntry[] = [
  ...ENGINEERING_SERVICES.map((s) => ({
    id: `svc-${s.id}`,
    title: s.title,
    subtitle: s.category,
    group: 'Engineering' as const,
    href: `/engineering/services/${s.slug}`,
    image: s.image,
  })),
  ...DEFAULT_COMMERCE_CONFIG.portfolioProjects.map((p) => ({
    id: `prj-${p.id}`,
    title: p.title,
    subtitle: `${p.category} · ${p.location}`,
    group: 'Projects' as const,
    href: `/engineering/projects/${p.id}`,
    image: p.images[0],
  })),
  ...DESTINATIONS.map((d) => ({
    id: `dst-${d.id}`,
    title: d.name,
    subtitle: `${d.category} · ${d.region}`,
    group: 'Travels' as const,
    href: `/travels/destinations/${d.slug}`,
    image: d.image,
  })),
  ...VITANATURE_CATEGORIES.map((c) => ({
    id: `vcat-${c.id}`,
    title: c.name,
    subtitle: 'VitaNature Category',
    group: 'VitaNature' as const,
    href: `/vitanature/products/${c.slug}`,
    image: c.image,
  })),
  ...INITIAL_VITANATURE_PRODUCTS.map((p) => ({
    id: `vprod-${p.id}`,
    title: p.name,
    subtitle: `${p.categoryName}${p.priceLkr ? ` · LKR ${p.priceLkr.toLocaleString()}` : ''}`,
    group: 'VitaNature' as const,
    href: `/vitanature/products/${p.slug}`,
    image: p.image,
  })),
  {
    id: 'dg-overview',
    title: 'D&G Engineering',
    subtitle: 'HVAC Design, Installation, Testing & Commissioning',
    group: 'D&G HVAC' as const,
    href: '/dg-engineering',
    image: DG_ENGINEERING_PROFILE.heroImage,
  },
  ...DG_ENGINEERING_PROFILE.coreServices.map((s) => ({
    id: `dg-${s.id}`,
    title: s.title,
    subtitle: 'D&G Engineering · HVAC',
    group: 'D&G HVAC' as const,
    href: '/dg-engineering#core-services',
    image: s.image,
  })),
  {
    id: 'artha-overview',
    title: 'Artha Academy',
    subtitle: 'Mathematics (Grades 6–11) & Technical Certificate Courses',
    group: 'Academy' as const,
    href: '/artha-academy',
    image: ARTHA_ACADEMY_PROFILE.logoPath,
  },
  ...ARTHA_ACADEMY_PROFILE.technicalCourses.map((c) => ({
    id: `artha-${c.id}`,
    title: c.title,
    subtitle: 'Artha Academy · Certificate Course',
    group: 'Academy' as const,
    href: '/artha-academy#programs',
    image: ARTHA_ACADEMY_PROFILE.logoPath,
  })),
];

const GROUP_ICONS = {
  Engineering: Building2,
  Projects: FolderKanban,
  Travels: MapPin,
  VitaNature: Leaf,
  'D&G HVAC': Wind,
  Academy: GraduationCap,
} as const;

export function GlobalSearchModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<'All' | SearchEntry['group']>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveIndex(0);
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => { setActiveIndex(0); setOpen(true); };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mcs:open-search', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mcs:open-search', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const trigger = document.activeElement;
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => {
        clearTimeout(timer);
        if (trigger instanceof HTMLElement) trigger.focus();
      };
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ENTRIES.filter((entry) => {
      if (group !== 'All' && entry.group !== group) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q)
      );
    }).slice(0, 18);
  }, [query, group]);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery('');
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/60 p-4 pt-16 sm:pt-24 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Global quick search"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-[#274A9B]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(results.length - 1, i + 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(0, i - 1));
                  } else if (e.key === 'Enter' && results[activeIndex]) {
                    e.preventDefault();
                    navigate(results[activeIndex].href);
                  }
                }}
                placeholder="Search services, projects, Sigiriya, mango powder..."
                className="min-w-0 flex-1 bg-transparent text-sm sm:text-base font-medium text-[#142747] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Group chips */}
            <div className="flex flex-wrap gap-1.5 border-b border-slate-100 bg-slate-50/70 px-5 py-2.5">
              {(['All', 'Engineering', 'D&G HVAC', 'Academy', 'Projects', 'Travels', 'VitaNature'] as const).map(
                (g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setGroup(g);
                      setActiveIndex(0);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                      group === g
                        ? 'bg-[#142747] text-white'
                        : 'bg-white border border-slate-200 text-[#667085] hover:text-[#142747]'
                    }`}
                  >
                    {g}
                  </button>
                )
              )}
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#667085]">
                  No results matching <strong className="text-[#142747]">&ldquo;{query}&rdquo;</strong>
                </div>
              ) : (
                <ul className="space-y-1">
                  {results.map((item, idx) => {
                    const Icon = GROUP_ICONS[item.group];
                    const selected = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigate(item.href)}
                          className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition cursor-pointer ${
                            selected ? 'bg-[#F5F7FB]' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                            {item.image ? (
                              <ImageWithFallback
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[#274A9B]">
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-[#142747]">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-[#667085]">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-[#667085]">
                            {item.group}
                          </span>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition ${
                              selected ? 'translate-x-0.5 text-[#274A9B]' : 'text-slate-300'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-2.5 text-[11px] text-[#667085]">
              <span>Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
              <span className="hidden sm:inline font-mono font-semibold text-[#142747]">
                Ctrl + K
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
