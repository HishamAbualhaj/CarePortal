"use client";
import { handleChange } from "@/helpers/handleInputChange";
import { formNews } from "@/types/adminTypes";
import type { ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";
import useFormDraft from "./useFormDraft";
import useFormFile from "./useFormFile";
export default function useAdminNewsAddItems({
  data,
  setData,
  setAddFile,
}: {
  data: formNews;
  setData: Dispatch<SetStateAction<formNews | Record<string, any>>>;
  setAddFile: Dispatch<SetStateAction<File | null>>;
}) {
  const draft = useFormDraft<formNews | Record<string, any>>(data, setData);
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
