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
    <section className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-container items-stretch px-0 lg:grid-cols-2">
        <div className="order-1 flex flex-col justify-center px-6 py-10 lg:px-10 lg:py-20">
          <p className="text-overline uppercase tracking-[0.18em] text-lagoon-600">{kicker}</p>
          <h1 className="mt-3 max-w-[18ch] font-serif text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[42px] lg:text-[52px]">
            {title}
          </h1>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={tripsHref} className={`${action} bg-brand-700 text-cream hover:bg-brand-500`}>
              {tripsLabel}
            </Link>
            <Link href={propertiesHref} className={`${action} border border-brand-700 text-brand-700 hover:bg-sand-100`}>
              {propertiesLabel}
            </Link>
          </div>
        </div>
        <div className="relative order-2 min-h-[280px] lg:min-h-[440px]">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
