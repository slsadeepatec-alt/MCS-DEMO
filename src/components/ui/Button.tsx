import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import React from 'react';

type ButtonVariant =
  | 'primary'
  | 'navy'
  | 'accent'
  | 'teal'
  | 'vitanature'
  | 'gold'
  | 'whatsapp'
  | 'outline'
  | 'outline-light'
  | 'ghost'
  | 'danger';

type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  isLoading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  'aria-label'?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#274A9B] text-white hover:bg-[#1E3A7E] shadow-sm hover:shadow-md border border-transparent',
  navy:
    'bg-[#142747] text-white hover:bg-[#0D1B33] shadow-sm hover:shadow-md border border-transparent',
  accent:
    'bg-[#F15A24] text-white hover:bg-[#D94A18] shadow-sm hover:shadow-md border border-transparent',
  teal:
    'bg-[#0D9488] text-white hover:bg-[#0B7B71] shadow-sm hover:shadow-md border border-transparent',
  vitanature:
    'bg-[#2E7D32] text-white hover:bg-[#174D32] shadow-sm hover:shadow-md border border-transparent',
  gold:
    'bg-[#E5B847] text-[#174D32] hover:bg-[#D4A736] shadow-sm hover:shadow-md border border-transparent',
  whatsapp:
    'bg-[#15803D] text-white hover:bg-[#166534] shadow-sm hover:shadow-md border border-transparent',
  outline:
    'bg-white text-[#19263A] border border-slate-300 hover:border-[#274A9B] hover:text-[#274A9B] hover:bg-slate-50',
  'outline-light':
    'bg-white/10 text-white border border-white/40 hover:bg-white hover:text-[#142747] backdrop-blur-sm',
  ghost:
    'bg-transparent text-[#19263A] hover:bg-slate-100 border border-transparent',
  danger:
    'bg-red-600 text-white hover:bg-red-700 border border-transparent shadow-sm',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-sm gap-1.5 rounded-lg',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base gap-2 rounded-xl',
  lg: 'min-h-[52px] px-7 py-3.5 text-base gap-2.5 rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  isLoading = false,
  iconLeft,
  iconRight,
  ...rest
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none cursor-pointer';
  const classes = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('href' in rest && rest.href) {
    const { href, external, onClick, 'aria-label': ariaLabel } = rest;
    if (external || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
          className={classes}
        >
          {iconLeft}
          <span>{children}</span>
          {iconRight}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {iconLeft}
        <span>{children}</span>
        {iconRight}
      </Link>
    );
  }

  const { disabled, type = 'button', ...buttonRest } = rest as ButtonAsButton;
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={classes}
      {...buttonRest}
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : iconLeft}
      <span>{children}</span>
      {!isLoading && iconRight}
    </button>
  );
}
