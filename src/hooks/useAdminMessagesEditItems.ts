"use client";
import { handleChange } from "@/helpers/handleInputChange";
import { formMessage } from "@/types/adminTypes";
import type { ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";
import useFormDraft from "./useFormDraft";
export default function useAdminMessagesEditItems({
  data,
  setData,
}: {
  data: formMessage | Record<string, any>;
  setData: Dispatch<SetStateAction<formMessage | Record<string, any>>>;
}) {
  const draft = useFormDraft<formMessage | Record<string, any>>(data, setData);
  const handleFieldChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => handleChange(event, draft.setFormData);
  return { formData: draft.formData, handleFieldChange };
}
