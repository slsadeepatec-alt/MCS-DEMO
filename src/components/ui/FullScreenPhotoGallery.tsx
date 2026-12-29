'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import type { GalleryPhoto } from '@/data/destination-galleries';
import { withBasePath } from '@/lib/base-path';

interface FullScreenPhotoGalleryProps {
  title?: string;
  subtitle?: string;
  photos: GalleryPhoto[];
  theme?: 'travels' | 'engineering';
}

export function FullScreenPhotoGallery({
  title = 'Verified Photo Gallery',
  subtitle = 'Tap any photo to open full screen. Swipe left or right on mobile to browse.',
  photos,
  theme = 'travels',
}: FullScreenPhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const count = photos.length;

  const goPrev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + count) % count));
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % count));
  }, [count]);

  const close = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, close, goPrev, goNext]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const onTouchEnd = () => {
    if (touchStartX.current === null) return;
    if (touchDeltaX.current > 50) {
      goPrev();
    } else if (touchDeltaX.current < -50) {
      goNext();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  if (count === 0) return null;

  const isEng = theme === 'engineering';
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.08 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`relative mx-auto w-full overflow-hidden rounded-3xl border p-5 sm:p-8 shadow-lg backdrop-blur-xl ${
          isEng
            ? 'border-slate-200 bg-gradient-to-br from-white via-[#F5F7FB] to-slate-100/90'
            : 'border-[#E6D5B8] bg-gradient-to-br from-white via-[#F7F1E5]/70 to-teal-50/70'
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                isEng
                  ? 'bg-[#274A9B]/10 text-[#274A9B]'
                  : 'bg-[#0D9488]/15 text-[#0F4C81]'
              }`}
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{count} {count === 1 ? 'Photo' : 'Photos'}</span>
            </span>
            <h2
              className={`mt-2 font-display text-2xl sm:text-3xl font-extrabold ${
                isEng ? 'text-[#142747]' : 'text-[#0F4C81]'
              }`}
            >
              {title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#667085]">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 cursor-pointer ${
              isEng ? 'bg-[#274A9B] hover:bg-[#142747]' : 'bg-[#0F4C81] hover:bg-[#0D9488]'
            }`}
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            <span>View Fullscreen</span>
          </button>
        </div>

        {/* Mobile horizontal swipe strip + desktop responsive grid */}
        <div className="mt-6 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:pb-0">
          {photos.map((photo, idx) => (
            <motion.button
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min((idx % 3) * 0.05, 0.15) }}
              className="group relative w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/70 bg-white/90 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto sm:max-w-none cursor-pointer"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(photo.src)}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white backdrop-blur-md transition group-hover:scale-110">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="absolute bottom-2.5 left-3 rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur">
                  {idx + 1} / {count}
                </span>
              </div>
              <div className="p-3.5">
                <p className="truncate text-xs sm:text-sm font-bold text-[#142747]">
                  {photo.caption}
                </p>
                {(photo.credit || photo.license) && (
                  <p className="mt-0.5 truncate text-[11px] text-[#667085]">
                    {photo.credit ? `Photo: ${photo.credit}` : ''}
                    {photo.credit && photo.license ? ' • ' : ''}
                    {photo.license ?? ''}
                  </p>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Fullscreen Swipeable Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#08111F]/95 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={close}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 text-white border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="truncate text-sm sm:text-base font-bold">{activePhoto.caption}</p>
                <p className="text-[11px] text-slate-300">
                  Photo {activeIndex + 1} of {count}
                  {activePhoto.credit ? ` • ${activePhoto.credit}` : ''}
                  {activePhoto.license ? ` (${activePhoto.license})` : ''}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {activePhoto.sourceUrl && (
                  <a
                    href={activePhoto.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    <span>Source</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close fullscreen gallery"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/25 cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Main Image Stage with Touch Swipe */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-4 sm:px-14 select-none"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              {count > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition hover:scale-105 hover:bg-black/70 cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.src}
                  src={withBasePath(activePhoto.src)}
                  alt={activePhoto.alt}
                  initial={{ opacity: 0, scale: 0.96, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.96, x: -20 }}
                  transition={{ duration: 0.25 }}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] max-w-full rounded-2xl object-contain shadow-2xl"
                />
              </AnimatePresence>

              {count > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition hover:scale-105 hover:bg-black/70 cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Thumbnail Strip */}
            {count > 1 && (
              <div
                className="flex items-center justify-center gap-2 overflow-x-auto px-4 pb-4 pt-1"
                onClick={(e) => e.stopPropagation()}
              >
                {photos.map((p, idx) => (
                  <button
                    key={`${p.src}-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                      idx === activeIndex
                        ? 'border-teal-400 scale-105 opacity-100'
                        : 'border-white/20 opacity-55 hover:opacity-90'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(p.src)}
                      alt={p.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
