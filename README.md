# OfferFlow

Небольшая CRM для откликов на вакансии на `React + TypeScript`.

Это демо-проект, который можно:
- склонировать к себе
- запустить локально за пару минут
- покликать как готовое приложение
- разобрать по коду и использовать как основу для своего pet-project

## Что умеет проект

- авторизация с демо-входом
- защищенные роуты
- таблица откликов
- поиск по компании и позиции
- фильтр по статусу
- пагинация
- создание новой записи
- редактирование существующей записи
- валидация формы

## Стек

- `React`
- `TypeScript`
- `Vite`
- `React Router`
- `TanStack Query`
- `React Hook Form`
- `Zod`

## Быстрый старт

Склонируй репозиторий:

```bash
git clone <your-repo-url>
```

Перейди в папку проекта:

```bash
cd offerflow
```

Установи зависимости:

```bash
npm install
```

Запусти проект:

```bash
npm run dev
```

После запуска открой адрес, который покажет Vite в терминале.
Обычно это:

```bash
http://127.0.0.1:5173
```

## Демо-логин

Используй эти данные для входа:

- `demo@offerflow.dev`
- `frontend`

## Как проверить проект

После входа можно:

1. открыть список откликов
2. попробовать поиск и фильтры
3. создать новый отклик
4. открыть существующий отклик на редактирование
5. проверить валидацию формы

## Где смотреть код

Если хочешь начать разбор проекта, удобнее идти так:

1. `src/app/router/app-router.tsx`
2. `src/app/providers/auth-provider.tsx`
3. `src/pages/applications/applications-page.tsx`
4. `src/pages/application-form/application-form-page.tsx`
5. `src/features/application-form/ui/application-form.tsx`
6. `src/shared/api/applications-api.ts`

## Структура проекта

```text
src/
  app/
  pages/
  widgets/
  features/
  entities/
  shared/
```

## Production build

Если хочешь собрать production-версию:

```bash
npm run build
```

## Telegram

Если будут вопросы или хочешь больше таких разборов:

[https://telegram.me/serega_v_it/](https://telegram.me/serega_v_it/)
