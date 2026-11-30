import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n.config';
import { contactLinks } from '@/lib/contact';
import { certifications, experience, skillGroups } from '@/lib/profile';
import { getAllMarkdownPosts } from '@/lib/markdown';
import ProjectCard from '../components/ProjectCard';
import {
  ArrowRightIcon,
  AwardIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '../components/icons';

export const dynamic = 'force-static';

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">{title}</h2>
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const currentLocale = locale as Locale;
  setRequestLocale(currentLocale);
  const t = await getTranslations({ locale: currentLocale });
  const projects = (await getAllMarkdownPosts('projects', currentLocale)).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-16 md:grid-cols-[1fr_auto] md:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {t('hero.available')}
            </p>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-6xl">
              Vinícius Mussato
            </h1>
            <p className="mt-3 text-xl font-medium text-accent sm:text-2xl">{t('hero.role')}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t('hero.summary')}</p>

            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPinIcon className="h-4 w-4" />
              {t('hero.location')}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-accent-ink transition-colors hover:bg-accent-strong"
              >
                <MailIcon />
                {t('hero.ctaContact')}
              </Link>
              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href={contactLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon />
                GitHub
              </a>
            </div>
          </div>

          <div className="order-first md:order-last">
            <div className="relative h-36 w-36 overflow-hidden rounded-2xl ring-2 ring-accent/60 ring-offset-4 ring-offset-bg sm:h-44 sm:w-44 md:h-56 md:w-56">
              <Image
                src="/images/profile.jpg"
                alt={t('common.profileAlt')}
                fill
                sizes="(min-width: 768px) 224px, 176px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Números rápidos */}
        <div className="relative mx-auto max-w-5xl px-5 pb-16">
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {(['years', 'stack', 'remote'] as const).map((key) => (
              <div key={key} className="bg-surface px-6 py-5">
                <dt className="text-sm text-muted">{t(`stats.${key}.label`)}</dt>
                <dd className="mt-1 text-lg font-semibold text-ink">{t(`stats.${key}.value`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="mx-auto max-w-5xl px-5 py-16">
        <SectionTitle eyebrow={t('about.eyebrow')} title={t('about.title')} />
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </div>
      </section>

      {/* Experiência */}
      <section id="experiencia" className="mx-auto max-w-5xl px-5 py-16">
        <SectionTitle eyebrow={t('experience.eyebrow')} title={t('experience.title')} />
        <ol className="relative space-y-8 border-l border-line pl-8">
          {experience.map((job) => (
            <li key={job.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[37px] top-1.5 h-3 w-3 rounded-full ring-4 ring-bg ${
                  job.current ? 'bg-accent' : 'bg-line'
                }`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold text-ink">{t(`experience.items.${job.id}.role`)}</h3>
                <span className="font-mono text-sm text-accent">
                  {job.period ?? t('experience.current')}
                </span>
              </div>
              <p className="mt-1 text-ink/80">
                {job.company}
                {job.via && <span className="text-muted"> · {t('experience.via', { company: job.via })}</span>}
                <span className="text-muted"> · {t('experience.remote')}</span>
              </p>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted">
                {t(`experience.items.${job.id}.description`)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Habilidades e certificações */}
      <section id="habilidades" className="mx-auto max-w-5xl px-5 py-16">
        <SectionTitle eyebrow={t('skills.eyebrow')} title={t('skills.title')} />
        <div className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.id} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold text-ink">{t(`skills.groups.${group.id}`)}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-sm text-ink/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="flex items-center gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                <AwardIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-muted">{t('skills.certification')}</p>
                <p className="font-semibold text-ink">
                  {cert.name} <span className="font-normal text-muted">· {cert.issuer}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projetos */}
      {projects.length > 0 && (
        <section id="projetos" className="mx-auto max-w-5xl px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow={t('projects.eyebrow')} title={t('projects.title')} />
            <Link
              href="/projects"
              className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              {t('projects.seeAll')}
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* Chamada para contato */}
      <section className="mx-auto max-w-5xl px-5 pb-24 pt-8">
        <div className="rounded-3xl border border-line bg-gradient-to-br from-surface to-bg p-8 text-center sm:p-12">
          <h2 className="text-3xl font-bold tracking-tight text-ink">{t('cta.title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted">{t('cta.text')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${contactLinks.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-accent-ink transition-colors hover:bg-accent-strong"
            >
              <MailIcon />
              {contactLinks.email}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {t('cta.otherChannels')}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
