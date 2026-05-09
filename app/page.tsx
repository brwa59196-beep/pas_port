"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { KpiCard } from "@/components/KpiCard";
import { BarChart } from "@/components/SimpleChart";
import { CurrencySelector } from "@/components/CurrencySelector";
import { data, weeklyLoad } from "@/lib/data";
import { formatCurrency } from "@/lib/currency";
import { useCurrencyRates } from "@/lib/useCurrencyRates";
import { useStoredCurrency } from "@/lib/useStoredCurrency";

const modules = [
  "Единое окно для клиентов APAVEN",
  "Контроль документов и автоматизация проверок",
  "Управление воротами, слотами и пропусками",
  "Executive аналитика по SLA, рискам и экономии",
];

export default function Home() {
  const [currency, setCurrency] = useStoredCurrency("USD");
  const { rates, source, date, loading } = useCurrencyRates();

  return (
    <PageShell>
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-7">
          <span className="chip bg-blue-50 text-apaven-blue ring-1 ring-blue-100">
            Демо без реальных данных · APAVEN
          </span>
          <div>
            <h1 className="text-4xl font-black tracking-tight text-ink md:text-6xl">
              PAS_PORT — цифровой контур контейнерной логистики
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              B2B SaaS платформа для прозрачного клиентского сервиса, управления
              документами, слотами на воротах и сквозной операционной аналитики.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/demo-flow" className="btn-primary">
              Запустить демо-процесс
            </Link>
            <Link href="/dashboard" className="btn-secondary">
              Открыть Executive Dashboard
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {modules.map((module) => (
              <div
                key={module}
                className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm font-semibold text-slate-700"
              >
                ✓ {module}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <CurrencySelector
            currency={currency}
            onCurrencyChange={setCurrency}
            source={source}
            date={date}
            loading={loading}
          />
          <div className="card p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Операционная нагрузка
                </p>
                <p className="text-2xl font-black">Контейнеры и окна выдачи</p>
              </div>
              <span className="chip bg-emerald-50 text-emerald-700">
                SLA {data.kpis.slaCompliance}%
              </span>
            </div>
            <BarChart
              values={weeklyLoad}
              labels={["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]}
            />
          </div>
        </div>
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <KpiCard
          label="Активные контейнеры"
          value={`${data.kpis.activeContainers}`}
          hint="в mock-портфеле клиентов"
        />
        <KpiCard
          label="Автоматизация документов"
          value={`${data.kpis.documentsAutomation}%`}
          hint="снижение ручных проверок"
          accent="green"
        />
        <KpiCard
          label="Потенциальная экономия"
          value={formatCurrency(data.kpis.monthlySavings, currency, rates)}
          hint="в месяц на demo-модели"
          accent="amber"
        />
      </section>
    </PageShell>
  );
}
