"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

const steps = [
  {
    title: "1. Клиент создает запрос",
    text: "В личном кабинете выбирается контейнер и формируется обращение.",
  },
  {
    title: "2. Документы проверяются",
    text: "PAS_PORT подсвечивает недостающие файлы и качество комплекта.",
  },
  {
    title: "3. Назначается слот",
    text: "Оператор бронирует ворота, дату и время выдачи.",
  },
  {
    title: "4. Водитель проходит gate",
    text: "Пропуск и статус визита обновляются в операционном контуре.",
  },
  {
    title: "5. Руководство видит эффект",
    text: "Executive Dashboard показывает SLA, риски и экономию.",
  },
];

export default function DemoFlowPage() {
  const [active, setActive] = useState(0);
  const progress = useMemo(
    () => Math.round(((active + 1) / steps.length) * 100),
    [active],
  );

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-apaven-blue">
          Demo Flow
        </p>
        <h1 className="text-4xl font-black">Сквозной сценарий PAS_PORT</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Покажите APAVEN end-to-end путь: от запроса клиента до управленческого
          KPI.
        </p>
      </div>
      <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="card p-6">
          <div className="mb-6 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-apaven-blue to-apaven-cyan"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm font-bold text-slate-500">
            Прогресс демо: {progress}%
          </p>
          <div className="mt-6 grid gap-3">
            {steps.map((step, index) => (
              <button
                key={step.title}
                onClick={() => setActive(index)}
                className={`rounded-2xl p-4 text-left transition ${active === index ? "bg-apaven-blue text-white" : "bg-slate-50 text-slate-700 hover:bg-blue-50"}`}
              >
                <span className="font-black">{step.title}</span>
              </button>
            ))}
          </div>
        </aside>
        <div className="card p-8">
          <span className="chip bg-blue-50 text-apaven-blue">
            Шаг {active + 1} из {steps.length}
          </span>
          <h2 className="mt-5 text-3xl font-black">{steps[active].title}</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {steps[active].text}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              className="btn-secondary"
              disabled={active === 0}
              onClick={() => setActive(Math.max(active - 1, 0))}
            >
              Назад
            </button>
            <button
              className="btn-primary"
              onClick={() => setActive(Math.min(active + 1, steps.length - 1))}
            >
              Следующий шаг
            </button>
            <Link href="/dashboard" className="btn-secondary">
              К KPI
            </Link>
          </div>
          <div className="mt-8 rounded-3xl bg-slate-50 p-5 text-sm text-slate-600">
            Подсказка для презентации: фиксируйте, что это демо на mock data, но
            все элементы интерфейса интерактивны и готовы к подключению реальных
            API.
          </div>
        </div>
      </section>
    </PageShell>
  );
}
