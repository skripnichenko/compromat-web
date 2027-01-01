import type { ReactNode } from 'react';

import { SiteLayout } from '@/components/site-layout';

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
