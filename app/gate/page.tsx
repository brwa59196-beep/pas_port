"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { KpiCard } from "@/components/KpiCard";
import { data } from "@/lib/data";

type GateAction = "allow" | "reject" | "manual" | "gateOut";

type GateEvent = {
  id: string;
  time: string;
  container: string;
  gate: string;
  action: string;
  operator: "Demo Gate Operator";
  comment: string;
};

const gateActionConfig: Record<
  GateAction,
  { status: string; action: string; comment: string }
> = {
  allow: {
    status: "Въезд разрешен",
    action: "Разрешить въезд",
    comment: "Въезд разрешен после проверки документов и слота",
  },
  reject: {
    status: "Въезд отклонен",
    action: "Отклонить",
    comment: "Въезд отклонен: требуется проверка документов или слота",
  },
  manual: {
    status: "Ручная проверка",
    action: "Ручная проверка",
    comment: "Отправлено на ручную проверку оператором",
  },
  gateOut: {
    status: "Gate Out",
    action: "Gate Out",
    comment: "Машина покинула терминал",
  },
};

export default function GatePage() {
  const [gate, setGate] = useState("Все");
  const [appointments, setAppointments] = useState(data.appointments);
  const [gateEvents, setGateEvents] = useState<GateEvent[]>([]);
  const filtered = useMemo(
    () =>
      gate === "Все"
        ? appointments
        : appointments.filter((item) => item.gate === gate),
    [appointments, gate],
  );
  const gates = ["Все", "G-01", "G-02", "G-03", "G-04"];
  const todayCars = appointments.length;
  const allowedCount = appointments.filter(
    (item) => item.status === "Въезд разрешен",
  ).length;
  const rejectedCount = appointments.filter(
    (item) => item.status === "Въезд отклонен",
  ).length;
  const manualCount = appointments.filter(
    (item) => item.status === "Ручная проверка",
  ).length;

  function applyGateAction(appointmentId: string, action: GateAction) {
    const appointment = appointments.find((item) => item.id === appointmentId);
    const config = gateActionConfig[action];

    if (!appointment || appointment.status === "Gate Out") {
      return;
    }

    setAppointments((rows) =>
      rows.map((row) =>
        row.id === appointmentId ? { ...row, status: config.status } : row,
      ),
    );
    setGateEvents((events) => [
      {
        id: `${appointmentId}-${Date.now()}`,
        time: new Date().toLocaleString("ru-RU"),
        container: appointment.container,
        gate: appointment.gate,
        action: config.action,
        operator: "Demo Gate Operator",
        comment: config.comment,
      },
      ...events,
    ]);
  }

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-apaven-blue">
          Gate & Slot Dashboard
        </p>
        <h1 className="text-4xl font-black">Управление воротами и слотами</h1>
      </div>
      <section className="mb-6 grid gap-4 md:grid-cols-4">
        <KpiCard
          label="Машин сегодня"
          value={`${todayCars}`}
          hint="в расписании"
        />
        <KpiCard
          label="Въезд разрешен"
          value={`${allowedCount}`}
          hint="прошли контроль"
          accent="green"
        />
        <KpiCard
          label="Въезд отклонен"
          value={`${rejectedCount}`}
          hint="требуется реакция"
          accent="red"
        />
        <KpiCard
          label="Ручная проверка"
          value={`${manualCount}`}
          hint="у оператора"
          accent="amber"
        />
      </section>
      <section className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="card p-6">
          <h2 className="text-xl font-black">Фильтр ворот</h2>
          <div className="mt-5 grid gap-2">
            {gates.map((item) => (
              <button
                key={item}
                className={`rounded-2xl px-4 py-3 text-left text-sm font-bold ${
                  gate === item
                    ? "bg-apaven-blue text-white"
                    : "bg-slate-50 text-slate-600"
                }`}
                onClick={() => setGate(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            className="btn-secondary mt-6 w-full"
            onClick={() =>
              setAppointments([
                {
                  id: `a${Date.now()}`,
                  gate: "G-03",
                  time: "12:30",
                  date: "2026-05-20",
                  container: "TGHU1234567",
                  driver: "Demo Driver",
                  status: "Ожидает прибытия",
                },
                ...appointments,
              ])
            }
          >
            Добавить demo-слот
          </button>
        </aside>
        <div className="card p-6">
          <h2 className="mb-5 text-xl font-black">Расписание слотов</h2>
          <DataTable
            headers={[
              "Дата",
              "Время",
              "Ворота",
              "Контейнер",
              "Водитель",
              "Статус",
              "Действия",
            ]}
          >
            {filtered.map((item) => {
              const isGateOut = item.status === "Gate Out";

              return (
                <tr key={item.id}>
                  <td className="px-5 py-4">{item.date}</td>
                  <td className="px-5 py-4 font-bold">{item.time}</td>
                  <td className="px-5 py-4">{item.gate}</td>
                  <td className="px-5 py-4">{item.container}</td>
                  <td className="px-5 py-4">{item.driver}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-45"
                        disabled={isGateOut}
                        onClick={() => applyGateAction(item.id, "allow")}
                      >
                        Разрешить въезд
                      </button>
                      <button
                        className="rounded-xl bg-red-600 px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-45"
                        disabled={isGateOut}
                        onClick={() => applyGateAction(item.id, "reject")}
                      >
                        Отклонить
                      </button>
                      <button
                        className="rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-45"
                        disabled={isGateOut}
                        onClick={() => applyGateAction(item.id, "manual")}
                      >
                        Ручная проверка
                      </button>
                      <button
                        className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-45"
                        disabled={isGateOut}
                        onClick={() => applyGateAction(item.id, "gateOut")}
                      >
                        Gate Out
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </DataTable>
        </div>
      </section>
      <section className="mt-6 card p-6">
        <h2 className="mb-5 text-xl font-black">Журнал событий gate</h2>
        <DataTable
          headers={[
            "Время",
            "Контейнер",
            "Ворота",
            "Действие",
            "Оператор",
            "Комментарий",
          ]}
        >
          {gateEvents.map((event) => (
            <tr key={event.id}>
              <td className="px-5 py-4">{event.time}</td>
              <td className="px-5 py-4 font-bold">{event.container}</td>
              <td className="px-5 py-4">{event.gate}</td>
              <td className="px-5 py-4">{event.action}</td>
              <td className="px-5 py-4">{event.operator}</td>
              <td className="px-5 py-4 text-slate-600">{event.comment}</td>
            </tr>
          ))}
        </DataTable>
        {gateEvents.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
            Пока нет событий. Выполните действие по слоту, чтобы увидеть запись
            в журнале.
          </p>
        ) : null}
      </section>
    </PageShell>
  );
}
