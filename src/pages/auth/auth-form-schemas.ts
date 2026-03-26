import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.email("Enter a valid email address").trim(),
  password: z
    .string()
    .min(8, "Password must have at least 8 characters")
    .max(72, "Password must have at most 72 characters"),
});

export const registerFormSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, "First name must have at least 2 characters")
      .max(100, "First name must have at most 100 characters"),
    lastName: z
      .string()
      .trim()
      .min(2, "Last name must have at least 2 characters")
      .max(100, "Last name must have at most 100 characters"),
    email: z.email("Enter a valid email address").trim(),
    password: z
      .string()
      .min(8, "Password must have at least 8 characters")
      .max(72, "Password must have at most 72 characters")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[0-9]/, "Password must include at least one number"),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginFormSchema>;
export type RegisterFormValues = z.infer<typeof registerFormSchema>;
