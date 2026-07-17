import { Card } from "../../shared/ui/card";
import { demoCredentials } from "../../shared/api/auth-api";
import { LoginForm } from "../../features/auth/ui/login-form";

export function LoginPage() {
  
  return (
    <div className="login-page">
      <section className="login-page__hero">
        <p className="eyebrow">Демо-проект OfferFlow</p>
        <h1>Три production-фичи для React-приложения, которое не стыдно показать в резюме.</h1>
        <p>
          Эта мини-CRM специально небольшая, но в ней есть именно те сценарии, которые ждут увидеть рекрутеры и
          интервьюеры: авторизация, list page, фильтры, пагинация и формы с валидацией.
        </p>

        <div className="hero-points">
          <div>
            <strong>Auth flow</strong>
            <span>Логин, локальная сессия, защищенные роуты и logout.</span>
          </div>
          <div>
            <strong>Data table</strong>
            <span>Поиск, фильтры по статусу, пагинация и empty states.</span>
          </div>
          <div>
            <strong>CRUD form</strong>
            <span>Валидация, edit mode, loading states и аккуратный UX.</span>
          </div>
        </div>
      </section>

      <Card className="login-page__card">
        <div className="card-head">
          <h2>Демо-вход</h2>
          <p>Используй тестовые креды и сразу попадешь в рабочее пространство.</p>
        </div>
        <div className="credentials-box">
          <span>{demoCredentials.email}</span>
          <span>{demoCredentials.password}</span>
        </div>
        <LoginForm />
      </Card>
    </div>
  );
}
