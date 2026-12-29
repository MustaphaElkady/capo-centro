import type { Locale } from '@/i18n/routing';

/**
 * schema.org builders for the public pages. Everything here comes from data the
 * site actually holds: no rating, no availability and no address is invented,
 * because a wrong claim in structured data is a claim to a search engine.
 */

type ItineraryDay = { day: number; title: string; description: string };

export function touristTripSchema(input: {
  siteUrl: string;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  images: string[];
  price: number | null;
  currency: string | null;
  durationDays: number;
  destinationName: string | null;
  itinerary: ItineraryDay[];
}) {
  const url = `${input.siteUrl}/${input.locale}/trips/${input.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: input.title,
    description: input.description.slice(0, 300),
    url,
    image: input.images.map((image) => `${input.siteUrl}${image}`).slice(0, 3),
    touristType: 'Small group',
    ...(input.itinerary.length
      ? {
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: input.itinerary.length,
            itemListElement: input.itinerary.map((day) => ({
              '@type': 'ListItem',
              position: day.day,
              item: {
                '@type': 'TouristAttraction',
                name: day.title,
                description: day.description,
              },
            })),
          },
        }
      : {}),
    ...(input.destinationName
      ? {
          subjectOf: undefined,
          location: {
            '@type': 'Place',
            name: input.destinationName,
            address: { '@type': 'PostalAddress', addressCountry: 'EG', addressRegion: input.destinationName },
          },
        }
      : {}),
    ...(input.price
      ? {
          offers: {
            '@type': 'Offer',
            price: input.price,
            priceCurrency: input.currency || 'EUR',
            url,
          },
        }
      : {}),
    ...(input.durationDays
      ? { additionalProperty: [{ '@type': 'PropertyValue', name: 'duration', value: `${input.durationDays} days` }] }
      : {}),
  };
}

export function lodgingSchema(input: {
  siteUrl: string;
  locale: Locale;
  slug: string;
  name: string;
  description: string;
  images: string[];
  pricePerNight: number | null;
  currency: string;
  stars: number | null;
  city: string | null;
}) {
  const url = `${input.siteUrl}/${input.locale}/hotels/${input.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: input.name,
    description: input.description.slice(0, 300),
    url,
    image: input.images.map((image) => `${input.siteUrl}${image}`).slice(0, 3),
    ...(input.city ? { address: { '@type': 'PostalAddress', addressLocality: input.city, addressCountry: 'EG' } } : {}),
    ...(input.stars ? { starRating: { '@type': 'Rating', ratingValue: input.stars } } : {}),
    ...(input.pricePerNight
      ? {
          priceRange: `${input.pricePerNight} ${input.currency}`,
          makesOffer: {
            '@type': 'Offer',
            price: input.pricePerNight,
            priceCurrency: input.currency,
            url,
          },
        }
      : {}),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbSchema(siteUrl: string, items: { label: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${siteUrl}${item.href}` } : {}),
    })),
  };
}
