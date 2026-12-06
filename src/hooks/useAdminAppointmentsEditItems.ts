"use client";
import { handleChange } from "@/helpers/handleInputChange";
import { formAppointment } from "@/types/adminTypes";
import type { ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";
import useFormDraft from "./useFormDraft";
export default function useAdminAppointmentsEditItems({
  data,
  setData,
  doctorData,
  user_data,
}: {
  data: formAppointment | Record<string, any>;
  setData: Dispatch<SetStateAction<formAppointment | Record<string, any>>>;
  doctorData?: Record<string, any>[];
  user_data: { role: string; doctor_id: string };
}) {
  const draft = useFormDraft<formAppointment | Record<string, any>>(
    user_data.role === "doctor"
      ? { ...data, doctor_id: user_data.doctor_id }
      : data,
    setData,
  );
  const handleFieldChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => handleChange(event, draft.setFormData);
  return { formData: draft.formData, handleFieldChange };
}
