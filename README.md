# PAS_PORT для APAVEN — demo web app

Демонстрационное B2B SaaS приложение для презентации PAS_PORT под APAVEN. Интерфейс полностью на русском языке и использует только mock data из каталога `data`.

## Страницы

- `/` — лендинг PAS_PORT для APAVEN.
- `/dashboard` — Executive Dashboard с KPI и графиками.
- `/client` — Client Portal с фильтрами и local state обращениями.
- `/documents` — Documents Dashboard с фильтрами, статусами и local state проверкой документов.
- `/gate` — Gate & Slot Dashboard с управлением слотами и воротами.
- `/admin` — Admin Panel с local state управлением пользователями.
- `/demo-flow` — сквозной демо-процесс.

## Локальная проверка перед deploy

```bash
npm install
npm run build
npm run dev
```

После успешной локальной проверки можно merge PR в `main`. Если Vercel подключен к `main`, он увидит сайт после merge и запустит deploy по настройкам проекта.

## Валюты и курсы

Демо поддерживает USD, AMD, RUB, EUR, CNY.

Базовые суммы хранятся в USD.

Курсы загружаются через открытые публичные API без ключей:

- Frankfurter API — `/api/rates` сначала запрашивает USD → AMD, RUB, EUR, CNY.
- ExchangeRate-API Open Access — используется как резервный публичный источник.

Если публичные API недоступны, используются demo fallback rates. Fallback rates не являются реальными рыночными курсами.

API keys не используются и не хранятся в репозитории.

## Демо-данные

Все данные демонстрационные.

Реальные данные APAVEN не используются.

Email используют только `.local` или `example.com`.

Container numbers are demo values, but they are ISO 6346-style valid and are not real APAVEN/container records.
