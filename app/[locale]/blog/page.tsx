import type { Metadata } from 'next';
import { Link } from '@/lib/navigation';
import { getAllMarkdownPosts } from '@/lib/markdown';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n.config';
import PageIntro from '../../components/PageIntro';
import { ArrowRightIcon } from '../../components/icons';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blog' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const currentLocale = locale as Locale;
  setRequestLocale(currentLocale);
  const posts = await getAllMarkdownPosts('blog', currentLocale);
  const t = await getTranslations({ locale: currentLocale, namespace: 'blog' });

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <PageIntro title={t('title')} subtitle={t('subtitle')} />

      {posts.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface p-8 text-center text-muted">{t('empty')}</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60"
            >
              <time dateTime={post.date} className="font-mono text-sm text-accent">
                {new Date(post.date).toLocaleDateString(currentLocale, { dateStyle: 'long', timeZone: 'UTC' })}
              </time>
              <h2 className="mt-2 text-xl font-semibold text-ink group-hover:text-accent transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-muted">{post.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink/80 group-hover:text-accent">
                {t('readMore')}
                <ArrowRightIcon />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
