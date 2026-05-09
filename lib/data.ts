import mockData from "@/data/mock_data.json";

export type StatusTone = "green" | "amber" | "red" | "blue" | "slate";

export type Company = {
  id: string;
  name: string;
  inn: string;
  segment: string;
  manager: string;
  risk: string;
  containers: number;
  monthlySpend: number;
};

export type User = {
  id: string;
  name: string;
  role: string;
  company: string;
  email: string;
  status: string;
};

export type Container = {
  id: string;
  company: string;
  route: string;
  eta: string;
  status: string;
  progress: number;
  slot: string;
  documentsReady: number;
};

export type DocumentRecord = {
  id: string;
  name: string;
  container: string;
  type: string;
  status: string;
  owner: string;
  updatedAt: string;
  score: number;
  errorReason?: string;
};

export type Appointment = {
  id: string;
  gate: string;
  time: string;
  date: string;
  container: string;
  driver: string;
  status: string;
};

export type MockData = {
  companies: Company[];
  users: User[];
  containers: Container[];
  documents: DocumentRecord[];
  appointments: Appointment[];
  kpis: {
    activeContainers: number;
    documentsAutomation: number;
    averageGateTime: number;
    slaCompliance: number;
    monthlySavings: number;
    riskReduction: number;
  };
};

export const data = mockData as MockData;

export function statusTone(status: string): StatusTone {
  if (
    [
      "Проверен",
      "Подтвержден",
      "Готов к выдаче",
      "Активен",
      "Низкий",
      "Въезд разрешен",
      "Gate Out",
    ].includes(status)
  ) {
    return "green";
  }

  if (
    [
      "На проверке",
      "Ожидает прибытия",
      "В пути",
      "Средний",
      "Требует пропуск",
      "Ручная проверка",
      "Запрошена замена",
    ].includes(status)
  ) {
    return "amber";
  }

  if (
    [
      "Нужна правка",
      "Требует документы",
      "На досмотре",
      "Высокий",
      "Отклонен",
      "Въезд отклонен",
    ].includes(status)
  ) {
    return "red";
  }

  return "blue";
}

export const funnel = [
  { label: "Заявка", value: 100 },
  { label: "Документы", value: 82 },
  { label: "Слот", value: 71 },
  { label: "Ворота", value: 64 },
  { label: "Закрыто", value: 58 },
];

export const weeklyLoad = [42, 58, 51, 76, 64, 88, 69];
