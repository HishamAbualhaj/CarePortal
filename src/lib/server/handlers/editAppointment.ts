import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record, requireOwner } from "@/lib/server/firestore";
import { appointmentEditSchema } from "@/lib/validation/schemas";

export const PUT = apiRoute(async (req, user, params) => {
  const input = appointmentEditSchema.parse(await requestInput(req, params));
  const doctor_id = user.role === "doctor" ? user.uid : input.doctor_id;
  await record("doctors", doctor_id);
  const { ref, data } = await record("appointment", input.id); requireOwner(data, user); const { id, ...changes } = input; await ref.update({ ...changes, doctor_id });
  return success("Appointment updated successfully.");
}, { roles: ["admin", "doctor"] });
