"use client";
import { useEffect, useState, type ChangeEvent } from "react";
export default function useImageSelection() {
  const [file, setFile] = useState<File | undefined>();
  const [preview, setPreview] = useState<string | undefined>();
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  const select = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFile(file);
    setPreview(URL.createObjectURL(file));
  };
  return {
    file,
    preview,
    select,
    clear: () => {
      setFile(undefined);
      setPreview(undefined);
    },
  };
}
