import { apiPaths } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { SessionUser } from "@/lib/auth/shared";
export const sessionService = {
  get: () => apiRequest<SessionUser | null>(apiPaths.session, "GET"),
  start: (token: string, next?: string) =>
    apiRequest<string>(apiPaths.session, "POST", { token, next }),
  end: () => apiRequest<string>(apiPaths.session, "DELETE"),
};
