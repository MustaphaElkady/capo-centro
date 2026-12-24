import { getTranslations } from 'next-intl/server';

export default async function LocaleLoading() {
  const t = await getTranslations('common');
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-container items-center justify-center px-6" role="status">
      <p className="text-body text-stone">{t('loading')}</p>
    </div>
  );
}
