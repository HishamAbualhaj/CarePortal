"use client";
import { handleChange } from "@/helpers/handleInputChange";
import { formUser as formData } from "@/types/adminTypes";
import type { ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";
import useFormDraft from "./useFormDraft";
import useFormFile from "./useFormFile";
export default function useAdminUsersAddItems({
  data,
  setData,
  setAddFile,
}: {
  data: formData;
  setData: Dispatch<SetStateAction<formData | Record<string, any>>>;
  setAddFile: Dispatch<SetStateAction<File | null>>;
}) {
  const draft = useFormDraft<formData | Record<string, any>>(data, setData);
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
