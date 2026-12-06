import { adminDB } from "@/firebase/adminConfig";
import formatDate from "@/helpers/formDate";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record } from "@/lib/server/firestore";
import { consultationSchema } from "@/lib/validation/schemas";
export const POST = apiRoute(async (req, user, params) => {
  const input = consultationSchema.parse(await requestInput(req, params));
  await record("doctors", input.doctor_id);
  const patient = await adminDB.collection(user.role === "doctor" ? "doctors" : "users").doc(user.uid).get();
  const created = await adminDB.collection("messages").add({ ...input, patient_id: user.uid, patient: patient.data()?.name || "Patient", sent_at: formatDate(new Date()), reply: "" });
  return success("Message sent successfully.", 201, { id: created.id, location: `/api/v1/messages/${encodeURIComponent(created.id)}` });
});
