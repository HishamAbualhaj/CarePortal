"use client";
import { useEffect, useState } from "react";
export default function useFormDraft<T>(
  initial: T,
  onChange: (value: T) => void,
) {
  const [formData, setFormData] = useState(initial);
  useEffect(() => onChange(formData), [formData, onChange]);
  return { formData, setFormData };
}
