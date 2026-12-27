import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { getContactMessages } from '@/lib/data';
import { shortDate } from '@/lib/utils';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, messages] = await Promise.all([
    getTranslations('admin.entity'),
    getTranslations('admin.entity'),
    getContactMessages(),
  ]);

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-brand-900">{entity('messagesTitle')}</h1>
      <p className="mt-1 text-sm text-slate-600">{entity('messagesSubtitle')}</p>
      <div className="mt-5 space-y-3">
        {messages.length === 0 && <p className="rounded-2xl bg-white p-6 text-sm text-slate-500">{t('emptyMessages')}</p>}
        {messages.map((message) => (
          <article key={message.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-brand-900">{message.subject}</p>
              <p className="text-xs text-slate-400">{shortDate(message.created_at, locale)}</p>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {message.name} · <span dir="ltr">{message.email}</span>
            </p>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">{message.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
