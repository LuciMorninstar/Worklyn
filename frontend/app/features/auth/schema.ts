import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z.string().min(2, "Enter your name"),
    email: z.email("Enter a valid email"),
    password: z.string().min(6, "Use at least 6 characters for password"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignUpInput = z.infer<typeof signUpSchema>;
