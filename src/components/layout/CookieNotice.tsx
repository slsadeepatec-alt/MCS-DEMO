'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';

const COOKIE_DISMISSED_KEY = 'mcs_privacy_notice_ack';

export function CookieNotice() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const { cms } = useSiteCms();

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        if (!window.localStorage.getItem(COOKIE_DISMISSED_KEY)) {
          setVisible(true);
        }
      } catch {
        setVisible(false);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  if (!visible || pathname.startsWith('/admin') || !cms.features.showCookieNotice) return null;

  return (
    <div
      role="region"
      aria-label="Privacy and essential cookies notice"
      className="mcs-cookie-notice fixed bottom-16 left-3 right-3 md:bottom-4 sm:left-4 sm:right-auto sm:max-w-md z-30 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-3.5 sm:p-4 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#274A9B]" aria-hidden="true" />
        <div className="space-y-2 text-xs text-[#667085]">
          <p className="font-semibold text-[#142747]">Privacy &amp; Essential Cookies</p>
          <p>
            This website uses only strictly essential security and session storage. No third-party advertising or tracking cookies are enabled.{' '}
            <Link href="/privacy-policy" className="font-semibold text-[#274A9B] underline">
              Privacy Policy
            </Link>
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => {
                try {
                  window.localStorage.setItem(COOKIE_DISMISSED_KEY, '1');
                } catch {
                  // Ignore storage errors
                }
                setVisible(false);
              }}
              className="rounded-lg bg-[#274A9B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3A7E] cursor-pointer"
            >
              Acknowledge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
