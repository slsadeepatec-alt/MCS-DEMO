'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { withBasePath } from '@/lib/base-path';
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

  const dialog = useRef<HTMLDialogElement>(null);
  const [failedImage, setFailedImage] = useState<string>();
  const image = popup.imageUrl && popup.imageUrl !== failedImage
    ? withBasePath(popup.imageUrl) : '';
  const href = popup.ctaHref?.trim() || '';
  const canNavigate = /^(?:\/(?![\/\\])|#|https?:\/\/|mailto:|tel:)/i.test(href);
  const visible = open && popup.enabled && !pathname.startsWith('/admin');

  useEffect(() => {
    const node = dialog.current;
    if (!visible || !node) return;
    const previous = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = previous;
    };
  }, [visible]);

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
    <dialog
      ref={dialog}
      aria-label={popup.title}
      onCancel={dismiss}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 shadow-xl backdrop:bg-slate-950/65"
    >
      {visible && (
        <div className="relative break-words">
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close popup"
              className="absolute top-3.5 right-3.5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#142747]/70 text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#142747] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {image && (
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  onError={() => setFailedImage(popup.imageUrl)}
                  alt=""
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

            <div className={`bg-gradient-to-br ${THEME_CLASSES[popup.theme] ?? THEME_CLASSES.ocean} p-6 text-white sm:p-8`}>
              {!image && popup.badge && (
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  {popup.badge}
                </span>
              )}
              <h2 className="pr-9 font-display text-balance text-2xl font-extrabold leading-tight">
                {popup.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                {popup.message}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {canNavigate && popup.ctaLabel && (
                  <Link
                    href={href}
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
        </div>
      )}
    </dialog>
  );
}
