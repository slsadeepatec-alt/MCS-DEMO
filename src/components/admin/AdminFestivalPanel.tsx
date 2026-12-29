'use client';

import { useState } from 'react';
import { Check, Eye, RotateCcw, Save, Sparkles } from 'lucide-react';
import {
  FESTIVAL_PRESETS,
  FestivalParticleLayer,
  getFestivalPreset,
} from '@/components/layout/FestivalEffects';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import type { FestivalIntensity, FestivalThemeKey } from '@/lib/cms/site-cms';

interface AdminFestivalPanelProps {
  previewMode?: boolean;
}

export function AdminFestivalPanel({ previewMode = true }: AdminFestivalPanelProps) {
  void previewMode;
  const { cms, setCms } = useSiteCms();
  const [draft, setDraft] = useState(() => ({
    enabled: cms.festival?.enabled ?? false,
    theme: (cms.festival?.theme ?? 'none') as FestivalThemeKey,
    intensity: (cms.festival?.intensity ?? 'medium') as FestivalIntensity,
    showBanner: cms.festival?.showBanner ?? false,
    greetingText: cms.festival?.greetingText ?? '',
    showCornerBadge: cms.festival?.showCornerBadge ?? false,
  }));
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const selectedPreset = getFestivalPreset(draft.theme);

  const applyUpdate = (patch: Partial<typeof draft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setFeedback(null);
  };

  const handleSelectPreset = (key: FestivalThemeKey) => {
    const preset = getFestivalPreset(key);
    if (key === 'none') {
      applyUpdate({ theme: 'none', enabled: false, showBanner: false, showCornerBadge: false });
    } else {
      applyUpdate({
        theme: key,
        enabled: true,
        greetingText: preset.defaultGreeting,
        showCornerBadge: true,
      });
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    const nextCms = {
      ...cms,
      festival: draft,
    };

    setCms(nextCms);
    setSaving(false);
    setFeedback({
      ok: true,
      text:
        draft.enabled && draft.theme !== 'none'
          ? `${selectedPreset.emoji} ${selectedPreset.label} effect is now LIVE across the site!`
          : 'Festival effects turned off. Website is back to normal.',
    });
  };

  const handleReset = () => {
    setDraft({
      enabled: false,
      theme: 'none',
      intensity: 'medium',
      showBanner: false,
      greetingText: '',
      showCornerBadge: false,
    });
    setFeedback(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#274A9B] to-[#F15A24] text-white shadow-sm">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-[#142747]">
              Festival &amp; Seasonal UI Effects
            </h2>
            <p className="text-xs text-[#667085]">
              Turn on subtle falling snow, golden petals, lantern orbs, or sparkles for holidays and special seasons.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#19263A] hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#274A9B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#142747] disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{saving ? 'Saving...' : 'Save & Apply'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold ${
            feedback.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Live Preview Stage */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#142747]">
            <Eye className="h-3.5 w-3.5 text-[#274A9B]" aria-hidden="true" />
            Live Preview
          </span>
          <span className="text-[11px] font-semibold text-[#667085]">
            {draft.enabled && draft.theme !== 'none'
              ? `${selectedPreset.emoji} ${selectedPreset.label} · ${draft.intensity}`
              : 'Normal Mode (No Effect)'}
          </span>
        </div>
        <div
          className={`relative flex h-44 flex-col items-center justify-center overflow-hidden bg-gradient-to-br p-6 text-center text-white ${
            draft.enabled ? selectedPreset.accentGradient : 'from-[#142747] to-[#274A9B]'
          }`}
        >
          {draft.enabled && draft.theme !== 'none' && (
            <FestivalParticleLayer
              theme={draft.theme}
              intensity={draft.intensity}
              contained
            />
          )}
          <div className="relative z-20 space-y-1.5">
            <p className="text-2xl">{draft.enabled ? selectedPreset.emoji : '🏢'}</p>
            <p className="font-display text-lg font-extrabold tracking-tight">
              MCS Group — Sri Lanka
            </p>
            <p className="mx-auto max-w-md text-xs text-white/90">
              {draft.enabled && draft.theme !== 'none'
                ? draft.greetingText || selectedPreset.defaultGreeting
                : 'Select any festival below to preview its live seasonal animation.'}
            </p>
          </div>
          {draft.enabled && draft.showCornerBadge && selectedPreset.badgeLabel && (
            <span
              className={`absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold shadow-md ${selectedPreset.badgeBg}`}
            >
              <span>{selectedPreset.emoji}</span>
              <span>{selectedPreset.badgeLabel}</span>
            </span>
          )}
        </div>
      </div>

      {/* Preset Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-[#142747]">
            Choose Festival / Season
          </h3>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#142747] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.enabled}
              onChange={(e) =>
                applyUpdate({
                  enabled: e.target.checked,
                  theme: e.target.checked && draft.theme === 'none' ? 'christmas' : draft.theme,
                })
              }
              className="h-4 w-4 rounded border-slate-300 text-[#274A9B] focus:ring-[#274A9B]"
            />
            <span>Festival Mode Enabled</span>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FESTIVAL_PRESETS.map((preset) => {
            const active = draft.theme === preset.key && (preset.key === 'none' ? !draft.enabled : draft.enabled);
            return (
              <button
                key={preset.key}
                type="button"
                onClick={() => handleSelectPreset(preset.key)}
                className={`group flex flex-col items-start rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                  active
                    ? 'border-[#274A9B] bg-[#F5F7FB] ring-2 ring-[#274A9B]/20'
                    : 'border-slate-200 bg-white hover:border-[#274A9B]/50 hover:bg-slate-50'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-xl" aria-hidden="true">
                    {preset.emoji}
                  </span>
                  {active && (
                    <span className="rounded-full bg-[#274A9B] px-2 py-0.5 text-[10px] font-bold text-white">
                      Active
                    </span>
                  )}
                </div>
                <p className="mt-2 font-display text-xs font-bold text-[#142747]">
                  {preset.label}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#667085]">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fine-tuning Controls */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <h3 className="font-display text-sm font-bold text-[#142747]">
            Particle Intensity
          </h3>
          <p className="text-xs text-[#667085]">
            Choose how dense the falling snow, petals, or sparkles appear on screen.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(['subtle', 'medium', 'festive'] as FestivalIntensity[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => applyUpdate({ intensity: level })}
                className={`rounded-xl border py-2.5 text-xs font-bold capitalize transition cursor-pointer ${
                  draft.intensity === level
                    ? 'border-[#274A9B] bg-[#274A9B] text-white'
                    : 'border-slate-200 bg-slate-50 text-[#19263A] hover:bg-slate-100'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#142747] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.showCornerBadge}
                onChange={(e) => applyUpdate({ showCornerBadge: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-[#274A9B]"
              />
              <span>Show small festive pill badge (bottom-left)</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-[#142747] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.showBanner}
                onChange={(e) => applyUpdate({ showBanner: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-[#274A9B]"
              />
              <span>Show slim festive greeting bar at top (desktop)</span>
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <h3 className="font-display text-sm font-bold text-[#142747]">
            Festival Greeting Message
          </h3>
          <p className="text-xs text-[#667085]">
            Displayed in the optional top greeting bar when Festival Mode is turned on.
          </p>
          <textarea
            rows={4}
            maxLength={220}
            value={draft.greetingText}
            onChange={(e) => applyUpdate({ greetingText: e.target.value })}
            placeholder={selectedPreset.defaultGreeting || 'Write a short seasonal greeting...'}
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-[#19263A] focus:border-[#274A9B] focus:outline-none"
          />
          <p className="text-[11px] text-[#667085]">
            Note: Animations are GPU-accelerated, non-blocking (never block taps/clicks), and automatically pause for visitors who prefer reduced motion.
          </p>
        </div>
      </div>
    </div>
  );
}
