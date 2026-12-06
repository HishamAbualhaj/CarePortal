"use client";
import { notify } from "@/lib/notifications";
import {
  useMutation,
  useQueryClient,
  type QueryKey,
} from "@tanstack/react-query";
export default function useAction<TVariables = void, TResult = unknown>({
  mutationFn,
  successMessage,
  invalidate = [],
}: {
  mutationFn: (values: TVariables) => Promise<TResult>;
  successMessage: string;
  invalidate?: QueryKey[];
}) {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      notify.success(successMessage);
      await Promise.all(
        invalidate.map((queryKey) => client.invalidateQueries({ queryKey })),
      );
    },
  });
}
