'use client';

import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  FileText,
  LayoutGrid,
  Megaphone,
  Navigation,
  Phone,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  CmsCustomBlock,
  CmsFooterLink,
  CmsNavLink,
  CmsPageKey,
  CmsRetailItem,
  DEFAULT_SITE_CMS,
  SiteCmsConfig,
} from '@/lib/cms/site-cms';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import { AdminMediaField } from '@/components/admin/AdminMediaPicker';

type BuilderSection = 'pages' | 'header' | 'footer' | 'custom' | 'toggles' | 'contact';

const BUILDER_TABS: Array<{
  id: BuilderSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'pages', label: 'Pages, Titles & Body', icon: FileText },
  { id: 'header', label: 'Header & Nav', icon: Navigation },
  { id: 'footer', label: 'Footer & Links', icon: LayoutGrid },
  { id: 'custom', label: 'Custom Body Sections', icon: Sparkles },
  { id: 'toggles', label: 'Announcements & Visibility', icon: Megaphone },
  { id: 'contact', label: 'Contact & Socials', icon: Phone },
];

const PAGE_LABELS: Array<{ key: CmsPageKey; label: string; route: string }> = [
  { key: 'home', label: 'Home Page', route: '/' },
  { key: 'about', label: 'About Us', route: '/about' },
  { key: 'engineering', label: 'MCS Engineering', route: '/engineering' },
  { key: 'travels', label: 'Ceylon Travels', route: '/travels' },
  { key: 'vitanature', label: 'MCS VitaNature', route: '/vitanature' },
  { key: 'contact', label: 'Contact Us', route: '/contact' },
];

function cloneCms(source: SiteCmsConfig): SiteCmsConfig {
  return JSON.parse(JSON.stringify(source)) as SiteCmsConfig;
}

function moveArrayItem<T>(list: T[], index: number, delta: -1 | 1): T[] {
  const next = [...list];
  const target = index + delta;
  if (target < 0 || target >= next.length) return next;
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

function FieldInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-semibold text-[#142747]">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-[#19263A]"
      />
    </div>
  );
}

function FieldTextarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  rows?: number;
}) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-semibold text-[#142747]">{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-[#19263A]"
      />
    </div>
  );
}

export function AdminSiteCmsEditor({
  onFeedback,
}: {
  onFeedback: (message: string) => void;
}) {
  const { cms, setCms } = useSiteCms();
  const [draft, setDraft] = useState<SiteCmsConfig>(() => cloneCms(cms));
  const [section, setSection] = useState<BuilderSection>('pages');
  const [activePage, setActivePage] = useState<CmsPageKey>('home');

  function handleSave() {
    setCms(cloneCms(draft));
    onFeedback('Website customization saved to browser storage for this preview session.');
  }

  function handleReset() {
    const fresh = cloneCms(DEFAULT_SITE_CMS);
    setDraft(fresh);
    setCms(fresh);
    onFeedback('Reset website studio to factory defaults.');
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#274A9B]/20 bg-white p-4 shadow-xs">
        <div>
          <h3 className="font-display text-base font-bold text-[#142747]">
            Preview Website Studio (Local Storage Simulation)
          </h3>
          <p className="text-xs text-[#667085]">
            Edit page titles, hero photos, header/footer links, retail supplies, or custom sections live in this browser.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#667085] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#274A9B] px-4 py-2 text-xs font-bold text-white hover:bg-[#142747] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" /> Apply &amp; Save Locally
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {BUILDER_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                section === tab.id
                  ? 'bg-[#142747] text-white'
                  : 'border border-slate-200 bg-white text-[#19263A]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" /> {tab.label}
            </button>
          );
        })}
      </div>

      {section === 'header' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid gap-3 md:grid-cols-2">
            <FieldInput
              label="Top Utility Tagline"
              value={draft.header.topUtilityTagline}
              onChange={(v) =>
                setDraft((p) => ({ ...p, header: { ...p.header, topUtilityTagline: v } }))
              }
            />
            <FieldInput
              label="Header CTA Label"
              value={draft.header.ctaLabel}
              onChange={(v) =>
                setDraft((p) => ({ ...p, header: { ...p.header, ctaLabel: v } }))
              }
            />
          </div>
          <NavListEditor
            title="Desktop Header Nav Links"
            links={draft.header.navLinks}
            onChange={(next) =>
              setDraft((p) => ({ ...p, header: { ...p.header, navLinks: next } }))
            }
          />
        </div>
      )}

      {section === 'footer' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid gap-3 md:grid-cols-2">
            <FieldInput
              label="Footer Tagline"
              value={draft.footer.tagline}
              onChange={(v) =>
                setDraft((p) => ({ ...p, footer: { ...p.footer, tagline: v } }))
              }
            />
            <FieldInput
              label="Copyright Text"
              value={draft.footer.copyrightText}
              onChange={(v) =>
                setDraft((p) => ({ ...p, footer: { ...p.footer, copyrightText: v } }))
              }
            />
          </div>
          <FieldTextarea
            label="Footer Description"
            value={draft.footer.description}
            onChange={(v) =>
              setDraft((p) => ({ ...p, footer: { ...p.footer, description: v } }))
            }
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <FooterListEditor
              title="Quick Links"
              links={draft.footer.quickLinks}
              onChange={(next) =>
                setDraft((p) => ({ ...p, footer: { ...p.footer, quickLinks: next } }))
              }
            />
            <FooterListEditor
              title="Engineering Links"
              links={draft.footer.engineeringLinks}
              onChange={(next) =>
                setDraft((p) => ({
                  ...p,
                  footer: { ...p.footer, engineeringLinks: next },
                }))
              }
            />
          </div>
        </div>
      )}

      {section === 'pages' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap gap-2">
              {PAGE_LABELS.map((pg) => (
                <button
                  key={pg.key}
                  type="button"
                  onClick={() => setActivePage(pg.key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    activePage === pg.key
                      ? 'bg-[#274A9B] text-white'
                      : 'bg-slate-100 text-[#142747]'
                  }`}
                >
                  {pg.label}
                </button>
              ))}
            </div>
            <a
              href={PAGE_LABELS.find((p) => p.key === activePage)?.route ?? '/'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#274A9B]"
            >
              View Page <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {activePage === 'home' && (
            <div className="grid gap-4 md:grid-cols-2">
              <FieldInput
                label="Browser Tab Title"
                value={draft.pages.home.browserTitle}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    pages: { ...p.pages, home: { ...p.pages.home, browserTitle: v } },
                  }))
                }
              />
              <FieldInput
                label="Hero Headline"
                value={draft.pages.home.heroHeadline}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    pages: { ...p.pages, home: { ...p.pages.home, heroHeadline: v } },
                  }))
                }
              />
              <div className="md:col-span-2">
                <FieldTextarea
                  label="Hero Description"
                  value={draft.pages.home.heroDescription}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      pages: {
                        ...p.pages,
                        home: { ...p.pages.home, heroDescription: v },
                      },
                    }))
                  }
                />
              </div>
              <div className="md:col-span-2">
                <AdminMediaField
                  label="Home Hero Image"
                  value={draft.pages.home.heroImage}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      pages: { ...p.pages, home: { ...p.pages.home, heroImage: v } },
                    }))
                  }
                />
              </div>
            </div>
          )}

          {activePage === 'engineering' && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FieldInput
                  label="Browser Tab Title"
                  value={draft.pages.engineering.browserTitle}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      pages: {
                        ...p.pages,
                        engineering: { ...p.pages.engineering, browserTitle: v },
                      },
                    }))
                  }
                />
                <FieldInput
                  label="Hero Headline"
                  value={draft.pages.engineering.heroHeadline}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      pages: {
                        ...p.pages,
                        engineering: { ...p.pages.engineering, heroHeadline: v },
                      },
                    }))
                  }
                />
                <div className="md:col-span-2">
                  <AdminMediaField
                    label="Engineering Hero Image"
                    value={draft.pages.engineering.heroImage}
                    onChange={(v) =>
                      setDraft((p) => ({
                        ...p,
                        pages: {
                          ...p.pages,
                          engineering: { ...p.pages.engineering, heroImage: v },
                        },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <h4 className="text-xs font-bold text-[#142747]">
                  Retail Product Categories ({draft.pages.engineering.retailItems.length})
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    const item: CmsRetailItem = {
                      id: `retail-${Date.now()}`,
                      name: 'New Retail Supply Category',
                      description: 'Availability and pricing confirmed upon enquiry.',
                    };
                    setDraft((p) => ({
                      ...p,
                      pages: {
                        ...p.pages,
                        engineering: {
                          ...p.pages.engineering,
                          retailItems: [...p.pages.engineering.retailItems, item],
                        },
                      },
                    }));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#274A9B] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> Add Item
                </button>
              </div>
            </div>
          )}

          {(activePage === 'about' ||
            activePage === 'travels' ||
            activePage === 'vitanature' ||
            activePage === 'contact') && (
            <div className="grid gap-4 md:grid-cols-2">
              <FieldInput
                label="Browser Tab Title"
                value={draft.pages[activePage].browserTitle}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    pages: {
                      ...p.pages,
                      [activePage]: { ...p.pages[activePage], browserTitle: v },
                    },
                  }))
                }
              />
              {'heroHeadline' in draft.pages[activePage] ? (
                <FieldInput
                  label="Hero Headline"
                  value={(draft.pages[activePage] as { heroHeadline: string }).heroHeadline}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      pages: {
                        ...p.pages,
                        [activePage]: { ...p.pages[activePage], heroHeadline: v },
                      },
                    }))
                  }
                />
              ) : (
                <FieldInput
                  label="Hero Title"
                  value={(draft.pages[activePage] as { heroTitle: string }).heroTitle}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      pages: {
                        ...p.pages,
                        [activePage]: { ...p.pages[activePage], heroTitle: v },
                      },
                    }))
                  }
                />
              )}
              <div className="md:col-span-2">
                <FieldTextarea
                  label="Hero Description"
                  value={draft.pages[activePage].heroDescription}
                  onChange={(v) =>
                    setDraft((p) => ({
                      ...p,
                      pages: {
                        ...p.pages,
                        [activePage]: { ...p.pages[activePage], heroDescription: v },
                      },
                    }))
                  }
                />
              </div>
            </div>
          )}
        </div>
      )}

      {section === 'custom' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#142747]">
              Custom Body Sections ({draft.customBlocks.length})
            </h4>
            <button
              type="button"
              onClick={() => {
                const block: CmsCustomBlock = {
                  id: `blk-${Date.now()}`,
                  page: 'home',
                  eyebrow: 'NEW SECTION',
                  title: 'Custom Section Heading',
                  body: 'Custom body text rendered directly on the chosen page.',
                  ctaLabel: 'Contact Us',
                  ctaHref: '/contact',
                  theme: 'light',
                };
                setDraft((p) => ({ ...p, customBlocks: [...p.customBlocks, block] }));
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-[#274A9B] px-3 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add Section
            </button>
          </div>
          {draft.customBlocks.map((b, idx) => (
            <div key={b.id} className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <select
                  value={b.page}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      customBlocks: p.customBlocks.map((it, i) =>
                        i === idx ? { ...it, page: e.target.value as CmsPageKey } : it
                      ),
                    }))
                  }
                  className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold"
                >
                  {PAGE_LABELS.map((pg) => (
                    <option key={pg.key} value={pg.key}>
                      {pg.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      customBlocks: p.customBlocks.filter((_, i) => i !== idx),
                    }))
                  }
                  className="text-xs font-semibold text-rose-600 cursor-pointer"
                >
                  Delete Section
                </button>
              </div>
              <FieldInput
                label="Section Title"
                value={b.title}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    customBlocks: p.customBlocks.map((it, i) =>
                      i === idx ? { ...it, title: v } : it
                    ),
                  }))
                }
              />
              <FieldTextarea
                label="Body Copy"
                value={b.body}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    customBlocks: p.customBlocks.map((it, i) =>
                      i === idx ? { ...it, body: v } : it
                    ),
                  }))
                }
              />
            </div>
          ))}
        </div>
      )}

      {section === 'toggles' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <label className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs font-bold">
            <span>Enable Site-Wide Announcement Bar</span>
            <input
              type="checkbox"
              checked={draft.announcement.enabled}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  announcement: { ...p.announcement, enabled: e.target.checked },
                }))
              }
            />
          </label>
          <FieldInput
            label="Announcement Message"
            value={draft.announcement.message}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                announcement: { ...p.announcement, message: v },
              }))
            }
          />
          <label className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs font-bold">
            <span>Show Floating WhatsApp Button</span>
            <input
              type="checkbox"
              checked={draft.features.showFloatingWhatsApp}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  features: { ...p.features, showFloatingWhatsApp: e.target.checked },
                }))
              }
            />
          </label>
        </div>
      )}

      {section === 'contact' && (
        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-2">
          <FieldInput
            label="Engineering Primary Email"
            value={draft.contact.engineeringPrimaryEmail}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contact: { ...p.contact, engineeringPrimaryEmail: v },
              }))
            }
          />
          <FieldInput
            label="Travels Email"
            value={draft.contact.travelsEmail}
            onChange={(v) =>
              setDraft((p) => ({ ...p, contact: { ...p.contact, travelsEmail: v } }))
            }
          />
          <FieldInput
            label="WhatsApp Number"
            value={draft.contact.whatsappNumber}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contact: { ...p.contact, whatsappNumber: v },
              }))
            }
          />
          <FieldInput
            label="Office Address"
            value={draft.contact.engineeringAddress}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                contact: { ...p.contact, engineeringAddress: v },
              }))
            }
          />
        </div>
      )}
    </div>
  );
}

function NavListEditor({
  title,
  links,
  onChange,
}: {
  title: string;
  links: CmsNavLink[];
  onChange: (next: CmsNavLink[]) => void;
}) {
  return (
    <div className="space-y-2 border-t border-slate-100 pt-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-[#142747]">{title}</p>
        <button
          type="button"
          onClick={() =>
            onChange([
              ...links,
              { id: `nav-${Date.now()}`, label: 'New Link', href: '/', visible: true },
            ])
          }
          className="inline-flex items-center gap-1 rounded-lg bg-[#274A9B] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
        >
          <Plus className="h-3 w-3" /> Add Link
        </button>
      </div>
      {links.map((item, idx) => (
        <div key={item.id} className="grid items-center gap-2 sm:grid-cols-12">
          <input
            type="text"
            value={item.label}
            onChange={(e) =>
              onChange(
                links.map((l, i) => (i === idx ? { ...l, label: e.target.value } : l))
              )
            }
            className="h-9 rounded-lg border border-slate-200 px-2 text-xs sm:col-span-4"
          />
          <input
            type="text"
            value={item.href}
            onChange={(e) =>
              onChange(
                links.map((l, i) => (i === idx ? { ...l, href: e.target.value } : l))
              )
            }
            className="h-9 rounded-lg border border-slate-200 px-2 text-xs sm:col-span-4"
          />
          <label className="flex items-center gap-1 text-xs sm:col-span-2">
            <input
              type="checkbox"
              checked={item.visible !== false}
              onChange={(e) =>
                onChange(
                  links.map((l, i) =>
                    i === idx ? { ...l, visible: e.target.checked } : l
                  )
                )
              }
            />
            Visible
          </label>
          <div className="flex justify-end gap-1 sm:col-span-2">
            <button
              type="button"
              onClick={() => onChange(moveArrayItem(links, idx, -1))}
              className="rounded border p-1"
              aria-label="Up"
            >
              <ArrowUp className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => onChange(moveArrayItem(links, idx, 1))}
              className="rounded border p-1"
              aria-label="Down"
            >
              <ArrowDown className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => onChange(links.filter((_, i) => i !== idx))}
              className="rounded border border-rose-200 p-1 text-rose-600"
              aria-label="Delete"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function FooterListEditor({
  title,
  links,
  onChange,
}: {
  title: string;
  links: CmsFooterLink[];
  onChange: (next: CmsFooterLink[]) => void;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-slate-200 p-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-[#142747]">{title}</p>
        <button
          type="button"
          onClick={() =>
            onChange([...links, { id: `fl-${Date.now()}`, label: 'Link', href: '/' }])
          }
          className="inline-flex items-center gap-1 rounded bg-[#142747] px-2 py-0.5 text-[11px] font-semibold text-white cursor-pointer"
        >
          <Plus className="h-3 w-3" /> Add
        </button>
      </div>
      {links.map((item, idx) => (
        <div key={item.id} className="grid gap-1.5 sm:grid-cols-12">
          <input
            type="text"
            value={item.label}
            onChange={(e) =>
              onChange(
                links.map((l, i) => (i === idx ? { ...l, label: e.target.value } : l))
              )
            }
            className="h-8 rounded border border-slate-200 px-2 text-xs sm:col-span-5"
          />
          <input
            type="text"
            value={item.href}
            onChange={(e) =>
              onChange(
                links.map((l, i) => (i === idx ? { ...l, href: e.target.value } : l))
              )
            }
            className="h-8 rounded border border-slate-200 px-2 text-xs sm:col-span-6"
          />
          <button
            type="button"
            onClick={() => onChange(links.filter((_, i) => i !== idx))}
            className="rounded border border-rose-200 text-rose-600 flex items-center justify-center sm:col-span-1"
            aria-label="Delete"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      ))}
    </div>
  );
}
