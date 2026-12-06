"use client";
import { errorMessage } from "@/lib/api-error";
import { authService } from "@/services/auth";
import { useState } from "react";

export default function useVerification() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState<"error" | "success">("error");
  const resend = async () => {
    setPending(true);
    setMessage("");
    setKind("error");
    try {
      await authService.resendVerification();
      setKind("success");
      setMessage("Verification email sent. Check your inbox and spam folder.");
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setPending(false);
    }
  };
  return { pending, message, kind, resend };
}
