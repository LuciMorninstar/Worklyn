"use client";

import { ArrowRight, Lock, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { LogInInput, logInSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogIn } from "./hooks";

const fields = [
  { name: "email", type: "email", label: "Email Address", Icon: Mail },
  { name: "password", type: "password", label: "Password", Icon: Lock },
] as const;

const LogInForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LogInInput>({
    resolver: zodResolver(logInSchema),
  });

  const logIn = useLogIn();

  return (
    <div className="w-full bg-surface-background shadow-lg p-5 xl:p-10 flex flex-col gap-2 rounded-3xl">
      <div className="flex flex-col gap-1 items-center">
        <h3 className="font-bold">LogIn to Worklyn</h3>
        <h6 className="font-semibold">Enter your credentials to continue</h6>
      </div>

      <form
        onSubmit={handleSubmit((data) => {
          logIn.mutate(data);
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
            {/* for input errors accroding to zod schema validations */}
            {errors[name] && (
              <p className="text-sm text-red-600">{errors[name]?.message}</p>
            )}
          </div>
        ))}
        {/* error through tanstack mutation function */}
        {logIn.isError && (
          <p className="text-sm text-red-600">
            LogIn failed. Please try again.
          </p>
        )}

        <button
          disabled={logIn.isPending}
          className="w-full px-4 py-2 rounded-3xl bg-primary-color flex gap-2 items-center justify-center cursor-pointer disabled:opacity-60"
        >
          <span className="font-semibold">
            {logIn.isPending ? "Logging..." : "Sign In"}
          </span>
          <ArrowRight />
        </button>
      </form>
    </div>
  );
};

export default LogInForm;
