import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/navigation';
import type { MarkdownPost } from '@/lib/markdown';
import { ArrowRightIcon } from './icons';

export default async function ProjectCard({ project }: { project: MarkdownPost }) {
  const t = await getTranslations('projects');
  const tech = project.tech ? project.tech.split(',').map((s) => s.trim()) : [];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold text-ink group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        {project.status && (
          <span className="shrink-0 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
            {project.status}
          </span>
        )}
      </div>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>
      {tech.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li key={item} className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
              {item}
            </li>
          ))}
        </ul>
      )}
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink/80 group-hover:text-accent transition-colors">
        {t('viewDetails')}
        <ArrowRightIcon />
      </span>
    </Link>
  );
}
