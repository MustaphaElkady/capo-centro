'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';
  const t = useTranslations('notFound');
  const nav = useTranslations('nav');

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-container flex-col items-center justify-center px-6 py-20 text-center">
      <p className="font-serif text-6xl font-semibold text-brand-200">404</p>
      <h1 className="mt-4 font-serif text-heading font-medium text-brand-900">{t('title')}</h1>
      <p className="mt-2 max-w-md text-body text-stone">{t('text')}</p>
      <Link href={`/${locale}`} className="mt-6 inline-flex h-12 items-center rounded-control bg-sunset-700 px-6 text-label font-medium text-cream">
        {nav('home')}
      </Link>
    </div>
  );
}
