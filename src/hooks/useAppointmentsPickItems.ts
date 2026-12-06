"use client";
import { handleChange } from "@/helpers/handleInputChange";
import { formAppointment } from "@/types/adminTypes";
import type { ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";
import useFormDraft from "./useFormDraft";
export default function useAppointmentsPickItems({
  data,
  setData,
}: {
  data: formAppointment | Record<string, any>;
  setData: Dispatch<SetStateAction<formAppointment | Record<string, any>>>;
}) {
  const draft = useFormDraft<formAppointment | Record<string, any>>(
    data,
    setData,
  );
  const handleFieldChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => handleChange(event, draft.setFormData);
  return { formData: draft.formData, handleFieldChange };
}
