import type { Metadata } from 'next';
import { getAllMarkdownPosts } from '@/lib/markdown';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n.config';
import PageIntro from '../../components/PageIntro';
import ProjectCard from '../../components/ProjectCard';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'projects' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const currentLocale = locale as Locale;
  setRequestLocale(currentLocale);
  const projects = await getAllMarkdownPosts('projects', currentLocale);
  const t = await getTranslations({ locale: currentLocale, namespace: 'projects' });

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <PageIntro title={t('title')} subtitle={t('subtitle')} />

      {projects.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface p-8 text-center text-muted">{t('empty')}</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
