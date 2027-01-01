'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Building2, Compass, Globe2, GraduationCap, Leaf } from 'lucide-react';

const STATS = [
  {
    value: 5,
    label: 'Integrated Divisions',
    sublabel: 'Engineering · D&G HVAC · Travels · VitaNature · Academy',
    icon: Globe2,
    accent: 'text-[#274A9B] bg-[#274A9B]/10',
  },
  {
    value: 8,
    label: 'Engineering Disciplines',
    sublabel: 'MEP, HVAC, Civil, Solar & Maintenance',
    icon: Building2,
    accent: 'text-[#F15A24] bg-[#F15A24]/10',
  },
  {
    value: 21,
    label: 'Curated Destinations',
    sublabel: 'Heritage, Wildlife & Senior Tours',
    icon: Compass,
    accent: 'text-[#0D9488] bg-[#0D9488]/10',
  },
  {
    value: 16,
    label: 'Natural Food SKUs',
    sublabel: 'Dried Fruits, Powders & Wellness',
    icon: Leaf,
    accent: 'text-[#2E7D32] bg-[#2E7D32]/10',
  },
  {
    value: 8,
    label: 'Academy Programmes',
    sublabel: 'Grades 6–11 Math · 2 Tech Courses',
    icon: GraduationCap,
    accent: 'text-[#DC2626] bg-[#DC2626]/10',
  },
] as const;

function AnimatedStatNumber({
  target,
  active,
  delayMs = 0,
}: {
  target: number;
  active: boolean;
  delayMs?: number;
}) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(target);
      return;
    }

    if (!active) {
      setDisplay(0);
      return;
    }

    let rafId = 0;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const duration = 900;

    timerId = setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth ease-out cubic curve
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * target));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(target);
        }
      };
      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      if (timerId) clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, target, delayMs, reducedMotion]);

  return (
    <span className="tabular-nums">{display}</span>
  );
}

export function CorporateStatsStrip() {
  const stripRef = useRef<HTMLElement>(null);
  const inView = useInView(stripRef, { once: false, amount: 0.25 });

  return (
    <section
      ref={stripRef}
      aria-label="MCS Group at a glance"
      className="relative z-10 overflow-x-clip border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={
                  inView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 18, scale: 0.97 }
                }
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 sm:p-4 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold leading-none text-[#142747]">
                    <AnimatedStatNumber
                      target={stat.value}
                      active={inView}
                      delayMs={idx * 90}
                    />
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-[#19263A]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#667085] leading-snug">
                    {stat.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
