import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Fraunces, Inter } from 'next/font/google';
import { routing, isLocale, type Locale } from '@/i18n/routing';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { getSiteSettings } from '@/lib/settings';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { ToastProvider } from '@/components/ui/toast';
import { getSiteUrl } from '@/lib/site';
import '../globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});
const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const siteUrl = getSiteUrl();
  const active = isLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: active, namespace: 'meta' });

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: `%s · ${t('siteName')}` },
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${siteUrl}/${active}`,
      siteName: t('siteName'),
      locale: active,
      type: 'website',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const active: Locale = locale;
  const [messages, settings] = await Promise.all([getMessages(), getSiteSettings()]);

  return (
    <html lang={active} dir="ltr" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans">
        <NextIntlClientProvider messages={messages} locale={active}>
          <ToastProvider>
            <div className="flex min-h-screen flex-col">
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-paper focus:px-4 focus:py-3 focus:text-brand-700"
              >
                Skip to content
              </a>
              <Header locale={active} />
              <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
              <Footer locale={active} settings={settings} />
            </div>
            <WhatsAppButton locale={active} />
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
