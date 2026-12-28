import Image from 'next/image';
import Link from 'next/link';

/**
 * First screen: one full-bleed shoreline photograph with the words set over the
 * quietest part of it. Editorial direction: the photograph carries the page, a
 * single hairline in gold marks the kicker, and the type does the rest.
 *
 * Trips and Properties still carry identical weight, and on a phone both actions
 * come before the image has finished so neither journey needs a scroll to reach.
 */
export function Hero({
  kicker,
  title,
  tripsLabel,
  propertiesLabel,
  tripsHref,
  propertiesHref,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  tripsLabel: string;
  propertiesLabel: string;
  tripsHref: string;
  propertiesHref: string;
  image: string;
  imageAlt: string;
}) {
  const action =
    'inline-flex h-12 items-center justify-center px-7 text-label font-medium transition-colors duration-hover ease-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
  return (
    <section className="bg-brand-950">
      <div className="relative isolate h-[68vh] min-h-[460px] w-full overflow-hidden lg:h-[78vh]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Petrol scrim: the type sits where the gradient is deepest, so the
            contrast does not depend on the photograph behind it. */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/95 via-brand-950/60 to-brand-950/25" />
        <div className="relative mx-auto flex h-full max-w-container flex-col justify-end px-6 pb-10 lg:px-8 lg:pb-14">
          <span aria-hidden className="mb-5 block h-px w-14 bg-sunset-500" />
          <p className="text-overline uppercase tracking-[0.26em] text-sunset-500">{kicker}</p>
          <h1 className="display-hero mt-4 max-w-[18ch] font-serif font-medium text-cream">{title}</h1>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={tripsHref} className={`${action} bg-sunset-500 text-brand-900 hover:bg-sunset-300`}>
              {tripsLabel}
            </Link>
            <Link
              href={propertiesHref}
              className={`${action} border border-cream/60 text-cream hover:border-cream hover:bg-cream/10`}
            >
              {propertiesLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
