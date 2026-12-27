import { getTranslations } from 'next-intl/server';

/**
 * Shared route-level loading UI. Each route segment that streams data gets its own
 * `loading.tsx` re-exporting this, so the Suspense boundary sits inside that segment
 * instead of wrapping the whole locale. A boundary above the catch-all route would
 * flush the shell first and turn every 404 into a soft 404 (HTTP 200).
 */
export default async function RouteLoading() {
  const t = await getTranslations('common');
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-container items-center justify-center px-6" role="status">
      <p className="text-body text-stone">{t('loading')}</p>
    </div>
  );
}
