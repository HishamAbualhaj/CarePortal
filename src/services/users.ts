import { apiPaths, itemPath } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { formUser } from "@/types/adminTypes";
import type { RecordFilters } from "@/types/entities";
export const usersService = {
  get: (id: string) => apiRequest<formUser>(itemPath(apiPaths.users, id)),
  list: (filters: RecordFilters = {}) =>
    apiRequest<formUser[]>(apiPaths.users, "GET", filters),
  create: (values: Record<string, unknown>) =>
    apiRequest<string>(apiPaths.users, "POST", values),
  update: (values: Record<string, unknown>) =>
    apiRequest<string>(itemPath(apiPaths.users, values.id), "PUT", values),
  remove: (values: { id?: string }) =>
    apiRequest<string>(itemPath(apiPaths.users, values.id), "DELETE"),
};
