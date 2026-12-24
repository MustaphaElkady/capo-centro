import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Crimson_Text, Inter } from 'next/font/google';
import { routing, isLocale, locales, type Locale } from '@/i18n/routing';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { ToastProvider } from '@/components/ui/toast';
import { siteUrl } from '@/lib/site';
import '../globals.css';

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });
const crimson = Crimson_Text({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active = isLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: active, namespace: 'meta' });

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: `%s · ${t('siteName')}` },
    description: t('description'),
    alternates: {
      canonical: `${siteUrl}/${active}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}`])),
        'x-default': `${siteUrl}/${routing.defaultLocale}`,
      },
    },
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
  const messages = await getMessages();

  return (
    <html lang={active} dir="ltr" className={`${inter.variable} ${crimson.variable}`}>
      <body className="font-sans">
        <NextIntlClientProvider messages={messages} locale={active}>
          <ToastProvider>
            <div className="flex min-h-screen flex-col">
              <Header locale={active} />
              <main className="flex-1">{children}</main>
              <Footer locale={active} />
            </div>
            <WhatsAppButton locale={active} />
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
