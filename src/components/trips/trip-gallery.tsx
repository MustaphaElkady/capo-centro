'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';

/**
 * Brief item 7: a mobile-friendly gallery with alt text.
 *
 * The owner controls the order (the order of the images list in the admin), the
 * visitor can move through it with a mouse, a keyboard or a swipe, and every
 * photo carries a real description instead of the file name. Photographs that
 * the owner has not captioned still get a useful alt from the listing title and
 * their position, never an empty string.
 */
export function TripGallery({
  images,
  captions,
  title,
  labels,
}: {
  images: string[];
  captions?: (string | null)[] | null;
  title: string;
  /** Plain strings only: a function cannot cross the server/client boundary. */
  labels: { open: string; close: string; next: string; previous: string; counterTemplate: string };
}) {
  const photos = images.filter(Boolean);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);

  const altFor = useCallback(
    (position: number) => {
      const caption = captions?.[position]?.trim();
      if (caption) return caption;
      return `${title} - photo ${position + 1}`;
    },
    [captions, title]
  );

  const step = useCallback(
    (delta: number) => {
      setIndex((current) => (current + delta + photos.length) % photos.length);
    },
    [photos.length]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, step]);

  useEffect(() => {
    if (!open) triggerRef.current?.focus();
  }, [open]);

  if (photos.length === 0) return null;

  const hero = photos[0];
  const rest = photos.slice(1, 3);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:col-span-2">
        <Image src={hero} alt={altFor(0)} fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" priority />
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            setIndex(0);
            setOpen(true);
          }}
          className="absolute bottom-3 end-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-brand-900 shadow-sm backdrop-blur transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          <Images className="h-4 w-4" aria-hidden />
          {labels.open}
        </button>
      </div>

      {rest.map((image, offset) => (
        <div key={image + offset} className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Image src={image} alt={altFor(offset + 1)} fill sizes="33vw" className="object-cover" />
        </div>
      ))}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex flex-col bg-brand-950/95 p-4 text-white"
          onTouchStart={(event) => {
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            const end = event.changedTouches[0]?.clientX ?? null;
            if (start !== null && end !== null && Math.abs(end - start) > 40) {
              step(end < start ? 1 : -1);
            }
            touchStart.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-white/80">
              {labels.counterTemplate.replace('{index}', String(index + 1)).replace('{total}', String(photos.length))}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label={labels.close}
              className="rounded-full bg-white/10 p-2 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={labels.previous}
              className="absolute start-0 rounded-full bg-white/10 p-3 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <div className="relative h-[70vh] w-full max-w-5xl">
              <Image
                src={photos[index]}
                alt={altFor(index)}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={labels.next}
              className="absolute end-0 rounded-full bg-white/10 p-3 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </div>

          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
            {photos.map((image, position) => (
              <button
                key={image + position}
                type="button"
                onClick={() => setIndex(position)}
                aria-label={altFor(position)}
                aria-current={position === index}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition ${
                  position === index ? 'ring-white' : 'ring-transparent hover:ring-white/40'
                }`}
              >
                <Image src={image} alt="" fill sizes="96px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
