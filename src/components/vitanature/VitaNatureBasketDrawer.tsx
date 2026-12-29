'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useVitaNatureBasket } from '@/components/providers/VitaNatureBasketProvider';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { getWhatsAppUrl } from '@/data/site-config';

export function VitaNatureBasketDrawer() {
  const {
    items,
    totalCount,
    subtotalLkr,
    isOpen,
    openBasket,
    closeBasket,
    updateQty,
    removeItem,
    clearBasket,
  } = useVitaNatureBasket();
  const [note, setNote] = useState('');

  const waText = [
    'Hello MCS VitaNature, I would like to enquire about these products:',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name}${item.netWeight ? ` (${item.netWeight})` : ''} × ${item.quantity} = LKR ${(item.priceLkr * item.quantity).toLocaleString()}`
    ),
    `Estimated Subtotal: LKR ${subtotalLkr.toLocaleString()}`,
    note.trim() ? `Note: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <>
      {/* Floating Basket Chip (when items > 0) */}
      <AnimatePresence>
        {totalCount > 0 && !isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            type="button"
            onClick={openBasket}
            aria-label={`Open enquiry basket (${totalCount} items)`}
            className="fixed bottom-20 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#174D32] px-4 py-2.5 text-xs font-bold text-white shadow-xl ring-2 ring-[#E5B847]/70 transition hover:bg-[#2E7D32] md:bottom-6 md:left-6 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#E5B847]" aria-hidden="true" />
            <span>Enquiry Basket</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E5B847] px-1.5 text-[11px] font-extrabold text-[#142747]">
              {totalCount}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Slide-Over Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[65] flex justify-end bg-slate-950/55 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeBasket();
            }}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="VitaNature Enquiry Basket"
            >
              <div className="flex items-center justify-between border-b border-slate-100 bg-[#174D32] px-5 py-4 text-white">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-[#E5B847]" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold">
                    Enquiry Basket ({totalCount})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeBasket}
                  aria-label="Close basket"
                  className="rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {items.length === 0 ? (
                  <div className="py-16 text-center text-sm text-[#667085]">
                    Your enquiry basket is empty. Add any VitaNature products to request a combined WhatsApp quote.
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-[#E9DDC7] bg-[#F7F9F2]/60 p-3"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#174D32]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#667085]">
                          LKR {item.priceLkr.toLocaleString()}
                          {item.netWeight ? ` · ${item.netWeight}` : ''}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-300 bg-white text-[#142747] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold text-[#142747]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-300 bg-white text-[#142747] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="space-y-3 border-t border-slate-200 bg-[#F7F9F2] p-5">
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note (delivery city, wholesale qty, discount code...)"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#142747] focus:border-[#2E7D32] focus:outline-none"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                      Estimated Subtotal
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#142747]">
                      LKR {subtotalLkr.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={getWhatsAppUrl(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#166534]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={clearBasket}
                      className="rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-[#667085] hover:text-red-600 cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
