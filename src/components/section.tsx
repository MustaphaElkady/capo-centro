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
        'section',
        tone === 'white' && 'bg-white',
        tone === 'sand' && 'bg-sand-50',
        tone === 'canvas' && 'bg-canvas',
        className
      )}
    >
      <div className="container">{children}</div>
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
      <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base leading-7 text-slate-600">{subtitle}</p>}
    </div>
  );
}
