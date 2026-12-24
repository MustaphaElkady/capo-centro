'use client';

import { useTranslations } from 'next-intl';

export default function LocaleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations('common');
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-container flex-col items-center justify-center px-6 text-center">
      <p className="text-body text-stone">{t('error')}</p>
      <button type="button" onClick={reset} className="mt-6 h-12 rounded-control bg-sunset-700 px-6 text-label font-medium text-cream">
        {t('reset')}
      </button>
    </div>
  );
}
