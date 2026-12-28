import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2),
    email: z.string().trim().toLowerCase().pipe(z.email()),
    //pipe passes the transformed value to email validation. (transforming to lowercase and all)
    password: z.string().min(6).max(32),
    confirmPassword: z.string().min(6).max(32),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

//.refine is used to add a custom validation function to check things. Here we map through each object items in signUpSchema and  checked if password equals to confirmPassword if it doesn't error message is shown and path tells the Zod which field shall receive the error.

export const logInSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1), //should not be blank
});

export type SignUpInput = z.infer<typeof signUpSchema>;
// This automatically creates the typescript type using validation schema. Now i don't have to manaully do type
//  SignupInput = {
//   fullName: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
// };
export type LogInInput = z.infer<typeof logInSchema>;
