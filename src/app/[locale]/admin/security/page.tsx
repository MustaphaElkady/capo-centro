import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { MfaPanel } from '@/components/admin/mfa-panel';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export default async function AdminSecurityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const t = await getTranslations('admin.security');

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-brand-900">{t('pageTitle')}</h1>
      <p className="mb-6 mt-1 max-w-2xl text-sm text-slate-600">{t('pageSubtitle')}</p>
      <MfaPanel />
    </div>
  );
}
