'use client';

import { useState } from 'react';
import {
  Check,
  ExternalLink,
  GraduationCap,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Wind,
} from 'lucide-react';
import Link from 'next/link';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import { DEFAULT_SITE_CMS, type SiteCmsConfig } from '@/lib/cms/site-cms';

interface AdminAcademyDgPanelProps {
  previewMode?: boolean;
}

export function AdminAcademyDgPanel({ previewMode = true }: AdminAcademyDgPanelProps) {
  void previewMode;
  const { cms, setCms } = useSiteCms();
  const [subTab, setSubTab] = useState<'artha' | 'dg'>('artha');
  const [arthaDraft, setArthaDraft] = useState<SiteCmsConfig['arthaAcademy']>(() =>
    structuredClone(cms.arthaAcademy ?? DEFAULT_SITE_CMS.arthaAcademy)
  );
  const [dgDraft, setDgDraft] = useState<SiteCmsConfig['dgEngineering']>(() =>
    structuredClone(cms.dgEngineering ?? DEFAULT_SITE_CMS.dgEngineering)
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    const nextCms: SiteCmsConfig = {
      ...cms,
      arthaAcademy: arthaDraft,
      dgEngineering: dgDraft,
    };

    setCms(nextCms);
    setSaving(false);
    setFeedback({
      ok: true,
      text: 'Saved live in Preview! Visit /artha-academy or /dg-engineering to verify.',
    });
  };

  const handleResetCurrent = () => {
    if (subTab === 'artha') {
      setArthaDraft(structuredClone(DEFAULT_SITE_CMS.arthaAcademy));
    } else {
      setDgDraft(structuredClone(DEFAULT_SITE_CMS.dgEngineering));
    }
    setFeedback(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC2626] to-[#0284C7] text-white shadow-sm">
            {subTab === 'artha' ? (
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Wind className="h-5 w-5" aria-hidden="true" />
            )}
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-[#142747]">
              Artha Academy &amp; D&amp;G Engineering
            </h2>
            <p className="text-xs text-[#667085]">
              Edit classes, technical courses, HVAC core services, mission, vision &amp; contact details live.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={subTab === 'artha' ? '/artha-academy' : '/dg-engineering'}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#142747] hover:bg-slate-100"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview Page</span>
          </Link>
          <button
            type="button"
            onClick={handleResetCurrent}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#667085] hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Tab</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#274A9B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1E3A7E] disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('artha')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
            subTab === 'artha'
              ? 'bg-[#DC2626] text-white shadow-sm'
              : 'border border-slate-200 bg-white text-[#142747] hover:bg-slate-50'
          }`}
        >
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          <span>Artha Academy</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('dg')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
            subTab === 'dg'
              ? 'bg-[#0284C7] text-white shadow-sm'
              : 'border border-slate-200 bg-white text-[#142747] hover:bg-slate-50'
          }`}
        >
          <Wind className="h-4 w-4" aria-hidden="true" />
          <span>D&amp;G Engineering (HVAC)</span>
        </button>
      </div>

      {/* ARTHA ACADEMY EDITOR */}
      {subTab === 'artha' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#142747]">
              Identity &amp; Contact Information
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>Brand Name</span>
                <input
                  value={arthaDraft.brandName}
                  onChange={(e) =>
                    setArthaDraft((p) => ({ ...p, brandName: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>Under Label</span>
                <input
                  value={arthaDraft.underLabel}
                  onChange={(e) =>
                    setArthaDraft((p) => ({ ...p, underLabel: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747] sm:col-span-2">
                <span>Tagline</span>
                <input
                  value={arthaDraft.tagline}
                  onChange={(e) =>
                    setArthaDraft((p) => ({ ...p, tagline: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>Phone Display</span>
                <input
                  value={arthaDraft.phoneDisplay}
                  onChange={(e) => {
                    const display = e.target.value;
                    const digits = display.replace(/\D/g, '');
                    const intl = digits.startsWith('0')
                      ? `+94${digits.slice(1)}`
                      : digits.startsWith('94')
                        ? `+${digits}`
                        : arthaDraft.whatsappNumber;
                    setArthaDraft((p) => ({
                      ...p,
                      phoneDisplay: display,
                      phoneHref: digits ? `tel:${intl}` : p.phoneHref,
                      whatsappNumber: intl,
                    }));
                  }}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>Address</span>
                <input
                  value={arthaDraft.address}
                  onChange={(e) =>
                    setArthaDraft((p) => ({ ...p, address: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#142747]">
              Mission, Vision &amp; About
            </h3>
            <label className="block space-y-1 text-xs font-semibold text-[#142747]">
              <span>About Paragraphs (one per line)</span>
              <textarea
                rows={4}
                value={arthaDraft.aboutParagraphs.join('\n')}
                onChange={(e) =>
                  setArthaDraft((p) => ({
                    ...p,
                    aboutParagraphs: e.target.value.split('\n').filter((l) => l.trim()),
                  }))
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1 text-xs font-semibold text-[#142747]">
                <span>Mission</span>
                <textarea
                  rows={3}
                  value={arthaDraft.mission}
                  onChange={(e) =>
                    setArthaDraft((p) => ({ ...p, mission: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-[#142747]">
                <span>Vision</span>
                <textarea
                  rows={3}
                  value={arthaDraft.vision}
                  onChange={(e) =>
                    setArthaDraft((p) => ({ ...p, vision: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#142747]">
                Mathematics Classes &amp; Teaching Approach
              </h3>
              <button
                type="button"
                onClick={() =>
                  setArthaDraft((p) => ({
                    ...p,
                    mathGrades: [
                      ...p.mathGrades,
                      {
                        id: `grade-${Date.now()}`,
                        label: 'New Grade Mathematics',
                        shortLabel: 'New',
                        level: 'Secondary',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-[#DC2626] hover:bg-red-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Grade</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {arthaDraft.mathGrades.map((g, idx) => (
                <div
                  key={g.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      value={g.shortLabel}
                      onChange={(e) =>
                        setArthaDraft((p) => {
                          const next = [...p.mathGrades];
                          next[idx] = { ...next[idx], shortLabel: e.target.value };
                          return { ...p, mathGrades: next };
                        })
                      }
                      className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setArthaDraft((p) => ({
                          ...p,
                          mathGrades: p.mathGrades.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Remove grade"
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <input
                    value={g.label}
                    onChange={(e) =>
                      setArthaDraft((p) => {
                        const next = [...p.mathGrades];
                        next[idx] = { ...next[idx], label: e.target.value };
                        return { ...p, mathGrades: next };
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                  />
                </div>
              ))}
            </div>

            <label className="block space-y-1 text-xs font-semibold text-[#142747]">
              <span>Teaching Approach (one bullet per line)</span>
              <textarea
                rows={4}
                value={arthaDraft.mathTeachingApproach.join('\n')}
                onChange={(e) =>
                  setArthaDraft((p) => ({
                    ...p,
                    mathTeachingApproach: e.target.value
                      .split('\n')
                      .filter((l) => l.trim()),
                  }))
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#142747]">
              Technical Certificate Courses
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {arthaDraft.technicalCourses.map((course, idx) => (
                <div
                  key={course.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                >
                  <input
                    value={course.title}
                    onChange={(e) =>
                      setArthaDraft((p) => {
                        const next = [...p.technicalCourses];
                        next[idx] = { ...next[idx], title: e.target.value };
                        return { ...p, technicalCourses: next };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-[#142747]"
                  />
                  <textarea
                    rows={2}
                    value={course.description}
                    onChange={(e) =>
                      setArthaDraft((p) => {
                        const next = [...p.technicalCourses];
                        next[idx] = { ...next[idx], description: e.target.value };
                        return { ...p, technicalCourses: next };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                  <label className="block space-y-1 text-[11px] font-semibold text-[#667085]">
                    <span>Training areas (one per line)</span>
                    <textarea
                      rows={5}
                      value={course.trainingAreas.join('\n')}
                      onChange={(e) =>
                        setArthaDraft((p) => {
                          const next = [...p.technicalCourses];
                          next[idx] = {
                            ...next[idx],
                            trainingAreas: e.target.value
                              .split('\n')
                              .filter((l) => l.trim()),
                          };
                          return { ...p, technicalCourses: next };
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-normal text-[#142747]"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* D&G ENGINEERING EDITOR */}
      {subTab === 'dg' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#142747]">
              Identity &amp; Contact Information
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>Brand Name</span>
                <input
                  value={dgDraft.brandName}
                  onChange={(e) =>
                    setDgDraft((p) => ({ ...p, brandName: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>Specialty Line</span>
                <input
                  value={dgDraft.specialtyLine}
                  onChange={(e) =>
                    setDgDraft((p) => ({ ...p, specialtyLine: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747] sm:col-span-2">
                <span>Tagline</span>
                <input
                  value={dgDraft.tagline}
                  onChange={(e) =>
                    setDgDraft((p) => ({ ...p, tagline: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>WhatsApp Display</span>
                <input
                  value={dgDraft.whatsappDisplay}
                  onChange={(e) => {
                    const display = e.target.value;
                    const digits = display.replace(/\D/g, '');
                    const intl = digits.startsWith('0')
                      ? `+94${digits.slice(1)}`
                      : digits.startsWith('94')
                        ? `+${digits}`
                        : dgDraft.whatsappNumber;
                    setDgDraft((p) => ({
                      ...p,
                      whatsappDisplay: display,
                      whatsappNumber: intl,
                    }));
                  }}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747]">
                <span>Email</span>
                <input
                  type="email"
                  value={dgDraft.email}
                  onChange={(e) =>
                    setDgDraft((p) => ({ ...p, email: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-[#142747] sm:col-span-2">
                <span>Address</span>
                <input
                  value={dgDraft.address}
                  onChange={(e) =>
                    setDgDraft((p) => ({ ...p, address: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#142747]">
              Overview, Mission, Vision &amp; Lists
            </h3>
            <label className="block space-y-1 text-xs font-semibold text-[#142747]">
              <span>Company Overview Paragraphs (one per line)</span>
              <textarea
                rows={4}
                value={dgDraft.overviewParagraphs.join('\n')}
                onChange={(e) =>
                  setDgDraft((p) => ({
                    ...p,
                    overviewParagraphs: e.target.value
                      .split('\n')
                      .filter((l) => l.trim()),
                  }))
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1 text-xs font-semibold text-[#142747]">
                <span>Mission</span>
                <textarea
                  rows={3}
                  value={dgDraft.mission}
                  onChange={(e) =>
                    setDgDraft((p) => ({ ...p, mission: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-[#142747]">
                <span>Vision</span>
                <textarea
                  rows={3}
                  value={dgDraft.vision}
                  onChange={(e) =>
                    setDgDraft((p) => ({ ...p, vision: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-[#142747]">
                <span>Target Projects (one per line)</span>
                <textarea
                  rows={5}
                  value={dgDraft.targetProjects.join('\n')}
                  onChange={(e) =>
                    setDgDraft((p) => ({
                      ...p,
                      targetProjects: e.target.value.split('\n').filter((l) => l.trim()),
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-[#142747]">
                <span>Why Choose Us (one per line)</span>
                <textarea
                  rows={5}
                  value={dgDraft.whyChoose.join('\n')}
                  onChange={(e) =>
                    setDgDraft((p) => ({
                      ...p,
                      whyChoose: e.target.value.split('\n').filter((l) => l.trim()),
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#142747]">
              Core HVAC Services
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {dgDraft.coreServices.map((svc, idx) => (
                <div
                  key={svc.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                >
                  <input
                    value={svc.title}
                    onChange={(e) =>
                      setDgDraft((p) => {
                        const next = [...p.coreServices];
                        next[idx] = { ...next[idx], title: e.target.value };
                        return { ...p, coreServices: next };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-[#142747]"
                  />
                  <textarea
                    rows={2}
                    value={svc.description}
                    onChange={(e) =>
                      setDgDraft((p) => {
                        const next = [...p.coreServices];
                        next[idx] = { ...next[idx], description: e.target.value };
                        return { ...p, coreServices: next };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                  <label className="block space-y-1 text-[11px] font-semibold text-[#667085]">
                    <span>Service bullets (one per line)</span>
                    <textarea
                      rows={5}
                      value={svc.items.join('\n')}
                      onChange={(e) =>
                        setDgDraft((p) => {
                          const next = [...p.coreServices];
                          next[idx] = {
                            ...next[idx],
                            items: e.target.value.split('\n').filter((l) => l.trim()),
                          };
                          return { ...p, coreServices: next };
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-normal text-[#142747]"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
