import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CalendarCheck, FileText, Hotel, Map, Mail, Users } from 'lucide-react';
import { requireAdmin } from '@/lib/admin-guard';
import { getAdminHotels, getAdminPosts, getAdminTrips, getBookings, getContactMessages, getSubscribers } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, bookings, trips, hotels, posts, messages, subscribers] = await Promise.all([
    getTranslations('admin.dashboard'),
    getBookings(),
    getAdminTrips(),
    getAdminHotels(),
    getAdminPosts(),
    getContactMessages(),
    getSubscribers(),
  ]);

  const pending = bookings.filter((booking) => booking.status === 'pending').length;

  const cards = [
    { icon: CalendarCheck, label: t('pendingBookings'), value: pending, href: `/${locale}/admin/bookings` },
    { icon: Map, label: t('trips'), value: trips.length, href: `/${locale}/admin/trips` },
    { icon: Hotel, label: t('hotels'), value: hotels.length, href: `/${locale}/admin/hotels` },
    { icon: FileText, label: t('posts'), value: posts.length, href: `/${locale}/admin/blog` },
    { icon: Mail, label: t('messages'), value: messages.length, href: `/${locale}/admin/messages` },
    { icon: Users, label: t('subscribers'), value: subscribers.length, href: `/${locale}/admin/newsletter` },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-brand-900">{t('title')}</h1>
      <p className="mt-1 text-sm text-slate-600">{t('subtitle')}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <a key={card.label} href={card.href} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <card.icon className="h-5 w-5" aria-hidden />
            </span>
            <p className="mt-4 font-serif text-2xl font-semibold text-brand-900">{card.value}</p>
            <p className="text-xs uppercase tracking-wide text-slate-500">{card.label}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
