import { apiPaths, itemPath } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { formContact } from "@/types/adminTypes";
import type { RecordFilters } from "@/types/entities";
export const contactsService = {
  get: (id: string) => apiRequest<formContact>(itemPath(apiPaths.contact, id)),
  list: (filters: RecordFilters = {}) =>
    apiRequest<formContact[]>(apiPaths.contact, "GET", filters),
  send: (values: Record<string, unknown>) =>
    apiRequest<string>(apiPaths.contact, "POST", values),
  update: ({ id, ...values }: Record<string, unknown>) =>
    apiRequest<string>(itemPath(apiPaths.contact, id), "PUT", values),
  remove: (values: { id: string }) =>
    apiRequest<string>(itemPath(apiPaths.contact, values.id), "DELETE"),
};
