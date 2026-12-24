import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { getBookings } from '@/lib/data';
import { BookingStatusSelect } from '@/components/admin/booking-status';
import { shortDate } from '@/lib/utils';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export default async function AdminBookingsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  const { locale: raw } = await params;
  const { type } = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, bookings] = await Promise.all([getTranslations('admin.bookings'), getBookings(type)]);
  const types = ['all', 'trip', 'hotel', 'transfer'] as const;

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-brand-900">{t('title')}</h1>
      <p className="mt-1 text-sm text-slate-600">{t('subtitle')}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {types.map((item) => (
          <a
            key={item}
            href={`/${locale}/admin/bookings${item === 'all' ? '' : `?type=${item}`}`}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
              (type ?? 'all') === item ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {item === 'all' ? t('allTypes') : t(`types.${item}`)}
          </a>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 text-start">{t('customer')}</th>
              <th className="px-4 py-3 text-start">{t('item')}</th>
              <th className="px-4 py-3 text-start">{t('dates')}</th>
              <th className="px-4 py-3 text-start">{t('guests')}</th>
              <th className="px-4 py-3 text-start">{t('status')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bookings.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-slate-500">{t('noBookings')}</td></tr>
            )}
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-800">{booking.customer_name}</p>
                  <p className="text-xs text-slate-500" dir="ltr">{booking.email}</p>
                  <p className="text-xs text-slate-500" dir="ltr">{booking.phone}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-slate-700">{booking.item_title}</p>
                  <p className="text-xs text-slate-400">{t(`types.${booking.booking_type}`)}</p>
                  {booking.airport && <p className="text-xs text-slate-400">{t('airport')}: {booking.airport}</p>}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {booking.check_in ? shortDate(booking.check_in, locale) : '—'}
                  {booking.check_out ? ` → ${shortDate(booking.check_out, locale)}` : ''}
                  <p className="mt-1 text-[11px] text-slate-400">{shortDate(booking.created_at, locale)}</p>
                </td>
                <td className="px-4 py-3 text-slate-700">{booking.guests}</td>
                <td className="px-4 py-3">
                  <BookingStatusSelect id={booking.id} status={booking.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
