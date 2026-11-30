import type { Metadata } from 'next';
import { Link } from '@/lib/navigation';
import { getMarkdownContent, getAllMarkdownSlugs } from '@/lib/markdown';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n.config';
import { ArrowLeftIcon } from '../../../components/icons';

// Sem posts publicados, gera uma página placeholder para que o export estático
// continue funcionando; ela nunca é linkada (o Blog some do menu).
const PLACEHOLDER = '_';

export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const slugs = getAllMarkdownSlugs('blog', params.locale as Locale);
  return (slugs.length > 0 ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  if (slug === PLACEHOLDER) return { robots: { index: false } };
  const post = await getMarkdownContent('blog', slug, locale as Locale);
  return { title: post.title, description: post.description };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const currentLocale = locale as Locale;
  setRequestLocale(currentLocale);
  const t = await getTranslations({ locale: currentLocale, namespace: 'blog' });

  if (slug === PLACEHOLDER) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center text-muted">
        <p>{t('empty')}</p>
      </div>
    );
  }

  const post = await getMarkdownContent('blog', slug, currentLocale);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link
        href="/blog"
        className="mb-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeftIcon />
        {t('backToBlog')}
      </Link>

      <header className="mb-10 border-b border-line pb-10">
        <time dateTime={post.date} className="font-mono text-sm text-accent">
          {new Date(post.date).toLocaleDateString(currentLocale, { dateStyle: 'long', timeZone: 'UTC' })}
        </time>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">{post.title}</h1>
        {post.description && <p className="mt-4 text-lg text-muted">{post.description}</p>}
      </header>

      <div
        className="prose prose-invert prose-lg max-w-none prose-headings:tracking-tight prose-a:text-accent prose-code:text-accent prose-pre:border prose-pre:border-line prose-pre:bg-surface"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
