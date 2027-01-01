import Image from 'next/image';
import { withBasePath } from '@/lib/base-path';

/**
 * Vector emblem derived directly from the radiating triangle icon
 * on page 1 of Mcs Engineering -Company Profile.pdf (#274A9B left, #F15A24 right).
 */
export function McsTriangleEmblem({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left half in Corporate Blue (#274A9B) */}
      <polygon points="58,6 38,68 48,71" fill="#274A9B" />
      <polygon points="58,6 27,73 35,76" fill="#274A9B" />
      <polygon points="58,6 16,78 24,81" fill="#274A9B" />
      <polygon points="58,6 6,84 14,87" fill="#274A9B" />
      <polygon points="58,6 51,66 58,65" fill="#274A9B" />

      {/* Right half in Orange Accent (#F15A24) */}
      <polygon points="62,6 62,65 69,66" fill="#F15A24" />
      <polygon points="62,6 72,71 82,68" fill="#F15A24" />
      <polygon points="62,6 85,76 93,73" fill="#F15A24" />
      <polygon points="62,6 96,81 104,78" fill="#F15A24" />
      <polygon points="62,6 106,87 114,84" fill="#F15A24" />
    </svg>
  );
}

export function McsGroupLogo({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      <McsTriangleEmblem className={compact ? 'h-8 w-9 shrink-0' : 'h-8 w-9 sm:h-9 sm:w-11 shrink-0'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base sm:text-lg font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-[#142747]'
          }`}
        >
          MCS <span className={inverted ? 'text-[#FF8A5C]' : 'text-[#274A9B]'}>GROUP</span>
        </span>
        {!compact && (
          <span
            className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] mt-0.5 ${
              inverted ? 'text-slate-300' : 'text-[#667085]'
            }`}
          >
            Sri Lanka
          </span>
        )}
      </span>
    </span>
  );
}

export function McsEngineeringLogoBanner({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center rounded-xl bg-white p-2.5 shadow-sm border border-slate-200/80 ${className}`}
    >
      <Image
        src={withBasePath('/images/brand/mcs-engineering-logo.jpg')}
        alt="MCS Engineering — Building Design, Construction, All The MEP Work and Maintenance Services"
        width={380}
        height={88}
        className="h-12 w-auto object-contain sm:h-14"
        priority
      />
    </div>
  );
}

/**
 * Clean text-based brand treatment for MCS Ceylon Travels
 * (No invented emblem/logo until an official logo is supplied).
 */
export function McsTravelsWordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="inline-flex flex-col leading-tight">
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#0F4C81]'
        }`}
      >
        MCS <span className={inverted ? 'text-teal-300' : 'text-[#0D9488]'}>Ceylon Travels</span>
      </span>
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.16em] ${
          inverted ? 'text-teal-100/80' : 'text-[#667085]'
        }`}
      >
        A Member of MCS Group
      </span>
    </div>
  );
}

/**
 * Clean text-based brand treatment for MCS VitaNature
 * until an official approved division logo is supplied.
 */
export function McsVitaNatureWordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="inline-flex flex-col leading-tight">
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#174D32]'
        }`}
      >
        MCS <span className={inverted ? 'text-[#E5B847]' : 'text-[#2E7D32]'}>VitaNature</span>
      </span>
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.16em] ${
          inverted ? 'text-emerald-100/80' : 'text-[#667085]'
        }`}
      >
        A Member of MCS Group
      </span>
    </div>
  );
}

/**
 * Official Artha Academy logo banner supplied by MCS Group.
 */
export function ArthaAcademyLogo({
  className = '',
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const heightClass =
    size === 'sm' ? 'h-10 sm:h-11' : size === 'lg' ? 'h-20 sm:h-24' : 'h-14 sm:h-16';
  return (
    <div
      className={`inline-flex items-center justify-center rounded-2xl bg-white px-3 py-2 shadow-sm border border-slate-200/90 ${className}`}
    >
      <Image
        src={withBasePath('/images/brand/artha-academy-logo.jpg')}
        alt="Artha Academy — Education & Technical Training Initiative of MCS Group"
        width={240}
        height={240}
        className={`${heightClass} w-auto object-contain`}
      />
    </div>
  );
}

/**
 * Clean text-based brand treatment for D&G Engineering (A Member of MCS Group).
 */
export function DgEngineeringWordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="inline-flex flex-col leading-tight">
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          inverted ? 'text-white' : 'text-[#142747]'
        }`}
      >
        D&amp;G <span className={inverted ? 'text-sky-300' : 'text-[#0284C7]'}>Engineering</span>
      </span>
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
          inverted ? 'text-sky-100/80' : 'text-[#667085]'
        }`}
      >
        A Member of MCS Group
      </span>
    </div>
  );
}
