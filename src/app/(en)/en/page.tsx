import type { Metadata } from 'next';
import Link from 'next/link';

import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Compromat: party games',
  description: 'Party games for a group sharing one phone. The app is in Russian.',
};

export default function HomePage() {
  return (
    <PageShell lang="en" page="">
      <h1>Party games on one phone</h1>
      <p className="lead muted">
        Compromat has four games for two or more people: Truth or Dare, 10/10 But…, Never Have I Ever and
        Most Likely To. The app is in Russian.
      </p>
      <ul>
        <li>
          <Link href="/en/support/">Support</Link>: help with purchases and how to reach us
        </li>
        <li>
          <Link href="/en/privacy/">Privacy Policy</Link>
        </li>
      </ul>
    </PageShell>
  );
}
