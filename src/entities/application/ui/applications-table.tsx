import { Link } from "react-router-dom";
import { Application } from "../../../shared/types/application";
import { formatDate } from "../../../shared/lib/format";
import { StatusChip } from "./status-chip";

type ApplicationsTableProps = {
  items: Application[];
};

// Таблица получает уже подготовленные данные и отвечает только за отображение.
// Фильтрация, загрузка и пагинация остаются на уровне страницы и API-слоя.
export function ApplicationsTable({ items }: ApplicationsTableProps) {
  // Empty state нужен, чтобы пользователь видел понятное состояние, когда фильтры ничего не нашли.
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Ничего не найдено</h3>
        <p>Попробуй изменить фильтры или создать новую запись для демо.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Компания</th>
            <th>Позиция</th>
            <th>Статус</th>
            <th>Зарплата</th>
            <th>Дата отклика</th>
            <th>Контакт</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="table__primary">{item.company}</div>
                <div className="table__secondary">{item.location}</div>
              </td>
              <td>{item.position}</td>
              <td>
                <StatusChip status={item.status} />
              </td>
              <td>{item.salary}</td>
              <td>{formatDate(item.appliedAt)}</td>
              <td>{item.contactName}</td>
              <td className="table__actions">
                {/* Передаем запись в route state, чтобы форма редактирования сразу открылась с данными. */}
                <Link className="table__link" to={`/applications/${item.id}/edit`} state={{ application: item }}>
                  Редактировать
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
