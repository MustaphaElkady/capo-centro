import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import type { AgentCopy } from '@/lib/agent/copy';
import { fill } from '@/lib/agent/copy';
import type { Route } from '@/lib/agent/planner';

/**
 * The route the call produced. Same order and same nights as the site's planner,
 * because both read the catalogue the same way; a stop the catalogue cannot
 * price yet is named and left unpriced instead of being given a figure.
 */
export function PlanCard({
  route,
  copy,
  locale,
  money,
  routeHref,
}: {
  route: Route;
  copy: AgentCopy;
  locale: string;
  money: (amount: number) => string;
  routeHref: string;
}) {
  const labels = copy.labels;

  return (
    <div className="rounded-card border border-line bg-paper shadow-card">
      <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-4">
        <div>
          <p className="text-overline uppercase tracking-[0.18em] text-brand-600">{labels.plan}</p>
          <h3 className="mt-1 font-serif text-subheading font-medium text-brand-900">
            {fill(copy.chips.days, { n: route.days })}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-chip bg-sand-100 px-2.5 py-1 text-label text-brand-800">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          {route.stops.length} {labels.stops}
        </span>
      </header>

      <ol className="divide-y divide-line">
        {route.stops.map((stop) => (
          <li key={stop.id} className="px-5 py-4">
            <p className="text-overline uppercase tracking-[0.14em] text-brand-600">
              {fill(labels.day, { n: stop.fromDay })}
              {stop.toDay > stop.fromDay ? `–${stop.toDay}` : ''}
            </p>
            <div className="mt-1 flex items-baseline justify-between gap-3">
              <p className="font-serif text-body font-medium text-brand-900">{stop.name}</p>
              <p className="whitespace-nowrap text-label text-stone">
                {stop.nights === 1 ? labels.night : fill(labels.nights, { n: stop.nights })}
              </p>
            </div>
            {stop.trip ? (
              <p className="mt-1 text-small text-stone">
                <Link href={`/${locale}/trips/${stop.trip.slug}`} className="text-brand-700 underline underline-offset-4">
                  {stop.trip.title}
                </Link>{' '}
                <span className="tabular-nums">
                  {labels.from} {money(stop.trip.price)} {labels.perPerson}
                </span>
              </p>
            ) : (
              <p className="mt-1 text-small text-stone">{labels.notPriced}</p>
            )}
          </li>
        ))}

        {route.onRequest.map((stop) => (
          <li key={stop.id} className="flex items-baseline justify-between gap-3 bg-sand-50 px-5 py-4">
            <p className="inline-flex items-center gap-1.5 font-serif text-body font-medium text-brand-900">
              <MapPin className="h-3.5 w-3.5 text-stone" aria-hidden />
              {stop.name}
            </p>
            <p className="whitespace-nowrap text-label text-stone">{labels.onRequest}</p>
          </li>
        ))}
      </ol>

      {route.tripsFrom !== null ? (
        <div className="border-t border-line px-5 py-4 text-small text-brand-900">
          <p className="flex flex-wrap items-baseline justify-between gap-2">
            <span>{labels.tripsFrom}</span>
            <span className="font-medium tabular-nums">
              {money(route.tripsFrom)} <span className="font-normal text-stone">{labels.perPerson}</span>
            </span>
          </p>
        </div>
      ) : null}

      <div className="border-t border-line px-5 py-4">
        <Link
          href={routeHref}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-control bg-brand-700 px-5 text-label font-medium text-cream transition hover:bg-brand-500"
        >
          {copy.routeCta}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
