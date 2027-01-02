'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUp, Building2, Compass, GraduationCap, Leaf, Wind, X } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';

export function FloatingActions() {
  const pathname = usePathname();
  const { cms } = useSiteCms();
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/admin') || !cms.features.showFloatingWhatsApp) {
    return null;
  }

  const waUrl = (msg: string) => {
    const digits = cms.contact.whatsappNumber.replace(/\D/g, '');
    return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(msg)}` : getWhatsAppUrl(msg);
  };

  return (
    <div className="mcs-floating-actions fixed bottom-14 right-3 md:bottom-5 md:right-5 z-40 flex flex-col items-end gap-2.5 sm:gap-3">
      {menuOpen && (
        <div className="w-[calc(100vw-1.75rem)] max-w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <div>
              <p className="font-display text-sm font-bold text-[#142747]">
                Chat on WhatsApp
              </p>
              <p className="text-xs text-[#667085]">{cms.contact.whatsappNumber}</p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close WhatsApp options"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 space-y-2">
            <a
              href={waUrl(WHATSAPP_MESSAGES.engineering)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F5F7FB] p-3 text-left transition-colors hover:border-[#274A9B]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#274A9B] text-white">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#142747]">MCS Engineering</p>
                <p className="text-xs text-[#667085]">MEP, Civil, Solar &amp; Quotes</p>
              </div>
            </a>

            <a
              href={waUrl(WHATSAPP_MESSAGES.travels)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F7F1E5]/70 p-3 text-left transition-colors hover:border-[#0D9488]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] text-white">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#142747]">MCS Ceylon Travels</p>
                <p className="text-xs text-[#667085]">Sri Lanka &amp; Senior Tours</p>
              </div>
            </a>

            <a
              href={waUrl(WHATSAPP_MESSAGES.vitanature)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#E9DDC7] bg-[#F7F9F2] p-3 text-left transition-colors hover:border-[#2E7D32]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2E7D32] text-white">
                <Leaf className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#174D32]">MCS VitaNature</p>
                <p className="text-xs text-[#667085]">Natural Foods (Proposed)</p>
              </div>
            </a>

            <a
              href={waUrl(WHATSAPP_MESSAGES.dgEngineering)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-left transition-colors hover:border-[#0284C7]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0284C7] text-white">
                <Wind className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#142747]">D&amp;G Engineering</p>
                <p className="text-xs text-[#667085]">HVAC Design &amp; Commissioning</p>
              </div>
            </a>

            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.arthaAcademy, '+94767670510')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50/60 p-3 text-left transition-colors hover:border-[#DC2626]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#142747]">Artha Academy</p>
                <p className="text-xs text-[#667085]">Math &amp; Courses · 076 767 0510</p>
              </div>
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#142747] shadow-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Open WhatsApp quick enquiry menu"
          className="group inline-flex h-11 md:h-13 items-center justify-center rounded-full bg-[#15803D] px-3 md:px-3.5 hover:px-5 focus-visible:px-5 text-sm font-semibold text-white shadow-xl hover:bg-[#166534] transition-all duration-300 cursor-pointer"
        >
          <WhatsAppIcon className="h-5 w-5 md:h-6 md:w-6 shrink-0" />
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
              menuOpen
                ? 'ml-2 max-w-[120px] opacity-100'
                : 'max-w-0 opacity-0 group-hover:ml-2 group-hover:max-w-[120px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[120px] group-focus-visible:opacity-100'
            }`}
          >
            WhatsApp Us
          </span>
        </button>
      </div>
    </div>
  );
}
