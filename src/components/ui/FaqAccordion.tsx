'use client';

import { useState } from 'react';
import { ChevronDown, MessageSquareQuote } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-semibold text-[#142747] hover:bg-slate-50 transition-colors"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#274A9B] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-[#667085]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export interface VerifiedTestimonial {
  id: string;
  author: string;
  division: string;
  quote: string;
}

/**
 * Displays verified client feedback when approved records exist in the database,
 * without inventing fabricated testimonials.
 */
export function TestimonialSection({
  testimonials = [],
}: {
  testimonials?: VerifiedTestimonial[];
}) {
  if (testimonials.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F5F7FB] p-8 text-center">
        <MessageSquareQuote
          className="mx-auto h-8 w-8 text-[#274A9B]/70"
          aria-hidden="true"
        />
        <p className="mt-3 font-display text-base font-semibold text-[#142747]">
          Verified Client Reviews
        </p>
        <p className="mt-1 max-w-lg mx-auto text-sm text-[#667085]">
          Verified customer feedback will be published here once approved through the administration dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((item) => (
        <blockquote
          key={item.id}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-sm leading-relaxed text-[#19263A]">&ldquo;{item.quote}&rdquo;</p>
          <footer className="mt-4 text-xs font-semibold text-[#274A9B]">
            {item.author} · {item.division}
          </footer>
        </blockquote>
      ))}
    </div>
  );
}
