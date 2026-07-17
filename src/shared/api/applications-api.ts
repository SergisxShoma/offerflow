import { Application, ApplicationFilters, ApplicationListResult } from "../types/application";
import { clampPage } from "../lib/format";
import { countStatuses, readApplications, writeApplications } from "./mock-db";

// Искусственная задержка имитирует реальный backend-запрос.
// Так в UI можно показать loading state и поведение, близкое к продакшену.
function wait(ms = 350) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

// API списка принимает фильтры, как это обычно делает backend:
// поиск, статус, страницу и размер страницы.
export async function listApplications(filters: ApplicationFilters): Promise<ApplicationListResult> {
  await wait();
  const allItems = readApplications();
  const normalizedSearch = filters.search.trim().toLowerCase();

  const filtered = allItems.filter((item) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      item.company.toLowerCase().includes(normalizedSearch) ||
      item.position.toLowerCase().includes(normalizedSearch);

    const matchesStatus = filters.status === "Все" || item.status === filters.status;

    return matchesSearch && matchesStatus;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / filters.pageSize));
  const page = clampPage(filters.page, totalPages);
  const start = (page - 1) * filters.pageSize;
  const items = filtered.slice(start, start + filters.pageSize);

  return {
    items,
    total,
    totalPages,
    stats: countStatuses(allItems),
  };
}

// Отдельный запрос одной записи нужен для страницы редактирования.
// В реальном проекте это был бы GET /applications/:id.
export async function getApplicationById(id: string) {
  await wait(250);
  return readApplications().find((item) => item.id === id) ?? null;
}

// Создание новой записи. Сейчас пишем в mock storage,
// а в продакшене здесь был бы POST-запрос на backend.
export async function createApplication(input: Omit<Application, "id">) {
  await wait();
  const items = readApplications();
  const nextItem: Application = {
    ...input,
    id: crypto.randomUUID(),
  };

  writeApplications([nextItem, ...items]);
  return nextItem;
}

// Обновление существующей записи. В реальном API это обычно PATCH/PUT по id.
export async function updateApplication(id: string, input: Omit<Application, "id">) {
  await wait();
  const items = readApplications();
  const nextItems = items.map((item) => (item.id === id ? { ...input, id } : item));
  writeApplications(nextItems);
  return nextItems.find((item) => item.id === id) ?? null;
}
