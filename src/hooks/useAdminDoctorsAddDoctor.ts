"use client";
import { handleChange } from "@/helpers/handleInputChange";
import { formDoctor } from "@/types/adminTypes";
import type { ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";
import useFormDraft from "./useFormDraft";
import useFormFile from "./useFormFile";
export default function useAdminDoctorsAddDoctor({
  data,
  setData,
  setAddFile,
}: {
  data: formDoctor | Record<string, any>;
  setData: Dispatch<SetStateAction<formDoctor | Record<string, any>>>;
  setAddFile: Dispatch<SetStateAction<File | null>>;
}) {
  const draft = useFormDraft<formDoctor | Record<string, any>>(data, setData);
  const image = useFormFile(setAddFile);
  const handleFieldChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) =>
    handleChange(
      event,
      draft.setFormData,
      image.setFile,
      image.setTempImageUrl,
    );
  return {
    formData: draft.formData,
    handleFieldChange,
    tempImageUrl: image.tempImageUrl,
  };
}
