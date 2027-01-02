'use client';

import { withBasePath } from '@/lib/base-path';
import { motion } from 'framer-motion';
import {
  Building2,
  Camera,
  History,
  Calculator,
  Mail,
} from 'lucide-react';

interface DestinationJumpBarProps {
  destinationName: string;
  enquireHref: string;
}

const JUMP_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Building2 },
  { id: 'photo-gallery', label: 'Photo Gallery', icon: Camera },
  { id: 'history-timeline', label: 'History Timeline', icon: History },
  { id: 'cost-calculator', label: 'Cost Calculator', icon: Calculator },
] as const;

export function DestinationJumpBar({
  destinationName,
  enquireHref,
}: DestinationJumpBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-[68px] z-30 border-b border-[#E6D5B8] bg-white/92 backdrop-blur-md shadow-xs"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="thin-slider flex flex-nowrap items-center gap-1.5 overflow-x-auto">
          <span className="hidden lg:inline-block pr-2 text-xs font-extrabold uppercase tracking-wider text-[#0F4C81] whitespace-nowrap">
            {destinationName}
          </span>
          {JUMP_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-[#F7F1E5]/70 px-3 py-1.5 text-xs font-semibold text-[#0F4C81] transition hover:border-[#0D9488] hover:bg-[#0D9488] hover:text-white whitespace-nowrap"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
        <a
          href={withBasePath(enquireHref)}
          className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0F4C81] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0D9488]"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Enquire</span>
        </a>
      </div>
    </motion.div>
  );
}
