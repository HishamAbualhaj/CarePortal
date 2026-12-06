import { apiPaths, itemPath } from "@/lib/api-paths";
import apiRequest from "@/lib/api-client";
import type { formAppointment } from "@/types/adminTypes";
import type { RecordFilters } from "@/types/entities";
export const appointmentsService = {
  get: (id: string) => apiRequest<formAppointment>(itemPath(apiPaths.appointments, id)),
  list: (filters: RecordFilters = {}) =>
    apiRequest<formAppointment[]>(apiPaths.appointments, "GET", filters),
  booked: () =>
    apiRequest<formAppointment[]>(apiPaths.myAppointments, "GET", {}),
  create: (values: Record<string, unknown>) =>
    apiRequest<string>(apiPaths.appointments, "POST", values),
  update: (values: Record<string, unknown>) =>
    apiRequest<string>(itemPath(apiPaths.appointments, values.id), "PUT", values),
  book: (values: Record<string, unknown>) =>
    apiRequest<string>(itemPath(apiPaths.appointments, values.id) + "/booking", "POST", values),
  remove: (values: { id: string }) =>
    apiRequest<string>(itemPath(apiPaths.appointments, values.id), "DELETE"),
  cancel: (values: { id: string }) =>
    apiRequest<string>(itemPath(apiPaths.appointments, values.id) + "/booking", "DELETE"),
};
