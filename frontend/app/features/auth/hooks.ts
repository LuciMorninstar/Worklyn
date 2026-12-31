import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { logIn, signUp } from "./api";
import toast from "react-hot-toast";

export const useSignUp = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      toast.success("Sucessfully Signed Up");
      router.push("/login");
    },
  });
};

export const useLogIn = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: logIn,
    onSuccess: () => {
      toast.success("Successfully Signed In");
      router.push("/");
    },
  });
};
