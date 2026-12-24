import { locales, type Locale } from '@/i18n/routing';
import { getSiteUrl } from '@/lib/site';

export function localizedAlternates(locale: Locale, path: string) {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const languages = Object.fromEntries(
    locales.map((item) => [item, `${siteUrl}/${item}${normalizedPath}`])
  );

  return {
    canonical: `${siteUrl}/${locale}${normalizedPath}`,
    languages: {
      ...languages,
      'x-default': `${siteUrl}/en${normalizedPath}`,
    },
  };
}
