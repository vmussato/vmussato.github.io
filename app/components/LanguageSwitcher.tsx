'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/lib/navigation';
import { locales, localeNames, type Locale } from '@/i18n.config';

const shortNames: Record<Locale, string> = {
  'pt-BR': 'PT',
  en: 'EN',
  es: 'ES',
};

export default function LanguageSwitcher() {
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const change = (locale: Locale) => {
    if (locale === currentLocale) return;
    startTransition(() => router.replace(pathname, { locale }));
  };

  return (
    <div className="flex items-center rounded-lg border border-line p-0.5" role="group" aria-label="Idioma / Language">
      {locales.map((locale) => {
        const active = locale === currentLocale;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            onClick={() => change(locale)}
            disabled={isPending}
            aria-pressed={active}
            title={localeNames[locale]}
            className={`rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors ${
              active
                ? 'bg-accent text-accent-ink'
                : 'text-muted hover:text-ink cursor-pointer'
            }`}
          >
            {shortNames[locale]}
          </button>
        );
      })}
    </div>
  );
}
