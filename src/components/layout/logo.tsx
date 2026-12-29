import Link from 'next/link';
import { cn } from '@/lib/utils';

/**
 * Desert Soul lockup, built from the approved DS monogram supplied by the owner.
 *
 * The symbol is the flat gold mark on petrol (or petrol on ivory). No shadow, no
 * gradient, no surrounding badge. Three variants: horizontal for the header and
 * footer, stacked for social previews, icon-only where the wordmark would not fit.
 */
export function Logo({
  locale,
  className,
  tone = 'gold',
  variant = 'horizontal',
}: {
  locale: string;
  className?: string;
  /** gold: gold mark and wordmark on petrol. petrol: petrol on ivory. */
  tone?: 'gold' | 'petrol';
  variant?: 'horizontal' | 'stacked' | 'icon';
}) {
  const mark = tone === 'gold' ? '/brand/ds-mark-gold.svg' : '/brand/ds-mark-petrol.svg';
  const wordColour = tone === 'gold' ? 'text-sunset-500' : 'text-brand-700';
  const markSize =
    variant === 'icon' ? 'h-8 w-auto lg:h-[42px]' : 'h-8 w-auto lg:h-[42px]';

  const wordmark = (
    <span className="flex shrink-0 flex-col gap-1 whitespace-nowrap">
      <span
        className={cn(
          'whitespace-nowrap font-sans text-[13px] font-medium uppercase leading-none tracking-[0.13em] lg:text-[15px]',
          wordColour
        )}
      >
        Desert Soul
      </span>
      {/* The descriptor is part of the lockup: lighter and smaller than the wordmark, never equal to it. */}
      <span
        className={cn(
          'whitespace-nowrap font-sans text-[8.5px] font-normal uppercase leading-none tracking-[0.13em] lg:text-[9.5px]',
          tone === 'gold' ? 'text-sunset-500/80' : 'text-brand-700/75'
        )}
      >
        Tours &amp; Properties
      </span>
    </span>
  );

  return (
    <Link
      href={`/${locale}`}
      className={cn(
        'group inline-flex min-h-11 shrink-0 items-center',
        variant === 'stacked' ? 'flex-col gap-3' : 'gap-3',
        className
      )}
      aria-label="Desert Soul, home"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={mark} alt="" width={42} height={51} className={cn(markSize, 'shrink-0')} />
      {variant !== 'icon' && wordmark}
    </Link>
  );
}
