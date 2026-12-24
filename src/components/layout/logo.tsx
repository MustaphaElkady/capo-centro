import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ locale, className, compact }: { locale: string; className?: string; compact?: boolean }) {
  return (
    <Link href={`/${locale}`} className={cn('group flex min-h-11 items-center', className)} aria-label="Capo Centro">
      <span className="hidden sm:inline-flex">
        <Image
          src="/brand/capo-centro-logo-primary.svg"
          alt=""
          width={168}
          height={50}
          priority
          className="h-[50px] w-auto max-w-none"
        />
      </span>
      <span className="sm:hidden">
        <Image src="/brand/capo-centro-mark.svg" alt="" width={44} height={44} priority />
      </span>
      {compact && <span className="sr-only">Capo Centro</span>}
    </Link>
  );
}
