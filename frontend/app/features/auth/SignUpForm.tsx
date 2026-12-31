"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Briefcase,
  Building,
  Lock,
  Mail,
  UserIcon,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { signUpSchema, type SignUpInput } from "./schema";
import { useSignUp } from "./hooks";

const roles = [
  { value: "USER", label: "Job Seeker", Icon: Briefcase },
  { value: "RECRUITER", label: "Recruiter", Icon: Building },
] as const;

const fields = [
  { name: "name", type: "text", label: "Your Name", Icon: UserIcon },
  { name: "email", type: "email", label: "Email Address", Icon: Mail },
  { name: "password", type: "password", label: "Password", Icon: Lock },
  {
    name: "confirmPassword",
    type: "password",
    label: "Confirm Password",
    Icon: Lock,
  },
] as const;

const SignUpForm = () => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { role: "USER" },
  });
  const role = useWatch({ control, name: "role" });
  const signUp = useSignUp();

  return (
    <div className="w-full bg-surface-background shadow-lg p-5 xl:p-10 flex flex-col gap-2 rounded-3xl">
      <div className="flex flex-col gap-1 items-center">
        <h3 className="font-bold">Create your Worklyn account</h3>
        <h6 className="font-semibold">
          Start building your professional presence.
        </h6>
      </div>

      <div className="flex gap-2">
        {roles.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={role === value}
            onClick={() => setValue("role", value)}
            className={`flex-1 px-4 py-2 rounded-3xl flex gap-2 items-center justify-center cursor-pointer transition-all ${
              role === value ? "bg-primary-color" : "bg-tertiary-color"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-sm lg:text-lg">{label}</span>
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit((data) => {
          signUp.mutate(data);
          console.log(data);
        })}
        noValidate
        className="flex flex-col gap-2"
      >
        {fields.map(({ name, type, label, Icon }) => (
          <div key={name}>
            <div className="relative flex items-center border rounded-3xl border-gray-300">
              <Icon className="absolute left-3 h-5 w-5" />
              <input
                {...register(name)}
                type={type}
                placeholder={label}
                aria-label={label}
                className="w-full pl-10 pr-4 py-2 lg:py-3 rounded-3xl"
              />
            </div>
            {errors[name] && (
              <p className="text-sm text-red-600">{errors[name]?.message}</p>
            )}
          </div>
        ))}

        {signUp.isError && (
          <p className="text-sm text-red-600">
            Signup failed. Please try again.
          </p>
        )}

        <button
          disabled={signUp.isPending}
          className="w-full px-4 py-2 rounded-3xl bg-primary-color flex gap-2 items-center justify-center cursor-pointer disabled:opacity-60"
        >
          <span className="font-semibold">
            {signUp.isPending ? "Creating account..." : "Create account"}
          </span>
          <ArrowRight />
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
