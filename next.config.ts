import type { NextConfig } from 'next';

import { missingSettings } from './src/site';

// Без контактов страницы не примут в магазинах, поэтому на GitHub такую сборку не публикуем.
if (process.env.GITHUB_ACTIONS && missingSettings.length) {
  throw new Error(`Заполните в src/site.ts: ${missingSettings.join(', ')}`);
}

const nextConfig: NextConfig = {
  // GitHub Pages раздаёт только готовые файлы — собираем сайт в папку out/.
  output: 'export',
  // /privacy/ → out/privacy/index.html
  trailingSlash: true,
  // Сайт проекта открывается по адресу <логин>.github.io/<репозиторий>.
  // Подпапку подставляет .github/workflows/deploy.yml; локально она пустая.
  basePath: process.env.PAGES_BASE_PATH || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
