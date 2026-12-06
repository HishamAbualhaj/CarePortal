"use client";
import { adminCredentials } from "@/features/auth/login/config";
import { ApiError, errorMessage } from "@/lib/api-error";
import { notify } from "@/lib/notifications";
import { loginSchema } from "@/lib/validation/schemas";
import { authService } from "@/services/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import useValidatedForm from "./useValidatedForm";
export default function useLogin() {
  const router = useRouter();
  const client = useQueryClient();
  const form = useValidatedForm({ email: "", password: "" }, loginSchema);
  const [feedback, setFeedback] = useState<{
    kind: "error" | "success";
    message: string;
  } | null>(null);
  const [resetPending, setResetPending] = useState(false);
  const login = useMutation({
    meta: { errorHandled: true },
    mutationFn: (values: { email: string; password: string }) =>
      authService.login(
        values,
        new URLSearchParams(window.location.search).get("next") || undefined,
      ),
    onSuccess: (result) => {
      notify.success("You are signed in. Welcome back.");
      client.clear();
      router.replace(result.redirectTo || "/profile");
      router.refresh();
    },
    onError: (error) => {
      setFeedback({ kind: "error", message: errorMessage(error) });
      if (error instanceof ApiError) form.setErrors(error.fields);
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);
    const values = form.validate();
    if (values) login.mutate(values);
  };
  const fillAdminCredentials = () => {
    if (login.isPending || resetPending) return;
    form.changeField("email", adminCredentials.email);
    form.changeField("password", adminCredentials.password);
    form.setErrors({});
    setFeedback(null);
  };
  const reset = async () => {
    const parsed = loginSchema.shape.email.safeParse(form.values.email);
    if (!parsed.success) {
      form.setErrors((previous) => ({
        ...previous,
        email: "Enter your email address to request a reset link.",
      }));
      return;
    }
    setResetPending(true);
    setFeedback(null);
    try {
      await authService.resetPassword(parsed.data);
      setFeedback({
        kind: "success",
        message:
          "If this email is registered, a reset link is on its way. Check your inbox and spam folder.",
      });
    } catch (error) {
      setFeedback({ kind: "error", message: errorMessage(error) });
    } finally {
      setResetPending(false);
    }
  };
  return {
    values: form.values,
    errors: form.errors,
    changeField: form.changeField,
    validateField: form.validateField,
    feedback,
    resetPending,
    isPending: login.isPending,
    submit,
    reset,
    adminCredentials,
    fillAdminCredentials,
  };
}
