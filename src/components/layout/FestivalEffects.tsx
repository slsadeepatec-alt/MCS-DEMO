'use client';

import { useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import type { FestivalIntensity, FestivalThemeKey } from '@/lib/cms/site-cms';

export interface FestivalPresetMeta {
  key: FestivalThemeKey;
  label: string;
  shortLabel: string;
  emoji: string;
  description: string;
  defaultGreeting: string;
  accentGradient: string;
  bannerBg: string;
  badgeBg: string;
  badgeLabel: string;
}

export const FESTIVAL_PRESETS: FestivalPresetMeta[] = [
  {
    key: 'none',
    label: 'Normal (No Effect)',
    shortLabel: 'Normal',
    emoji: '⚪',
    description: 'Standard MCS Group corporate look with no seasonal overlay.',
    defaultGreeting: '',
    accentGradient: 'from-slate-600 to-slate-800',
    bannerBg: 'bg-[#142747] text-white',
    badgeBg: 'bg-[#142747] text-white',
    badgeLabel: '',
  },
  {
    key: 'christmas',
    label: 'Christmas & Holidays',
    shortLabel: 'Christmas',
    emoji: '🎄',
    description: 'Soft falling snowflakes across the screen with festive holiday styling.',
    defaultGreeting: "Season's Greetings & Merry Christmas from MCS Group! Wishing you joy and prosperity.",
    accentGradient: 'from-red-700 via-emerald-800 to-red-800',
    bannerBg: 'bg-gradient-to-r from-[#8B1E24] via-[#174D32] to-[#8B1E24] text-white',
    badgeBg: 'bg-[#8B1E24] text-[#FFF8E8] border-[#E5B847]/60',
    badgeLabel: 'Merry Christmas',
  },
  {
    key: 'newyear',
    label: 'New Year Celebration',
    shortLabel: 'New Year',
    emoji: '🎆',
    description: 'Shimmering golden & silver confetti sparkles drifting gently.',
    defaultGreeting: 'Happy New Year from MCS Group! Wishing you success and great milestones ahead.',
    accentGradient: 'from-[#142747] via-[#274A9B] to-amber-600',
    bannerBg: 'bg-gradient-to-r from-[#142747] via-[#274A9B] to-[#142747] text-[#FFF8E8]',
    badgeBg: 'bg-[#142747] text-[#E5B847] border-[#E5B847]/70',
    badgeLabel: 'Happy New Year',
  },
  {
    key: 'avurudu',
    label: 'Sinhala & Tamil New Year',
    shortLabel: 'Avurudu',
    emoji: '🌺',
    description: 'Warm falling golden blossom petals & festive sparkles for Avurudu.',
    defaultGreeting: 'Suba Aluth Avuruddak Wewa! ඉනිය පුත්තාණ්ඩු නල්වාழ்த்துக்கள்! Warm wishes from MCS Group.',
    accentGradient: 'from-amber-600 via-orange-600 to-red-700',
    bannerBg: 'bg-gradient-to-r from-[#9A3412] via-[#D97706] to-[#9A3412] text-white',
    badgeBg: 'bg-[#9A3412] text-[#FFF8E8] border-[#FCD34D]/70',
    badgeLabel: 'Happy Avurudu',
  },
  {
    key: 'vesak',
    label: 'Vesak & Poson',
    shortLabel: 'Vesak',
    emoji: '🏮',
    description: 'Softly glowing warm lantern orbs drifting calmly upward.',
    defaultGreeting: 'May the blessings of Vesak bring peace, wisdom, and harmony to all. — MCS Group',
    accentGradient: 'from-amber-500 via-yellow-600 to-orange-700',
    bannerBg: 'bg-gradient-to-r from-[#1E293B] via-[#78350F] to-[#1E293B] text-[#FEF3C7]',
    badgeBg: 'bg-[#78350F] text-[#FEF3C7] border-[#FCD34D]/60',
    badgeLabel: 'Happy Vesak',
  },
  {
    key: 'ramadan',
    label: 'Eid & Ramadan',
    shortLabel: 'Eid',
    emoji: '🌙',
    description: 'Subtle twinkling gold starlight & crescents for a serene festive feel.',
    defaultGreeting: 'Eid Mubarak from MCS Group! Wishing you peace, blessings, and happiness.',
    accentGradient: 'from-emerald-900 via-teal-800 to-emerald-950',
    bannerBg: 'bg-gradient-to-r from-[#064E3B] via-[#0F766E] to-[#064E3B] text-[#FEF3C7]',
    badgeBg: 'bg-[#064E3B] text-[#FCD34D] border-[#FCD34D]/60',
    badgeLabel: 'Eid Mubarak',
  },
  {
    key: 'diwali',
    label: 'Deepavali / Diwali',
    shortLabel: 'Diwali',
    emoji: '🪔',
    description: 'Warm rising golden diya sparkles celebrating the Festival of Lights.',
    defaultGreeting: 'Happy Deepavali from MCS Group! May the Festival of Lights brighten your year.',
    accentGradient: 'from-purple-900 via-amber-600 to-orange-700',
    bannerBg: 'bg-gradient-to-r from-[#4C1D95] via-[#B45309] to-[#4C1D95] text-[#FEF3C7]',
    badgeBg: 'bg-[#4C1D95] text-[#FCD34D] border-[#FCD34D]/60',
    badgeLabel: 'Happy Diwali',
  },
];

export function getFestivalPreset(key: FestivalThemeKey): FestivalPresetMeta {
  return FESTIVAL_PRESETS.find((p) => p.key === key) ?? FESTIVAL_PRESETS[0];
}

interface ParticleConfig {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  glyph: string;
  color: string;
  mode: 'fall' | 'float' | 'twinkle';
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function getParticleCount(intensity: FestivalIntensity): number {
  if (intensity === 'subtle') return 14;
  if (intensity === 'festive') return 36;
  return 24;
}

export function buildFestivalParticles(
  theme: FestivalThemeKey,
  intensity: FestivalIntensity
): ParticleConfig[] {
  if (theme === 'none') return [];
  const count = getParticleCount(intensity);
  const particles: ParticleConfig[] = [];

  for (let i = 0; i < count; i++) {
    const r1 = seededRand(i * 3 + 1);
    const r2 = seededRand(i * 3 + 2);
    const r3 = seededRand(i * 3 + 3);
    const r4 = seededRand(i * 3 + 4);

    let glyph = '❄';
    let color = 'rgba(255, 255, 255, 0.92)';
    let mode: 'fall' | 'float' | 'twinkle' = 'fall';
    let size = 10 + Math.round(r2 * 10);
    let duration = 8 + r3 * 9;

    if (theme === 'christmas') {
      const glyphs = ['❄', '❅', '•', '❆'];
      glyph = glyphs[i % glyphs.length];
      color = i % 3 === 0 ? 'rgba(219, 234, 254, 0.95)' : 'rgba(255, 255, 255, 0.92)';
      size = glyph === '•' ? 6 + Math.round(r2 * 5) : 11 + Math.round(r2 * 10);
      mode = 'fall';
    } else if (theme === 'newyear') {
      const glyphs = ['✦', '•', '✧', '◆'];
      const colors = ['#F59E0B', '#FCD34D', '#E2E8F0', '#60A5FA', '#FB923C'];
      glyph = glyphs[i % glyphs.length];
      color = colors[i % colors.length];
      size = 8 + Math.round(r2 * 8);
      mode = 'fall';
      duration = 7 + r3 * 7;
    } else if (theme === 'avurudu') {
      const glyphs = ['✿', '❀', '✦', '•'];
      const colors = ['#F59E0B', '#FBBF24', '#FB923C', '#EF4444'];
      glyph = glyphs[i % glyphs.length];
      color = colors[i % colors.length];
      size = 10 + Math.round(r2 * 8);
      mode = 'fall';
      duration = 9 + r3 * 8;
    } else if (theme === 'vesak') {
      const glyphs = ['●', '✦', '○'];
      const colors = ['#FCD34D', '#F59E0B', '#FDE68A', '#FB923C'];
      glyph = glyphs[i % glyphs.length];
      color = colors[i % colors.length];
      size = glyph === '●' ? 7 + Math.round(r2 * 7) : 10 + Math.round(r2 * 6);
      mode = 'float';
      duration = 10 + r3 * 9;
    } else if (theme === 'ramadan') {
      const glyphs = ['✦', '✧', '•', '☾'];
      const colors = ['#FCD34D', '#FEF3C7', '#A7F3D0', '#F59E0B'];
      glyph = i % 7 === 0 ? '☾' : glyphs[i % 3];
      color = colors[i % colors.length];
      size = glyph === '☾' ? 14 + Math.round(r2 * 6) : 9 + Math.round(r2 * 7);
      mode = 'twinkle';
      duration = 3 + r3 * 4;
    } else if (theme === 'diwali') {
      const glyphs = ['✦', '•', '✧'];
      const colors = ['#F59E0B', '#FCD34D', '#FB923C', '#FDE047'];
      glyph = glyphs[i % glyphs.length];
      color = colors[i % colors.length];
      size = 8 + Math.round(r2 * 9);
      mode = 'float';
      duration = 7 + r3 * 7;
    }

    particles.push({
      id: i,
      left: Math.round(r1 * 98),
      size,
      duration: Number(duration.toFixed(2)),
      delay: Number((r4 * 6).toFixed(2)),
      drift: Math.round((r2 - 0.5) * 60),
      opacity: Number((0.45 + r3 * 0.5).toFixed(2)),
      glyph,
      color,
      mode,
    });
  }

  return particles;
}

export function FestivalParticleLayer({
  theme,
  intensity,
  contained = false,
}: {
  theme: FestivalThemeKey;
  intensity: FestivalIntensity;
  contained?: boolean;
}) {
  const particles = useMemo(
    () => buildFestivalParticles(theme, intensity),
    [theme, intensity]
  );

  if (theme === 'none' || particles.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`festival-layer pointer-events-none overflow-hidden select-none ${
        contained ? 'absolute inset-0 z-10' : 'fixed inset-0 z-[45]'
      }`}
    >
      {particles.map((p) => {
        const animName =
          p.mode === 'float'
            ? 'festivalFloatUp'
            : p.mode === 'twinkle'
              ? 'festivalTwinkle'
              : 'festivalFallDown';

        const style: React.CSSProperties & { ['--drift']?: string } = {
          left: `${p.left}%`,
          top: p.mode === 'twinkle' ? `${Math.round(seededRand(p.id * 7 + 5) * 85 + 5)}%` : undefined,
          fontSize: `${p.size}px`,
          color: p.color,
          opacity: p.opacity,
          '--drift': `${p.drift}px`,
          animation: `${animName} ${p.duration}s linear -${p.delay}s infinite`,
          textShadow:
            theme === 'christmas'
              ? '0 0 6px rgba(148, 163, 184, 0.65), 0 0 2px rgba(255,255,255,0.9)'
              : '0 0 8px rgba(245, 158, 11, 0.55)',
        };

        return (
          <span
            key={`${theme}-${p.id}`}
            className="festival-particle absolute leading-none will-change-transform"
            style={style}
          >
            {p.glyph}
          </span>
        );
      })}
    </div>
  );
}

export function FestivalEffects() {
  const pathname = usePathname();
  const { cms } = useSiteCms();
  const reduceMotion = useReducedMotion();
  const festival = cms.festival;

  if (
    !festival ||
    !festival.enabled ||
    festival.theme === 'none' ||
    pathname.startsWith('/admin')
  ) {
    return null;
  }

  const preset = getFestivalPreset(festival.theme);
  const greeting = festival.greetingText?.trim() || preset.defaultGreeting;

  return (
    <>
      {!reduceMotion && <FestivalParticleLayer theme={festival.theme} intensity={festival.intensity} />}

      {festival.showCornerBadge && preset.badgeLabel && (
        <div
          role="status"
          aria-label={preset.badgeLabel}
          className={`fixed left-3 bottom-14 md:bottom-5 md:left-5 z-30 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-sm pointer-events-none select-none ${preset.badgeBg}`}
        >
          <span aria-hidden="true">{preset.emoji}</span>
          <span>{preset.badgeLabel}</span>
        </div>
      )}

      {festival.showBanner && greeting && (
        <div
          className={`hidden sm:flex fixed top-0 inset-x-0 z-50 items-center justify-center gap-2 px-4 py-1 text-xs font-semibold shadow-sm pointer-events-none ${preset.bannerBg}`}
        >
          <span aria-hidden="true">{preset.emoji}</span>
          <span className="truncate">{greeting}</span>
        </div>
      )}
    </>
  );
}
