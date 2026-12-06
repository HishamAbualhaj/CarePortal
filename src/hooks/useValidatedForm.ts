"use client";
import { fieldErrors } from "@/lib/validation/schemas";
import { useState } from "react";
import type { z } from "zod";
export default function useValidatedForm<
  TValues extends Record<string, string>,
  TResult,
>(initial: TValues, schema: z.ZodType<TResult>) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const changeField = (name: keyof TValues, value: string) => {
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };
  const validateField = (name: string) => {
    const parsed = schema.safeParse(values);
    const all = parsed.success ? {} : fieldErrors(parsed.error);
    setErrors((previous) => ({ ...previous, [name]: all[name] || "" }));
  };
  const validate = (): TResult | undefined => {
    const parsed = schema.safeParse(values);
    if (parsed.success) {
      setErrors({});
      return parsed.data;
    }
    const nextErrors = fieldErrors(parsed.error);
    setErrors(nextErrors);
    document.getElementById(Object.keys(nextErrors)[0])?.focus();
  };
  return {
    values,
    errors,
    changeField,
    validateField,
    validate,
    setErrors,
    reset: () => {
      setValues(initial);
      setErrors({});
    },
  };
}
