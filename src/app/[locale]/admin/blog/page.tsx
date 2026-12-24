import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminPosts } from '@/lib/data';
import { isLocale, locales, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminBlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, blogT, posts] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getTranslations('blog.categories'),
    getAdminPosts(),
  ]);

  const empty = (value: string) => Object.fromEntries(locales.map((item) => [item, value]));

  const fields: FieldDef[] = [
    { name: 'slug', label: entity('slug'), type: 'text' },
    {
      name: 'category',
      label: entity('category'),
      type: 'select',
      options: (['destinations', 'travel-tips', 'history', 'accommodations'] as const).map((value) => ({ value, label: blogT(value) })),
    },
    { name: 'is_featured', label: entity('featured'), type: 'checkbox' },
    { name: 'published_at', label: entity('publishedAt'), type: 'text' },
    { name: 'title_i18n', label: entity('title_i18n'), type: 'i18n-text' },
    { name: 'excerpt_i18n', label: entity('excerpt'), type: 'i18n-textarea' },
    { name: 'content_i18n', label: entity('content'), type: 'i18n-textarea' },
    { name: 'cover_image', label: entity('coverImage'), type: 'url' },
  ];

  return (
    <Collection
      table="blog_posts"
      title={t('nav.blog')}
      rowTitle={entity('listTitle')}
      fields={fields}
      rows={posts.map((post) => ({ id: post.id, label: text(post.title_i18n, 'en'), sub: `${post.slug} · ${post.category}` }))}
      emptyDraft={{
        slug: '',
        category: 'destinations',
        is_featured: false,
        published_at: new Date().toISOString(),
        title_i18n: empty(''),
        excerpt_i18n: empty(''),
        content_i18n: empty(''),
        cover_image: '',
      }}
    />
  );
}
