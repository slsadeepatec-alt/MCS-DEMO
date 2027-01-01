'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  ChevronDown,
  ChevronRight,
  Compass,
  GraduationCap,
  Home,
  Info,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Wind,
  Wrench,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { McsGroupLogo } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG, WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';
import { AnnouncementBar, useSiteCms } from '@/components/providers/SiteCmsProvider';

const BUSINESS_DROPDOWN = {
  engineering: {
    title: 'MCS Engineering',
    subtitle: 'MEP, Civil, Solar & Maintenance',
    links: [
      { label: 'Overview', href: '/engineering' },
      { label: 'Services', href: '/engineering/services' },
      { label: 'Projects', href: '/engineering/projects' },
      { label: 'Request a Quote', href: '/contact?division=engineering#enquiry-form' },
    ],
  },
  travels: {
    title: 'MCS Ceylon Travels',
    subtitle: 'Sri Lanka Tourism & Senior Tours',
    links: [
      { label: 'Overview', href: '/travels' },
      { label: 'Travel Services', href: '/travels/services' },
      { label: 'Destinations', href: '/travels/destinations' },
      { label: 'Tour Packages', href: '/travels/packages' },
      { label: 'Senior Citizen Tourism', href: '/travels/senior-tourism' },
    ],
  },
  vitanature: {
    title: 'MCS VitaNature',
    subtitle: 'Natural Foods & Wellness',
    links: [
      { label: 'Overview', href: '/vitanature' },
      { label: 'Dried Fruits', href: '/vitanature/products/dried-fruits' },
      { label: 'Fruit Powders', href: '/vitanature/products/fruit-powders' },
      { label: 'Green Nutrition', href: '/vitanature/products/green-nutrition' },
      { label: 'Herbal Wellness', href: '/vitanature/products/herbal-wellness' },
      { label: 'Markets & Export', href: '/vitanature/markets' },
      { label: 'Quality & Safety', href: '/vitanature/quality' },
      { label: 'Product Enquiry', href: '/vitanature/enquiry' },
    ],
  },
  dgEngineering: {
    title: 'D&G Engineering',
    subtitle: 'HVAC Design, Installation & Commissioning',
    href: '/dg-engineering',
  },
  arthaAcademy: {
    title: 'Artha Academy',
    subtitle: 'Math (Grades 6–11) & AC/Electrical Courses',
    href: '/artha-academy',
  },
};

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { cms } = useSiteCms();
  const [openDropdownPath, setOpenDropdownPath] = useState<string | null>(null);
  const [openServicesPath, setOpenServicesPath] = useState<string | null>(null);
  const [openMobilePath, setOpenMobilePath] = useState<string | null>(null);
  const [expandedDivision, setExpandedDivision] = useState<'engineering' | 'travels' | 'vitanature' | null>('engineering');
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideQuickNav, setHideQuickNav] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const quickNavScrollRef = useRef<HTMLElement>(null);
  const dropdownHoverAt = useRef<number>(0);
  const servicesHoverAt = useRef<number>(0);
  const lastScrollY = useRef<number>(0);

  const dropdownOpen = openDropdownPath === pathname;
  const servicesOpen = openServicesPath === pathname;
  const mobileOpen = openMobilePath === pathname;

  const setDropdownOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenDropdownPath((prev) => {
      const current = prev === pathname;
      const resolved = typeof next === 'function' ? next(current) : next;
      return resolved ? pathname : null;
    });
  };

  const setServicesOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenServicesPath((prev) => {
      const current = prev === pathname;
      const resolved = typeof next === 'function' ? next(current) : next;
      return resolved ? pathname : null;
    });
  };

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenMobilePath((prev) => {
      const current = prev === pathname;
      const resolved = typeof next === 'function' ? next(current) : next;
      return resolved ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      if (y < 40) {
        setHideQuickNav(false);
      } else if (y > lastScrollY.current + 8) {
        setHideQuickNav(true);
      } else if (y < lastScrollY.current - 8) {
        setHideQuickNav(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdownPath(null);
      }
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setOpenServicesPath(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdownPath(null);
        setOpenServicesPath(null);
        setOpenMobilePath(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const container = quickNavScrollRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[aria-current="page"]');
    if (activeEl) {
      const targetLeft =
        activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    }
  }, [pathname, reduceMotion]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const primaryPhone = cms.contact.engineeringPhones[0] ?? SITE_CONFIG.engineering.phones[0];
  const waDigits = cms.contact.whatsappNumber.replace(/\D/g, '');
  const waTravelsHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(WHATSAPP_MESSAGES.travels)}`
    : getWhatsAppUrl(WHATSAPP_MESSAGES.travels);

  const primaryNavLinks = cms.header.navLinks.filter((link) => link.visible !== false);
  const topLeftLinks = primaryNavLinks.slice(0, 2);
  const divisionNavLinks = primaryNavLinks.slice(2, -1);
  const endNavLinks = primaryNavLinks.length > 2 ? [primaryNavLinks[primaryNavLinks.length - 1]] : [];

  const getAccentClasses = (accent?: 'blue' | 'teal' | 'green' | 'orange') => {
    if (accent === 'teal') {
      return {
        activeText: 'text-[#0D9488]',
        pillBg: 'bg-[#0D9488]/10',
        hoverText: 'hover:text-[#0D9488]',
        quickActive: 'bg-[#0D9488]',
        quickInactive: 'bg-white text-[#0F4C81] border border-[#E6D5B8] hover:border-[#0D9488]',
      };
    }
    if (accent === 'green') {
      return {
        activeText: 'text-[#2E7D32]',
        pillBg: 'bg-[#2E7D32]/10',
        hoverText: 'hover:text-[#2E7D32]',
        quickActive: 'bg-[#2E7D32]',
        quickInactive: 'bg-white text-[#174D32] border border-[#79A94B]/40 hover:border-[#2E7D32]',
      };
    }
    if (accent === 'orange') {
      return {
        activeText: 'text-[#F15A24]',
        pillBg: 'bg-[#F15A24]/10',
        hoverText: 'hover:text-[#F15A24]',
        quickActive: 'bg-[#F15A24]',
        quickInactive: 'bg-white text-[#F15A24] border border-[#F15A24]/30 hover:bg-orange-50',
      };
    }
    return {
      activeText: 'text-[#274A9B]',
      pillBg: 'bg-[#274A9B]/10',
      hoverText: 'hover:text-[#274A9B]',
      quickActive: 'bg-[#274A9B]',
      quickInactive: 'bg-white text-[#19263A] border border-slate-200/80 hover:border-[#274A9B]',
    };
  };

  const getQuickIcon = (href: string) => {
    if (href === '/') return Home;
    if (href.startsWith('/engineering')) return Building2;
    if (href.startsWith('/travels')) return Compass;
    if (href.startsWith('/vitanature')) return Leaf;
    if (href.startsWith('/about')) return Info;
    if (href.startsWith('/contact')) return Phone;
    return Compass;
  };

  return (
    <>
      <AnnouncementBar />

      {/* Top Utility Bar (Hidden on narrow mobile to maximize reading space) */}
      {cms.header.showTopUtilityBar && (
        <div className="hidden sm:block border-b border-slate-800/40 bg-[#142747] text-slate-200">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 text-[11px] sm:px-6 sm:text-xs lg:px-8">
            <p className="hidden lg:block font-medium tracking-wide text-slate-300 truncate">
              <span>{`${cms.contact.groupName} — Sri Lanka · `}</span>
              <span className="text-white">{cms.header.topUtilityTagline}</span>
            </p>
            <p className="lg:hidden font-semibold tracking-wide text-slate-200 truncate">
              <span>{cms.contact.groupName}</span>
              <span className="hidden min-[380px]:inline text-slate-400"> · Sri Lanka</span>
            </p>

            <div className="flex items-center gap-3 sm:gap-4 lg:gap-5 shrink-0">
              <a
                href={primaryPhone.href}
                className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap"
              >
                <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#F15A24] shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Eng:</span>
                <span>{primaryPhone.display}</span>
              </a>
              <a
                href={`mailto:${cms.contact.engineeringPrimaryEmail}`}
                className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5 text-[#FF8A5C] shrink-0" aria-hidden="true" />
                <span>{cms.contact.engineeringPrimaryEmail}</span>
              </a>
              <a
                href={waTravelsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">
                  WhatsApp: {cms.contact.whatsappDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}

      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          isScrolled
            ? 'border-slate-200 bg-white/98 shadow-md backdrop-blur-md'
            : 'border-slate-200/90 bg-white/95 backdrop-blur-md'
        }`}
      >
        {/* Main Sticky Navigation */}
        <div className="mx-auto flex h-12 sm:h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 lg:px-6">
          <Link
            href="/"
            aria-label="MCS Group Home"
            className="rounded-lg focus-visible:outline-offset-4 shrink-0"
          >
            <McsGroupLogo />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 min-w-0">
            {topLeftLinks.map((navLink) => {
              const colors = getAccentClasses(navLink.accent);
              const active = isActive(navLink.href);
              return (
                <Link
                  key={navLink.id}
                  href={navLink.href}
                  className={`relative isolate whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-2 text-[13px] font-semibold transition-colors ${
                    active ? colors.activeText : `text-[#19263A] hover:bg-slate-100 ${colors.hoverText}`
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-pill"
                      className={`pointer-events-none absolute inset-0 z-0 rounded-lg ${colors.pillBg}`}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 36, mass: 0.75 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{navLink.label}</span>
                </Link>
              );
            })}

            {/* Our Businesses Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => {
                dropdownHoverAt.current = Date.now();
                setDropdownOpen(true);
              }}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => {
                  if (dropdownOpen && Date.now() - dropdownHoverAt.current < 450) {
                    return;
                  }
                  setDropdownOpen((prev) => !prev);
                }}
                className={`relative isolate whitespace-nowrap inline-flex items-center gap-1 rounded-lg px-2 xl:px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive('/engineering') || isActive('/travels') || isActive('/vitanature')
                    ? 'text-[#274A9B]'
                    : 'text-[#19263A] hover:bg-slate-100 hover:text-[#274A9B]'
                }`}
              >
                {(isActive('/engineering') || isActive('/travels') || isActive('/vitanature')) && (
                  <motion.span
                    layoutId="desktop-nav-active-pill"
                    className="pointer-events-none absolute inset-0 z-0 rounded-lg bg-[#274A9B]/10 xl:hidden"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 460, damping: 36, mass: 0.75 }
                    }
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">Our Businesses</span>
                <ChevronDown
                  className={`relative z-10 h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div className="animate-dropdown-in absolute left-1/2 top-full z-50 w-[760px] -translate-x-1/2 pt-2">
                  <div className="grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
                    <div className="rounded-xl bg-[#F5F7FB] p-4">
                      <div className="flex items-center gap-2 text-[#274A9B]">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        <span className="font-display text-sm font-bold">
                          {BUSINESS_DROPDOWN.engineering.title}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {BUSINESS_DROPDOWN.engineering.subtitle}
                      </p>
                      <ul className="mt-3 space-y-1">
                        {BUSINESS_DROPDOWN.engineering.links.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#19263A] hover:bg-white hover:text-[#274A9B] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-[#F7F1E5]/70 p-4">
                      <div className="flex items-center gap-2 text-[#0D9488]">
                        <Compass className="h-4 w-4" aria-hidden="true" />
                        <span className="font-display text-sm font-bold text-[#0F4C81]">
                          {BUSINESS_DROPDOWN.travels.title}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {BUSINESS_DROPDOWN.travels.subtitle}
                      </p>
                      <ul className="mt-3 space-y-1">
                        {BUSINESS_DROPDOWN.travels.links.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#19263A] hover:bg-white hover:text-[#0D9488] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-[#F7F9F2] p-4 border border-[#E9DDC7]">
                      <div className="flex items-center gap-2 text-[#2E7D32]">
                        <Leaf className="h-4 w-4" aria-hidden="true" />
                        <span className="font-display text-sm font-bold text-[#174D32]">
                          {BUSINESS_DROPDOWN.vitanature.title}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {BUSINESS_DROPDOWN.vitanature.subtitle}
                      </p>
                      <ul className="mt-3 space-y-1">
                        {BUSINESS_DROPDOWN.vitanature.links.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#233126] hover:bg-white hover:text-[#2E7D32] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                      <Link
                        href={BUSINESS_DROPDOWN.dgEngineering.href}
                        className="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-2.5 transition-colors hover:border-[#0284C7] hover:bg-sky-50"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7] text-white">
                          <Wind className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-[#142747]">
                            {BUSINESS_DROPDOWN.dgEngineering.title}
                          </p>
                          <p className="text-[11px] text-[#667085] truncate">
                            {BUSINESS_DROPDOWN.dgEngineering.subtitle}
                          </p>
                        </div>
                      </Link>
                      <Link
                        href={BUSINESS_DROPDOWN.arthaAcademy.href}
                        className="flex items-center gap-3 rounded-xl border border-red-100 bg-red-50/50 px-4 py-2.5 transition-colors hover:border-[#DC2626] hover:bg-red-50"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-[#142747]">
                            {BUSINESS_DROPDOWN.arthaAcademy.title}
                          </p>
                          <p className="text-[11px] text-[#667085] truncate">
                            {BUSINESS_DROPDOWN.arthaAcademy.subtitle}
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {divisionNavLinks.map((navLink) => {
              const colors = getAccentClasses(navLink.accent);
              const active = isActive(navLink.href);
              return (
                <Link
                  key={navLink.id}
                  href={navLink.href}
                  className={`relative isolate hidden xl:inline-block whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-semibold transition-colors ${
                    active ? colors.activeText : `text-[#19263A] hover:bg-slate-100 ${colors.hoverText}`
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-pill"
                      className={`pointer-events-none absolute inset-0 z-0 rounded-lg ${colors.pillBg}`}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 36, mass: 0.75 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{navLink.label}</span>
                </Link>
              );
            })}

            {/* Services Quick Dropdown */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => {
                servicesHoverAt.current = Date.now();
                setServicesOpen(true);
              }}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => {
                  if (servicesOpen && Date.now() - servicesHoverAt.current < 450) {
                    return;
                  }
                  setServicesOpen((prev) => !prev);
                }}
                className={`whitespace-nowrap inline-flex items-center gap-1 rounded-lg px-2 xl:px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive('/engineering/services') || isActive('/travels/services')
                    ? 'bg-[#274A9B]/10 text-[#274A9B]'
                    : 'text-[#19263A] hover:bg-slate-100 hover:text-[#274A9B]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div className="animate-dropdown-in absolute right-0 top-full z-50 w-64 pt-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xl space-y-1">
                    <Link
                      href="/engineering/services"
                      className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#142747] hover:bg-[#F5F7FB] hover:text-[#274A9B]"
                    >
                      Engineering Services
                    </Link>
                    <Link
                      href="/travels/services"
                      className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#0F4C81] hover:bg-[#F7F1E5] hover:text-[#0D9488]"
                    >
                      Travel Services
                    </Link>
                    <Link
                      href="/vitanature/products"
                      className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#174D32] hover:bg-[#F7F9F2] hover:text-[#2E7D32]"
                    >
                      VitaNature Categories
                    </Link>
                    <Link
                      href="/engineering/projects"
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-[#667085] hover:bg-slate-50 hover:text-[#142747]"
                    >
                      Engineering Projects
                    </Link>
                    <Link
                      href="/travels/destinations"
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-[#667085] hover:bg-slate-50 hover:text-[#0D9488]"
                    >
                      Sri Lanka Destinations
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {endNavLinks.map((navLink) => {
              const colors = getAccentClasses(navLink.accent);
              const active = isActive(navLink.href);
              return (
                <Link
                  key={navLink.id}
                  href={navLink.href}
                  className={`relative isolate whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-2 text-[13px] font-semibold transition-colors ${
                    active ? colors.activeText : `text-[#19263A] hover:bg-slate-100 ${colors.hoverText}`
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-pill"
                      className={`pointer-events-none absolute inset-0 z-0 rounded-lg ${colors.pillBg}`}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 36, mass: 0.75 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{navLink.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop / Mobile CTAs + Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('mcs:open-search'))}
              aria-label="Search website (Ctrl + K)"
              title="Search (Ctrl + K)"
              className="hidden md:inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/90 px-2.5 py-2 text-xs font-semibold text-[#667085] transition hover:border-[#274A9B]/50 hover:bg-white hover:text-[#142747] cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 text-[#274A9B] shrink-0" aria-hidden="true" />
              <span className="hidden 2xl:inline">Search</span>
              <kbd className="hidden 2xl:inline rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-500 border border-slate-200">
                Ctrl K
              </kbd>
            </button>
            {cms.header.showCtaButton && (
              <>
                <div className="hidden sm:block">
                  <Button
                    href={cms.header.ctaHref}
                    variant="accent"
                    size="sm"
                    className="whitespace-nowrap !px-3.5"
                  >
                    {cms.header.ctaLabel}
                  </Button>
                </div>
                <Link
                  href={cms.header.ctaHref}
                  className="hidden min-[360px]:inline-flex sm:hidden items-center justify-center rounded-lg bg-[#F15A24] px-3 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#D94A18]"
                >
                  Enquire
                </Link>
              </>
            )}

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-bold text-[#142747] shadow-2xs hover:bg-slate-50 lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <>
                  <Menu className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span className="hidden min-[420px]:inline sm:inline">Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Quick-Switch Navigation Strip (Auto-collapses on scroll down for maximum reading space) */}
        <div
          className={`relative w-full overflow-hidden border-t border-slate-100 bg-slate-50/95 transition-all duration-200 lg:hidden ${
            hideQuickNav ? 'max-h-0 opacity-0 border-t-transparent pointer-events-none' : 'max-h-12 opacity-100'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent"
          />
          <nav
            ref={quickNavScrollRef}
            aria-label="Quick division navigation"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-1.5 pr-9 sm:px-6"
          >
            {cms.header.quickNavItems
              .filter((item) => item.visible !== false)
              .map((item) => {
                const active = isActive(item.href);
                const Icon = getQuickIcon(item.href);
                const colors = getAccentClasses(item.accent);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative isolate inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] sm:px-3 sm:text-xs font-semibold whitespace-nowrap transition-colors ${
                      active ? 'text-white' : colors.quickInactive
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="quick-nav-active-pill"
                        className={`pointer-events-none absolute inset-0 z-0 rounded-full shadow-2xs ${colors.quickActive}`}
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 460, damping: 38, mass: 0.75 }
                        }
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                  </Link>
                );
              })}
          </nav>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Drawer (Rendered outside <header> so backdrop-blur never clips fixed positioning) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="animate-drawer-in fixed inset-0 z-50 flex flex-col bg-slate-50 lg:hidden"
        >
          {/* Drawer Top Bar */}
          <div className="flex h-15 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-2xs">
            <Link
              href="/"
              aria-label="MCS Group Home"
              onClick={() => setOpenMobilePath(null)}
            >
              <McsGroupLogo />
            </Link>
            <div className="flex items-center gap-2">
              <a
                href={SITE_CONFIG.engineering.phones[0].href}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-[#142747]"
              >
                <Phone className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                <span>Call</span>
              </a>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpenMobilePath(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#142747] hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Links Body */}
          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          >
            {/* Primary Top Links */}
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/"
                onClick={() => setOpenMobilePath(null)}
                className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-sm font-semibold transition-colors ${
                  isActive('/')
                    ? 'border-[#274A9B] bg-[#274A9B] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-[#19263A]'
                }`}
              >
                <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Home</span>
              </Link>
              <Link
                href="/about"
                onClick={() => setOpenMobilePath(null)}
                className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-sm font-semibold transition-colors ${
                  isActive('/about')
                    ? 'border-[#274A9B] bg-[#274A9B] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-[#19263A]'
                }`}
              >
                <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>About MCS Group</span>
              </Link>
            </div>

            <p className="pt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#667085] px-1">
              Our Businesses (3 Divisions)
            </p>

            {/* Accordion 1: MCS Engineering */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <button
                type="button"
                aria-expanded={expandedDivision === 'engineering'}
                onClick={() =>
                  setExpandedDivision((prev) =>
                    prev === 'engineering' ? null : 'engineering'
                  )
                }
                className="flex w-full items-center justify-between gap-3 bg-[#F5F7FB] px-4 py-3.5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#274A9B] text-white">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-[#142747]">
                      MCS Engineering
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      MEP, Civil Construction, Solar &amp; Maintenance
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#274A9B] transition-transform ${
                    expandedDivision === 'engineering' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {expandedDivision === 'engineering' && (
                <ul className="grid grid-cols-2 gap-1.5 p-3">
                  {BUSINESS_DROPDOWN.engineering.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenMobilePath(null)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-[#19263A] hover:bg-[#F5F7FB] hover:text-[#274A9B]"
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Accordion 2: MCS Ceylon Travels */}
            <div className="overflow-hidden rounded-2xl border border-[#E6D5B8] bg-white shadow-2xs">
              <button
                type="button"
                aria-expanded={expandedDivision === 'travels'}
                onClick={() =>
                  setExpandedDivision((prev) =>
                    prev === 'travels' ? null : 'travels'
                  )
                }
                className="flex w-full items-center justify-between gap-3 bg-[#F7F1E5]/80 px-4 py-3.5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-white">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-[#0F4C81]">
                      MCS Ceylon Travels
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      Sri Lanka Tours &amp; Senior Citizen Travel
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#0D9488] transition-transform ${
                    expandedDivision === 'travels' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {expandedDivision === 'travels' && (
                <ul className="grid grid-cols-2 gap-1.5 p-3">
                  {BUSINESS_DROPDOWN.travels.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenMobilePath(null)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-[#19263A] hover:bg-[#F7F1E5]/60 hover:text-[#0D9488]"
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Accordion 3: MCS VitaNature */}
            <div className="overflow-hidden rounded-2xl border border-[#E9DDC7] bg-white shadow-2xs">
              <button
                type="button"
                aria-expanded={expandedDivision === 'vitanature'}
                onClick={() =>
                  setExpandedDivision((prev) =>
                    prev === 'vitanature' ? null : 'vitanature'
                  )
                }
                className="flex w-full items-center justify-between gap-3 bg-[#F7F9F2] px-4 py-3.5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2E7D32] text-white">
                    <Leaf className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-display text-sm font-bold text-[#174D32]">
                        MCS VitaNature
                      </p>
                      <span className="rounded-full bg-[#FFF8E8] border border-[#E5B847] px-2 py-0.5 text-[10px] font-bold text-[#174D32]">
                        Proposed
                      </span>
                    </div>
                    <p className="text-[11px] text-[#667085]">
                      Natural Foods, Powders &amp; Export
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#2E7D32] transition-transform ${
                    expandedDivision === 'vitanature' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {expandedDivision === 'vitanature' && (
                <ul className="grid grid-cols-2 gap-1.5 p-3">
                  {BUSINESS_DROPDOWN.vitanature.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenMobilePath(null)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-[#233126] hover:bg-[#F7F9F2] hover:text-[#2E7D32]"
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* D&G Engineering & Artha Academy Direct Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link
                href="/dg-engineering"
                onClick={() => setOpenMobilePath(null)}
                className="flex items-center gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-left"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0284C7] text-white">
                  <Wind className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold text-[#142747]">
                    D&amp;G Engineering
                  </p>
                  <p className="text-[11px] text-[#667085] truncate">
                    HVAC Design &amp; Commissioning
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              </Link>
              <Link
                href="/artha-academy"
                onClick={() => setOpenMobilePath(null)}
                className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50/60 px-4 py-3 text-left"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] text-white">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold text-[#142747]">
                    Artha Academy
                  </p>
                  <p className="text-[11px] text-[#667085] truncate">
                    Math &amp; Technical Courses
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
              </Link>
            </div>

            {/* Utility Quick Links */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/engineering/services"
                onClick={() => setOpenMobilePath(null)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#142747]"
              >
                <Wrench className="h-3.5 w-3.5 text-[#274A9B]" aria-hidden="true" />
                <span>All Services</span>
              </Link>
              <Link
                href="/travels/destinations"
                onClick={() => setOpenMobilePath(null)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F4C81]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>Destinations</span>
              </Link>
            </div>
          </nav>

          {/* Sticky Bottom Action Dock */}
          <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3.5 space-y-2 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
            <div className="grid grid-cols-2 gap-2.5">
              <Button
                href="/contact"
                onClick={() => setOpenMobilePath(null)}
                variant="accent"
                size="md"
                className="w-full"
              >
                Contact Us
              </Button>
              <Button
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                external
                variant="whatsapp"
                size="md"
                iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                className="w-full"
              >
                WhatsApp
              </Button>
            </div>
            <p className="text-center text-[11px] text-[#667085]">
              No 108/B, Colombo Road, Polgahawela · +94 76 275 4503
            </p>
          </div>
        </div>
      )}
    </>
  );
}
