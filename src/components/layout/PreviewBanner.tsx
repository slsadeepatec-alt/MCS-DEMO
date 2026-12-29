'use client';

import { FlaskConical, X } from 'lucide-react';
import { useState } from 'react';

export function PreviewBanner() {
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <div className="bg-amber-400 text-[#142747] text-[11px] sm:text-xs font-bold px-3 sm:px-6 py-1.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
          <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">MCS GROUP – PREVIEW VERSION (DEMO MODE)</span>
        </span>
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="underline shrink-0 cursor-pointer"
        >
          Details
        </button>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Preview environment notice"
      className="border-b border-amber-300 bg-amber-100 text-[#142747]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 py-1.5 sm:px-6 sm:py-2 text-[11px] sm:text-xs lg:px-8">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 min-w-0">
          <span className="inline-flex max-w-full items-center gap-1 rounded-md bg-amber-400 px-2 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wide text-[#142747]">
            <FlaskConical className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">PREVIEW VERSION · DEMO</span>
            <span className="hidden sm:inline">MCS GROUP WEBSITE – PREVIEW VERSION</span>
          </span>
          <p className="font-medium text-amber-950 leading-snug">
            <span className="sm:hidden">Test build using demo data only.</span>
            <span className="hidden sm:inline">
              This website is currently being tested. Some functions use demo data and do not process real enquiries or bookings.
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimize preview notice"
          className="rounded-md p-1 text-amber-900 hover:bg-amber-200 cursor-pointer shrink-0"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
