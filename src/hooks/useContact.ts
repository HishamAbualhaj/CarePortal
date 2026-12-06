"use client";
import { ApiError, errorMessage } from "@/lib/api-error";
import { contactSchema } from "@/lib/validation/schemas";
import { contactsService } from "@/services/contacts";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import useValidatedForm from "./useValidatedForm";
export default function useContact() {
  const form = useValidatedForm(
    { name: "", email: "", subject: "", message: "" },
    contactSchema,
  );
  const [feedback, setFeedback] = useState<{
    kind: "error" | "success";
    message: string;
  } | null>(null);
  const send = useMutation({
    meta: { errorHandled: true },
    mutationFn: contactsService.send,
    onSuccess: () => {
      setFeedback({ kind: "success", message: "Your message has been sent." });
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
    values: form.values,
    errors: form.errors,
    changeField: form.changeField,
    feedback,
    isPending: send.isPending,
    submit,
  };
}
