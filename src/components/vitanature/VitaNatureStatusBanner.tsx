import { Info } from 'lucide-react';
import { MCS_VITANATURE_PROFILE } from '@/data/vitanature';

interface VitaNatureStatusBannerProps {
  compact?: boolean;
}

export function VitaNatureStatusBanner({ compact = false }: VitaNatureStatusBannerProps) {
  return (
    <div
      role="note"
      aria-label="MCS VitaNature Division Status Notice"
      className={`rounded-2xl border border-[#E5B847]/60 bg-[#FFF8E8] ${
        compact ? 'px-4 py-3' : 'p-5 sm:p-6'
      } text-[#233126] shadow-xs`}
    >
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#174D32] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              {MCS_VITANATURE_PROFILE.statusBadgeText}
            </span>
            <span className="text-xs font-semibold text-[#174D32]">
              MCS Group Business Expansion Initiative
            </span>
          </div>
          {!compact && (
            <p className="text-sm leading-relaxed text-[#233126]/90">
              {MCS_VITANATURE_PROFILE.statusNotice}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
