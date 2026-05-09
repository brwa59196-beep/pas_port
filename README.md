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

## Запуск

```bash
npm install
npm run dev
```

## Проверка production build

```bash
npm run build
```

> В текущем контейнере установка зависимостей может зависеть от доступа к npm registry. Если `next` не установлен, build завершится ошибкой `next: not found`.

## Валюты и курсы

Демо поддерживает USD, AMD, RUB, EUR, CNY.

Базовые суммы хранятся в USD.

Курсы загружаются через открытые публичные API без ключей:

Primary source:
Frankfurter API — `/api/rates` сначала запрашивает USD → AMD, RUB, EUR, CNY.

Fallback source:
ExchangeRate-API Open Access.

Final fallback:
локальные demo rates, которые не являются реальными рыночными курсами.

Если оба API недоступны, используются demo fallback rates.

Fallback rates не являются реальными рыночными курсами и используются только как технический запасной вариант.

API keys не используются и не хранятся в репозитории.

## Демо-данные

Все данные демонстрационные.

Реальные данные APAVEN не используются.

Email используют только `.local` или `example.com`.

Container numbers are demo values, but they are ISO 6346-style valid and are not real APAVEN/container records.
