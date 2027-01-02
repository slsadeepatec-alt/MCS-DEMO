'use client';

import { withBasePath } from '@/lib/base-path';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  Edit3,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useCommerce } from '@/components/providers/CommerceProvider';
import { EditablePortfolioProject } from '@/lib/commerce/types';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { useToast } from '@/components/ui/ToastProvider';

const CATEGORIES: EditablePortfolioProject['category'][] = [
  'Solar',
  'HVAC',
  'Electrical',
  'Plumbing',
  'Civil Construction',
  'Fire Protection',
  'Steel Fabrication',
];

const DEFAULT_IMG: Record<EditablePortfolioProject['category'], string> = {
  Solar: '/images/engineering/solar.jpg',
  HVAC: '/images/engineering/hvac.jpg',
  Electrical: '/images/engineering/electrical.jpg',
  Plumbing: '/images/engineering/plumbing.jpg',
  'Civil Construction': '/images/engineering/civil-construction.jpg',
  'Fire Protection': '/images/engineering/fire-protection.jpg',
  'Steel Fabrication': '/images/engineering/steel-fabrication.jpg',
};

export function PreviewEngineeringProjectsEditor() {
  const { showToast } = useToast();
  const { portfolioProjects, updateConfig, resetCommerceConfig } = useCommerce();
  const [editing, setEditing] = useState<EditablePortfolioProject | null>(null);
  const [creating, setCreating] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-gradient-to-r from-[#F5F7FB] to-white p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#274A9B]">
            MCS Engineering Portfolio • {portfolioProjects.length} Projects
          </p>
          <h2 className="mt-0.5 font-display text-xl font-bold text-[#142747]">
            Manage Engineering Projects &amp; Case Studies
          </h2>
          <p className="mt-1 text-xs text-[#667085]">
            Edit titles, costs, timelines, descriptions, images, highlights, or add new projects. Changes update the live Engineering Projects page immediately.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setCreating(true)}
            iconRight={<Plus className="h-4 w-4" aria-hidden="true" />}
          >
            Add Project
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              resetCommerceConfig();
              showToast({
                variant: 'info',
                title: 'Defaults Restored',
                message: 'Restored all default Engineering projects and Travel rates.',
              });
            }}
            iconRight={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Reset Defaults
          </Button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {portfolioProjects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
          >
            <div className="relative h-40 bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(project.images[0] || DEFAULT_IMG[project.category])}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase text-white ${
                  project.status === 'published' ? 'bg-emerald-600' : 'bg-slate-600'
                }`}
              >
                {project.status}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4 space-y-2">
              <p className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#274A9B]">
                <Building2 className="h-3 w-3" aria-hidden="true" />
                {project.category} · {project.completionYear}
              </p>
              <h3 className="font-display text-sm font-bold text-[#142747] line-clamp-2">
                {project.title}
              </h3>
              <p className="text-xs text-[#667085] line-clamp-2">{project.description}</p>
              <p className="text-xs font-semibold text-[#142747]">
                {project.location}
                {project.estimatedValueLkr
                  ? ` · LKR ${project.estimatedValueLkr.toLocaleString()}`
                  : ''}
              </p>
              <div className="mt-auto flex items-center gap-1.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditing(project)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#274A9B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#142747] cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit Details
                </button>
                <Link
                  href={`/engineering/projects/${project.id}`}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-[#142747] hover:bg-slate-50"
                  title="Open project case study"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    updateConfig((prev) => ({
                      ...prev,
                      portfolioProjects: prev.portfolioProjects.filter((p) => p.id !== project.id),
                    }));
                    showToast({ variant: 'info', title: 'Project Removed', message: project.title });
                  }}
                  aria-label={`Delete ${project.title}`}
                  className="inline-flex items-center justify-center rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(editing || creating) && (
        <ProjectEditorModal
          initial={editing}
          onClose={() => {
            setEditing(null);
            setCreating(false);
          }}
          onSave={(saved) => {
            updateConfig((prev) => ({
              ...prev,
              portfolioProjects: editing
                ? prev.portfolioProjects.map((p) => (p.id === editing.id ? saved : p))
                : [saved, ...prev.portfolioProjects],
            }));
            showToast({
              variant: 'success',
              title: editing ? 'Project Updated' : 'Project Added',
              message: `${saved.title} is now live on the Engineering portfolio.`,
            });
            setEditing(null);
            setCreating(false);
          }}
        />
      )}
    </div>
  );
}

function ProjectEditorModal({
  initial,
  onClose,
  onSave,
}: {
  initial: EditablePortfolioProject | null;
  onClose: () => void;
  onSave: (project: EditablePortfolioProject) => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [category, setCategory] = useState<EditablePortfolioProject['category']>(
    initial?.category ?? 'Solar'
  );
  const [location, setLocation] = useState(initial?.location ?? 'Polgahawela, Sri Lanka');
  const [client, setClient] = useState(initial?.client ?? '');
  const [completionYear, setCompletionYear] = useState(initial?.completionYear ?? '2026');
  const [duration, setDuration] = useState(initial?.duration ?? '8 Weeks');
  const [performedBy, setPerformedBy] = useState(
    initial?.performedBy ?? 'MCS Engineering MEP & Civil Team'
  );
  const [estimatedValueLkr, setEstimatedValueLkr] = useState(
    initial?.estimatedValueLkr ? String(initial.estimatedValueLkr) : ''
  );
  const [status, setStatus] = useState<'published' | 'draft'>(initial?.status ?? 'published');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [clientRequirements, setClientRequirements] = useState(
    initial?.clientRequirements ?? ''
  );
  const [executionApproach, setExecutionApproach] = useState(
    initial?.executionApproach ?? ''
  );
  const [plansSummary, setPlansSummary] = useState(initial?.plansSummary ?? '');
  const [imagesText, setImagesText] = useState(
    (initial?.images?.length ? initial.images : [DEFAULT_IMG[category]]).join('\n')
  );
  const [highlightsText, setHighlightsText] = useState(
    (initial?.highlights ?? []).join('\n')
  );
  const [timelineText, setTimelineText] = useState(
    (initial?.timeline ?? [])
      .map((t) => `${t.phase} | ${t.date} | ${t.title} | ${t.details}`)
      .join('\n')
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const images = imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const highlights = highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const timeline = timelineText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, i) => {
        const parts = line.split('|').map((x) => x.trim());
        return {
          phase: parts[0] || `Phase ${i + 1}`,
          date: parts[1] || completionYear,
          title: parts[2] || 'Milestone',
          details: parts[3] || '',
        };
      });

    onSave({
      id: initial?.id ?? `proj-${Date.now()}`,
      title: title.trim(),
      category,
      location: location.trim(),
      client: client.trim() || 'Commercial Client',
      completionYear: completionYear.trim() || '2026',
      duration: duration.trim(),
      performedBy: performedBy.trim(),
      estimatedValueLkr: estimatedValueLkr ? Math.max(0, Number(estimatedValueLkr)) : undefined,
      status,
      description: description.trim(),
      clientRequirements: clientRequirements.trim() || undefined,
      executionApproach: executionApproach.trim() || undefined,
      plansSummary: plansSummary.trim() || undefined,
      images: images.length > 0 ? images : [DEFAULT_IMG[category]],
      highlights,
      timeline,
    });
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={initial ? `Edit Project: ${initial.title}` : 'Add Engineering Project'}
      maxWidthClass="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <FormInput id="ep-title" label="Project Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
          <SelectInput
            id="ep-cat"
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value as EditablePortfolioProject['category'])}
            options={CATEGORIES.map((c) => ({ value: c, label: c }))}
          />
          <FormInput id="ep-loc" label="Location" required value={location} onChange={(e) => setLocation(e.target.value)} />
          <FormInput id="ep-client" label="Client" value={client} onChange={(e) => setClient(e.target.value)} />
          <FormInput id="ep-year" label="Completion Year" value={completionYear} onChange={(e) => setCompletionYear(e.target.value)} />
          <FormInput id="ep-dur" label="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
          <FormInput id="ep-cost" label="Estimated Value (LKR)" type="number" min={0} value={estimatedValueLkr} onChange={(e) => setEstimatedValueLkr(e.target.value)} />
          <SelectInput
            id="ep-status"
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
            options={[
              { value: 'published', label: 'Published (Live)' },
              { value: 'draft', label: 'Draft (Hidden)' },
            ]}
          />
        </div>
        <FormInput id="ep-team" label="Performed By / Team" value={performedBy} onChange={(e) => setPerformedBy(e.target.value)} />
        <TextareaField id="ep-desc" label="Project Overview / Description" rows={3} required value={description} onChange={(e) => setDescription(e.target.value)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <TextareaField id="ep-req" label="Client Requirements" rows={2} value={clientRequirements} onChange={(e) => setClientRequirements(e.target.value)} />
          <TextareaField id="ep-app" label="Execution Approach" rows={2} value={executionApproach} onChange={(e) => setExecutionApproach(e.target.value)} />
        </div>
        <TextareaField id="ep-plan" label="Plans & Engineering Summary" rows={2} value={plansSummary} onChange={(e) => setPlansSummary(e.target.value)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <TextareaField id="ep-imgs" label="Image URLs (one per line)" rows={3} value={imagesText} onChange={(e) => setImagesText(e.target.value)} />
          <TextareaField id="ep-hl" label="Highlights (one per line)" rows={3} value={highlightsText} onChange={(e) => setHighlightsText(e.target.value)} />
        </div>
        <TextareaField
          id="ep-tl"
          label="Timeline Steps (Phase | Date | Title | Details — one per line)"
          rows={3}
          value={timelineText}
          onChange={(e) => setTimelineText(e.target.value)}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            {initial ? 'Save Project Changes' : 'Add Project'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
