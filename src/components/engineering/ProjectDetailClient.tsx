'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  FileText,
  HardHat,
  Layers,
  MapPin,
  Paperclip,
  Video,
  Wallet,
  Wrench,
} from 'lucide-react';
import { useCommerce } from '@/components/providers/CommerceProvider';
import { FullScreenPhotoGallery } from '@/components/ui/FullScreenPhotoGallery';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import {
  SITE_CONFIG,
  getSecondaryWhatsAppUrl,
  getWhatsAppUrl,
} from '@/data/site-config';

export function ProjectDetailClient({ projectId }: { projectId: string }) {
  const { portfolioProjects } = useCommerce();
  const project = portfolioProjects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#142747]">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-[#667085]">
          This project may have been removed or renamed in the Admin Dashboard.
        </p>
        <div className="mt-6">
          <Button href="/engineering/projects" variant="primary" size="md">
            Back to Projects Portfolio
          </Button>
        </div>
      </section>
    );
  }

  const galleryPhotos = (project.images || []).map((src, idx) => ({
    src,
    alt: `${project.title} — Photo ${idx + 1}`,
    caption: `${project.title} (${idx + 1}/${project.images.length})`,
  }));

  const enquireSubject = `Similar Project Request: ${project.title} (${project.category})`;
  const enquireHref = `/contact?division=engineering&subject=${encodeURIComponent(
    enquireSubject
  )}#enquiry-form`;

  const waText = `Hello MCS Engineering, I saw your project "${project.title}" (${project.category}, ${project.location}) and would like to enquire about a similar project.`;

  const related = portfolioProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#142747] py-14 sm:py-20 text-white">
        {project.images[0] && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url(${project.images[0]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142747] via-[#142747]/85 to-[#142747]/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS Engineering', href: '/engineering' },
              { label: 'Projects', href: '/engineering/projects' },
              { label: project.title },
            ]}
            light
          />

          <div className="mt-4 max-w-4xl">
            <span className="inline-flex rounded-full bg-[#F15A24] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {project.category}
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold leading-tight">
              {project.title}
            </h1>
            <p className="mt-3 inline-flex flex-wrap items-center gap-4 text-sm font-medium text-blue-100">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#FF8A5C]" aria-hidden="true" />
                {project.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#FF8A5C]" aria-hidden="true" />
                Completed {project.completionYear}
              </span>
              {project.duration && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#FF8A5C]" aria-hidden="true" />
                  Duration: {project.duration}
                </span>
              )}
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F5F7FB] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Quick Facts Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#667085]">
                <Wallet className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                Estimated Cost
              </div>
              <div className="mt-2 font-display text-xl font-extrabold text-[#142747]">
                {typeof project.estimatedValueLkr === 'number' && project.estimatedValueLkr > 0
                  ? `LKR ${project.estimatedValueLkr.toLocaleString()}`
                  : 'Available on Enquiry'}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#667085]">
                <Clock className="h-4 w-4 text-[#274A9B]" aria-hidden="true" />
                Project Duration
              </div>
              <div className="mt-2 font-display text-xl font-extrabold text-[#142747]">
                {project.duration || 'Scheduled per scope'}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#667085]">
                <HardHat className="h-4 w-4 text-[#274A9B]" aria-hidden="true" />
                Executed By
              </div>
              <div className="mt-2 text-sm font-bold text-[#142747]">
                {project.performedBy || 'MCS Engineering Team'}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#667085]">
                <ClipboardList className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                Client
              </div>
              <div className="mt-2 text-sm font-bold text-[#142747]">
                {project.client}
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Swipeable Gallery */}
          <FullScreenPhotoGallery
            title="Project Photo Gallery"
            subtitle="Inspect site progress, installations, and finished works. Tap for fullscreen or swipe on mobile."
            photos={galleryPhotos}
            theme="engineering"
          />

          {/* Requirements, Execution & Plans */}
          <div className="grid gap-6 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 text-[#274A9B]">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#142747]">
                  Client Requirements
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                {project.clientRequirements ||
                  'Tailored engineering deliverables designed to meet client performance, safety, and budget goals.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 text-[#F15A24]">
                <Wrench className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#142747]">
                  How We Executed It
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                {project.executionApproach || project.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 text-[#274A9B]">
                <Layers className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#142747]">
                  Plans &amp; Drawings
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                {project.plansSummary ||
                  'Full shop drawings, single-line diagrams, and coordination plans prepared by MCS Engineering.'}
              </p>
            </motion.div>
          </div>

          {/* Planning & Execution Timeline */}
          {project.timeline && project.timeline.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-gradient-to-br from-[#142747] via-[#1C366B] to-[#274A9B] p-6 sm:p-8 lg:p-10 text-white shadow-xl"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-100">
                <Clock className="h-3.5 w-3.5 text-[#FF8A5C]" aria-hidden="true" />
                Planning &amp; Execution Timeline
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
                Step-by-Step Delivery Schedule
              </h2>

              <div className="relative mt-8 pl-6 sm:pl-9">
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-2.5 sm:left-3.5 w-0.5 rounded-full bg-gradient-to-b from-[#FF8A5C] via-white/50 to-blue-300"
                />
                <div className="space-y-4">
                  {project.timeline.map((step, idx) => (
                    <motion.div
                      key={`${step.phase}-${idx}`}
                      initial={{ opacity: 0, x: -16, y: 12 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.42, delay: idx * 0.05 }}
                      className="relative"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[22px] sm:-left-[30px] top-5 h-4 w-4 rounded-full border-2 border-white bg-[#F15A24] shadow-md"
                      />
                      <div className="rounded-2xl border border-white/20 bg-white/10 p-4 sm:p-5 backdrop-blur-md">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                            {step.phase}
                          </span>
                          <span className="text-xs font-semibold text-blue-100">
                            {step.date}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-200">{step.details}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* Key Deliverables + Attachments / Video Links */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#142747]">
                Key Deliverables &amp; Highlights
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#19263A]">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F15A24]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#142747]">
                Attachments, Videos &amp; Reference Links
              </h2>
              <div className="mt-4 space-y-2.5">
                {(project.attachments ?? []).map((att, idx) => (
                  <Link
                    key={`${att.label}-${idx}`}
                    href={att.url}
                    target={att.url.startsWith('http') ? '_blank' : undefined}
                    rel={att.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F5F7FB] px-4 py-3 text-sm font-semibold text-[#142747] transition hover:border-[#274A9B] hover:bg-blue-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      {att.type === 'video' ? (
                        <Video className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                      ) : att.type === 'pdf' || att.type === 'drawing' ? (
                        <FileText className="h-4 w-4 text-[#274A9B]" aria-hidden="true" />
                      ) : (
                        <Paperclip className="h-4 w-4 text-[#274A9B]" aria-hidden="true" />
                      )}
                      <span>{att.label}</span>
                    </span>
                    <ExternalLink className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </Link>
                ))}
                {(!project.attachments || project.attachments.length === 0) && (
                  <p className="text-sm text-[#667085]">
                    Additional drawings, BOQs, and video walkthrough links can be attached from the Admin Dashboard or requested via enquiry.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Request Similar Project CTA (Auto-fills Contact Engineering Form) */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-[#274A9B]/20 bg-gradient-to-r from-[#142747] via-[#1C366B] to-[#274A9B] p-6 sm:p-10 text-white shadow-xl"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF8A5C]">
                  Start a Similar Project
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
                  Need a Similar {project.category} Project?
                </h2>
                <p className="mt-2 text-sm text-blue-100">
                  Click <strong>Enquire Now</strong> to open the MCS Engineering enquiry form with this project’s details automatically pre-filled, or message our team directly on WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  href={enquireHref}
                  variant="primary"
                  size="lg"
                  className="bg-[#F15A24] hover:bg-[#d94d1c] text-white"
                  iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Enquire Now
                </Button>
                <Button
                  href={getWhatsAppUrl(waText)}
                  external
                  variant="whatsapp"
                  size="lg"
                  iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                >
                  {SITE_CONFIG.group.whatsappDisplay}
                </Button>
                <Button
                  href={getSecondaryWhatsAppUrl(waText)}
                  external
                  variant="whatsapp"
                  size="lg"
                  className="bg-[#15803D]/90 hover:bg-[#15803D] text-white"
                  iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                >
                  {SITE_CONFIG.group.secondaryWhatsappDisplay}
                </Button>
              </div>
            </div>
          </motion.section>

          {/* Back & Related Projects */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Link
              href="/engineering/projects"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#274A9B] hover:text-[#142747]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>
          </div>

          {related.length > 0 && (
            <div className="border-t border-slate-200 pt-8">
              <h2 className="font-display text-xl font-bold text-[#142747]">
                More Engineering Projects
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/engineering/projects/${r.id}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="rounded-full bg-[#142747] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {r.category}
                    </span>
                    <h3 className="mt-2 font-display text-sm font-bold text-[#142747] group-hover:text-[#274A9B]">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#667085]">{r.location}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
