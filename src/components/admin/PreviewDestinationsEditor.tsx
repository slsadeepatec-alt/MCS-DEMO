'use client';

import { withBasePath } from '@/lib/base-path';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calculator,
  Camera,
  History,
  MapPin,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { DESTINATIONS } from '@/data/travels';
import {
  getDestinationBloggerUrl,
  getDestinationTimeline,
} from '@/data/destination-timelines';
import { getDestinationGallery } from '@/data/destination-galleries';
import { useCommerce } from '@/components/providers/CommerceProvider';
import {
  DestinationGalleryOverride,
  DestinationTimelineOverride,
  TravelPlaceRate,
} from '@/lib/commerce/types';
import { Button } from '@/components/ui/Button';
import { FormInput, TextareaField } from '@/components/ui/FormFields';
import { useToast } from '@/components/ui/ToastProvider';

export function PreviewDestinationsEditor() {
  const { showToast } = useToast();
  const { travelRates, destinationOverrides, updateConfig } = useCommerce();
  const [selectedId, setSelectedId] = useState(DESTINATIONS[0]?.id ?? 'sigiriya');
  const [tab, setTab] = useState<'calculator' | 'timeline' | 'gallery'>('calculator');

  const dest = DESTINATIONS.find((d) => d.id === selectedId) ?? DESTINATIONS[0];
  const currentRate =
    travelRates.find((r) => r.destinationId === selectedId) ?? {
      destinationId: selectedId,
      name: dest.name,
      bestSeason: 'Any time',
      accessibilityNotes: dest.seniorFriendlyNotes,
      baseAdultRateLkr: 14000,
      baseChildRateLkr: 7000,
      hotelPerNightStandardLkr: 14000,
      hotelPerNightComfortLkr: 24500,
      hotelPerNightLuxuryLkr: 48000,
      transportPerDayLkr: 16500,
      guidePerDayLkr: 9500,
      currency: 'LKR' as const,
      usdExchangeRate: 300,
    };

  const override = destinationOverrides[selectedId] ?? {};
  const activeTimeline: DestinationTimelineOverride[] =
    override.timeline && override.timeline.length > 0
      ? override.timeline
      : getDestinationTimeline(selectedId).map((t) => ({
          era: t.status,
          date: t.period,
          title: t.title,
          description: t.description,
        }));

  const activeGallery: DestinationGalleryOverride[] =
    override.gallery && override.gallery.length > 0
      ? override.gallery
      : getDestinationGallery(selectedId, dest.image, dest.name).map((g) => ({
          src: g.src,
          caption: g.caption,
          credit: g.credit,
        }));

  const activeBloggerUrl =
    override.bloggerUrl || getDestinationBloggerUrl(selectedId);

  function saveRate(patch: Partial<TravelPlaceRate>) {
    updateConfig((prev) => {
      const exists = prev.travelRates.some((r) => r.destinationId === selectedId);
      const nextRates = exists
        ? prev.travelRates.map((r) =>
            r.destinationId === selectedId ? { ...r, ...patch } : r
          )
        : [...prev.travelRates, { ...currentRate, ...patch }];
      return { ...prev, travelRates: nextRates };
    });
  }

  function saveOverride(patch: {
    bloggerUrl?: string;
    bestSeason?: string;
    accessibilityNotes?: string;
    timeline?: DestinationTimelineOverride[];
    gallery?: DestinationGalleryOverride[];
  }) {
    updateConfig((prev) => ({
      ...prev,
      destinationOverrides: {
        ...prev.destinationOverrides,
        [selectedId]: {
          ...(prev.destinationOverrides[selectedId] ?? {}),
          ...patch,
        },
      },
    }));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E6D5B8] bg-[#F7F1E5]/60 p-5">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            MCS Ceylon Travels • {DESTINATIONS.length} Destinations
          </p>
          <h2 className="mt-0.5 font-display text-xl font-bold text-[#0F4C81]">
            Edit Cost Calculator, History Timeline &amp; Photo Gallery
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select destination to edit"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-xl border border-[#E6D5B8] bg-white px-4 py-2 text-sm font-bold text-[#0F4C81] focus:border-[#0D9488] focus:outline-none"
          >
            {DESTINATIONS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.category})
              </option>
            ))}
          </select>
          <Link
            href={`/travels/destinations/${dest.slug}`}
            className="inline-flex items-center gap-1 rounded-xl bg-[#0F4C81] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0D9488] transition"
          >
            View Live Page
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'calculator' as const, label: 'Cost Calculator Rates', icon: Calculator },
          { id: 'timeline' as const, label: `History Timeline (${activeTimeline.length})`, icon: History },
          { id: 'gallery' as const, label: `Photo Gallery (${activeGallery.length})`, icon: Camera },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-[#0F4C81] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-[#0F4C81] hover:border-[#0D9488]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 1. Cost Calculator Rates */}
      {tab === 'calculator' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-[#0F4C81]">
              {dest.name} — Calculator Rates (Auto-Saved Live)
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Synced to Calculator
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FormInput
              id="tr-season"
              label="Best Season"
              value={currentRate.bestSeason}
              onChange={(e) => {
                saveRate({ bestSeason: e.target.value });
                saveOverride({ bestSeason: e.target.value });
              }}
            />
            <FormInput
              id="tr-adult"
              label="Base Adult Rate (LKR)"
              type="number"
              min={0}
              value={String(currentRate.baseAdultRateLkr)}
              onChange={(e) => saveRate({ baseAdultRateLkr: Math.max(0, Number(e.target.value) || 0) })}
            />
            <FormInput
              id="tr-child"
              label="Base Child Rate (LKR)"
              type="number"
              min={0}
              value={String(currentRate.baseChildRateLkr)}
              onChange={(e) => saveRate({ baseChildRateLkr: Math.max(0, Number(e.target.value) || 0) })}
            />
            <FormInput
              id="tr-h-std"
              label="Standard Hotel / Night (LKR)"
              type="number"
              min={0}
              value={String(currentRate.hotelPerNightStandardLkr)}
              onChange={(e) => saveRate({ hotelPerNightStandardLkr: Math.max(0, Number(e.target.value) || 0) })}
            />
            <FormInput
              id="tr-h-com"
              label="Comfort Hotel / Night (LKR)"
              type="number"
              min={0}
              value={String(currentRate.hotelPerNightComfortLkr)}
              onChange={(e) => saveRate({ hotelPerNightComfortLkr: Math.max(0, Number(e.target.value) || 0) })}
            />
            <FormInput
              id="tr-h-lux"
              label="Luxury Hotel / Night (LKR)"
              type="number"
              min={0}
              value={String(currentRate.hotelPerNightLuxuryLkr)}
              onChange={(e) => saveRate({ hotelPerNightLuxuryLkr: Math.max(0, Number(e.target.value) || 0) })}
            />
            <FormInput
              id="tr-trans"
              label="Transport / Day (LKR)"
              type="number"
              min={0}
              value={String(currentRate.transportPerDayLkr)}
              onChange={(e) => saveRate({ transportPerDayLkr: Math.max(0, Number(e.target.value) || 0) })}
            />
            <FormInput
              id="tr-guide"
              label="Guide / Day (LKR)"
              type="number"
              min={0}
              value={String(currentRate.guidePerDayLkr)}
              onChange={(e) => saveRate({ guidePerDayLkr: Math.max(0, Number(e.target.value) || 0) })}
            />
            <FormInput
              id="tr-usd"
              label="USD Exchange Rate (LKR)"
              type="number"
              min={1}
              value={String(currentRate.usdExchangeRate)}
              onChange={(e) => saveRate({ usdExchangeRate: Math.max(1, Number(e.target.value) || 300) })}
            />
          </div>

          <TextareaField
            id="tr-access"
            label="Accessibility / Senior-Friendly Notes"
            rows={2}
            value={currentRate.accessibilityNotes}
            onChange={(e) => {
              saveRate({ accessibilityNotes: e.target.value });
              saveOverride({ accessibilityNotes: e.target.value });
            }}
          />
        </div>
      )}

      {/* 2. History Timeline Editor */}
      {tab === 'timeline' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-[#0F4C81]">
              {dest.name} — Historical Timeline Milestones
            </h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                saveOverride({
                  timeline: [
                    ...activeTimeline,
                    {
                      era: 'New Milestone',
                      date: 'Period / Year',
                      title: 'Historical Event Title',
                      description: 'Describe this historical milestone...',
                    },
                  ],
                });
                showToast({ variant: 'success', title: 'Milestone Added', message: `Added milestone to ${dest.name}.` });
              }}
              iconRight={<Plus className="h-4 w-4" aria-hidden="true" />}
            >
              Add Milestone
            </Button>
          </div>

          <FormInput
            id="tl-blog"
            label="Read in Blogger URL (Heritage Lanka)"
            value={activeBloggerUrl}
            onChange={(e) => saveOverride({ bloggerUrl: e.target.value })}
          />

          <div className="space-y-4">
            {activeTimeline.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                    Milestone #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      saveOverride({
                        timeline: activeTimeline.filter((_, i) => i !== idx),
                      })
                    }
                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <FormInput
                    id={`tl-era-${idx}`}
                    label="Era / Status"
                    value={item.era}
                    onChange={(e) => {
                      const next = [...activeTimeline];
                      next[idx] = { ...item, era: e.target.value };
                      saveOverride({ timeline: next });
                    }}
                  />
                  <FormInput
                    id={`tl-date-${idx}`}
                    label="Period / Date"
                    value={item.date}
                    onChange={(e) => {
                      const next = [...activeTimeline];
                      next[idx] = { ...item, date: e.target.value };
                      saveOverride({ timeline: next });
                    }}
                  />
                  <FormInput
                    id={`tl-title-${idx}`}
                    label="Title"
                    value={item.title}
                    onChange={(e) => {
                      const next = [...activeTimeline];
                      next[idx] = { ...item, title: e.target.value };
                      saveOverride({ timeline: next });
                    }}
                  />
                </div>
                <TextareaField
                  id={`tl-desc-${idx}`}
                  label="Description"
                  rows={2}
                  value={item.description}
                  onChange={(e) => {
                    const next = [...activeTimeline];
                    next[idx] = { ...item, description: e.target.value };
                    saveOverride({ timeline: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Photo Gallery Editor */}
      {tab === 'gallery' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-[#0F4C81]">
              {dest.name} — Photo Gallery ({activeGallery.length} Photos)
            </h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                saveOverride({
                  gallery: [
                    ...activeGallery,
                    { src: dest.image, caption: `${dest.name} highlight`, credit: 'MCS Ceylon Travels' },
                  ],
                });
                showToast({ variant: 'success', title: 'Photo Slot Added', message: `Added photo slot to ${dest.name}.` });
              }}
              iconRight={<Plus className="h-4 w-4" aria-hidden="true" />}
            >
              Add Photo
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {activeGallery.map((photo, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5"
              >
                <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(photo.src)}
                    alt={photo.caption || dest.name}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      saveOverride({
                        gallery: activeGallery.filter((_, i) => i !== idx),
                      })
                    }
                    className="absolute right-2 top-2 rounded-lg bg-white/90 p-1.5 text-red-600 shadow hover:bg-red-50 cursor-pointer"
                    aria-label="Remove photo"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <FormInput
                  id={`gl-src-${idx}`}
                  label="Image URL"
                  value={photo.src}
                  onChange={(e) => {
                    const next = [...activeGallery];
                    next[idx] = { ...photo, src: e.target.value };
                    saveOverride({ gallery: next });
                  }}
                />
                <div className="grid gap-2 sm:grid-cols-2">
                  <FormInput
                    id={`gl-cap-${idx}`}
                    label="Caption"
                    value={photo.caption}
                    onChange={(e) => {
                      const next = [...activeGallery];
                      next[idx] = { ...photo, caption: e.target.value };
                      saveOverride({ gallery: next });
                    }}
                  />
                  <FormInput
                    id={`gl-cred-${idx}`}
                    label="Credit"
                    value={photo.credit ?? ''}
                    onChange={(e) => {
                      const next = [...activeGallery];
                      next[idx] = { ...photo, credit: e.target.value };
                      saveOverride({ gallery: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
