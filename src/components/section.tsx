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
        'scroll-mt-24 py-24 md:py-16',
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

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
}) {
  return (
    <div className={cn('mb-10 max-w-2xl', align === 'center' ? 'mx-auto text-center' : 'text-start')}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 scroll-mt-28 font-serif text-heading font-medium text-brand-900">{title}</h2>
      {subtitle && <p className="mt-3 text-body text-stone">{subtitle}</p>}
    </div>
  );
}
