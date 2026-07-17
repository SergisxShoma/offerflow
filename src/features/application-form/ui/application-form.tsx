import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { applicationStatuses, statusLabels } from "../../../shared/types/application";
import { Button } from "../../../shared/ui/button";
import { Input, Select, Textarea } from "../../../shared/ui/field";
import { applicationFormSchema, ApplicationFormValues } from "../model/application-form-schema";

type ApplicationFormProps = {
  defaultValues: ApplicationFormValues;
  isSubmitting: boolean;
  submitLabel: string;
  onSubmit: (values: ApplicationFormValues) => Promise<void>;
};

// Универсальная форма для создания и редактирования отклика.
// Страница решает, что делать с данными, а форма отвечает за UI и валидацию.
export function ApplicationForm({ defaultValues, isSubmitting, submitLabel, onSubmit }: ApplicationFormProps) {
  // React Hook Form хранит состояние полей, а Zod Resolver подключает единую схему валидации.
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues,
  });

  // При редактировании данные могут прийти позже из API.
  // reset подставляет новые defaultValues в уже открытую форму.
  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  return (
    <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
      {/* register связывает input с React Hook Form без отдельного useState на каждое поле. */}
      <div className="form-grid__two">
        <Input label="Компания" error={errors.company?.message} {...register("company")} />
        <Input label="Позиция" error={errors.position?.message} {...register("position")} />
      </div>

      <div className="form-grid__three">
        <Select label="Статус" error={errors.status?.message} {...register("status")}>
          {applicationStatuses.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </Select>
        <Input label="Зарплата" error={errors.salary?.message} {...register("salary")} />
        <Input label="Локация" error={errors.location?.message} {...register("location")} />
      </div>

      <div className="form-grid__two">
        <Input label="Дата отклика" type="date" error={errors.appliedAt?.message} {...register("appliedAt")} />
        <Input label="Рекрутер / контакт" error={errors.contactName?.message} {...register("contactName")} />
      </div>

      <Textarea
        label="Заметки"
        rows={6}
        hint="Зафиксируй, что произошло, что готовить дальше и что важно для этой роли."
        error={errors.notes?.message}
        {...register("notes")}
      />

      <div className="form-actions">
        {/* isSubmitting блокирует повторную отправку, пока create/update еще выполняется. */}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Сохраняем..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
