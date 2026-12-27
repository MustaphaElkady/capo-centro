'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { cn, whatsappLink } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';

export interface Slide {
  title: string;
  text: string;
  image: string;
  href: string;
  cta: string;
  whatsapp: string;
}

export function HeroCarousel({
  slides,
  whatsappNumber,
  locale,
  labels,
}: {
  slides: Slide[];
  whatsappNumber: string;
  locale: Locale;
  labels: { previous: string; next: string; slide: string; whatsapp: string };
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      className="relative h-[520px] w-full overflow-hidden bg-brand-900 md:h-[600px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      aria-roledescription="carousel"
    >
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.title}
          className={cn(
            'absolute inset-0 transition-opacity duration-700',
            slideIndex === index ? 'opacity-100' : 'pointer-events-none opacity-0'
          )}
          aria-hidden={slideIndex !== index}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={slideIndex === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-900/30 bg-gradient-to-r from-brand-900/85 via-brand-900/55 to-brand-900/15 rtl:bg-gradient-to-l" />
          <div className="container relative flex h-full flex-col justify-center">
            <div className="max-w-xl text-white">
              {slideIndex === 0 ? (
                <h1 className="font-serif text-[44px] font-medium leading-[48px] tracking-[-0.020em] text-cream md:text-display-xl md:leading-[58px]">
                  {slide.title}
                </h1>
              ) : (
                // One h1 per page: the other slides stay visually identical but are not
                // headings, so a screen reader and a crawler see a single document title.
                <p className="font-serif text-[44px] font-medium leading-[48px] tracking-[-0.020em] text-cream md:text-display-xl md:leading-[58px]">
                  {slide.title}
                </p>
              )}
              <p className="mt-4 max-w-lg text-lead text-cream/90">{slide.text}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={slide.href}
                  className="inline-flex h-12 items-center rounded-control bg-sunset-700 px-6 text-label font-medium tracking-[0.02em] text-cream transition hover:bg-sunset-500"
                >
                  {slide.cta}
                </Link>
                <a
                  href={whatsappLink(whatsappNumber, slide.title)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-12 items-center gap-2 rounded-control px-6 text-label font-medium tracking-[0.02em] text-cream underline-offset-4 hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {labels.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-6 start-0 end-0">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => go(slideIndex)}
                aria-label={`${labels.slide} ${slideIndex + 1} / ${slides.length}`}
                aria-current={slideIndex === index}
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  slideIndex === index ? 'w-8 bg-white' : 'w-3 bg-white/50 hover:bg-white/80'
                )}
              />
            ))}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <button type="button" onClick={() => go(index - 1)} aria-label={labels.previous} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/10">
              <ChevronLeft className="h-5 w-5 rtl:hidden" aria-hidden />
              <ChevronRight className="hidden h-5 w-5 rtl:block" aria-hidden />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={labels.next} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/10">
              <ChevronRight className="h-5 w-5 rtl:hidden" aria-hidden />
              <ChevronLeft className="hidden h-5 w-5 rtl:block" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
