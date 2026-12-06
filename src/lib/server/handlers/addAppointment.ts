import { adminDB } from "@/firebase/adminConfig";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record } from "@/lib/server/firestore";
import { appointmentSchema } from "@/lib/validation/schemas";

export const POST = apiRoute(async (req, user, params) => {
  const input = appointmentSchema.parse(await requestInput(req, params));
  const doctor_id = user.role === "doctor" ? user.uid : input.doctor_id;
  await record("doctors", doctor_id);
  const created = await adminDB.collection("appointment").add({ ...input, doctor_id, status: "available" });
  return success("Appointment created successfully.", 201, { id: created.id, location: `/api/v1/appointments/${encodeURIComponent(created.id)}` });
}, { roles: ["admin", "doctor"] });
