"use client";

import { PageShell } from "@/components/PageShell";
import { KpiCard } from "@/components/KpiCard";
import { BarChart, ProgressBar } from "@/components/SimpleChart";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { CurrencySelector } from "@/components/CurrencySelector";
import { data, funnel, weeklyLoad } from "@/lib/data";
import { formatCurrency } from "@/lib/currency";
import { useCurrencyRates } from "@/lib/useCurrencyRates";
import { useStoredCurrency } from "@/lib/useStoredCurrency";

export default function DashboardPage() {
  const [currency, setCurrency] = useStoredCurrency("USD");
  const { rates, source, date, loading } = useCurrencyRates();

  return (
    <PageShell>
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-apaven-blue">
            Executive Dashboard
          </p>
          <h1 className="text-4xl font-black">
            Пульс PAS_PORT для руководства APAVEN
          </h1>
        </div>
        <div className="w-full max-w-xs">
          <CurrencySelector
            currency={currency}
            onCurrencyChange={setCurrency}
            source={source}
            date={date}
            loading={loading}
          />
        </div>
      </div>
      <section className="grid gap-4 md:grid-cols-4">
        <KpiCard
          label="SLA операций"
          value={`${data.kpis.slaCompliance}%`}
          hint="слоты и документы в срок"
          accent="green"
        />
        <KpiCard
          label="Среднее время ворот"
          value={`${data.kpis.averageGateTime} мин`}
          hint="от прибытия до закрытия"
        />
        <KpiCard
          label="Снижение рисков"
          value={`${data.kpis.riskReduction}%`}
          hint="по документальным ошибкам"
          accent="amber"
        />
        <KpiCard
          label="Экономия"
          value={formatCurrency(data.kpis.monthlySavings, currency, rates)}
          hint="расчетная выгода"
          accent="green"
        />
      </section>
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-4 text-xl font-black">Нагрузка по дням недели</h2>
          <BarChart
            values={weeklyLoad}
            labels={["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]}
          />
        </div>
        <div className="card p-6">
          <h2 className="mb-4 text-xl font-black">Воронка обработки</h2>
          <div className="space-y-5">
            {funnel.map((item) => (
              <ProgressBar
                key={item.label}
                label={item.label}
                value={item.value}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="mt-6 card p-6">
        <h2 className="mb-4 text-xl font-black">Клиентский портфель</h2>
        <DataTable
          headers={[
            "Компания",
            "Сегмент",
            "Менеджер",
            "Риск",
            "Контейнеры",
            "Оборот",
          ]}
        >
          {data.companies.map((company) => (
            <tr key={company.id}>
              <td className="px-5 py-4 font-bold">{company.name}</td>
              <td className="px-5 py-4">{company.segment}</td>
              <td className="px-5 py-4">{company.manager}</td>
              <td className="px-5 py-4">
                <StatusBadge status={company.risk} />
              </td>
              <td className="px-5 py-4">{company.containers}</td>
              <td className="px-5 py-4">
                {formatCurrency(company.monthlySpend, currency, rates)}
              </td>
            </tr>
          ))}
        </DataTable>
      </section>
    </PageShell>
  );
}
