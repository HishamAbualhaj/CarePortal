"use client";
import { ApiError, errorMessage } from "@/lib/api-error";
import { notify } from "@/lib/notifications";
import { registrationSchema } from "@/lib/validation/schemas";
import { authService } from "@/services/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import useValidatedForm from "./useValidatedForm";
export default function useRegister() {
  const router = useRouter();
  const form = useValidatedForm(
    {
      name: "",
      email: "",
      mobile: "",
      date: "",
      gender: "",
      address: "",
      password: "",
      confirmpass: "",
    },
    registrationSchema,
  );
  const [message, setMessage] = useState("");
  const signup = useMutation({
    meta: { errorHandled: true },
    mutationFn: authService.register,
    onSuccess: (result) => {
      if (!result.verificationSent)
        notify.info(
          "Your account was created. Request a verification email on the next screen.",
        );
      notify.success(
        "Account created. Check your email to verify your address.",
      );
      router.replace("/verifycode");
    },
    onError: (error) => {
      setMessage(errorMessage(error));
      if (error instanceof ApiError) form.setErrors(error.fields);
      if ((error as { code?: string }).code === "auth/email-already-in-use")
        form.setErrors({ email: "This email address is already registered." });
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    const values = form.validate();
    if (values) signup.mutate(values);
  };
  return {
    values: form.values,
    errors: form.errors,
    changeField: form.changeField,
    validateField: form.validateField,
    message,
    isPending: signup.isPending,
    submit,
  };
}
