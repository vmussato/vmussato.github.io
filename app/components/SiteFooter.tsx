import { getTranslations } from 'next-intl/server';
import { contactLinks } from '@/lib/contact';
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons';

export default async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'footer' });
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>© {year} Vinícius Mussato · {t('location')}</p>
        <div className="flex items-center gap-4">
          <a href={`mailto:${contactLinks.email}`} aria-label="Email" className="hover:text-accent transition-colors">
            <MailIcon />
          </a>
          <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors">
            <LinkedInIcon />
          </a>
          <a href={contactLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-accent transition-colors">
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
