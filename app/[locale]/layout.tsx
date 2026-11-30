import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n.config';
import { getAllMarkdownSlugs } from '@/lib/markdown';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const ogLocale: Record<Locale, string> = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_ES' };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const description = t('description');

  return {
    title: { default: title, template: `%s · Vinícius Mussato` },
    description,
    alternates: {
      canonical: `/${locale}/`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/`])),
    },
    openGraph: {
      type: 'website',
      url: `/${locale}/`,
      siteName: 'Vinícius Mussato',
      title,
      description,
      locale: ogLocale[locale as Locale],
      images: [{ url: '/images/profile.jpg', alt: 'Vinícius Mussato' }],
    },
    twitter: { card: 'summary', title, description, images: ['/images/profile.jpg'] },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale as Locale);
  const messages = await getMessages({ locale });
  const showBlog = getAllMarkdownSlugs('blog', locale as Locale).length > 0;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div lang={locale} className="flex min-h-screen flex-col">
        <SiteHeader showBlog={showBlog} />
        <main className="flex-1">{children}</main>
        <SiteFooter locale={locale} />
      </div>
    </NextIntlClientProvider>
  );
}
