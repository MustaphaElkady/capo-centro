'use client';

import { useRouter, usePathname } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { SlidersHorizontal } from 'lucide-react';

export function TripFilters({
  destinations,
  categories,
}: {
  destinations: { value: string; label: string }[];
  categories: { value: string; label: string }[];
}) {
  const t = useTranslations('trips');
  const c = useTranslations('common');
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const currentDestination = params.get('destination') ?? '';
  const currentCategory = params.get('category') ?? '';

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-5">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand-900">
        <SlidersHorizontal className="h-4 w-4" aria-hidden />
        {t('filtersTitle')}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">{t('destination')}</span>
          <select
            value={currentDestination}
            onChange={(event) => update('destination', event.target.value)}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
          >
            <option value="">{t('allDestinations')}</option>
            {destinations.map((destination) => (
              <option key={destination.value} value={destination.value}>{destination.label}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">{t('tripType')}</span>
          <select
            value={currentCategory}
            onChange={(event) => update('category', event.target.value)}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
          >
            <option value="">{t('allTypes')}</option>
            {categories.map((category) => (
              <option key={category.value} value={category.value}>{category.label}</option>
            ))}
          </select>
        </label>
      </div>
      {(currentDestination || currentCategory) && (
        <button
          type="button"
          onClick={() => router.replace(pathname)}
          className="mt-3 text-xs font-semibold text-brand-600 underline-offset-4 hover:underline"
        >
          {c('reset')}
        </button>
      )}
    </div>
  );
}
