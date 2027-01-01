import type { ReactNode } from 'react';

import '@/app/globals.css';

/** Общий <html> для русской и английской версий: у каждой свой корневой layout. */
export function SiteLayout({ lang, children }: { lang: 'ru' | 'en'; children: ReactNode }) {
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
