import { z } from "zod";
import { applicationStatuses } from "../../../shared/types/application";

// Единая схема описывает правила формы в одном месте.
// UI только показывает ошибки, а бизнес-правила не размазываются по компоненту.
export const applicationFormSchema = z.object({
  company: z.string().min(2, "Название компании слишком короткое"),
  position: z.string().min(2, "Название позиции слишком короткое"),
  status: z.enum(applicationStatuses),
  salary: z.string().min(2, "Добавь зарплатную вилку"),
  location: z.string().min(2, "Добавь локацию"),
  appliedAt: z.string().min(1, "Выбери дату отклика"),
  contactName: z.string().min(2, "Добавь имя контакта"),
  notes: z.string().min(10, "Добавь более полезную заметку по процессу"),
});

// Тип формы выводится из Zod-схемы, поэтому TypeScript и валидация всегда синхронизированы.
export type ApplicationFormValues = z.infer<typeof applicationFormSchema>;
