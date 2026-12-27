'use client';

import { useRouter, usePathname } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { SlidersHorizontal } from 'lucide-react';

const PRICE_OPTIONS = [
  { value: '', key: 'anyPrice' },
  { value: '0-50', key: 'under50' },
  { value: '50-150', key: 'from50to150' },
  { value: '150-300', key: 'from150to300' },
  { value: '300+', key: 'over300' },
] as const;

const RATING_OPTIONS = [
  { value: '', key: 'anyRating' },
  { value: '5', key: 'fiveStars' },
  { value: '4+', key: 'fourPlus' },
  { value: '3+', key: 'threePlus' },
] as const;

export function HotelFilters({ cities }: { cities: { value: string; label: string }[] }) {
  const t = useTranslations('hotels');
  const c = useTranslations('common');
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  function set(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  const selectClass =
    'h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand-900">
        <SlidersHorizontal className="h-4 w-4" aria-hidden />
        {c('applyFilters')}
      </p>
      <div className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">{t('propertyType')}</span>
          <select value={params.get('type') ?? ''} onChange={(event) => set('type', event.target.value)} className={selectClass}>
            <option value="">{t('anyType')}</option>
            <option value="hotel">{t('typeHotel')}</option>
            <option value="apartment">{t('typeApartment')}</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">{t('city')}</span>
          <select value={params.get('city') ?? ''} onChange={(event) => set('city', event.target.value)} className={selectClass}>
            <option value="">{c('all')}</option>
            {cities.map((city) => (
              <option key={city.value} value={city.value}>{city.label}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">{t('pricePerNight')}</span>
          <select value={params.get('price') ?? ''} onChange={(event) => set('price', event.target.value)} className={selectClass}>
            {PRICE_OPTIONS.map((option) => (
              <option key={option.key} value={option.value}>{t(option.key)}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">{t('rating')}</span>
          <select value={params.get('rating') ?? ''} onChange={(event) => set('rating', event.target.value)} className={selectClass}>
            {RATING_OPTIONS.map((option) => (
              <option key={option.key} value={option.value}>{t(option.key)}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">{t('roomType')}</span>
          <select value={params.get('room') ?? ''} onChange={(event) => set('room', event.target.value)} className={selectClass}>
            <option value="">{t('anyRoom')}</option>
            <option value="single">{t('rooms.single')}</option>
            <option value="double">{t('rooms.double')}</option>
            <option value="suite">{t('rooms.suite')}</option>
          </select>
        </label>
      </div>
      <button
        type="button"
        onClick={() => router.replace(pathname)}
        className="mt-4 w-full rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
      >
        {c('reset')}
      </button>
    </div>
  );
}
