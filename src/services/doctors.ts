import { apiPaths, itemPath } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { Doctor, DoctorFilters, RecordFilters } from "@/types/entities";
export const doctorsService = {
  get: (id: string) => apiRequest<Doctor>(itemPath(apiPaths.doctors, id)),
  search: (filters: DoctorFilters = {}) =>
    apiRequest<Doctor[]>(apiPaths.doctors, "GET", filters),
  list: (filters: RecordFilters = {}) =>
    apiRequest<Doctor[]>(apiPaths.doctors, "GET", filters),
  create: (values: Record<string, unknown>) =>
    apiRequest<string>(apiPaths.doctors, "POST", values),
};
