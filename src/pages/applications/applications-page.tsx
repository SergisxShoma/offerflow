import { useQuery } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { listApplications } from "../../shared/api/applications-api";
import { allStatusLabel, ApplicationFilters, statusLabels } from "../../shared/types/application";
import { Card } from "../../shared/ui/card";
import { Button } from "../../shared/ui/button";
import { FiltersBar } from "../../features/application-filters/ui/filters-bar";
import { ApplicationsTable } from "../../entities/application/ui/applications-table";

const PAGE_SIZE = 5;

// Забираем состояние страницы из URL: поиск, статус и текущую страницу пагинации.
// Благодаря этому фильтрами можно поделиться ссылкой или восстановить их после перезагрузки.
function readFilters(searchParams: URLSearchParams): ApplicationFilters {
  return {
    search: searchParams.get("search") ?? "",
    status: (searchParams.get("status") as ApplicationFilters["status"]) ?? allStatusLabel,
    page: Number(searchParams.get("page") ?? "1"),
    pageSize: PAGE_SIZE,
  };
}

export function ApplicationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = readFilters(searchParams);

  // React Query хранит состояние запроса: loading/error/data.
  // В реальном проекте здесь был бы запрос на backend с такими же фильтрами.
  const applicationsQuery = useQuery({
    queryKey: ["applications", filters],
    queryFn: () => listApplications(filters),
  });

  // Единая функция для изменения query-параметров.
  // Если значение дефолтное, удаляем его из URL, чтобы ссылка оставалась чистой.
  function patchParams(next: Partial<Record<"search" | "status" | "page", string>>) {
    const params = new URLSearchParams(searchParams);

    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === allStatusLabel || value === "1") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    setSearchParams(params);
  }

  const result = applicationsQuery.data;

  return (
    <div className="page-stack">
      <div className="stats-grid">
        {[
          { label: statusLabels.Applied, value: result?.stats.Applied ?? 0 },
          { label: statusLabels.Interview, value: result?.stats.Interview ?? 0 },
          { label: statusLabels.Offer, value: result?.stats.Offer ?? 0 },
          { label: statusLabels.Rejected, value: result?.stats.Rejected ?? 0 },
        ].map((stat) => (
          <Card key={stat.label} className="stat-card">
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </Card>
        ))}
      </div>

      <Card>
        <div className="section-head">
          <div>
            <h2>Отклики на вакансии</h2>
            <p>Здесь показываем production-подход к list page: query params, empty state, loading state и редактирование записи.</p>
          </div>

          <Link to="/applications/new">
            <Button>Добавить отклик</Button>
          </Link>
        </div>

        {/* Фильтры не хранят локальное состояние: значения приходят из query-параметров. */}
        <FiltersBar
          search={filters.search}
          status={filters.status}
          onSearchChange={(value) => patchParams({ search: value, page: "1" })}
          onStatusChange={(value) => patchParams({ status: value, page: "1" })}
        />

        {applicationsQuery.isLoading ? <div className="inline-loader">Загружаем отклики...</div> : null}

        {result ? (
          <>
            {/* Таблица занимается только отображением готового списка. */}
            <ApplicationsTable items={result.items} />

            <div className="table-footer">
              <span>
                Показано {result.items.length} из {result.total} записей
              </span>
              <div className="pagination">
                <Button
                  variant="secondary"
                  disabled={filters.page <= 1}
                  onClick={() => patchParams({ page: String(filters.page - 1) })}
                >
                  Назад
                </Button>
                <span>
                  Страница {filters.page} / {result.totalPages}
                </span>
                <Button
                  variant="secondary"
                  disabled={filters.page >= result.totalPages}
                  onClick={() => patchParams({ page: String(filters.page + 1) })}
                >
                  Вперед
                </Button>
              </div>
            </div>
          </>
        ) : null}
      </Card>
    </div>
  );
}
