import { cn } from '@/lib/utils';

export function Section({
  children,
  className,
  tone = 'canvas',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'canvas' | 'white' | 'sand';
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-24 py-16 md:py-24',
        tone === 'white' && 'bg-paper',
        tone === 'sand' && 'bg-sand-100',
        tone === 'canvas' && 'bg-paper',
        className
      )}
    >
      <div className="mx-auto max-w-container px-6 lg:px-8">{children}</div>
    </section>
  );
}

/**
 * Editorial section heading: a numbered label on a hairline, the title set in
 * the display serif at the left edge. The rule runs to the end of the row so
 * each section reads as a spread in a printed guide.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  index,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  index?: string;
}) {
  return (
    <div className={cn('mb-10 md:mb-12', align === 'center' ? 'mx-auto max-w-2xl text-center' : 'text-start')}>
      <div
        className={cn(
          'flex items-center gap-4 border-t border-line pt-4',
          align === 'center' && 'justify-center'
        )}
      >
        {index && <span className="section-index shrink-0">{index}</span>}
        {eyebrow && <p className="eyebrow shrink-0">{eyebrow}</p>}
        {align === 'start' && <span aria-hidden className="hidden h-px flex-1 bg-line sm:block" />}
      </div>
      <h2 className="mt-5 max-w-[26ch] scroll-mt-28 font-serif text-heading font-medium text-brand-900 text-balance md:text-display-l">
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mt-4 max-w-measure text-body text-stone', align === 'center' && 'mx-auto')}>{subtitle}</p>
      )}
    </div>
  );
}
