'use client';

import { motion } from 'framer-motion';
import { Building2, Compass, Globe2, Leaf } from 'lucide-react';

const STATS = [
  {
    value: '3',
    label: 'Integrated Divisions',
    sublabel: 'Engineering · Travels · VitaNature',
    icon: Globe2,
    accent: 'text-[#274A9B] bg-[#274A9B]/10',
  },
  {
    value: '8',
    label: 'Engineering Disciplines',
    sublabel: 'MEP, Civil, Solar & Maintenance',
    icon: Building2,
    accent: 'text-[#F15A24] bg-[#F15A24]/10',
  },
  {
    value: '21',
    label: 'Curated Destinations',
    sublabel: 'Heritage, Wildlife & Senior Tours',
    icon: Compass,
    accent: 'text-[#0D9488] bg-[#0D9488]/10',
  },
  {
    value: '24',
    label: 'Natural Food SKUs',
    sublabel: 'Domestic & Export Development',
    icon: Leaf,
    accent: 'text-[#2E7D32] bg-[#2E7D32]/10',
  },
] as const;

export function CorporateStatsStrip() {
  return (
    <section
      aria-label="MCS Group at a glance"
      className="relative z-10 border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 sm:p-5 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold leading-none text-[#142747]">
                    {stat.value}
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
