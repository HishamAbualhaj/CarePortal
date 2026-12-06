import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record, requireOwner } from "@/lib/server/firestore";
export const DELETE = apiRoute(async (req, user, params) => {
  const { ref, data } = await record("appointment", (await requestInput(req, params)).id);
  requireOwner(data, user, "doctor_id");
  await ref.delete();
  return success("Appointment deleted successfully.");
}, { roles: ["admin", "doctor"] });
