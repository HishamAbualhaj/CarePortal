import { ApiError } from "./api-error";
export const API_V1 = "/api/v1";
export const apiPaths = {
  contact: `${API_V1}/contact`,
  doctors: `${API_V1}/doctors`,
  users: `${API_V1}/users`,
  news: `${API_V1}/news`,
  recentNews: `${API_V1}/news/recent`,
  messages: `${API_V1}/messages`,
  appointments: `${API_V1}/appointments`,
  profile: `${API_V1}/profile`,
  myAppointments: `${API_V1}/profile/appointments`,
  myMessages: `${API_V1}/profile/messages`,
  session: `${API_V1}/session`,
  register: `${API_V1}/auth/register`,
};
export function itemPath(collection: string, id: unknown) {
  if (typeof id !== "string" || !id || id.length > 128 || id.includes("/"))
    throw new ApiError("A valid record ID is required.", 422, {
      id: "Invalid record ID.",
    });
  return `${collection}/${encodeURIComponent(id)}`;
}
