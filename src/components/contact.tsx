import type { Lang } from '@/components/page-shell';
import { DEVELOPER_NAME, POLICY_UPDATED, SUPPORT_EMAIL } from '@/site';

export function Email({ lang }: { lang: Lang }) {
  if (!SUPPORT_EMAIL) return <mark>{lang === 'ru' ? '[укажите email в src/site.ts]' : '[set the email in src/site.ts]'}</mark>;
  return <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
}

export function Developer({ lang }: { lang: Lang }) {
  if (!DEVELOPER_NAME) return <mark>{lang === 'ru' ? '[укажите имя в src/site.ts]' : '[set the name in src/site.ts]'}</mark>;
  return <>{DEVELOPER_NAME}</>;
}

export function PolicyDate({ lang }: { lang: Lang }) {
  const text = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(POLICY_UPDATED));
  return <time dateTime={POLICY_UPDATED}>{text}</time>;
}
