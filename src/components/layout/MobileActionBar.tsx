'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, Search } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';

export function MobileActionBar() {
  const pathname = usePathname();
  const { cms } = useSiteCms();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const primaryPhone = cms.contact.engineeringPhones[0]?.href ?? 'tel:+94762754503';
  const waHref = getWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 px-2 py-2 shadow-[0_-4px_20px_rgba(20,39,71,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1.5">
        <a
          href={primaryPhone}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold text-[#142747] transition active:bg-slate-100"
        >
          <Phone className="h-4 w-4 text-[#274A9B]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#15803D]/10 py-1.5 text-[10px] font-bold text-[#15803D] transition active:bg-[#15803D]/20"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('mcs:open-search'))}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold text-[#142747] transition active:bg-slate-100 cursor-pointer"
        >
          <Search className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
          <span>Search</span>
        </button>

        <Link
          href="/contact#enquiry-form"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#142747] py-1.5 text-[10px] font-bold text-white transition active:bg-[#274A9B]"
        >
          <Mail className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
      </div>
    </nav>
  );
}
