# Data model

- `companies`: demo-компании, сегмент, менеджер, риск, контейнеры, monthlySpend в USD.
- `users`: demo-пользователи, роль, компания, email и статус.
- `containers`: контейнер, компания, маршрут, ETA, статус, прогресс, слот и готовность документов.
- `documents`: документ, тип, контейнер, владелец, статус, score и errorReason.
- `appointments`: слот, ворота, время, дата, контейнер, водитель и статус.
- `gateEvents`: local state журнал gate-действий с оператором и комментарием.
- `kpis`: activeContainers, documentsAutomation, averageGateTime, slaCompliance, monthlySavings в USD, riskReduction.
