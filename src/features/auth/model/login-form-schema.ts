import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.email("Введите корректную почту"),
  password: z
    .string()
    .min(1, "Введите пароль")
    .min(6, "Пароль должен содержать минимум 6 символов"),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;
