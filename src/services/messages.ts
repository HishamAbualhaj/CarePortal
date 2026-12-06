import { apiPaths, itemPath } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { formMessage } from "@/types/adminTypes";
import type { RecordFilters } from "@/types/entities";
export const messagesService = {
  get: (id: string) => apiRequest<formMessage>(itemPath(apiPaths.messages, id)),
  list: (filters: RecordFilters = {}) =>
    apiRequest<formMessage[]>(apiPaths.messages, "GET", filters),
  mine: () => apiRequest<formMessage[]>(apiPaths.myMessages, "GET", {}),
  send: (values: Record<string, unknown>) =>
    apiRequest<string>(apiPaths.messages, "POST", values),
  reply: (values: Record<string, unknown>) =>
    apiRequest<string>(itemPath(apiPaths.messages, values.id), "PUT", values),
  remove: (values: { id: string }) =>
    apiRequest<string>(itemPath(apiPaths.messages, values.id), "DELETE"),
  removeMine: (values: { id: string }) =>
    apiRequest<string>(itemPath(apiPaths.messages, values.id), "DELETE"),
};
