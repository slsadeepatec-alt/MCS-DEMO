'use client';

import { useEffect, useMemo, useState } from 'react';
import { FolderKanban } from 'lucide-react';
import { EngineeringCategory, EngineeringProject } from '@/types';
import { INITIAL_ENGINEERING_PROJECTS } from '@/data/engineering';
import { ProjectCard } from '@/components/cards/DomainCards';
import { EmptyState } from '@/components/ui/States';
import { SearchField } from '@/components/ui/Pagination';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { useCommerce } from '@/components/providers/CommerceProvider';

const PROJECT_CATEGORIES: Array<'All' | Exclude<EngineeringCategory, 'Retail Items'>> = [
  'All',
  'Plumbing',
  'HVAC',
  'Electrical',
  'Solar',
  'Civil Construction',
  'Fire Protection',
  'Steel Fabrication',
];

const DB_CATEGORY_MAP: Record<string, Exclude<EngineeringCategory, 'Retail Items'>> = {
  plumbing: 'Plumbing',
  hvac: 'HVAC',
  electrical: 'Electrical',
  solar: 'Solar',
  civil: 'Civil Construction',
  fire_protection: 'Fire Protection',
  steel_fabrication: 'Steel Fabrication',
};

export function ProjectsPortfolioClient({
  projects = INITIAL_ENGINEERING_PROJECTS,
}: {
  projects?: EngineeringProject[];
}) {
  const { portfolioProjects } = useCommerce();
  const [liveProjects, setLiveProjects] = useState<EngineeringProject[]>(projects);
  const [category, setCategory] = useState<
    'All' | Exclude<EngineeringCategory, 'Retail Items'>
  >('All');
  const [search, setSearch] = useState('');

  const mappedPortfolio: EngineeringProject[] = useMemo(
    () =>
      portfolioProjects.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        location: p.location,
        description: p.description,
        images: p.images,
        status: p.status,
        createdAt: p.completionYear,
      })),
    [portfolioProjects]
  );

  useEffect(() => {
    let cancelled = false;
    fetch('/api/projects?pageSize=50', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled || !json?.ok || !Array.isArray(json.data?.items)) return;
        const dbItems: EngineeringProject[] = json.data.items.map(
          (row: Record<string, unknown>) => ({
            id: String(row.id ?? ''),
            title: String(row.title ?? ''),
            category: DB_CATEGORY_MAP[String(row.category ?? 'civil')] ?? 'Civil Construction',
            location: String(row.location ?? 'Sri Lanka'),
            description: String(row.description ?? row.short_description ?? ''),
            images: Array.isArray(row.images) ? row.images.map(String).filter(Boolean) : [],
            status: 'published',
            createdAt: String(row.completion_date ?? row.created_at ?? ''),
          })
        );
        if (dbItems.length > 0) {
          setLiveProjects(dbItems);
        }
      })
      .catch(() => {
        // Keep initial fallback when backend DB is not configured
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const publishedProjects = useMemo(() => {
    const base = mappedPortfolio.length > 0 ? mappedPortfolio : liveProjects;
    return base.filter((p) => p.status === 'published');
  }, [mappedPortfolio, liveProjects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publishedProjects.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [publishedProjects, category, search]);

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
              aria-label="Filter projects by category"
            >
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    category === cat
                      ? 'bg-[#274A9B] text-white shadow-xs'
                      : 'bg-[#F5F7FB] text-[#19263A] hover:bg-slate-200'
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
            placeholder="Search projects by title or location..."
            label="Search engineering projects"
            className="w-full shrink-0 lg:w-72"
          />
        </div>
      </MotionReveal>

      {publishedProjects.length === 0 ? (
        <MotionReveal yOffset={18} effect="scale">
          <EmptyState
            icon={<FolderKanban className="h-7 w-7" aria-hidden="true" />}
            title="Verified Engineering Projects Portfolio"
            description="To preserve complete accuracy, MCS Engineering displays only verified, administrator-published project records here. Real completed projects and site photography can be added via the Administration Dashboard."
            actionLabel="Request Engineering Credentials or Quote"
            actionHref="/contact?division=engineering#enquiry-form"
          />
        </MotionReveal>
      ) : filtered.length === 0 ? (
        <MotionReveal yOffset={18} effect="scale">
          <EmptyState
            title="No projects match this filter"
            description="Try choosing another engineering category or clearing your search query."
            actionLabel="Show All Projects"
            onAction={() => {
              setCategory('All');
              setSearch('');
            }}
          />
        </MotionReveal>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              href={`/engineering/projects/${project.id}`}
              delay={(idx % 3) * 0.07}
            />
          ))}
        </div>
      )}
    </div>
  );
}
