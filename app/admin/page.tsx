"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { data } from "@/lib/data";

export default function AdminPage() {
  const [role, setRole] = useState("Все");
  const [users, setUsers] = useState(data.users);
  const filtered = useMemo(
    () => (role === "Все" ? users : users.filter((user) => user.role === role)),
    [users, role],
  );
  const roles = [
    "Все",
    ...Array.from(new Set(data.users.map((user) => user.role))),
  ];

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-apaven-blue">
          Admin Panel
        </p>
        <h1 className="text-4xl font-black">Администрирование демо-контура</h1>
        <p className="mt-3 text-slate-600">
          Управление пользователями, ролями и доступами выполняется только в
          local state.
        </p>
      </div>
      <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="card p-6">
          <h2 className="text-xl font-black">Создать пользователя</h2>
          <button
            className="btn-primary mt-5 w-full"
            onClick={() =>
              setUsers([
                {
                  id: `u${Date.now()}`,
                  name: "Demo User",
                  role: "Клиент",
                  company: "Demo Company",
                  email: "new.demo@pas-port.local",
                  status: "На проверке",
                },
                ...users,
              ])
            }
          >
            Добавить demo-пользователя
          </button>
          <select
            className="input mt-4 w-full"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            {roles.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Все адреса и компании демонстрационные, реальные персональные данные
            не используются.
          </div>
        </aside>
        <div className="card p-6">
          <h2 className="mb-5 text-xl font-black">Пользователи</h2>
          <DataTable
            headers={["Имя", "Роль", "Компания", "Email", "Статус", "Действие"]}
          >
            {filtered.map((user) => (
              <tr key={user.id}>
                <td className="px-5 py-4 font-bold">{user.name}</td>
                <td className="px-5 py-4">{user.role}</td>
                <td className="px-5 py-4">{user.company}</td>
                <td className="px-5 py-4">{user.email}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={user.status} />
                </td>
                <td className="px-5 py-4">
                  <button
                    className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white"
                    onClick={() =>
                      setUsers((rows) =>
                        rows.map((row) =>
                          row.id === user.id
                            ? {
                                ...row,
                                status:
                                  row.status === "Активен"
                                    ? "На проверке"
                                    : "Активен",
                              }
                            : row,
                        ),
                      )
                    }
                  >
                    Переключить
                  </button>
                </td>
              </tr>
            ))}
          </DataTable>
        </div>
      </section>
    </PageShell>
  );
}
