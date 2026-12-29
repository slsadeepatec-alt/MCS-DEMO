import React from 'react';
import { MotionReveal } from './MotionReveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'group' | 'engineering' | 'travels' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'group',
  className = '',
}: SectionHeadingProps) {
  const eyebrowColor =
    theme === 'travels'
      ? 'text-[#0D9488]'
      : theme === 'dark'
        ? 'text-[#FF8A5C]'
        : theme === 'engineering'
          ? 'text-[#F15A24]'
          : 'text-[#274A9B]';

  const titleColor = theme === 'dark' ? 'text-white' : 'text-[#142747]';
  const descColor = theme === 'dark' ? 'text-slate-300' : 'text-[#667085]';

  return (
    <MotionReveal
      yOffset={14}
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-2.5 text-xs font-bold uppercase tracking-[0.2em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl leading-[1.18] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3.5 text-base leading-relaxed sm:text-lg ${descColor}`}>
          {description}
        </p>
      )}
    </MotionReveal>
  );
}
