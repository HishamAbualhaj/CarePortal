"use client";
import { sessionService } from "@/services/session";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
export const sessionKey = ["session"] as const;
export default function useSession() {
  const query = useQuery({
    queryKey: sessionKey,
    queryFn: async () => (await sessionService.get()).msg,
    staleTime: 60_000,
    retry: false,
  });
  return useMemo(
    () => ({
      user: query.data ?? null,
      isPending: query.isPending,
      error: query.error,
    }),
    [query.data, query.isPending, query.error],
  );
}
