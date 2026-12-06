"use client";
import Notifications from "@/components/feedback/Notifications";
import { ApiError } from "@/lib/api-error";
import "@/lib/fontawesome";
import { notify } from "@/lib/notifications";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
export default function ReactQueryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [client] = useState(() => {
    const handleError = (error: unknown) => {
      if (error instanceof ApiError && Object.keys(error.fields).length)
        document
          .querySelector("dialog[open]")
          ?.dispatchEvent(
            new CustomEvent("validation-errors", { detail: error.fields }),
          );
      notify.error(error);
      if (error instanceof ApiError && error.status === 401) {
        client.setQueryData(["session"], null);
        if (
          /^\/(admin|profile|appointment)(\/|$)/.test(window.location.pathname)
        )
          window.location.assign(
            "/login?next=" +
              encodeURIComponent(
                window.location.pathname + window.location.search,
              ),
          );
      }
    };
    const client = new QueryClient({
      queryCache: new QueryCache({ onError: handleError }),
      mutationCache: new MutationCache({
        onError: (error, _variables, _context, mutation) => {
          if (!mutation.meta?.errorHandled) handleError(error);
        },
      }),
      defaultOptions: {
        queries: {
          staleTime: 30_000,
          retry: (count, error) =>
            count < 1 && (!(error instanceof ApiError) || error.status >= 500),
        },
        mutations: { retry: false },
      },
    });
    return client;
  });
  return (
    <QueryClientProvider client={client}>
      {children}
      <Notifications />
    </QueryClientProvider>
  );
}
