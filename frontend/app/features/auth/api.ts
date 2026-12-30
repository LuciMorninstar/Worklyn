import { api } from "@/lib/axios";
import { SignUpInput } from "./schema";

export const signUp = (data: SignUpInput) => api.post("/api/auth/signup", data);
