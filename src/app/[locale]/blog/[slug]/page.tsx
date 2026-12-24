import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { getPost, getPosts } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { readingTime, shortDate, text } from '@/lib/utils';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const active = isLocale(locale) ? locale : 'en';
  return {
    title: text(post.title_i18n, active),
    description: text(post.excerpt_i18n, active),
    alternates: localizedAlternates(active, `/blog/${slug}`),
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const post = await getPost(slug);
  if (!post) notFound();

  const [t, common, all] = await Promise.all([
    getTranslations('blog'),
    getTranslations('common'),
    getPosts(),
  ]);

  const content = text(post.content_i18n, locale);
  const related = all.filter((item) => item.id !== post.id).slice(0, 3);
  const blocks = content.split('\n\n');

  return (
    <div className="bg-canvas pb-16">
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: common('breadcrumbHome'), href: `/${locale}` },
              { label: t('title'), href: `/${locale}/blog` },
              { label: text(post.title_i18n, locale) },
            ]}
          />
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-brand-500">
            {t(`categories.${post.category}` as 'categories.destinations')}
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{text(post.title_i18n, locale)}</h1>
          <p className="mt-3 text-xs text-slate-400">
            {t('publishedOn', { date: shortDate(post.published_at, locale) })} · {t('minRead', { count: readingTime(content) })}
          </p>
        </div>
      </div>

      <article className="container py-10">
        <div className="mx-auto max-w-3xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image src={post.cover_image} alt={text(post.title_i18n, locale)} fill priority sizes="(max-width: 1024px) 100vw, 768px" className="object-cover" />
          </div>

          <div className="prose-article mt-8">
            {blocks.map((block, index) => {
              const lines = block.split('\n');
              const isList = lines.every((line) => /^\d+\.\s/.test(line.trim())) && lines.length > 1;
              if (isList) {
                return (
                  <ol key={index}>
                    {lines.map((line) => (
                      <li key={line}>{line.replace(/^\d+\.\s/, '')}</li>
                    ))}
                  </ol>
                );
              }
              return <p key={index}>{block}</p>;
            })}
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Link href={`/${locale}/blog`} className="text-sm font-semibold text-brand-700 hover:underline">
              ← {t('backToBlog')}
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mx-auto mt-14 max-w-5xl">
            <h2 className="font-serif text-2xl font-semibold text-brand-900">{t('relatedPosts')}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/${locale}/blog/${item.slug}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                  <div className="relative aspect-[16/10]">
                    <Image src={item.cover_image} alt={text(item.title_i18n, locale)} fill sizes="33vw" className="object-cover" />
                  </div>
                  <p className="p-4 font-serif text-sm font-semibold text-brand-900">{text(item.title_i18n, locale)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
