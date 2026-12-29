'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Megaphone } from 'lucide-react';
import {
  CmsPageKey,
  DEFAULT_SITE_CMS,
  SiteCmsConfig,
  mergeSiteCms,
} from '@/lib/cms/site-cms';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';

const PREVIEW_CMS_STORAGE_KEY = 'mcs_preview_site_cms_v1';

interface SiteCmsContextValue {
  cms: SiteCmsConfig;
  setCms: React.Dispatch<React.SetStateAction<SiteCmsConfig>>;
  refreshCms: () => Promise<void>;
}

const SiteCmsContext = createContext<SiteCmsContextValue>({
  cms: DEFAULT_SITE_CMS,
  setCms: () => {},
  refreshCms: async () => {},
});

export function useSiteCms() {
  return useContext(SiteCmsContext);
}

export function SiteCmsProvider({ children }: { children: React.ReactNode }) {
  const [cms, setCmsState] = useState<SiteCmsConfig>(DEFAULT_SITE_CMS);
  const pathname = usePathname();

  const refreshCms = useCallback(async () => {
    try {
      if (typeof window === 'undefined') return;
      const raw = window.localStorage.getItem(PREVIEW_CMS_STORAGE_KEY);
      if (raw) {
        setCmsState(mergeSiteCms(JSON.parse(raw)));
      }
    } catch {
      // Keep built-in defaults
    }
  }, []);

  const setCms: React.Dispatch<React.SetStateAction<SiteCmsConfig>> = useCallback(
    (updater) => {
      setCmsState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        try {
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(PREVIEW_CMS_STORAGE_KEY, JSON.stringify(next));
          }
        } catch {
          // Ignore storage quota errors in preview
        }
        return next;
      });
    },
    []
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      void refreshCms();
    });
    return () => cancelAnimationFrame(raf);
  }, [refreshCms]);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    const titleByRoute: Record<string, { current: string; def: string }> = {
      '/': {
        current: cms.pages.home.browserTitle,
        def: DEFAULT_SITE_CMS.pages.home.browserTitle,
      },
      '/about': {
        current: cms.pages.about.browserTitle,
        def: DEFAULT_SITE_CMS.pages.about.browserTitle,
      },
      '/engineering': {
        current: cms.pages.engineering.browserTitle,
        def: DEFAULT_SITE_CMS.pages.engineering.browserTitle,
      },
      '/travels': {
        current: cms.pages.travels.browserTitle,
        def: DEFAULT_SITE_CMS.pages.travels.browserTitle,
      },
      '/vitanature': {
        current: cms.pages.vitanature.browserTitle,
        def: DEFAULT_SITE_CMS.pages.vitanature.browserTitle,
      },
      '/contact': {
        current: cms.pages.contact.browserTitle,
        def: DEFAULT_SITE_CMS.pages.contact.browserTitle,
      },
    };
    const match = titleByRoute[pathname];
    if (match && match.current && match.current !== match.def) {
      document.title = match.current;
    }
  }, [pathname, cms.pages]);

  return (
    <SiteCmsContext.Provider value={{ cms, setCms, refreshCms }}>
      {children}
    </SiteCmsContext.Provider>
  );
}

export function AnnouncementBar() {
  const { cms } = useSiteCms();
  const pathname = usePathname();
  if (pathname.startsWith('/admin') || !cms.announcement.enabled) {
    return null;
  }

  const themeClass =
    cms.announcement.theme === 'orange'
      ? 'bg-[#F15A24] text-white'
      : cms.announcement.theme === 'teal'
        ? 'bg-[#0D9488] text-white'
        : cms.announcement.theme === 'vitanature'
          ? 'bg-[#2E7D32] text-white'
          : 'bg-[#142747] text-white';

  return (
    <div className={`border-b border-white/15 px-3 py-2 text-xs sm:text-sm ${themeClass}`}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2.5 text-center">
        {cms.announcement.badge && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
            <Megaphone className="h-3 w-3" aria-hidden="true" />
            {cms.announcement.badge}
          </span>
        )}
        <span className="font-medium">{cms.announcement.message}</span>
        {cms.announcement.linkLabel && cms.announcement.linkHref && (
          <Link
            href={cms.announcement.linkHref}
            className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:opacity-90"
          >
            <span>{cms.announcement.linkLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function CustomCmsBlocks({ page }: { page: CmsPageKey }) {
  const { cms } = useSiteCms();
  const blocks = cms.customBlocks.filter((b) => b.page === page);
  if (blocks.length === 0) return null;

  return (
    <>
      {blocks.map((block) => {
        const isDark =
          block.theme === 'navy' ||
          block.theme === 'teal' ||
          block.theme === 'green';
        const sectionClass =
          block.theme === 'navy'
            ? 'bg-[#142747] text-white'
            : block.theme === 'teal'
              ? 'bg-[#0F4C81] text-white'
              : block.theme === 'green'
                ? 'bg-[#174D32] text-white'
                : 'bg-[#F5F7FB] text-[#142747] border-y border-slate-200';

        return (
          <section key={block.id} className={`py-14 sm:py-20 ${sectionClass}`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div
                className={`grid items-center gap-8 ${
                  block.image ? 'lg:grid-cols-12' : 'max-w-4xl'
                }`}
              >
                <MotionReveal
                  effect={block.image ? 'slide-left' : 'rise'}
                  className={block.image ? 'lg:col-span-7 space-y-4' : 'space-y-4'}
                >
                  {block.eyebrow && (
                    <p
                      className={`text-xs font-bold uppercase tracking-[0.2em] ${
                        isDark ? 'text-[#FF9D78]' : 'text-[#274A9B]'
                      }`}
                    >
                      {block.eyebrow}
                    </p>
                  )}
                  <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
                    {block.title}
                  </h2>
                  <p
                    className={`whitespace-pre-line text-base leading-relaxed sm:text-lg ${
                      isDark ? 'text-slate-200' : 'text-[#667085]'
                    }`}
                  >
                    {block.body}
                  </p>
                  {block.ctaLabel && block.ctaHref && (
                    <div className="pt-2">
                      <Button
                        href={block.ctaHref}
                        variant={isDark ? 'accent' : 'primary'}
                        size="md"
                        iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      >
                        {block.ctaLabel}
                      </Button>
                    </div>
                  )}
                </MotionReveal>

                {block.image && (
                  <MotionReveal effect="slide-right" delay={0.08} className="lg:col-span-5">
                    <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-white/15 bg-white/10 shadow-xl">
                      <ImageWithFallback
                        src={block.image}
                        alt={block.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </MotionReveal>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
