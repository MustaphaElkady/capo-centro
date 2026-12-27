import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Desert Soul lockup: the doorway-horizon symbol plus the wordmark set in Fraunces.
 * The symbol is a proposed identity drawn from the cues of the owner's badge; it is
 * not an approved logo and must not be presented as one.
 */
export function Logo({
  locale,
  className,
  tone = 'dark',
  showTagline = true,
}: {
  locale: string;
  className?: string;
  tone?: 'dark' | 'light';
  showTagline?: boolean;
}) {
  const light = tone === 'light';
  return (
    <Link
      href={`/${locale}`}
      className={cn('group flex min-h-11 items-center gap-2.5', className)}
      aria-label="Desert Soul"
    >
      <Image
        src={light ? '/brand/desert-soul-symbol-reverse.svg' : '/brand/desert-soul-symbol.svg'}
        alt=""
        width={36}
        height={36}
        priority
        className="h-9 w-9 shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-[19px] font-semibold tracking-[-0.01em]',
            light ? 'text-cream' : 'text-ink'
          )}
        >
          Desert Soul
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1 text-[10px] uppercase tracking-[0.18em]',
              light ? 'text-cream/70' : 'text-stone'
            )}
          >
            Red Sea &middot; Egypt
          </span>
        )}
      </span>
    </Link>
  );
}
