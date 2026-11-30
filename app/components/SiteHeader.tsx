'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/lib/navigation';
import LanguageSwitcher from './LanguageSwitcher';

export default function SiteHeader({ showBlog }: { showBlog: boolean }) {
  const t = useTranslations('nav');
  const pathname = usePathname();

  const links = [
    { href: '/projects', label: t('projects') },
    ...(showBlog ? [{ href: '/blog', label: t('blog') }] : []),
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-mono text-sm font-bold text-accent-ink">
            VM
          </span>
          <span className="group-hover:text-accent transition-colors">Vinícius Mussato</span>
        </Link>

        <nav className="flex items-center gap-5" aria-label={t('label')}>
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm transition-colors ${
                  active ? 'text-accent font-medium' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
