'use client';

import Link from 'next/link';
import type { PointerEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Droplets,
  Flame,
  Hammer,
  Sun,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';

const PREVIEW_ICONS = {
  plumbing: Droplets,
  hvac: Wind,
  electrical: Zap,
  civil: Building2,
  solar: Sun,
  fire: Flame,
  steel: Hammer,
  maintenance: Wrench,
} as const;

export type EngineeringPreviewIcon = keyof typeof PREVIEW_ICONS;

export interface EngineeringPreviewCardProps {
  title: string;
  slug: string;
  href?: string;
  desc: string;
  icon: EngineeringPreviewIcon;
  image: string;
  imageAlt: string;
  delay?: number;
}

export function EngineeringPreviewCard({
  title,
  slug,
  href,
  desc,
  icon,
  image,
  imageAlt,
  delay = 0,
}: EngineeringPreviewCardProps) {
  const Icon = PREVIEW_ICONS[icon];

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((event.clientX - bounds.left) / bounds.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - bounds.top) / bounds.height) * 100));

    event.currentTarget.style.setProperty('--shine-x', `${x}%`);
    event.currentTarget.style.setProperty('--shine-y', `${y}%`);
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty('--shine-x');
    event.currentTarget.style.removeProperty('--shine-y');
  }

  return (
    <MotionReveal delay={delay} yOffset={18} className="h-full">
      <Link
        href={href ?? `/engineering/services/${slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-[0_12px_30px_rgba(4,16,38,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.14] hover:shadow-[0_20px_44px_rgba(4,16,38,0.3)] focus-visible:outline-white active:scale-[0.99]"
      >
        <div
          className="group/image relative h-36 shrink-0 overflow-hidden bg-[#203b64] sm:h-40"
          onPointerMove={followPointer}
          onPointerLeave={resetPointer}
        >
          <ImageWithFallback
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142747]/80 via-[#142747]/15 to-[#142747]/5" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover/image:opacity-100"
            style={{
              background:
                'radial-gradient(150px circle at var(--shine-x, 50%) var(--shine-y, 50%), rgba(255,255,255,0.42), transparent 72%)',
            }}
          />
          <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/60 bg-white/75 text-[#274A9B] shadow-lg backdrop-blur-md transition duration-300 group-hover:scale-105 group-hover:bg-white/90">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="absolute right-4 top-4 rounded-full border border-white/50 bg-[#142747]/90 px-3 py-1 font-mono text-[9px] font-semibold tracking-[0.16em] text-white shadow-sm backdrop-blur-md">
            MCS ENGINEERING
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#FFD0BE]">
            {title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-200">{desc}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-white/90 transition-colors group-hover:text-[#FF9C79]">
            Explore service
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </MotionReveal>
  );
}
