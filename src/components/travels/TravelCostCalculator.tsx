'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  CheckCircle2,
  Mail,
  Sparkles,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { useCommerce } from '@/components/providers/CommerceProvider';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { useToast } from '@/components/ui/ToastProvider';
import {
  SITE_CONFIG,
  getMailtoUrl,
  getSecondaryWhatsAppUrl,
  getWhatsAppUrl,
} from '@/data/site-config';

interface TravelCostCalculatorProps {
  destinationId: string;
  destinationName: string;
}

type HotelTier = 'standard' | 'comfort' | 'luxury';

export function TravelCostCalculator({
  destinationId,
  destinationName,
}: TravelCostCalculatorProps) {
  const { getRateForDestination, applyCoupon } = useCommerce();
  const { showToast } = useToast();
  const rate = getRateForDestination(destinationId);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [days, setDays] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [hotelTier, setHotelTier] = useState<HotelTier>('comfort');
  const [includeGuide, setIncludeGuide] = useState(true);
  const [currencyView, setCurrencyView] = useState<'LKR' | 'USD'>('LKR');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [travelDate, setTravelDate] = useState('');

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const nights = Math.max(0, days - 1);

  const pricing = useMemo(() => {
    const adultRate = rate?.baseAdultRateLkr ?? 13500;
    const childRate = rate?.baseChildRateLkr ?? 7000;
    const hotelRate =
      hotelTier === 'luxury'
        ? (rate?.hotelPerNightLuxuryLkr ?? 48000)
        : hotelTier === 'comfort'
          ? (rate?.hotelPerNightComfortLkr ?? 24500)
          : (rate?.hotelPerNightStandardLkr ?? 14000);
    const transportRate = rate?.transportPerDayLkr ?? 16500;
    const guideRate = includeGuide ? (rate?.guidePerDayLkr ?? 9500) : 0;

    const activitySubtotal = (adults * adultRate + children * childRate) * days;
    const hotelSubtotal = nights * rooms * hotelRate;
    const transportSubtotal = days * transportRate;
    const guideSubtotal = days * guideRate;
    const originalTotal = activitySubtotal + hotelSubtotal + transportSubtotal + guideSubtotal;

    const couponResult = appliedCoupon
      ? applyCoupon(appliedCoupon, originalTotal, 'travels')
      : { valid: false, discountAmountLkr: 0, finalAmountLkr: originalTotal, message: '' };

    return {
      activitySubtotal,
      hotelSubtotal,
      transportSubtotal,
      guideSubtotal,
      originalTotal,
      discount: couponResult.valid ? couponResult.discountAmountLkr : 0,
      finalTotal: couponResult.valid ? couponResult.finalAmountLkr : originalTotal,
      usdRate: rate?.usdExchangeRate ?? 300,
    };
  }, [rate, adults, children, days, rooms, nights, hotelTier, includeGuide, appliedCoupon, applyCoupon]);

  const fmt = (lkr: number) =>
    currencyView === 'USD'
      ? `USD ${Math.round(lkr / pricing.usdRate).toLocaleString()}`
      : `LKR ${Math.round(lkr).toLocaleString()}`;

  const handleApplyCoupon = () => {
    const res = applyCoupon(couponInput, pricing.originalTotal, 'travels');
    if (res.valid && res.coupon) {
      setAppliedCoupon(res.coupon.code);
      setCouponMsg({ ok: true, text: res.message });
    } else {
      setAppliedCoupon(null);
      setCouponMsg({ ok: false, text: res.message });
    }
  };

  const buildSummaryText = () => {
    return [
      `Hello MCS Ceylon Travels,`,
      `I would like to request a confirmed quote for: ${destinationName}`,
      `Name: ${customerName || 'Not provided'}`,
      `Phone: ${customerPhone || 'Not provided'}`,
      `Email: ${customerEmail || 'Not provided'}`,
      `Preferred Date: ${travelDate || 'Flexible'}`,
      `Travellers: ${adults} Adult(s), ${children} Child(ren)`,
      `Duration: ${days} Day(s) / ${nights} Night(s)`,
      `Hotel Tier: ${hotelTier.toUpperCase()} (${rooms} room(s))`,
      `Private Guide: ${includeGuide ? 'Yes' : 'No'}`,
      `Estimated Subtotal: LKR ${pricing.originalTotal.toLocaleString()}`,
      ...(appliedCoupon
        ? [
            `Coupon Applied: ${appliedCoupon} (-LKR ${pricing.discount.toLocaleString()})`,
          ]
        : []),
      `Estimated Total: LKR ${pricing.finalTotal.toLocaleString()} (~USD ${Math.round(
        pricing.finalTotal / pricing.usdRate
      ).toLocaleString()})`,
    ].join('\n');
  };

  const logQuote = async (
    channel: 'whatsapp_primary' | 'whatsapp_secondary' | 'email'
  ) => {
    try {
      await fetch('/api/quotations/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          division: 'travels',
          channel,
          customerName: customerName.trim() || 'Travel Calculator Guest',
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim(),
          subject: `${destinationName} Tour Cost Estimate (${days} Days)`,
          summary: buildSummaryText(),
          destination: destinationName,
          guests: adults + children,
          days,
          couponCode: appliedCoupon || undefined,
          originalAmountLkr: pricing.originalTotal,
          discountAmountLkr: pricing.discount,
          finalAmountLkr: pricing.finalTotal,
        }),
      });
    } catch {
      // Non-blocking
    }
  };

  const sendVia = (channel: 'whatsapp_primary' | 'whatsapp_secondary' | 'email') => {
    const text = buildSummaryText();
    void logQuote(channel);
    if (channel === 'whatsapp_primary') {
      window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
      showToast({ title: 'Opening WhatsApp', message: 'Quote logged & opening WhatsApp (076 275 4503).', variant: 'success' });
    } else if (channel === 'whatsapp_secondary') {
      window.open(getSecondaryWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
      showToast({ title: 'Opening WhatsApp', message: 'Quote logged & opening WhatsApp (+94 77 402 6850).', variant: 'success' });
    } else {
      window.open(
        getMailtoUrl(
          SITE_CONFIG.travels.email,
          `Tour Quotation Request — ${destinationName}`,
          text
        ),
        '_self'
      );
      showToast({ title: 'Opening Email', message: 'Quote logged & opening Email client.', variant: 'success' });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      id="cost-calculator"
      className="relative mx-auto w-full overflow-hidden rounded-3xl border border-[#E6D5B8] bg-gradient-to-br from-white/95 via-[#F7F1E5]/70 to-teal-50/80 p-5 sm:p-8 shadow-lg backdrop-blur-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6D5B8] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F4C81] to-[#0D9488] text-white shadow-md">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F4C81]">
              {destinationName} Trip Cost Calculator
            </h2>
            <p className="text-xs sm:text-sm text-[#667085]">
              Estimate your journey cost instantly &amp; send directly to WhatsApp, Email &amp; our Admin Desk.
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl border border-[#E6D5B8] bg-white p-1 text-xs font-bold">
          {(['LKR', 'USD'] as const).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrencyView(cur)}
              className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                currencyView === cur
                  ? 'bg-[#0F4C81] text-white shadow-xs'
                  : 'text-[#0F4C81] hover:bg-slate-100'
              }`}
            >
              {cur}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <motion.div
          initial={{ opacity: 0, x: -20, y: 12 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-4"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="rounded-xl border border-white/70 bg-white/85 p-3 shadow-xs backdrop-blur">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                Adults
              </span>
              <input
                type="number"
                min={1}
                max={40}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full bg-transparent font-display text-lg font-bold text-[#0F4C81] focus:outline-none"
              />
            </label>
            <label className="rounded-xl border border-white/70 bg-white/85 p-3 shadow-xs backdrop-blur">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                Children
              </span>
              <input
                type="number"
                min={0}
                max={30}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-transparent font-display text-lg font-bold text-[#0F4C81] focus:outline-none"
              />
            </label>
            <label className="rounded-xl border border-white/70 bg-white/85 p-3 shadow-xs backdrop-blur">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                Days
              </span>
              <input
                type="number"
                min={1}
                max={21}
                value={days}
                onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full bg-transparent font-display text-lg font-bold text-[#0F4C81] focus:outline-none"
              />
            </label>
            <label className="rounded-xl border border-white/70 bg-white/85 p-3 shadow-xs backdrop-blur">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                Rooms
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={rooms}
                onChange={(e) => setRooms(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full bg-transparent font-display text-lg font-bold text-[#0F4C81] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/70 bg-white/85 p-3 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                Accommodation Tier
              </span>
              <div className="mt-2 flex gap-1.5">
                {(['standard', 'comfort', 'luxury'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setHotelTier(tier)}
                    className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-bold capitalize transition cursor-pointer ${
                      hotelTier === tier
                        ? 'bg-[#0D9488] text-white shadow-xs'
                        : 'bg-slate-100 text-[#19263A] hover:bg-slate-200'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIncludeGuide((v) => !v)}
              className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition cursor-pointer ${
                includeGuide
                  ? 'border-[#0D9488]/40 bg-teal-50/90 text-[#0F4C81]'
                  : 'border-white/70 bg-white/85 text-[#667085]'
              }`}
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider">
                  Dedicated Guide
                </div>
                <div className="text-[11px] opacity-80">
                  {fmt(rate?.guidePerDayLkr ?? 9500)} / day
                </div>
              </div>
              <CheckCircle2
                className={`h-5 w-5 ${includeGuide ? 'text-[#0D9488]' : 'text-slate-300'}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Your Name (optional)"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-[#19263A] focus:border-[#0D9488] focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-[#19263A] focus:border-[#0D9488] focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-[#19263A] focus:border-[#0D9488] focus:outline-none"
            />
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-[#19263A] focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          {/* Coupon Input */}
          <div className="rounded-xl border border-dashed border-[#0D9488]/40 bg-white/80 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F4C81]">
              <Tag className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
              <span>Have a Promo / Coupon Code?</span>
              <span className="ml-auto text-[11px] font-medium text-[#667085]">
                Try: SENIOR15 or MCS10
              </span>
            </div>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                placeholder="Enter code (e.g. SENIOR15)"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F4C81] focus:border-[#0D9488] focus:outline-none"
              />
              {appliedCoupon ? (
                <button
                  type="button"
                  onClick={() => {
                    setAppliedCoupon(null);
                    setCouponInput('');
                    setCouponMsg(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-200 px-3 py-2 text-xs font-bold text-[#19263A] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-bold text-white transition hover:bg-teal-600 cursor-pointer"
                >
                  Apply
                </button>
              )}
            </div>
            {couponMsg && (
              <p
                className={`mt-2 text-xs font-semibold ${
                  couponMsg.ok ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {couponMsg.text}
              </p>
            )}
          </div>
        </motion.div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, x: 20, y: 12 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0F4C81] via-[#0E5D7E] to-[#0D9488] p-5 text-white shadow-xl"
        >
          <div>
            <div className="flex items-center justify-between text-xs text-teal-100">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Live Estimate
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                {adults + children} Guests • {days}D/{nights}N
              </span>
            </div>

            <div className="mt-4 space-y-2 text-xs sm:text-sm border-b border-white/20 pb-4">
              <div className="flex justify-between">
                <span className="text-teal-100">Experience &amp; Excursions</span>
                <span className="font-semibold">{fmt(pricing.activitySubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-teal-100">
                  Accommodation ({nights}N × {rooms}R)
                </span>
                <span className="font-semibold">{fmt(pricing.hotelSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-teal-100">Private AC Transport ({days}D)</span>
                <span className="font-semibold">{fmt(pricing.transportSubtotal)}</span>
              </div>
              {includeGuide && (
                <div className="flex justify-between">
                  <span className="text-teal-100">Dedicated Guide ({days}D)</span>
                  <span className="font-semibold">{fmt(pricing.guideSubtotal)}</span>
                </div>
              )}
              {pricing.discount > 0 && (
                <div className="flex justify-between text-amber-200 font-bold">
                  <span>Coupon Discount ({appliedCoupon})</span>
                  <span>- {fmt(pricing.discount)}</span>
                </div>
              )}
            </div>

            <div className="mt-4">
              <div className="text-[11px] uppercase tracking-wider text-teal-100">
                Estimated Total
              </div>
              <div className="font-display text-3xl font-extrabold tracking-tight">
                {fmt(pricing.finalTotal)}
              </div>
              <p className="mt-1 text-[11px] text-teal-100/80">
                Indicative estimate only. Rates are configurable by MCS Ceylon Travels admin.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <button
              type="button"
              onClick={() => sendVia('whatsapp_primary')}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0b2e13] shadow-sm transition hover:brightness-105 cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp: {SITE_CONFIG.group.whatsappDisplay}</span>
            </button>
            <button
              type="button"
              onClick={() => sendVia('whatsapp_secondary')}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur transition hover:bg-white/25 cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp: {SITE_CONFIG.group.secondaryWhatsappDisplay}</span>
            </button>
            <button
              type="button"
              onClick={() => sendVia('email')}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0F4C81] transition hover:bg-[#F7F1E5] cursor-pointer"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Quote via Email</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
