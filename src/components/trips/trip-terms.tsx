import { getTranslations } from 'next-intl/server';
import { CalendarDays, Clock, CreditCard, ShieldCheck, Users } from 'lucide-react';
import type { Trip } from '@/lib/types';
import type { Locale } from '@/i18n/routing';
import { durationMinutesFromTimes, text } from '@/lib/utils';

/**
 * Brief items 10, 14, 15 and 16: what a visitor needs before paying.
 *
 * Every line renders only when the owner has configured it. Nothing here
 * guesses a deposit, a policy or an opening day: an unset field simply does
 * not appear, and the inquiry call to action covers the gap.
 */
export async function TripTerms({ trip, locale }: { trip: Trip; locale: Locale }) {
  const t = await getTranslations('trips');

  const weekdays = Array.isArray(trip.operating_weekdays) ? trip.operating_weekdays : [];
  const weekdayNames = weekdays
    .slice()
    .sort((a, b) => a - b)
    .map((day) => new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 0, 7 + day))));

  const methods = Array.isArray(trip.payment_methods) ? trip.payment_methods.filter(Boolean) : [];
  // The owner types these as free text ("Card", "Bank transfer", "Cash on arrival").
  // Translate the ones we know and leave anything else exactly as he typed it.
  const methodLabel = (value: string) => {
    const key = value.trim().toLowerCase().replace(/[^a-z]/g, '');
    if (key === 'card' || key === 'creditcard' || key === 'debitcard' || key === 'visa' || key === 'mastercard') {
      return t('methods.card');
    }
    if (key === 'banktransfer' || key === 'transfer' || key === 'bank' || key === 'wire') {
      return t('methods.bankTransfer');
    }
    if (key === 'cash' || key === 'cashonarrival' || key === 'cashondelivery') {
      return t('methods.cashOnArrival');
    }
    return value;
  };
  const hasCapacity = typeof trip.min_guests === 'number' || typeof trip.max_guests === 'number';
  const hasChildPrice = typeof trip.child_price_percent === 'number';
  // The owner can type a total, but when he only fills the pickup and return times
  // the page derives the length for display. Nothing is written back to the row.
  const durationMinutes =
    trip.total_duration_minutes && trip.total_duration_minutes > 0
      ? trip.total_duration_minutes
      : durationMinutesFromTimes(trip.pickup_time, trip.return_time);
  const hasTiming = Boolean(trip.pickup_time) || Boolean(trip.return_time) || Boolean(durationMinutes);
  const hasPayment =
    methods.length > 0 || typeof trip.deposit_percent === 'number' || typeof trip.balance_due_days === 'number';
  const cancellation = trip.cancellation_policy_i18n ? text(trip.cancellation_policy_i18n, locale) : '';
  const weather = trip.weather_policy_i18n ? text(trip.weather_policy_i18n, locale) : '';

  if (!hasCapacity && !hasChildPrice && !hasTiming && !hasPayment && !cancellation && !weather && weekdayNames.length === 0) {
    return null;
  }

  const duration = (() => {
    const total = durationMinutes;
    if (!total || total <= 0) return null;
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    if (hours && minutes) return `${hours} ${t('termsHours')} ${minutes} ${t('termsMinutes')}`;
    if (hours) return `${hours} ${t('termsHours')}`;
    return `${minutes} ${t('termsMinutes')}`;
  })();

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="font-serif text-xl font-semibold text-brand-900">{t('termsTitle')}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {hasCapacity && (
          <div className="flex gap-3">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-brand-900">{t('termsGuests')}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {t('termsGuestsValue', {
                  min: trip.min_guests ?? 1,
                  max: trip.max_guests ?? 60,
                })}
              </p>
              {hasChildPrice && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {typeof trip.child_age_min === 'number' && typeof trip.child_age_max === 'number'
                    ? t('termsChildrenValue', {
                        min: trip.child_age_min,
                        max: trip.child_age_max,
                        percent: trip.child_price_percent ?? 0,
                      })
                    : t('termsChildrenNoBand', { percent: trip.child_price_percent ?? 0 })}
                </p>
              )}
            </div>
          </div>
        )}

        {hasTiming && (
          <div className="flex gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-brand-900">{t('termsTiming')}</p>
              {trip.pickup_time && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {t('termsPickup')}: <span dir="ltr">{trip.pickup_time}</span>
                </p>
              )}
              {trip.return_time && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {t('termsReturn')}: <span dir="ltr">{trip.return_time}</span>
                </p>
              )}
              {duration && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {t('termsDuration')}: {duration}
                </p>
              )}
            </div>
          </div>
        )}

        {hasPayment && (
          <div className="flex gap-3">
            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-brand-900">{t('termsPayment')}</p>
              {methods.length > 0 && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {t('termsMethods')}: {methods.map(methodLabel).join(' · ')}
                </p>
              )}
              {typeof trip.deposit_percent === 'number' && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {trip.deposit_percent >= 100
                    ? t('termsFullPayment')
                    : t('termsDeposit', { percent: trip.deposit_percent })}
                </p>
              )}
              {typeof trip.balance_due_days === 'number' && typeof trip.deposit_percent === 'number' && trip.deposit_percent < 100 && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {t('termsBalance', { days: trip.balance_due_days })}
                </p>
              )}
            </div>
          </div>
        )}

        {weekdayNames.length > 0 && (
          <div className="flex gap-3">
            <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-brand-900">{t('termsWeekdays')}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{weekdayNames.join(' · ')}</p>
            </div>
          </div>
        )}

        {(cancellation || weather) && (
          <div className="flex gap-3 sm:col-span-2">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
            <div className="grid gap-3 sm:grid-cols-2">
              {cancellation && (
                <div>
                  <p className="text-sm font-semibold text-brand-900">{t('termsCancellation')}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{cancellation}</p>
                </div>
              )}
              {weather && (
                <div>
                  <p className="text-sm font-semibold text-brand-900">{t('termsWeather')}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{weather}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
