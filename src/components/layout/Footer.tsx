'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { McsGroupLogo } from '@/components/ui/BrandMark';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';

function SocialSvg({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const SOCIAL_ICON_PATHS = {
  Facebook: 'M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z',
  Instagram: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  YouTube: 'M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z',
  LinkedIn: 'M6.5 8.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM5 10h3v9H5v-9zm5 0h2.9v1.2h.1c.4-.8 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.7V19h-3v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1-1.6 2.1V19h-3v-9z',
  TikTok: 'M14 3h2.6a4.8 4.8 0 0 0 3.4 3.4V9a7.3 7.3 0 0 1-3.4-.9v6.2a5.3 5.3 0 1 1-5.3-5.3c.4 0 .7 0 1 .1v2.7a2.6 2.6 0 1 0 1.7 2.5V3z',
} as const;

export function Footer() {
  const pathname = usePathname();
  const { cms } = useSiteCms();
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const configuredSocials = [
    { name: 'Facebook' as const, url: cms.contact.socialLinks.facebook },
    { name: 'Instagram' as const, url: cms.contact.socialLinks.instagram },
    { name: 'YouTube' as const, url: cms.contact.socialLinks.youtube },
    { name: 'LinkedIn' as const, url: cms.contact.socialLinks.linkedin },
    { name: 'TikTok' as const, url: cms.contact.socialLinks.tiktok },
  ].filter((item) => item.url.trim().length > 0);

  const waDigits = cms.contact.whatsappNumber.replace(/\D/g, '');
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`
    : getWhatsAppUrl(WHATSAPP_MESSAGES.general);
  const copyrightLine = cms.footer.copyrightText.replaceAll(
    '{year}',
    String(new Date().getFullYear())
  );

  return (
    <footer className="border-t border-slate-200 bg-[#142747] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-10 grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.25fr_0.85fr_1.15fr_1.15fr_1.15fr_1.4fr]">
          {/* Column 1: MCS GROUP */}
          <div className="col-span-2 md:col-span-3 xl:col-span-1 space-y-4">
            <Link href="/" className="inline-block">
              <McsGroupLogo inverted />
            </Link>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF8A5C]">
              {`“${cms.footer.tagline}”`}
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              {cms.footer.description}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {cms.footer.columnTitles.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {cms.footer.quickLinks.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/dg-engineering"
                  className="font-medium text-sky-300 hover:text-white transition-colors"
                >
                  D&amp;G Engineering (HVAC)
                </Link>
              </li>
              <li>
                <Link
                  href="/artha-academy"
                  className="font-medium text-red-300 hover:text-white transition-colors"
                >
                  Artha Academy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: MCS Engineering */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {cms.footer.columnTitles.engineering}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {cms.footer.engineeringLinks.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: MCS Ceylon Travels */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {cms.footer.columnTitles.travels}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {cms.footer.travelsLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={
                      item.highlight
                        ? 'font-medium text-teal-300 hover:text-white transition-colors'
                        : 'hover:text-white transition-colors'
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: MCS VitaNature */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {cms.footer.columnTitles.vitanature}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {cms.footer.vitanatureLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={
                      item.highlight
                        ? 'font-medium text-emerald-300 hover:text-white transition-colors'
                        : 'hover:text-white transition-colors'
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 6: Contact Information & Official Channels */}
          <div className="col-span-2 sm:col-span-1 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {cms.footer.columnTitles.contact}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]"
                  aria-hidden="true"
                />
                <span>{cms.contact.engineeringAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {cms.contact.engineeringPhones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="hover:text-white transition-colors"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${cms.contact.engineeringPrimaryEmail}`}
                    className="hover:text-white transition-colors break-words"
                  >
                    {cms.contact.engineeringPrimaryEmail}
                  </a>
                  <a
                    href={`mailto:${cms.contact.travelsEmail}`}
                    className="hover:text-white transition-colors break-words"
                  >
                    {cms.contact.travelsEmail}
                  </a>
                </div>
              </li>
            </ul>

            {/* Official WhatsApp & Configurable Social Media Channels */}
            <div className="pt-2 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Connect
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp MCS Group (${cms.contact.whatsappNumber})`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#15803D] px-3 text-xs font-semibold text-white hover:bg-[#166534] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                {configuredSocials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`MCS Group on ${social.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15 transition-colors"
                    >
                      <SocialSvg d={SOCIAL_ICON_PATHS[social.name]} />
                    </a>
                  ))}
              </div>
              {configuredSocials.length === 0 && (
                <p className="text-[11px] text-slate-400">
                  Additional social links will appear once official company URLs are configured.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p suppressHydrationWarning>{copyrightLine}</p>
            <p className="text-[11px] text-slate-400/90">
              Developed by{' '}
              <a
                href="https://hsadeepalakshan.github.io/portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-200 underline decoration-white/30 underline-offset-2 hover:text-[#FF8A5C] hover:decoration-[#FF8A5C] transition-colors"
              >
                ST
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link
              href="/privacy-policy#terms-review"
              className="hover:text-white transition-colors"
            >
              Terms (Draft for Review)
            </Link>
            {cms.footer.showAdminLink && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Admin Portal</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-2.5 py-1 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
