"use client";
import { errorMessage } from "@/lib/api-error";
import { authService } from "@/services/auth";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function useLogout() {
  const router = useRouter();
  const client = useQueryClient();
  const started = useRef(false);
  const [error, setError] = useState("");
  const logout = async () => {
    setError("");
    try {
      await authService.logout();
      client.clear();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      setError(errorMessage(error));
    }
  };
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      void logout();
    }
  }, []);
  return { error, logout };
}
