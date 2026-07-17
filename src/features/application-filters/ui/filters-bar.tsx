import { allStatusLabel, statusLabels } from "../../../shared/types/application";
import { statusOptions } from "../model/filter-options";

type FiltersBarProps = {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

// Компонент фильтров полностью controlled: он не решает, где хранить состояние.
// Родитель передает текущие значения и функции, которые обновляют query-параметры.
export function FiltersBar({ search, status, onSearchChange, onStatusChange }: FiltersBarProps) {
  return (
    <div className="filters-bar">
      <div className="filters-bar__search">
        <span className="filters-bar__label">Поиск</span>
        {/* Поиск сразу отдает новое значение наверх, а страница синхронизирует его с URL. */}
        <input
          className="field__control"
          placeholder="Компания или позиция"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="filters-bar__status">
        <span className="filters-bar__label">Статус</span>
        {/* Select работает по тем же правилам: UI отдельно, логика фильтрации в странице/API. */}
        <select className="field__control" value={status} onChange={(event) => onStatusChange(event.target.value)}>
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option === allStatusLabel ? allStatusLabel : statusLabels[option]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
