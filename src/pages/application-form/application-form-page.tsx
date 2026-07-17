import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { createApplication, getApplicationById, updateApplication } from "../../shared/api/applications-api";
import { Card } from "../../shared/ui/card";
import { Button } from "../../shared/ui/button";
import { ApplicationForm } from "../../features/application-form/ui/application-form";
import { ApplicationFormValues } from "../../features/application-form/model/application-form-schema";
import { Application } from "../../shared/types/application";

// Дефолтные значения нужны для режима создания: форма открывается пустой,
// но React Hook Form сразу получает полный объект со всеми полями.
const defaultValues: ApplicationFormValues = {
  company: "",
  position: "",
  status: "Applied",
  salary: "",
  location: "",
  appliedAt: "2026-07-14",
  contactName: "",
  notes: "",
};

// Преобразуем запись из таблицы/API в формат формы.
// Это полезно, когда backend-тип и form-тип со временем начинают отличаться.
function toFormValues(application: Application): ApplicationFormValues {
  return {
    company: application.company,
    position: application.position,
    status: application.status,
    salary: application.salary,
    location: application.location,
    appliedAt: application.appliedAt,
    contactName: application.contactName,
    notes: application.notes,
  };
}

export function ApplicationFormPage({ mode }: { mode: "create" | "edit" }) {
  const { applicationId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const routeApplication = (location.state as { application?: Application } | null)?.application;

  // В режиме редактирования пробуем загрузить запись по id из URL.
  // enabled не дает запросу запускаться на странице создания новой записи.
  const applicationQuery = useQuery({
    queryKey: ["application", applicationId],
    queryFn: () => getApplicationById(applicationId ?? ""),
    enabled: mode === "edit" && Boolean(applicationId),
  });

  // Мутация создания отвечает за сохранение новой записи.
  // После успеха обновляем список и возвращаем пользователя на list page.
  const createMutation = useMutation({
    mutationFn: createApplication,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["applications"] });
      navigate("/applications");
    },
  });

  // Мутация редактирования работает с существующей записью по id.
  // Инвалидируем и список, и конкретную запись, чтобы данные не устаревали.
  const updateMutation = useMutation({
    mutationFn: (values: ApplicationFormValues) => updateApplication(applicationId ?? "", values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["applications"] });
      await queryClient.invalidateQueries({ queryKey: ["application", applicationId] });
      navigate("/applications");
    },
  });

  const isLoadingExisting = mode === "edit" && applicationQuery.isLoading;
  // Сначала берем свежие данные из запроса, а если их еще нет, используем запись,
  // переданную из таблицы через route state. Так форма открывается быстрее.
  const resolvedApplication = applicationQuery.data ?? routeApplication ?? null;
  const initialValues = mode === "edit" && resolvedApplication ? toFormValues(resolvedApplication) : defaultValues;
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  // Один submit-handler обслуживает оба сценария: создание и редактирование.
  // Режим страницы определяет, какую мутацию нужно вызвать.
  async function handleSubmit(values: ApplicationFormValues) {
    if (mode === "edit") {
      await updateMutation.mutateAsync(values);
      return;
    }

    await createMutation.mutateAsync(values);
  }

  return (
    <Card>
      <div className="section-head">
        <div>
          <h2>{mode === "edit" ? "Редактирование отклика" : "Создание нового отклика"}</h2>
          <p>Эта фича показывает коммерческий подход к форме: единая схема, переиспользуемые поля, валидация и create/edit режимы.</p>
        </div>

        <Link to="/applications">
          <Button variant="secondary">Назад к списку</Button>
        </Link>
      </div>

      {isLoadingExisting ? <div className="inline-loader">Загружаем отклик...</div> : null}

      {mode === "edit" && !isLoadingExisting && !resolvedApplication ? (
        <div className="empty-state">
          <h3>Отклик не найден</h3>
          <p>Похоже, запись была удалена или не успела загрузиться. Вернись к списку и попробуй снова.</p>
        </div>
      ) : null}

      {!isLoadingExisting && (mode !== "edit" || resolvedApplication) ? (
        <>
          {/* ApplicationForm переиспользуется для создания и редактирования. */}
          <ApplicationForm
            defaultValues={initialValues}
            isSubmitting={isSubmitting}
            submitLabel={mode === "edit" ? "Сохранить изменения" : "Создать отклик"}
            onSubmit={handleSubmit}
          />
        </>
      ) : null}
    </Card>
  );
}
