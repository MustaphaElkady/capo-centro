import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LoginForm } from '@/components/admin/login-form';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { isLocale, type Locale } from '@/i18n/routing';

export default async function AdminLoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  const t = await getTranslations('admin.login');

  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
        <h1 className="font-serif text-2xl font-semibold text-brand-900">{t('title')}</h1>
        <p className="mt-2 text-sm text-slate-600">{t('subtitle')}</p>
        {!isSupabaseConfigured && (
          <p className="mt-4 rounded-control border border-line bg-sand-100 p-3 text-small text-stone">{t('notConfigured')}</p>
        )}
        <div className="mt-6">
          <LoginForm locale={locale} />
        </div>
      </div>
    </div>
  );
}
