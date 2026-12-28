/**
 * The route the call shows.
 *
 * This mirrors the day-based planner on the site (`/plan?days=N`) exactly: same
 * order, same nights, one trip per stop. That page is the source of truth for a
 * route, so the agent must not invent a second one; the only things it adds are
 * the conversation around it and the stops the catalogue cannot sell yet.
 */

export interface AgentTrip {
  slug: string;
  title: string;
  price: number;
  durationDays: number;
}

export interface AgentCity {
  /** Destination slug, or 'sharm' for a stop with no catalogue rows yet. */
  id: string;
  name: string;
  trips: AgentTrip[];
}

export interface AgentCatalog {
  cities: AgentCity[];
}

export interface RouteStop {
  id: string;
  name: string;
  nights: number;
  fromDay: number;
  toDay: number;
  trip: AgentTrip | null;
  /** True when the catalogue holds nothing here, so it is quoted on request. */
  onRequest: boolean;
}

export interface Route {
  days: number;
  stops: RouteStop[];
  /** Stops the visitor asked for that the catalogue cannot price yet. */
  onRequest: RouteStop[];
  /** Sum of the trips in the route, per person, in EUR. Null when nothing is priced. */
  tripsFrom: number | null;
  /** True when the stay is shorter than the number of bookable stops. */
  short: boolean;
}

export type PlanWarning =
  | { code: 'short'; days: number; stops: number }
  | { code: 'luxorHeat'; month: number }
  | { code: 'sharmOnRequest' };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function buildRoute(
  request: { days: number; month?: number | null },
  catalog: AgentCatalog
): { route: Route; warnings: PlanWarning[] } {
  const days = clamp(Math.round(request.days), 2, 21);
  const month = request.month ?? null;

  const withTrips = catalog.cities
    .filter((city) => city.trips.length > 0)
    .sort((a, b) => b.trips.length - a.trips.length);

  const chosen = withTrips.slice(0, Math.max(1, Math.min(withTrips.length, days)));
  const nights = chosen.map(() => 1);
  let remaining = days - chosen.length;
  let cursor = 0;
  while (remaining > 0 && chosen.length > 0) {
    nights[cursor % chosen.length] += 1;
    remaining -= 1;
    cursor += 1;
  }

  let day = 1;
  const stops: RouteStop[] = chosen.map((city, index) => {
    const fromDay = day;
    const toDay = day + nights[index] - 1;
    day = toDay + 1;
    return {
      id: city.id,
      name: city.name,
      nights: nights[index],
      fromDay,
      toDay,
      trip: city.trips[0] ?? null,
      onRequest: false,
    };
  });

  const onRequest: RouteStop[] = catalog.cities
    .filter((city) => city.trips.length === 0)
    .map((city) => ({ id: city.id, name: city.name, nights: 0, fromDay: 0, toDay: 0, trip: null, onRequest: true }));

  const tripsFrom = stops.reduce<number | null>(
    (sum, stop) => (stop.trip ? (sum ?? 0) + stop.trip.price : sum),
    null
  );

  const route: Route = {
    days,
    stops,
    onRequest,
    tripsFrom,
    short: days < withTrips.length,
  };

  const warnings: PlanWarning[] = [];
  if (route.short) warnings.push({ code: 'short', days, stops: withTrips.length });
  if (onRequest.length > 0) warnings.push({ code: 'sharmOnRequest' });
  // Advice only: the route is the site's, so the agent warns instead of moving nights.
  if (month !== null && month >= 6 && month <= 8 && stops.some((stop) => stop.id === 'luxor')) {
    warnings.push({ code: 'luxorHeat', month });
  }

  return { route, warnings };
}
