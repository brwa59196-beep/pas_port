# Acceptance criteria

- Все страницы открываются: `/`, `/dashboard`, `/client`, `/documents`, `/gate`, `/admin`, `/demo-flow`.
- Валюта переключается между USD, AMD, RUB, EUR, CNY.
- Курсы грузятся через Next.js API route `/api/rates`.
- Fallback rates помечены как demo и не выдаются за реальные рыночные курсы.
- Documents Dashboard меняет статусы: одобрить, отклонить, запросить замену.
- Documents Dashboard показывает KPI и причину/комментарий.
- Gate Dashboard меняет статусы: разрешить въезд, отклонить, ручная проверка, Gate Out.
- Журнал gate events добавляет событие на каждое gate-действие.
- Build проходит локально или указана причина ограничения npm 403 в Codex cloud.
