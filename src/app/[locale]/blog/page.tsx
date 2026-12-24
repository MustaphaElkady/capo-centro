import Image from 'next/image';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Section, SectionHeading } from '@/components/section';
import { getPostsResult } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { readingTime, shortDate, text } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const CATEGORIES = ['all', 'destinations', 'travel-tips', 'history', 'accommodations'] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'blog' });
  const active: Locale = isLocale(locale) ? locale : 'en';
  return { title: t('metaTitle'), description: t('metaDescription'), alternates: localizedAlternates(active, '/blog') };
}

export default async function BlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale: raw } = await params;
  const { category } = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const active = category && category !== 'all' ? category : undefined;
  const [t, common, postsResult] = await Promise.all([
    getTranslations('blog'),
    getTranslations('common'),
    getPostsResult(active),
  ]);

  if (!postsResult.ok) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-container flex-col items-center justify-center px-6 text-center">
        <p className="text-body text-stone">{common('error')}</p>
        <a href={`/${locale}/blog`} className="mt-6 inline-flex h-12 items-center rounded-control bg-sunset-700 px-6 text-label font-medium text-cream">
          {common('reset')}
        </a>
      </div>
    );
  }

  const posts = postsResult.data;
  const featured = posts.find((post) => post.is_featured) ?? posts[0] ?? null;

  const latest = posts.filter((post) => post.id !== featured?.id);
  const categoryLabel = (value: string) => (value === 'all' ? t('allArticles') : t(`categories.${value}` as 'categories.destinations'));

  return (
    <div className="bg-canvas pb-16">
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs locale={locale} items={[{ label: common('breadcrumbHome'), href: `/${locale}` }, { label: t('title') }]} />
          <h1 className="mt-4 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{t('title')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('subtitle')}</p>
        </div>
      </div>

      <div className="container pt-8">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((item) => (
            <Link
              key={item}
              href={item === 'all' ? `/${locale}/blog` : `/${locale}/blog?category=${item}`}
              className={cn(
                'whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition',
                (active ?? 'all') === item
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'
              )}
            >
              {categoryLabel(item)}
            </Link>
          ))}
        </div>
      </div>

      {featured && !active && (
        <Section tone="canvas">
          <SectionHeading align="start" title={t('featured')} />
          <Link
            href={`/${locale}/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card md:grid-cols-2"
          >
            <div className="relative aspect-[16/10] md:aspect-auto">
              <Image src={featured.cover_image} alt={text(featured.title_i18n, locale)} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-7">
              <p className="eyebrow">{t(`categories.${featured.category}` as 'categories.destinations')}</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-900 md:text-3xl">{text(featured.title_i18n, locale)}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{text(featured.excerpt_i18n, locale)}</p>
              <p className="mt-4 text-xs text-slate-400">
                {shortDate(featured.published_at, locale)} · {t('minRead', { count: readingTime(text(featured.content_i18n, locale)) })}
              </p>
              <span className="mt-5 inline-flex items-center text-sm font-semibold text-brand-700">{t('readArticle')} →</span>
            </div>
          </Link>
        </Section>
      )}

      <Section tone="white">
        <SectionHeading align="start" title={active ? categoryLabel(active) : t('latest')} />
        {latest.length === 0 ? (
          <p className="text-sm text-slate-600">{t('noPosts')}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <article key={post.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                <Link href={`/${locale}/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                  <Image src={post.cover_image} alt={text(post.title_i18n, locale)} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </Link>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-500">{t(`categories.${post.category}` as 'categories.destinations')}</p>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-brand-900">
                    <Link href={`/${locale}/blog/${post.slug}`}>{text(post.title_i18n, locale)}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{text(post.excerpt_i18n, locale)}</p>
                  <p className="mt-3 text-xs text-slate-400">{shortDate(post.published_at, locale)}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
