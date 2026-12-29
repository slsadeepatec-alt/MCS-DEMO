'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Leaf,
  Package,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { VitaNatureProduct } from '@/types';
import { usePreviewCatalog } from '@/components/providers/PreviewCatalogProvider';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { CouponBox } from '@/components/ui/CouponBox';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { ProductEnquiryForm } from '@/components/forms/ProductEnquiryForm';
import { VitaNatureProductCard } from '@/components/vitanature/VitaNatureProductCard';
import { getWhatsAppUrl } from '@/data/site-config';

interface VitaNatureProductDetailClientProps {
  initialProduct: VitaNatureProduct;
}

export function VitaNatureProductDetailClient({
  initialProduct,
}: VitaNatureProductDetailClientProps) {
  const { getProductBySlug, getProductsByCategory } = usePreviewCatalog();
  const product = getProductBySlug(initialProduct.slug) ?? initialProduct;
  const relatedProducts = getProductsByCategory(product.categorySlug).filter(
    (p) => p.slug !== product.slug
  );

  const images = Array.from(
    new Set([product.image, ...(product.gallery ?? [])].filter(Boolean))
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [currencyView, setCurrencyView] = useState<'LKR' | 'USD'>('LKR');
  const USD_RATE = 300;
  const [discountResult, setDiscountResult] = useState<{
    code: string | null;
    discountLkr: number;
    finalLkr: number;
  }>({
    code: null,
    discountLkr: 0,
    finalLkr: typeof product.priceLkr === 'number' ? product.priceLkr : 0,
  });

  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const hasPrice =
    typeof product.priceLkr === 'number' &&
    Number.isFinite(product.priceLkr) &&
    product.priceLkr > 0;
  const basePrice = hasPrice ? Number(product.priceLkr) : 0;
  const finalPrice = discountResult.code ? discountResult.finalLkr : basePrice;

  const goPrev = useCallback(() => {
    setActiveImageIdx((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setActiveImageIdx((i) => (i + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const safeIdx = Math.min(activeImageIdx, Math.max(0, images.length - 1));

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };
  const onTouchEnd = () => {
    if (touchStartX.current === null) return;
    if (touchDeltaX.current > 45) goPrev();
    else if (touchDeltaX.current < -45) goNext();
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  const specs = [
    { label: 'Product Form', value: product.productForm },
    {
      label: 'Net Weight / Pack Size',
      value: product.netWeight || 'Confirmed on commercial release',
    },
    {
      label: 'Packaging Format',
      value: product.packagingDetails || 'Confirmed on commercial release',
    },
    {
      label: 'Storage Guidance',
      value: product.storageInformation || 'Store in a cool, dry place',
    },
    {
      label: 'Batch & Traceability',
      value: product.batchTraceability || 'Batch coded upon manufacturing',
    },
    {
      label: 'Market Availability',
      value: product.marketAvailability.replace(/_/g, ' '),
    },
  ];

  const whatsAppText = [
    `Hello MCS VitaNature, I would like to enquire about *${product.name}* (${product.categoryName}).`,
    hasPrice ? `Listed Price: ${product.currency || 'LKR'} ${basePrice.toLocaleString()}` : null,
    discountResult.code
      ? `Discount Code Applied: ${discountResult.code} (Discount: LKR ${discountResult.discountLkr.toLocaleString()}, Estimated Final: LKR ${finalPrice.toLocaleString()})`
      : null,
    product.netWeight ? `Pack Size: ${product.netWeight}` : null,
    'Please share availability and order details.',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <>
      <div className="grid w-full min-w-0 gap-6 sm:gap-8 lg:grid-cols-12 items-start overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 w-full max-w-full lg:col-span-6 space-y-3 sm:space-y-4"
        >
          <div
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            className="group relative aspect-[4/3] w-full max-w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E9DDC7] bg-gradient-to-br from-[#FFFDF7] via-white to-[#EEF4E5] shadow-md"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={images[safeIdx]}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28 }}
                className="relative h-full w-full cursor-zoom-in"
                onClick={() => setLightboxOpen(true)}
              >
                <ImageWithFallback
                  src={images[safeIdx]}
                  alt={`${product.name} - photo ${safeIdx + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-3 sm:p-5"
                />
              </motion.div>
            </AnimatePresence>

            {safeIdx === 0 && (
              <span className="pointer-events-none absolute left-2.5 top-2.5 sm:left-4 sm:top-4 inline-flex items-center gap-1 rounded-full bg-[#174D32]/90 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FFF8E8] shadow-sm">
                <Package className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#E5B847]" aria-hidden="true" />
                Packaging Cover
              </span>
            )}

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen product image"
              className="absolute right-2.5 top-2.5 sm:right-4 sm:top-4 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/95 text-[#174D32] shadow-md transition hover:scale-105 hover:bg-[#174D32] hover:text-white cursor-pointer"
            >
              <Expand className="h-4 w-4" aria-hidden="true" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous product image"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/90 text-[#174D32] shadow-md transition hover:bg-[#174D32] hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next product image"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/90 text-[#174D32] shadow-md transition hover:bg-[#174D32] hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </button>
              </>
            )}

            <span className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-4 rounded-full bg-black/60 px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold text-white backdrop-blur-sm">
              {safeIdx + 1} / {images.length}
            </span>
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`relative aspect-square overflow-hidden rounded-2xl border-2 bg-white transition-all cursor-pointer ${
                    idx === safeIdx
                      ? 'border-[#2E7D32] ring-2 ring-[#2E7D32]/25 scale-[1.02]'
                      : 'border-[#E9DDC7] opacity-75 hover:opacity-100'
                  }`}
                >
                  <ImageWithFallback
                    src={src}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                  {idx === 0 && (
                    <span className="absolute bottom-1 left-1 right-1 rounded bg-[#174D32]/85 px-1 py-0.5 text-center text-[9px] font-bold uppercase text-white">
                      Pack
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="min-w-0 w-full max-w-full lg:col-span-6 space-y-5 sm:space-y-6"
        >
          <div className="w-full min-w-0 rounded-2xl sm:rounded-3xl border border-[#79A94B]/30 bg-white p-4 sm:p-6 lg:p-8 shadow-sm space-y-5 overflow-hidden">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#2E7D32]/10 px-3 py-1 text-xs font-bold text-[#174D32]">
                <Leaf className="h-3.5 w-3.5 text-[#2E7D32]" aria-hidden="true" />
                {product.categoryName}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E8] border border-[#E5B847]/50 px-3 py-1 text-xs font-bold text-[#174D32]">
                <Package className="h-3.5 w-3.5 text-[#B48A1E]" aria-hidden="true" />
                {product.productForm}
              </span>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#174D32]">
                {product.name}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#233126]">
                {product.description}
              </p>
            </div>

            <div className="min-w-0 w-full rounded-2xl border border-[#79A94B]/35 bg-gradient-to-br from-[#F7F9F2] to-[#FFFDF5] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                    {discountResult.code ? 'Discounted Price' : 'Unit Price'}
                  </p>
                  {hasPrice ? (
                    <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-3xl font-extrabold text-[#142747]">
                        {currencyView === 'USD'
                          ? `USD ${(finalPrice / USD_RATE).toFixed(2)}`
                          : `${product.currency || 'LKR'} ${finalPrice.toLocaleString()}`}
                      </span>
                      {discountResult.code && (
                        <span className="text-sm font-semibold text-[#667085] line-through">
                          {currencyView === 'USD'
                            ? `USD ${(basePrice / USD_RATE).toFixed(2)}`
                            : `${product.currency || 'LKR'} ${basePrice.toLocaleString()}`}
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="mt-1 font-display text-xl font-bold text-[#142747]">
                      Contact for Latest Pricing
                    </p>
                  )}
                  {product.netWeight && (
                    <p className="mt-0.5 text-xs font-medium text-[#667085]">
                      Per {product.netWeight}
                      {currencyView === 'USD' ? ' · Indicative export rate (LKR 300/USD)' : ''}
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2">
                  {hasPrice && (
                    <div
                      className="inline-flex rounded-full border border-[#79A94B]/40 bg-white p-0.5 text-[11px] font-bold"
                      role="group"
                      aria-label="Currency toggle"
                    >
                      <button
                        type="button"
                        onClick={() => setCurrencyView('LKR')}
                        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                          currencyView === 'LKR'
                            ? 'bg-[#174D32] text-white'
                            : 'text-[#667085] hover:text-[#142747]'
                        }`}
                      >
                        LKR
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrencyView('USD')}
                        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                          currencyView === 'USD'
                            ? 'bg-[#174D32] text-white'
                            : 'text-[#667085] hover:text-[#142747]'
                        }`}
                      >
                        USD
                      </button>
                    </div>
                  )}
                  {discountResult.code && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                      Saved LKR {discountResult.discountLkr.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              {hasPrice && (
                <CouponBox
                  basePriceLkr={basePrice}
                  label="Have a Discount Code? (Try VITA12 or MCS10)"
                  onApply={setDiscountResult}
                />
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setEnquiryOpen((v) => !v)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D32] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#174D32] cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#E5B847]" aria-hidden="true" />
                <span>{enquiryOpen ? 'Hide Enquiry Form' : 'Send Product Enquiry'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={getWhatsAppUrl(whatsAppText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#15803D] bg-white px-5 py-3.5 text-sm font-bold text-[#15803D] transition hover:bg-[#15803D] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </motion.a>
            </div>

            {product.ingredients && (
              <div className="min-w-0 w-full rounded-2xl bg-[#FFF8E8] p-3.5 sm:p-4 border border-[#E9DDC7]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#174D32]">
                  Declared Ingredients
                </p>
                <p className="mt-1 text-sm text-[#233126] break-words">{product.ingredients}</p>
              </div>
            )}

            <dl className="grid min-w-0 gap-4 sm:grid-cols-2 border-t border-slate-100 pt-5">
              {specs.map((spec) => (
                <div key={spec.label} className="min-w-0">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#142747] capitalize break-words">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {product.variants.length > 0 && (
              <div className="border-t border-slate-100 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                  Available Pack Variants
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <li
                      key={variant}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9F2] px-3 py-1.5 text-xs font-semibold text-[#174D32] border border-[#79A94B]/30"
                    >
                      <Package className="h-3.5 w-3.5" aria-hidden="true" />
                      {variant}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.nutritionalInformation && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#174D32]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Nutritional Notes
                </p>
                <p className="mt-1 text-sm text-[#233126]">
                  {product.nutritionalInformation}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {enquiryOpen && (
          <motion.div
            key="preview-enquiry-panel"
            initial={{ opacity: 0, height: 0, y: -12 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -12 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-2">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32]/10 px-3 py-1 text-xs font-bold text-[#174D32]">
                  <Sparkles className="h-3.5 w-3.5 text-[#2E7D32]" aria-hidden="true" />
                  Quick Enquiry · {product.name}
                  {discountResult.code ? ` · Code: ${discountResult.code}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#667085] border border-slate-200 hover:text-[#142747] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Close
                </button>
              </div>
              <ProductEnquiryForm
                defaultCategory={product.categorySlug}
                defaultProductName={product.name}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-2xl border border-[#E9DDC7] bg-white p-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#667085]">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E7D32]" aria-hidden="true" />
          <span>
            Want to test editing this product&rsquo;s price, title, description, cover photo, or discount codes?
          </span>
        </div>
        <Button href="/admin" variant="vitanature" size="sm">
          Open Admin Panel Demo
        </Button>
      </div>

      {relatedProducts.length > 0 && (
        <div className="border-t border-[#E9DDC7] pt-10 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E7D32]">
                More in {product.categoryName}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#174D32]">
                Related Products
              </h3>
            </div>
            <Link
              href={`/vitanature/products/${product.categorySlug}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E7D32] hover:text-[#174D32]"
            >
              View All
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.slice(0, 4).map((rel, idx) => (
              <VitaNatureProductCard key={rel.id} product={rel} index={idx} />
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxOpen(false);
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}
            <motion.div
              key={`lb-${safeIdx}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              className="relative h-[80vh] w-full max-w-5xl"
            >
              <ImageWithFallback
                src={images[safeIdx]}
                alt={`${product.name} full view ${safeIdx + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md">
              {product.name} · {safeIdx + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
