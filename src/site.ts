/** Контакты, которые видны на сайте. Заполните перед публикацией. */

/** Email поддержки. Его увидят все, поэтому лучше завести отдельный. */
export const SUPPORT_EMAIL = 'skripnichenkoooo@gmail.com';

/** Имя или название компании — то же, что в App Store и Google Play. */
export const DEVELOPER_NAME = 'Oleksandra Skrypnychenko';

/** Дата последнего изменения политики (ГГГГ-ММ-ДД). Обновляйте, когда меняете её текст. */
export const POLICY_UPDATED = '2027-01-01';

export const missingSettings = Object.entries({ SUPPORT_EMAIL, DEVELOPER_NAME })
  .filter(([, value]) => !value.trim())
  .map(([name]) => name);
