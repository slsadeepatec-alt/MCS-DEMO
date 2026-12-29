'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Images, Leaf, Package, Plus } from 'lucide-react';
import { VitaNatureProduct } from '@/types';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { useVitaNatureBasket } from '@/components/providers/VitaNatureBasketProvider';
import { useToast } from '@/components/ui/ToastProvider';

interface VitaNatureProductCardProps {
  product: VitaNatureProduct;
  index?: number;
}

export function VitaNatureProductCard({
  product,
  index = 0,
}: VitaNatureProductCardProps) {
  const { addItem, openBasket } = useVitaNatureBasket();
  const { showToast } = useToast();
  const uniqueImages = Array.from(
    new Set([product.image, ...(product.gallery ?? [])].filter(Boolean))
  );
  const photoCount = uniqueImages.length;
  const hasPrice =
    typeof product.priceLkr === 'number' && Number.isFinite(product.priceLkr) && product.priceLkr > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 4) * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#79A94B]/30 bg-white shadow-sm transition-shadow duration-300 hover:border-[#2E7D32]/60 hover:shadow-xl"
    >
      <Link
        href={`/vitanature/products/${product.slug}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
      >
        {/* Cover Packaging Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#FFFDF7] via-[#F7F9F2] to-[#EEF4E5]">
          <ImageWithFallback
            src={product.image}
            alt={product.imageAlt || product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Subtle shine sweep on hover */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

          {/* Top badges */}
          <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#174D32]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFF8E8] shadow-sm backdrop-blur-sm">
              <Leaf className="h-3 w-3 text-[#E5B847]" aria-hidden="true" />
              {product.productForm}
            </span>
            {photoCount > 1 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-bold text-[#174D32] shadow-sm backdrop-blur-sm">
                <Images className="h-3 w-3 text-[#2E7D32]" aria-hidden="true" />
                {photoCount}
              </span>
            )}
          </div>

          {/* Net weight pill */}
          {product.netWeight && (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#142747] shadow-sm backdrop-blur-sm">
              <Package className="h-3 w-3 text-[#2E7D32]" aria-hidden="true" />
              {product.netWeight}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#79A94B]">
            {product.categoryName}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#174D32] transition-colors group-hover:text-[#2E7D32]">
            {product.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#667085]">
            {product.shortDescription}
          </p>

          {/* Price + Action Footer */}
          <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-4 mt-5">
            <div>
              {hasPrice ? (
                <>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#667085]">
                    Price
                  </p>
                  <p className="font-display text-lg font-extrabold text-[#142747]">
                    {product.currency || 'LKR'}{' '}
                    {Number(product.priceLkr).toLocaleString()}
                  </p>
                </>
              ) : (
                <p className="text-xs font-semibold text-[#667085]">
                  Request quote
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label={`Add ${product.name} to enquiry basket`}
                title="Add to Enquiry Basket"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addItem(product, 1);
                  showToast({
                    variant: 'success',
                    title: 'Added to Enquiry Basket',
                    message: `${product.name} added — send all items in one WhatsApp quote.`,
                  });
                  openBasket();
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#79A94B]/40 bg-[#F7F9F2] text-[#174D32] transition hover:bg-[#174D32] hover:text-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2E7D32] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all duration-300 group-hover:bg-[#174D32] group-hover:shadow-md">
                <span>View Details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
