"use client";
import { ApiError, errorMessage } from "@/lib/api-error";
import { consultationSchema } from "@/lib/validation/schemas";
import { messagesService } from "@/services/messages";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import useDoctorOptions from "./queries/useDoctorOptions";
import useSession from "./useSession";
import useValidatedForm from "./useValidatedForm";
export default function useConsultation() {
  const { user } = useSession();
  const options = useDoctorOptions();
  const form = useValidatedForm(
    { doctor_id: "", message: "" },
    consultationSchema,
  );
  const [feedback, setFeedback] = useState<{
    kind: "error" | "success";
    message: string;
  } | null>(null);
  const send = useMutation({
    meta: { errorHandled: true },
    mutationFn: messagesService.send,
    onSuccess: () => {
      setFeedback({
        kind: "success",
        message: "Your message has been sent to your doctor.",
      });
      form.reset();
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
    if (values) send.mutate(values);
  };
  return {
    user,
    values: form.values,
    errors: form.errors,
    changeField: form.changeField,
    feedback,
    isPending: send.isPending,
    submit,
    doctors: options.data ?? [],
  };
}
