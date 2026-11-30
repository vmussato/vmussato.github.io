import type { Metadata } from 'next';
import { Link } from '@/lib/navigation';
import { getMarkdownContent, getAllMarkdownSlugs } from '@/lib/markdown';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n.config';
import { ArrowLeftIcon, ArrowUpRightIcon, GitHubIcon } from '../../../components/icons';

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  return getAllMarkdownSlugs('projects', params.locale as Locale).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const project = await getMarkdownContent('projects', slug, locale as Locale);
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const currentLocale = locale as Locale;
  setRequestLocale(currentLocale);
  const project = await getMarkdownContent('projects', slug, currentLocale);
  const t = await getTranslations({ locale: currentLocale, namespace: 'projects' });
  const tech = project.tech ? project.tech.split(',').map((s) => s.trim()) : [];

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link
        href="/projects"
        className="mb-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeftIcon />
        {t('backToProjects')}
      </Link>

      <header className="mb-10 border-b border-line pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{project.title}</h1>
          {project.status && (
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
              {project.status}
            </span>
          )}
        </div>
        <p className="mt-4 text-lg text-muted">{project.description}</p>

        {tech.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {tech.map((item) => (
              <li key={item} className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-sm text-accent">
                {item}
              </li>
            ))}
          </ul>
        )}

        {(project.github || project.demo) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon />
                {t('viewGithub')}
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-semibold text-accent-ink transition-colors hover:bg-accent-strong"
              >
                {t('viewDemo')}
                <ArrowUpRightIcon />
              </a>
            )}
          </div>
        )}
      </header>

      <div
        className="prose prose-invert prose-lg max-w-none prose-headings:tracking-tight prose-a:text-accent prose-code:text-accent prose-pre:border prose-pre:border-line prose-pre:bg-surface"
        dangerouslySetInnerHTML={{ __html: project.content }}
      />
    </article>
  );
}
