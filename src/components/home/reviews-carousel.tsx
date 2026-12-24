'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Stars } from '@/components/cards';
import { cn } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import type { Review } from '@/lib/types';

export function ReviewsCarousel({
  reviews,
  locale,
  labels,
}: {
  reviews: Review[];
  locale: Locale;
  labels: { verified: string; previous: string; next: string };
}) {
  const [index, setIndex] = useState(0);
  if (reviews.length === 0) return null;

  const perView = 1;
  const total = Math.max(1, Math.ceil(reviews.length / perView));
  const current = Math.min(index, total - 1);

  return (
    <div className="relative">
      <div className="grid gap-5 md:grid-cols-3">
        {reviews.slice(current * 3, current * 3 + 3).map((review) => (
          <figure key={review.id} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <Quote className="h-7 w-7 text-brand-200" aria-hidden />
            <blockquote className="mt-3 flex-1 text-sm leading-7 text-slate-600">{review.comment}</blockquote>
            <figcaption className="mt-5 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-brand-900">{review.author_name}</p>
                  <p className="text-xs text-slate-500">{labels.verified}</p>
                </div>
                <Stars rating={review.rating} />
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {total > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIndex((value) => (value - 1 + total) % total)}
            aria-label={labels.previous}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-brand-700 hover:bg-brand-50"
          >
            <ChevronLeft className="h-4 w-4 rtl:hidden" aria-hidden />
            <ChevronRight className="hidden h-4 w-4 rtl:block" aria-hidden />
          </button>
          {Array.from({ length: total }).map((_, dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setIndex(dot)}
              aria-label={`${dot + 1}`}
              className={cn('h-1.5 rounded-full transition-all', dot === current ? 'w-6 bg-brand-600' : 'w-1.5 bg-slate-300')}
            />
          ))}
          <button
            type="button"
            onClick={() => setIndex((value) => (value + 1) % total)}
            aria-label={labels.next}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-brand-700 hover:bg-brand-50"
          >
            <ChevronRight className="h-4 w-4 rtl:hidden" aria-hidden />
            <ChevronLeft className="hidden h-4 w-4 rtl:block" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
