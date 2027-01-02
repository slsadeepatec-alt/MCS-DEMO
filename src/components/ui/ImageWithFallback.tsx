'use client';

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { withBasePath } from '@/lib/base-path';

interface ImageWithFallbackProps extends Omit<ImageProps, 'src'> {
  src: string;
  fallbackText?: string;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackText,
  className = '',
  ...props
}: ImageWithFallbackProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (failedSrc === src || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-8 w-8 mb-2 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-500">
          {fallbackText ?? alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={withBasePath(src)}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(src)}
      {...props}
    />
  );
}
