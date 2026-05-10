"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { DataTable } from "@/components/DataTable";
import { KpiCard } from "@/components/KpiCard";
import { StatusBadge } from "@/components/StatusBadge";
import { ProgressBar } from "@/components/SimpleChart";
import type { DocumentRecord } from "@/lib/data";
import { data } from "@/lib/data";

type DocumentAction = "approve" | "reject" | "replace";

const documentActionConfig: Record<
  DocumentAction,
  Pick<DocumentRecord, "status" | "score" | "errorReason">
> = {
  approve: {
    status: "Проверен",
    errorReason: "",
    score: 100,
  },
  reject: {
    status: "Отклонен",
    errorReason: "Не совпадает номер контейнера или документ требует замены",
    score: 45,
  },
  replace: {
    status: "Запрошена замена",
    errorReason: "Клиенту отправлен запрос на новый файл",
    score: 50,
  },
};

export default function DocumentsPage() {
  const [status, setStatus] = useState("Все");
  const [documents, setDocuments] = useState(data.documents);
  const filtered = useMemo(
    () =>
      status === "Все"
        ? documents
        : documents.filter((doc) => doc.status === status),
    [documents, status],
  );
  const statuses = [
    "Все",
    ...Array.from(new Set(documents.map((doc) => doc.status))),
  ];
  const reviewCount = documents.filter(
    (doc) => doc.status === "На проверке",
  ).length;
  const rejectedCount = documents.filter(
    (doc) => doc.status === "Отклонен",
  ).length;
  const errorCount = documents.filter(
    (doc) =>
      ["Нужна правка", "Отклонен", "Запрошена замена"].includes(doc.status) ||
      Boolean(doc.errorReason),
  ).length;
  const averageScore = Math.round(
    documents.reduce((sum, doc) => sum + doc.score, 0) / documents.length,
  );

  function applyAction(documentId: string, action: DocumentAction) {
    setDocuments((items) =>
      items.map((item) =>
        item.id === documentId
          ? { ...item, ...documentActionConfig[action] }
          : item,
      ),
    );
  }

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-apaven-blue">
          Documents Dashboard
        </p>
        <h1 className="text-4xl font-black">Документы, проверки и статусы</h1>
      </div>
      <section className="mb-6 grid gap-4 md:grid-cols-5">
        <KpiCard
          label="Всего документов"
          value={`${documents.length}`}
          hint="в demo-реестре"
        />
        <KpiCard
          label="На проверке"
          value={`${reviewCount}`}
          hint="ожидают решения"
          accent="amber"
        />
        <KpiCard
          label="Отклонено"
          value={`${rejectedCount}`}
          hint="нужна реакция"
          accent="red"
        />
        <KpiCard
          label="Ошибок"
          value={`${errorCount}`}
          hint="есть замечания"
          accent="red"
        />
        <KpiCard
          label="Среднее качество"
          value={`${averageScore}%`}
          hint="по score документов"
          accent="green"
        />
      </section>
      <section className="card p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-black">Реестр документов</h2>
          <select
            className="input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {statuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <DataTable
          headers={[
            "Документ",
            "Тип",
            "Контейнер",
            "Владелец",
            "Статус",
            "Качество",
            "Причина / комментарий",
            "Действия",
          ]}
        >
          {filtered.map((doc) => (
            <tr key={doc.id}>
              <td className="px-5 py-4 font-bold">{doc.name}</td>
              <td className="px-5 py-4">{doc.type}</td>
              <td className="px-5 py-4">{doc.container}</td>
              <td className="px-5 py-4">{doc.owner}</td>
              <td className="px-5 py-4">
                <StatusBadge status={doc.status} />
              </td>
              <td className="px-5 py-4">
                <ProgressBar value={doc.score} />
              </td>
              <td className="px-5 py-4 text-slate-600">
                {doc.errorReason || "Комментариев нет"}
              </td>
              <td className="px-5 py-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white"
                    onClick={() => applyAction(doc.id, "approve")}
                  >
                    Одобрить
                  </button>
                  <button
                    className="rounded-xl bg-red-600 px-3 py-2 text-xs font-bold text-white"
                    onClick={() => applyAction(doc.id, "reject")}
                  >
                    Отклонить
                  </button>
                  <button
                    className="rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-white"
                    onClick={() => applyAction(doc.id, "replace")}
                  >
                    Запросить замену
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </DataTable>
      </section>
    </PageShell>
  );
}
