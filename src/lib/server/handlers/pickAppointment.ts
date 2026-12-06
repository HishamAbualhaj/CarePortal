import { adminDB } from "@/firebase/adminConfig";
import { ApiError } from "@/lib/api-error";
import { apiRoute, requestInput, success } from "@/lib/server/api";
import { idSchema } from "@/lib/validation/schemas";
import { z } from "zod";
export const POST = apiRoute(async (req, user, params) => {
  const input = z.object({ id: idSchema, message: z.string().max(2000).optional() }).parse(await requestInput(req, params));
  const profile = await adminDB.collection(user.role === "doctor" ? "doctors" : "users").doc(user.uid).get();
  const ref = adminDB.collection("appointment").doc(input.id);
  await adminDB.runTransaction(async transaction => {
    const appointment = await transaction.get(ref);
    if (!appointment.exists) throw new ApiError("This appointment no longer exists.", 404);
    if (appointment.data()?.status !== "available") throw new ApiError("This appointment has already been booked. Please choose another time.", 409);
    transaction.update(ref, { patient_id: user.uid, patient: profile.data()?.name || user.name || "Patient", message: input.message || "", status: "booked" });
  });
  return success("Appointment booked successfully.");
});
