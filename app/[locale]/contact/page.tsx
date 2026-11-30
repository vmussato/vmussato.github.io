import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n.config';
import { contactLinks } from '@/lib/contact';
import PageIntro from '../../components/PageIntro';
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../../components/icons';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title'), description: t('subtitle') };
}

type Channel = {
  key: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
  primary?: boolean;
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const currentLocale = locale as Locale;
  setRequestLocale(currentLocale);
  const t = await getTranslations({ locale: currentLocale, namespace: 'contact' });

  const channels: Channel[] = [
    {
      key: 'email',
      label: t('items.email'),
      value: contactLinks.email,
      href: `mailto:${contactLinks.email}`,
      external: false,
      icon: <MailIcon className="h-6 w-6" />,
      primary: true,
    },
    {
      key: 'linkedin',
      label: t('items.linkedin'),
      value: contactLinks.linkedin.replace('https://', ''),
      href: contactLinks.linkedin,
      external: true,
      icon: <LinkedInIcon className="h-6 w-6" />,
      primary: true,
    },
    {
      key: 'whatsapp',
      label: t('items.whatsapp'),
      value: contactLinks.phone,
      href: contactLinks.whatsapp,
      external: true,
      icon: <WhatsAppIcon className="h-6 w-6" />,
    },
    {
      key: 'phone',
      label: t('items.phone'),
      value: contactLinks.phone,
      href: contactLinks.phoneHref,
      external: false,
      icon: <PhoneIcon className="h-6 w-6" />,
    },
    {
      key: 'github',
      label: t('items.github'),
      value: contactLinks.github.replace('https://', ''),
      href: contactLinks.github,
      external: true,
      icon: <GitHubIcon className="h-6 w-6" />,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <PageIntro title={t('title')} subtitle={t('subtitle')} />

      <ul className="grid gap-4 sm:grid-cols-2">
        {channels.map((c) => (
          <li key={c.key}>
            <a
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              className={`group flex h-full items-center gap-4 rounded-2xl border p-5 transition-colors ${
                c.primary
                  ? 'border-accent/40 bg-accent/5 hover:border-accent'
                  : 'border-line bg-surface hover:border-accent/60'
              }`}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bg text-accent">
                {c.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{c.label}</span>
                <span className="mt-1 block truncate font-medium text-ink group-hover:text-accent transition-colors">
                  {c.value}
                </span>
              </span>
              <ArrowUpRightIcon className="h-5 w-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          </li>
        ))}
        <li className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bg text-accent">
            <MapPinIcon className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{t('items.location')}</span>
            <span className="mt-1 block font-medium text-ink">{t('locationValue')}</span>
          </span>
        </li>
      </ul>

      <p className="mt-10 rounded-2xl border border-line bg-surface/60 p-6 text-muted">{t('availability')}</p>
    </div>
  );
}
