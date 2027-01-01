'use client';

import {
  ArrowRight,
  Building2,
  Compass,
  GraduationCap,
  Leaf,
  Target,
  Eye,
  CheckCircle2,
  GitBranch,
  Wind,
} from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { McsTriangleEmblem } from '@/components/ui/BrandMark';
import { CtaSection } from '@/components/cards/DomainCards';
import { CustomCmsBlocks, useSiteCms } from '@/components/providers/SiteCmsProvider';
import { MCS_GROUP_CONTENT } from '@/data/group';
import { MCS_ENGINEERING_PROFILE } from '@/data/engineering';

export function AboutPageView() {
  const { cms } = useSiteCms();
  const about = cms.pages.about;

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-[#142747] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About MCS Group' }]} light />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A5C]">
              {about.heroEyebrow}
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {about.heroTitle}
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              {about.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction + Vision & Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow={about.whoWeAreEyebrow}
                title={about.whoWeAreTitle}
                description={about.whoWeAreDescription}
              />
              <MotionReveal delay={0.05}>
                <p className="text-sm leading-relaxed text-[#667085]">
                  {about.whoWeAreSecondary}
                </p>
              </MotionReveal>
            </div>

            <div className="lg:col-span-6 grid gap-6 sm:grid-cols-2">
              <MotionReveal delay={0.06} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#274A9B] text-white">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#142747]">
                    Group Vision
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {about.vision}
                  </p>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.16} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F15A24] text-white">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#142747]">
                    Business Mission
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {about.mission}
                  </p>
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Group Organisational Structure Diagram */}
      <section className="bg-[#F5F7FB] py-16 sm:py-24 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Organisational Structure"
            title="MCS Group Structure & Business Divisions"
            description="Clear division accountability under the MCS Group umbrella."
            align="center"
          />

          <div className="mt-12 flex flex-col items-center">
            <MotionReveal>
              <div className="flex items-center gap-3.5 rounded-2xl border-2 border-[#274A9B] bg-[#142747] px-8 py-5 text-white shadow-lg">
                <McsTriangleEmblem className="h-10 w-10" />
                <div>
                  <p className="font-display text-xl font-extrabold tracking-wide">
                    {MCS_GROUP_CONTENT.groupStructure.parent.name}
                  </p>
                  <p className="text-xs text-slate-300">
                    {MCS_GROUP_CONTENT.groupStructure.parent.subtitle}
                  </p>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal effect="draw-y" yOffset={0} delay={0.1} className="h-8 w-0.5">
              <div className="h-full w-full bg-[#274A9B]" aria-hidden="true" />
            </MotionReveal>
            <MotionReveal
              effect="draw-x"
              yOffset={0}
              delay={0.16}
              className="hidden lg:block h-0.5 w-2/3"
            >
              <div className="h-full w-full bg-[#274A9B]" aria-hidden="true" />
            </MotionReveal>

            <div className="mt-6 lg:mt-0 grid w-full max-w-6xl gap-7 md:grid-cols-2 lg:grid-cols-3">
              {MCS_GROUP_CONTENT.groupStructure.children.map((div, index) => {
                const name = div.name;
                const meta =
                  name === 'MCS Engineering'
                    ? {
                        href: '/engineering',
                        variant: 'primary' as const,
                        borderClass: 'border-[#274A9B]/30',
                        iconBgClass: 'bg-[#274A9B]',
                        roleColorClass: 'text-[#F15A24]',
                        checkColorClass: 'text-[#274A9B]',
                        Icon: Building2,
                      }
                    : name === 'MCS Ceylon Travels'
                      ? {
                          href: '/travels',
                          variant: 'teal' as const,
                          borderClass: 'border-[#0D9488]/40',
                          iconBgClass: 'bg-[#0D9488]',
                          roleColorClass: 'text-[#0D9488]',
                          checkColorClass: 'text-[#0D9488]',
                          Icon: Compass,
                        }
                      : name === 'MCS VitaNature'
                        ? {
                            href: '/vitanature',
                            variant: 'vitanature' as const,
                            borderClass: 'border-[#2E7D32]/35',
                            iconBgClass: 'bg-[#2E7D32]',
                            roleColorClass: 'text-[#2E7D32]',
                            checkColorClass: 'text-[#2E7D32]',
                            Icon: Leaf,
                          }
                        : name === 'D&G Engineering'
                          ? {
                              href: '/dg-engineering',
                              variant: 'primary' as const,
                              borderClass: 'border-sky-300',
                              iconBgClass: 'bg-[#0284C7]',
                              roleColorClass: 'text-[#0284C7]',
                              checkColorClass: 'text-[#0284C7]',
                              Icon: Wind,
                            }
                          : {
                              href: '/artha-academy',
                              variant: 'accent' as const,
                              borderClass: 'border-red-200',
                              iconBgClass: 'bg-[#DC2626]',
                              roleColorClass: 'text-[#DC2626]',
                              checkColorClass: 'text-[#DC2626]',
                              Icon: GraduationCap,
                            };
                const { Icon } = meta;
                return (
                  <MotionReveal key={div.name} className="flex flex-col items-center">
                    <MotionReveal
                      effect="draw-y"
                      yOffset={0}
                      delay={0.16 + index * 0.08}
                      className="hidden lg:block h-8 w-0.5"
                    >
                      <div className="h-full w-full bg-[#274A9B]" aria-hidden="true" />
                    </MotionReveal>
                    <MotionReveal delay={0.3 + index * 0.08} className="w-full flex-1">
                      <div
                        className={`h-full w-full flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm ${meta.borderClass}`}
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${meta.iconBgClass}`}
                            >
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                              <h3 className="font-display text-lg font-bold text-[#142747]">
                                {div.name}
                              </h3>
                              <p
                                className={`text-[11px] font-semibold uppercase tracking-wider ${meta.roleColorClass}`}
                              >
                                {div.role}
                              </p>
                            </div>
                          </div>

                          <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-[#19263A]">
                            {div.details.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2
                                  className={`mt-0.5 h-4 w-4 shrink-0 ${meta.checkColorClass}`}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6">
                          <Button
                            href={meta.href}
                            variant={meta.variant}
                            size="sm"
                            iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                          >
                            Visit {div.name}
                          </Button>
                        </div>
                      </div>
                    </MotionReveal>
                  </MotionReveal>
                );
              })}
            </div>
          </div>

          <MotionReveal delay={0.12}>
            <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#274A9B]">
                <GitBranch className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  MCS Engineering Operational Structure (From Company Profile)
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {MCS_ENGINEERING_PROFILE.organizationChart.leadership.map((role, index) => (
                  <MotionReveal key={role} delay={index * 0.06}>
                    <span className="inline-block rounded-xl bg-[#142747] px-4 py-2 text-sm font-semibold text-white">
                      {role}
                    </span>
                  </MotionReveal>
                ))}
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {MCS_ENGINEERING_PROFILE.organizationChart.teams.map((team, index) => (
                  <MotionReveal
                    key={team.name}
                    delay={0.1 + index * 0.08}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB] p-5">
                      <h4 className="font-display text-base font-bold text-[#274A9B]">
                        {team.name}
                      </h4>
                      <ul className="mt-3 space-y-1.5 text-sm text-[#19263A]">
                        {team.roles.map((r) => (
                          <li key={r} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F15A24]" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Core Values & Future Development Goals */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="What Drives Us"
                title="Our Core Values"
                description="Shared principles across both our engineering projects and our Sri Lankan travel operations."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {MCS_GROUP_CONTENT.whyChoose.map((val, index) => (
                  <MotionReveal key={val.id} delay={index * 0.06} className="h-full">
                    <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB]/70 p-5">
                      <h3 className="font-display text-base font-bold text-[#142747]">
                        {val.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#667085]">{val.description}</p>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Looking Ahead"
                title="Future Development Goals"
                description="Thoughtful growth across engineering infrastructure and Sri Lankan tourism."
              />
              <MotionReveal className="mt-8">
                <ul className="space-y-3.5">
                  {MCS_GROUP_CONTENT.futureGoals.map((goal, index) => (
                    <li
                      key={goal}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                    >
                      <MotionReveal delay={index * 0.06} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#F15A24]"
                          aria-hidden="true"
                        />
                        <span className="text-sm sm:text-base text-[#19263A]">{goal}</span>
                      </MotionReveal>
                    </li>
                  ))}
                </ul>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      <CustomCmsBlocks page="about" />

      <CtaSection
        eyebrow="Work With MCS Group"
        title={about.ctaTitle}
        description={about.ctaDescription}
        actions={
          <>
            <Button href="/contact?division=engineering#enquiry-form" variant="accent" size="lg">
              Engineering Enquiry
            </Button>
            <Button href="/contact?division=travels#enquiry-form" variant="teal" size="lg">
              Travel Enquiry
            </Button>
          </>
        }
      />
    </>
  );
}
