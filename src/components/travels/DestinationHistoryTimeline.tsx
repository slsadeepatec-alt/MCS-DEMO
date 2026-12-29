'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  History,
  UserCheck,
} from 'lucide-react';
import {
  TimelineEvent,
  getDestinationBloggerUrl,
  getDestinationTimeline,
} from '@/data/destination-timelines';
import { TRAVEL_JSON_META } from '@/lib/commerce/defaults';
import { useCommerce } from '@/components/providers/CommerceProvider';
import { withBasePath } from '@/lib/base-path';

interface DestinationHistoryTimelineProps {
  destinationId: string;
  destinationName: string;
  heroImage: string;
}

export function DestinationHistoryTimeline({
  destinationId,
  destinationName,
  heroImage,
}: DestinationHistoryTimelineProps) {
  const { destinationOverrides } = useCommerce();
  const override = destinationOverrides[destinationId];
  const baseEvents = getDestinationTimeline(destinationId);
  const events: TimelineEvent[] =
    override?.timeline && override.timeline.length > 0
      ? override.timeline.map((t) => ({
          period: t.date || t.era,
          status: t.era || 'Historical Milestone',
          title: t.title,
          description: t.description,
        }))
      : baseEvents;
  const bloggerUrl = override?.bloggerUrl || getDestinationBloggerUrl(destinationId);
  const baseMeta = TRAVEL_JSON_META[destinationId];
  const jsonMeta = baseMeta || override?.bestSeason || override?.accessibilityNotes
    ? {
        bestSeason: override?.bestSeason || baseMeta?.bestSeason || 'Any time',
        accessibilityNotes:
          override?.accessibilityNotes || baseMeta?.accessibilityNotes || 'Comfortable access',
      }
    : undefined;
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 30%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  if (events.length === 0) return null;

  return (
    <motion.section
      id="history-timeline"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full overflow-hidden rounded-3xl border border-white/50 bg-gradient-to-br from-[#0F4C81]/95 via-[#0E5D7E]/92 to-[#0D9488]/90 p-5 sm:p-8 lg:p-10 text-white shadow-xl"
    >
      {/* Subtle tinted background photography for glassy depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url(${withBasePath(heroImage)})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#F7F1E5]/15 blur-3xl"
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-white/20 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-teal-100 backdrop-blur-md">
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Heritage Chronology • {events.length} Key Eras</span>
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {destinationName} History Timeline
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-teal-50/90">
              Verified historical milestones curated from the MCS Ceylon Travels Research Database.
            </p>
          </div>

          <a
            href={bloggerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/95 px-5 py-3 text-sm font-bold text-[#0F4C81] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F7F1E5] hover:shadow-xl"
          >
            <BookOpen className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
            <span>Read in Blogger</span>
            <ExternalLink
              className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* JSON Best Season & Accessibility Ribbon */}
        {jsonMeta && (
          <div className="mt-5 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/12 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
              <Calendar className="h-4 w-4 text-teal-200" aria-hidden="true" />
              <span className="text-teal-100">Best Season:</span>
              <strong className="font-bold">{jsonMeta.bestSeason}</strong>
            </div>
            {jsonMeta.accessibilityNotes && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/12 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                <Clock className="h-4 w-4 text-amber-200" aria-hidden="true" />
                <span className="text-teal-100">Access Note:</span>
                <strong className="font-bold">{jsonMeta.accessibilityNotes}</strong>
              </div>
            )}
          </div>
        )}

        {/* Animated Glassy Timeline with Scroll Progress Line */}
        <div ref={timelineRef} className="relative mt-8 pl-6 sm:pl-9">
          {/* Base muted track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 sm:left-3.5 w-0.5 rounded-full bg-white/20"
          />
          {/* Live scroll-linked glowing progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-2.5 sm:left-3.5 w-0.5 rounded-full bg-gradient-to-b from-teal-200 via-white to-amber-300 shadow-[0_0_12px_rgba(94,234,212,0.8)]"
          />

          <div className="space-y-4">
            {events.map((event, idx) => (
              <motion.div
                key={`${event.period}-${idx}`}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min((idx % 3) * 0.06, 0.18),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.6, opacity: 0.5 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -left-[22px] sm:-left-[30px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#0D9488] shadow-md ring-4 ring-white/20"
                />

                <div className="group rounded-2xl border border-white/25 bg-white/12 p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/18 hover:shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-teal-200/40 bg-[#142747]/40 px-3 py-0.5 text-[11px] font-bold tracking-wider text-teal-100">
                      {event.period || 'Historical Era'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 border border-emerald-200/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {event.status || 'VERIFIED'}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-base sm:text-lg font-bold text-white group-hover:text-teal-100 transition-colors">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-100/90">
                    {event.description}
                  </p>
                  {event.keyFigure && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-teal-100/90">
                      <UserCheck className="h-3.5 w-3.5 text-amber-200" aria-hidden="true" />
                      <span>Key Figure: {event.keyFigure}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/25 bg-[#142747]/35 px-5 py-4 backdrop-blur-md">
          <p className="text-xs sm:text-sm text-teal-50/90">
            Want the full illustrated archive, inscriptions &amp; research notes for <strong>{destinationName}</strong>?
          </p>
          <a
            href={bloggerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-bold text-white transition hover:bg-teal-500"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full Article on Blogger</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.section>
  );
}
