'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Eye,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { ArthaAcademyLogo } from '@/components/ui/BrandMark';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { CtaSection } from '@/components/cards/DomainCards';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import { ARTHA_ACADEMY_PROFILE } from '@/data/artha-academy';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

const VALUE_ICONS = [
  Award,
  Wrench,
  ShieldCheck,
  Lightbulb,
  Briefcase,
  HeartHandshake,
] as const;

export function ArthaAcademyPageView() {
  const { cms } = useSiteCms();
  const data = cms.arthaAcademy ?? {
    enabled: true,
    brandName: ARTHA_ACADEMY_PROFILE.brandName,
    parentLabel: ARTHA_ACADEMY_PROFILE.parentLabel,
    underLabel: ARTHA_ACADEMY_PROFILE.underLabel,
    tagline: ARTHA_ACADEMY_PROFILE.tagline,
    contactSubtitle: ARTHA_ACADEMY_PROFILE.contactSubtitle,
    phoneDisplay: ARTHA_ACADEMY_PROFILE.contact.phoneDisplay,
    phoneHref: ARTHA_ACADEMY_PROFILE.contact.phoneHref,
    whatsappNumber: ARTHA_ACADEMY_PROFILE.contact.whatsappNumber,
    address: ARTHA_ACADEMY_PROFILE.contact.address,
    logoPath: ARTHA_ACADEMY_PROFILE.logoPath,
    heroImage: ARTHA_ACADEMY_PROFILE.heroImage,
    aboutParagraphs: [...ARTHA_ACADEMY_PROFILE.about.paragraphs],
    mission: ARTHA_ACADEMY_PROFILE.mission,
    vision: ARTHA_ACADEMY_PROFILE.vision,
    commitmentParagraphs: [...ARTHA_ACADEMY_PROFILE.commitment.paragraphs],
    mathSubtitle: ARTHA_ACADEMY_PROFILE.mathClasses.subtitle,
    mathObjective: ARTHA_ACADEMY_PROFILE.mathClasses.objective,
    mathGrades: ARTHA_ACADEMY_PROFILE.mathClasses.grades.map((g) => ({ ...g })),
    mathTeachingApproach: [...ARTHA_ACADEMY_PROFILE.mathClasses.teachingApproach],
    technicalCourses: ARTHA_ACADEMY_PROFILE.technicalCourses.map((c) => ({
      id: c.id,
      title: c.title,
      shortTitle: c.shortTitle,
      description: c.description,
      trainingAreas: [...c.trainingAreas],
      image: c.image,
    })),
  };

  const waHref = getWhatsAppUrl(
    WHATSAPP_MESSAGES.arthaAcademy,
    data.whatsappNumber
  );

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#142747] text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={data.heroImage}
            alt="Practical electrical and technical training at Artha Academy"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#142747]/95 via-[#18181B]/88 to-[#7F1D1D]/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Breadcrumb items={[{ label: 'Artha Academy' }]} light />

          <div className="mt-4 grid items-center gap-10 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-300/35 bg-red-600/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-red-100">
                <GraduationCap className="h-4 w-4 text-red-300" aria-hidden="true" />
                <span>{data.underLabel}</span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                {data.brandName}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-red-200">
                {data.parentLabel}
              </p>

              <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-slate-200">
                {data.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  href={data.phoneHref}
                  variant="accent"
                  size="lg"
                  className="!bg-[#DC2626] hover:!bg-[#B91C1C]"
                  iconLeft={<Phone className="h-4 w-4" aria-hidden="true" />}
                >
                  Call {data.phoneDisplay}
                </Button>
                <Button
                  href={waHref}
                  external
                  variant="whatsapp"
                  size="lg"
                  iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                >
                  WhatsApp Enquiry
                </Button>
                <Button href="#programs" variant="outline-light" size="lg">
                  Explore Programmes
                </Button>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.12} className="lg:col-span-5">
              <div className="mx-auto max-w-sm rounded-3xl border border-white/20 bg-white p-6 text-center shadow-2xl">
                <div className="flex justify-center">
                  <ArthaAcademyLogo size="lg" className="border-slate-100 shadow-none" />
                </div>
                <p className="mt-4 font-display text-lg font-extrabold tracking-tight text-[#142747]">
                  {data.brandName}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#DC2626]">
                  {data.underLabel}
                </p>
                <p className="mt-2 text-xs text-[#667085]">{data.contactSubtitle}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 text-left">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="font-display text-xl font-extrabold text-[#142747]">
                      {data.mathGrades.length}
                    </p>
                    <p className="text-[11px] font-medium text-[#667085]">
                      Math Grades
                    </p>
                  </div>
                  <div className="rounded-xl bg-red-50/80 p-3">
                    <p className="font-display text-xl font-extrabold text-[#DC2626]">
                      {data.technicalCourses.length}
                    </p>
                    <p className="text-[11px] font-medium text-[#667085]">
                      Technical Courses
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 1. About Artha Academy */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <MotionReveal className="lg:col-span-7 space-y-4">
              <SectionHeading
                eyebrow="01 · About Artha Academy"
                title={ARTHA_ACADEMY_PROFILE.about.heading}
                description={data.aboutParagraphs[0] || ''}
              />
              {data.aboutParagraphs.slice(1).map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-[#667085]">
                  {para}
                </p>
              ))}
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50/70 via-white to-slate-50 p-7 sm:p-8 shadow-xs space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Academic &amp; Vocational</span>
                </span>
                <h2 className="font-display text-2xl font-bold text-[#142747]">
                  {data.tagline}
                </h2>
                <p className="text-sm leading-relaxed text-[#667085]">
                  Combining strong school mathematics foundations with hands-on technical vocational training connected directly to MCS Group&apos;s engineering divisions.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 2. Educational Programmes — Mathematics Classes */}
      <section id="programs" className="bg-[#F5F7FB] py-16 sm:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="02 · Our Educational Programmes"
              title="Mathematics Classes"
              description={data.mathSubtitle}
            />
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626] border border-red-200 shadow-2xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grades 6 – 11</span>
            </span>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {data.mathGrades.map((grade, index) => (
              <MotionReveal key={grade.id} delay={index * 0.05}>
                <div className="group flex h-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#DC2626]/50 hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#142747] font-display text-lg font-extrabold text-white transition-colors group-hover:bg-[#DC2626]">
                    {grade.shortLabel.replace(/Grade\s*/i, '')}
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#142747]">
                    {grade.label}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                    {grade.level}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal delay={0.1} className="mt-10">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                    Our Teaching Approach
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#142747]">
                    Focused Concept Clarity &amp; Exam Readiness
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#667085]">
                    {data.mathObjective}
                  </p>
                </div>
                <ul className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
                  {data.mathTeachingApproach.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#F5F7FB] p-3.5 text-sm font-medium text-[#19263A]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. Technical Certificate Courses */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="03 · Technical Certificate Courses"
            title="Industry-Oriented Vocational Training"
            description="Artha Academy also provides technical and vocational education to develop skilled technicians for the engineering and building services industries."
            align="center"
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {data.technicalCourses.map((course, index) => {
              const Icon = course.id.includes('elec') ? Zap : Wind;
              return (
                <MotionReveal key={course.id} delay={index * 0.08} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                      <ImageWithFallback
                        src={course.image}
                        alt={course.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#142747]/85 via-[#142747]/30 to-transparent" />
                      <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3 text-white">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] shadow-sm">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                          Certificate Course
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[#142747]">
                          {course.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                          {course.description}
                        </p>

                        <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#142747]">
                          Training areas include:
                        </p>
                        <ul className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-sm text-[#19263A]">
                          {course.trainingAreas.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <Button
                          href={getWhatsAppUrl(
                            `Hello Artha Academy, I would like to enquire about the ${course.title}.`,
                            data.whatsappNumber
                          )}
                          external
                          variant="whatsapp"
                          size="md"
                          iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                        >
                          Enquire on WhatsApp
                        </Button>
                        <Button href={data.phoneHref} variant="outline" size="md">
                          Call {data.phoneDisplay}
                        </Button>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 & 5. Mission & Vision + 6. Core Values */}
      <section className="bg-[#142747] py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <MotionReveal className="h-full">
              <div className="h-full rounded-3xl border border-white/15 bg-white/8 p-8 backdrop-blur-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DC2626] text-white">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-red-300">
                  04 · Our Mission
                </p>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-200">
                  {data.mission}
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="h-full">
              <div className="h-full rounded-3xl border border-white/15 bg-white/8 p-8 backdrop-blur-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#274A9B] text-white">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                  05 · Our Vision
                </p>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-200">
                  {data.vision}
                </p>
              </div>
            </MotionReveal>
          </div>

          <div className="mt-14">
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-red-300">
              06 · Our Core Values
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ARTHA_ACADEMY_PROFILE.coreValues.map((value, index) => {
                const Icon = VALUE_ICONS[index % VALUE_ICONS.length];
                return (
                  <MotionReveal key={value.title} delay={index * 0.05}>
                    <div className="h-full rounded-2xl border border-white/12 bg-white/6 p-6 transition-colors hover:bg-white/10">
                      <Icon className="h-6 w-6 text-red-300" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-lg font-bold text-white">
                        {value.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-300">
                        {value.description}
                      </p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Association with MCS Group */}
      <section className="bg-[#F5F7FB] py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="07 · Our Association with MCS Group"
            title="Operating Under MCS Group of Companies"
            description={ARTHA_ACADEMY_PROFILE.groupAssociation.intro}
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ARTHA_ACADEMY_PROFILE.groupAssociation.divisions.map((div) => (
              <Link
                key={div.name}
                href={div.href}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  div.href === '/artha-academy'
                    ? 'border-[#DC2626] bg-red-50/50'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#142747] group-hover:text-[#DC2626]">
                    {div.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#667085]">{div.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#274A9B]">
                  <span>View Division</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm sm:text-base font-medium text-[#19263A]">
            {ARTHA_ACADEMY_PROFILE.groupAssociation.closingNote}
          </p>
        </div>
      </section>

      {/* 8. Our Commitment to Students */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <MotionReveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DC2626]">
              08 · Our Commitment to Students
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#142747]">
              {ARTHA_ACADEMY_PROFILE.commitment.heading}
            </h2>
            {data.commitmentParagraphs.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'mt-5 text-base sm:text-lg leading-relaxed text-[#19263A]'
                    : 'mt-4 text-base leading-relaxed text-[#667085]'
                }
              >
                {para}
              </p>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* 9. Contact Strip */}
      <section className="bg-[#F5F7FB] py-12 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-7 sm:flex-row sm:items-center sm:justify-between shadow-xs">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                09 · Contact Us · {data.underLabel}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#142747]">
                {data.brandName} — {data.phoneDisplay}
              </h2>
              <p className="text-sm font-medium text-[#19263A]">
                {data.contactSubtitle} · {data.tagline}
              </p>
              <p className="inline-flex items-center gap-1.5 text-sm text-[#667085]">
                <MapPin className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                <span>{data.address}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dg-engineering"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#142747] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
              >
                <span>Explore D&amp;G Engineering</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#142747] hover:border-[#274A9B] hover:text-[#274A9B] transition-colors"
              >
                <span>Explore MCS Engineering</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow={data.underLabel}
        title="Ready to Start Learning or Build Your Technical Career?"
        description="Contact Artha Academy today for Grade 6–11 Mathematics class schedules and AC / Electrical Technician Certificate Course admissions."
        theme="navy"
        actions={
          <>
            <Button
              href={data.phoneHref}
              variant="accent"
              size="lg"
              className="!bg-[#DC2626] hover:!bg-[#B91C1C]"
              iconLeft={<Phone className="h-4 w-4" aria-hidden="true" />}
            >
              Call {data.phoneDisplay}
            </Button>
            <Button
              href={waHref}
              external
              variant="whatsapp"
              size="lg"
              iconLeft={<WhatsAppIcon className="h-4 w-4" />}
            >
              WhatsApp {data.phoneDisplay}
            </Button>
          </>
        }
      />
    </>
  );
}
