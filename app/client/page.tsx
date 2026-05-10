"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { ProgressBar } from "@/components/SimpleChart";
import { data } from "@/lib/data";

export default function ClientPage() {
  const [query, setQuery] = useState("");
  const [request, setRequest] = useState({
    container: "MSCU4389129",
    message: "",
    priority: "Обычный",
  });
  const [requests, setRequests] = useState<string[]>([]);
  const containers = useMemo(
    () =>
      data.containers.filter((item) =>
        `${item.id} ${item.route} ${item.status}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-apaven-blue">
          Client Portal
        </p>
        <h1 className="text-4xl font-black">Личный кабинет клиента APAVEN</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Клиент видит контейнеры, готовность документов, ETA и может отправить
          обращение без реальной интеграции.
        </p>
      </div>
      <section className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="card p-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-black">Мои контейнеры</h2>
            <input
              className="input"
              placeholder="Поиск по контейнеру, маршруту, статусу"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <DataTable
            headers={[
              "Контейнер",
              "Маршрут",
              "ETA",
              "Статус",
              "Документы",
              "Прогресс",
            ]}
          >
            {containers.map((container) => (
              <tr key={container.id}>
                <td className="px-5 py-4 font-bold">{container.id}</td>
                <td className="px-5 py-4">{container.route}</td>
                <td className="px-5 py-4">{container.eta}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={container.status} />
                </td>
                <td className="px-5 py-4">
                  <ProgressBar value={container.documentsReady} />
                </td>
                <td className="px-5 py-4">
                  <ProgressBar value={container.progress} />
                </td>
              </tr>
            ))}
          </DataTable>
        </div>
        <aside className="card p-6">
          <h2 className="text-xl font-black">Новое обращение</h2>
          <div className="mt-5 space-y-4">
            <select
              className="input w-full"
              value={request.container}
              onChange={(e) =>
                setRequest({ ...request, container: e.target.value })
              }
            >
              {data.containers.map((item) => (
                <option key={item.id}>{item.id}</option>
              ))}
            </select>
            <select
              className="input w-full"
              value={request.priority}
              onChange={(e) =>
                setRequest({ ...request, priority: e.target.value })
              }
            >
              <option>Обычный</option>
              <option>Срочный</option>
              <option>Критичный</option>
            </select>
            <textarea
              className="input min-h-32 w-full"
              placeholder="Опишите вопрос по контейнеру"
              value={request.message}
              onChange={(e) =>
                setRequest({ ...request, message: e.target.value })
              }
            />
            <button
              className="btn-primary w-full"
              onClick={() => {
                if (request.message.trim()) {
                  setRequests([
                    `${request.priority}: ${request.container} — ${request.message}`,
                    ...requests,
                  ]);
                  setRequest({ ...request, message: "" });
                }
              }}
            >
              Отправить в APAVEN
            </button>
          </div>
          <div className="mt-6 space-y-3">
            <p className="text-sm font-bold text-slate-500">
              Local state обращения
            </p>
            {requests.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="rounded-2xl bg-blue-50 p-3 text-sm text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </aside>
      </section>
    </PageShell>
  );
}
