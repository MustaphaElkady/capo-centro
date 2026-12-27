import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { SettingsForm } from '@/components/admin/settings-form';
import { getSiteSettings } from '@/lib/settings';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, settings] = await Promise.all([getTranslations('admin.settings'), getSiteSettings()]);

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-brand-900">{t('title')}</h1>
      <p className="mt-1 mb-6 max-w-2xl text-sm text-slate-600">{t('subtitle')}</p>
      <SettingsForm initial={settings} />
    </div>
  );
}
