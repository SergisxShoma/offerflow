import { PropsWithChildren } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../app/providers/auth-provider";
import { Button } from "../../shared/ui/button";

export function AppShell({ children }: PropsWithChildren) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  const heading = pathname.includes("/new")
    ? "Создание отклика"
    : pathname.includes("/edit")
      ? "Редактирование отклика"
      : "Отклики";

  const description = pathname.includes("/applications") && !pathname.includes("/new") && !pathname.includes("/edit")
    ? "Следи за воронкой собеседований, ростом зарплаты и заметками по процессу в одном месте."
    : "Этот экран повторяет реальный продуктовый сценарий: валидация, сохранение данных и аккуратные UX-состояния.";

  return (
    <div className="shell">
      <aside className="shell__sidebar">
        <div>
          <div className="brand-mark">OF</div>
          <div className="brand-copy">
            <strong>OfferFlow</strong>
            <span>Мини-CRM для поиска работы</span>
          </div>
        </div>

        <nav className="shell__nav">
          <NavLink
            end
            className={({ isActive }) => `shell__nav-link ${isActive ? "is-active" : ""}`.trim()}
            to="/applications"
          >
            Отклики
          </NavLink>
          <NavLink className={({ isActive }) => `shell__nav-link ${isActive ? "is-active" : ""}`.trim()} to="/applications/new">
            Создать запись
          </NavLink>
        </nav>

        <div className="shell__sidebar-note">
          <span>Доведу за руку до оффера</span>
          <strong>Разборы, собесы, рост по frontend</strong>
          <a
            className="shell__sidebar-link"
            href="https://telegram.me/serega_v_it/"
            rel="noreferrer"
            target="_blank"
          >
            Мой Telegram
          </a>
        </div>
      </aside>

      <div className="shell__content">
        <header className="shell__header">
          <div>
            <p className="eyebrow">React-демо в production-стиле</p>
            <h1>{heading}</h1>
            <p>{description}</p>
          </div>

          <div className="shell__header-actions">
            <div className="user-badge">
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
            <Button variant="secondary" onClick={() => void logout()}>
              Выйти
            </Button>
          </div>
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}
