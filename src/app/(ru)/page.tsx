import type { Metadata } from 'next';
import Link from 'next/link';

import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Compromat — игры для вечеринки',
  description: 'Игры для компании на одном телефоне: «Правда или действие», «10/10, но…», «Я никогда не…» и «Кто скорее всего».',
};

export default function HomePage() {
  return (
    <PageShell lang="ru" page="">
      <h1>Игры для вечеринки на одном телефоне</h1>
      <p className="lead muted">
        «Правда или действие», «10/10, но…», «Я никогда не…» и «Кто скорее всего» — для компании от двух человек.
      </p>
      <ul>
        <li>
          <Link href="/support/">Поддержка</Link>: вопросы о покупках и связь с нами
        </li>
        <li>
          <Link href="/privacy/">Политика конфиденциальности</Link>
        </li>
      </ul>
    </PageShell>
  );
}
