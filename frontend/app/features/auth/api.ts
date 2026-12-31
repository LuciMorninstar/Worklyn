import { api } from "@/lib/axios";
import { LogInInput, SignUpInput } from "./schema";

export const signUp = (data: SignUpInput) => api.post("/auth/signup", data);

export const logIn = (data: LogInInput) => api.post("/auth/login", data);
