import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { signUp } from "./api";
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
