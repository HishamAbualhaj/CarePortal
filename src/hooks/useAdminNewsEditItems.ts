"use client";
import { handleChange } from "@/helpers/handleInputChange";
import { formNews } from "@/types/adminTypes";
import type { ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";
import useFormDraft from "./useFormDraft";
import useFormFile from "./useFormFile";
export default function useAdminNewsEditItems({
  data,
  setData,
  setEditFile,
}: {
  data: formNews;
  setData: Dispatch<SetStateAction<formNews | Record<string, any>>>;
  setEditFile: Dispatch<SetStateAction<File | null>>;
}) {
  const draft = useFormDraft<formNews | Record<string, any>>(data, setData);
  const image = useFormFile(setEditFile);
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
