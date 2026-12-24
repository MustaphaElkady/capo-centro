import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { getSubscribers } from '@/lib/data';
import { shortDate } from '@/lib/utils';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export default async function AdminNewsletterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [entity, subscribers] = await Promise.all([
    getTranslations('admin.entity'),
    getSubscribers(),
  ]);

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-brand-900">{entity('subscribersTitle')}</h1>
      <p className="mt-1 text-sm text-slate-600">{entity('subscribersSubtitle')}</p>
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 text-start">{entity('email')}</th>
              <th className="px-4 py-3 text-start">{entity('received')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subscribers.length === 0 && (
              <tr><td colSpan={2} className="px-4 py-8 text-center text-slate-500">{entity('empty')}</td></tr>
            )}
            {subscribers.map((subscriber) => (
              <tr key={subscriber.id}>
                <td className="px-4 py-3 text-slate-700" dir="ltr">{subscriber.email}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{shortDate(subscriber.created_at, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
