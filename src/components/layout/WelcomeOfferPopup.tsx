'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { useCommerce } from '@/components/providers/CommerceProvider';

const SESSION_KEY = 'mcs_welcome_popup_dismissed';

const THEME_CLASSES = {
  ocean: 'from-[#0F4C81] via-[#0E5D7E] to-[#0D9488]',
  navy: 'from-[#142747] via-[#1C366B] to-[#274A9B]',
  nature: 'from-[#174D32] via-[#1F633F] to-[#2E7D32]',
  gold: 'from-[#142747] via-[#274A9B] to-[#D97706]',
} as const;

export function WelcomeOfferPopup() {
  const { popup } = useCommerce();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!popup.enabled) return;
    if (pathname?.startsWith('/admin')) return;
    if (popup.showOncePerSession) {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === '1') return;
      } catch {
        // Ignore storage errors
      }
    }
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, Math.max(0, (popup.delaySeconds ?? 2) * 1000));
    return () => window.clearTimeout(timer);
  }, [popup.enabled, popup.delaySeconds, popup.showOncePerSession, pathname]);

  const dismiss = () => {
    setOpen(false);
    if (popup.showOncePerSession) {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }
  };

  return (
    <AnimatePresence>
      {open && popup.enabled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B172A]/65 p-4 backdrop-blur-sm"
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-label={popup.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/30 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close popup"
              className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#142747]/70 text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#142747] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {popup.imageUrl && (
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={popup.imageUrl}
                  alt={popup.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142747]/80 via-[#142747]/20 to-transparent" />
                {popup.badge && (
                  <span className="absolute bottom-3.5 left-5 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    {popup.badge}
                  </span>
                )}
              </div>
            )}

            <div className={`bg-gradient-to-br ${THEME_CLASSES[popup.theme] ?? THEME_CLASSES.ocean} p-6 text-white`}>
              {!popup.imageUrl && popup.badge && (
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  {popup.badge}
                </span>
              )}
              <h2 className="font-display text-2xl font-extrabold leading-tight">
                {popup.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                {popup.message}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {popup.ctaHref && popup.ctaLabel && (
                  <Link
                    href={popup.ctaHref}
                    onClick={dismiss}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#142747] shadow-md transition hover:bg-[#F7F1E5]"
                  >
                    <span>{popup.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={dismiss}
                  className="rounded-xl border border-white/35 bg-white/10 px-4 py-3 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
