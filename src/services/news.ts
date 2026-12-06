import { apiPaths, itemPath } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { NewsArticle, RecordFilters } from "@/types/entities";
export const newsService = {
  get: (id: string) => apiRequest<NewsArticle>(itemPath(apiPaths.news, id)),
  list: (filters: RecordFilters = {}) =>
    apiRequest<NewsArticle[]>(apiPaths.news, "GET", filters),
  recent: (filters: { search?: string } = {}) =>
    apiRequest<NewsArticle[]>(apiPaths.recentNews, "GET", filters),
  create: (values: Record<string, unknown>) =>
    apiRequest<string>(apiPaths.news, "POST", values),
  update: (values: Record<string, unknown>) =>
    apiRequest<string>(itemPath(apiPaths.news, values.id), "PUT", values),
  remove: (values: { id: string }) =>
    apiRequest<string>(itemPath(apiPaths.news, values.id), "DELETE"),
};
