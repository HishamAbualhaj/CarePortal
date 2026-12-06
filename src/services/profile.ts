import { apiPaths } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { SessionUser } from "@/lib/auth/shared";
export const profileService = {
  get: () => apiRequest<SessionUser>(apiPaths.profile),
  update: (values: Record<string, unknown>) =>
    apiRequest<SessionUser>(apiPaths.profile, "PUT", values),
};
