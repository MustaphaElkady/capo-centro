import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAdminUser } from '@/lib/admin-guard';
import { AdminNav } from '@/components/admin/admin-nav';
import { isLocale, type Locale } from '@/i18n/routing';

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const user = await getAdminUser();
  const t = await getTranslations('admin');

  if (!user) {
    return <div className="min-h-[70vh] bg-slate-50">{children}</div>;
  }

  return (
    <div className="min-h-[70vh] bg-slate-50">
      <div className="relative z-30 border-b border-slate-200 bg-white">
        <div className="container flex flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="font-serif text-lg font-semibold text-brand-900">{t('title')}</p>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
          <a href={`/${locale}`} className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            {t('nav.backToSite')}
          </a>
        </div>
        <AdminNav locale={locale} />
      </div>
      <div className="container py-8">{children}</div>
    </div>
  );
}
