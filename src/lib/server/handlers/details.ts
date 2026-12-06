import { ApiError } from "@/lib/api-error";
import { apiRoute, body, success } from "@/lib/server/api";
import { record, requireOwner, requireMessageAccess, withDoctorNames } from "@/lib/server/firestore";
import { contactSchema } from "@/lib/validation/schemas";
import { getSessionUser } from "@/lib/auth/server";

export const getContact = apiRoute(async (_req, _user, { id }) => {
  return success((await record("contacts", id)).data);
}, { roles: ["admin"] });

export const updateContact = apiRoute(async (req, _user, { id }) => {
  const input = contactSchema.parse(await body(req));
  const { ref } = await record("contacts", id);
  await ref.update({ ...input, patient: input.name });
  return success("Contact updated successfully.");
}, { roles: ["admin"] });

export const getUser = apiRoute(async (_req, _user, { id }) => {
  const { data } = await record("users", id);
  if (data.role === "admin") throw new ApiError("This account is not available here.", 403);
  return success(data);
}, { roles: ["admin"] });

export const getMessage = apiRoute(async (_req, user, { id }) => {
  const { data } = await record("messages", id);
  requireMessageAccess(data, user);
  return success((await withDoctorNames([data]))[0]);
});

export const getAppointment = apiRoute(async (_req, user, { id }) => {
  const { data } = await record("appointment", id);
  if (user.role === "doctor") requireOwner(data, user);
  else if (user.role !== "admin" && data.status !== "available" && data.patient_id !== user.uid)
    throw new ApiError("You do not have permission to view this appointment.", 403);
  return success((await withDoctorNames([data]))[0]);
});

export const getProfile = apiRoute(async () => success(await getSessionUser()));
