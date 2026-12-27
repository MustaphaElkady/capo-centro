import Image from 'next/image';
import Link from 'next/link';

/**
 * First screen: one wide shoreline photograph with the words in a solid ivory block.
 * Trips and Properties carry identical weight, and on a phone both actions come
 * before the image so neither journey needs a scroll to reach.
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
    'inline-flex h-12 items-center justify-center rounded-control px-6 text-label font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
  return (
    <section className="bg-paper">
      <div className="grid items-stretch lg:grid-cols-2">
        <div className="order-1 flex flex-col justify-center bg-brand-700 px-6 py-12 lg:px-14 lg:py-20">
          <p className="text-overline uppercase tracking-[0.18em] text-sunset-500">{kicker}</p>
          <h1 className="mt-4 max-w-[20ch] font-serif text-[36px] font-medium leading-[1.06] tracking-[-0.02em] text-cream sm:text-[44px] lg:text-[56px]">
            {title}
          </h1>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={tripsHref} className={`${action} bg-sunset-500 text-brand-700 hover:bg-sunset-300`}>
              {tripsLabel}
            </Link>
            <Link href={propertiesHref} className={`${action} border border-cream/70 text-cream hover:border-cream hover:bg-brand-800`}>
              {propertiesLabel}
            </Link>
          </div>
        </div>
        <div className="relative order-2 min-h-[260px] sm:min-h-[360px] lg:min-h-[520px]">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
