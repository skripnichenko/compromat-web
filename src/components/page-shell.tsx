import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import logo from '@/content/logo.png';
import { DEVELOPER_NAME } from '@/site';

export type Lang = 'ru' | 'en';
type Page = '' | 'privacy/' | 'support/';

const LABELS = {
  ru: { app: 'Compromat', privacy: 'Конфиденциальность', support: 'Поддержка', nav: 'Страницы сайта' },
  en: { app: 'Compromat', privacy: 'Privacy', support: 'Support', nav: 'Site pages' },
};

const href = (lang: Lang, page: Page) => (lang === 'ru' ? `/${page}` : `/en/${page}`);

export function PageShell({ lang, page, children }: { lang: Lang; page: Page; children: ReactNode }) {
  const t = LABELS[lang];
  const other: Lang = lang === 'ru' ? 'en' : 'ru';
  const current = (target: Page) => (target === page ? 'page' : undefined);

  return (
    <div className="shell">
      <header className="header">
        <Link className="brand" href={href(lang, '')}>
          <Image src={logo} alt="" width={40} height={40} priority />
          {t.app}
        </Link>
        <nav className="nav" aria-label={t.nav}>
          <Link href={href(lang, 'privacy/')} aria-current={current('privacy/')}>
            {t.privacy}
          </Link>
          <Link href={href(lang, 'support/')} aria-current={current('support/')}>
            {t.support}
          </Link>
          <Link href={href(other, page)} hrefLang={other} lang={other}>
            {other === 'ru' ? 'Русский' : 'English'}
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      {DEVELOPER_NAME && <footer className="footer">{DEVELOPER_NAME}</footer>}
    </div>
  );
}
