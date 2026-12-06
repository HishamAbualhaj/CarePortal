"use client";
import { useEffect, useState } from "react";
export default function useFormFile(onChange: (file: File | null) => void) {
  const [file, setFile] = useState<File | null>(null);
  const [tempImageUrl, setTempImageUrl] = useState<string | null>(null);
  useEffect(() => onChange(file), [file, onChange]);
  useEffect(
    () => () => {
      if (tempImageUrl) URL.revokeObjectURL(tempImageUrl);
    },
    [tempImageUrl],
  );
  return { setFile, tempImageUrl, setTempImageUrl };
}
