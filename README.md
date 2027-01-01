# Сайт приложения Compromat

Политика конфиденциальности и поддержка для App Store и Google Play, на русском и английском. Next.js собирает статический сайт, GitHub Pages его раздаёт.

| Страница | Русский | English |
|---|---|---|
| Главная | `/` | `/en/` |
| Политика конфиденциальности | `/privacy/` | `/en/privacy/` |
| Поддержка | `/support/` | `/en/support/` |

## Перед публикацией

Заполните `SUPPORT_EMAIL` и `DEVELOPER_NAME` в `src/site.ts`. Пока они пустые, сборка на GitHub останавливается с ошибкой.

## Локальный запуск

```
npm install
npm run dev
```

`npm run build` собирает сайт в папку `out/`.

## Публикация

1. Создайте на GitHub пустой репозиторий, например `compromat-site`. На бесплатном тарифе он должен быть публичным.
2. В репозитории откройте Settings → Pages и в поле Source выберите **GitHub Actions**.
3. Отправьте код:
   ```
   git init -b main
   git add .
   git commit -m "Сайт приложения"
   git remote add origin https://github.com/<логин>/compromat-site.git
   git push -u origin main
   ```
4. Через пару минут сайт откроется по адресу `https://<логин>.github.io/compromat-site/`. Дальше он обновляется при каждом push в `main`.

## Когда менять политику

Если в приложении появятся аналитика, реклама, аккаунты или новые сервисы либо оно начнёт сохранять на телефоне что-то новое, обновите обе версии политики, `POLICY_UPDATED` в `src/site.ts` и анкеты о данных в магазинах.
